import { resolveOrderItems } from '../lib/catalog.js'
import { fetchSanityCommerceCatalog, SanityCatalogUnavailableError } from '../lib/sanity-catalog.js'
import { validateDelivery } from '../lib/delivery.js'
import { consumeRateLimit } from '../lib/rate-limit.js'
import { hashReceiptToken, receiptTokenMatches } from '../lib/receipt-access.js'
import { errorType, getRequestId, logEvent } from '../lib/observability.js'
import { inventoryCheckoutEnabled, inventoryScope, planInventoryCheckout, reservationStatements } from '../lib/inventory-checkout.js'

const MAX_CHECKOUT_BODY_BYTES = 32 * 1024
const CHECKOUT_LIMIT_PER_MINUTE = 5

export async function onRequestPost({ request, env, data }) {
  const requestId = getRequestId(data)
  if (!env.DB || !env.RATE_LIMIT_SALT || !env.PAYSTACK_SECRET_KEY) {
    logEvent('error', 'checkout_unconfigured', { requestId })
    return json({ error: 'Checkout is not configured.' }, 503, { 'X-Request-ID': requestId })
  }

  try {
    const rateLimit = await consumeRateLimit({
      request, db: env.DB, salt: env.RATE_LIMIT_SALT, namespace: 'checkout', limit: CHECKOUT_LIMIT_PER_MINUTE,
    })
    if (!rateLimit.allowed) {
      logEvent('warn', 'checkout_rate_limited', { requestId })
      return json({ error: 'Too many checkout attempts. Please try again in a minute.' }, 429, { 'Retry-After': String(rateLimit.retryAfterSeconds), 'X-Request-ID': requestId })
    }

    const body = await parseBody(request)
    const delivery = validateDelivery(body.delivery)
    const catalog = await fetchSanityCommerceCatalog()
    let order = resolveOrderItems(body.items, catalog)
    const inventoryEnabled = inventoryCheckoutEnabled(env)
    const inventoryPlan = inventoryEnabled ? await planInventoryCheckout(env.DB, order, inventoryScope(env.INVENTORY_TRACKED_VARIANTS)) : null
    if (inventoryPlan) order = inventoryPlan.order
    // Couriers collect their delivery fee from the customer upon delivery.
    // Keep the database/API field for historical and response compatibility,
    // but never include a courier charge in this online checkout.
    const deliveryFeePesewas = 0
    const totalPesewas = order.subtotalPesewas + deliveryFeePesewas
    if (body.intent === 'quote') {
      return json({
        currency: 'GHS', subtotalPesewas: order.subtotalPesewas, deliveryFeePesewas, totalPesewas,
        fulfilmentType: order.fulfilmentType, dispatchWindow: order.dispatchWindow,
        ...(inventoryPlan ? {
          fulfilmentKey: inventoryPlan.fulfilmentKey,
          fulfilmentItems: order.items.map(({ productName, productCategory, colourName, sizeEu, quantity, fulfilmentType }) =>
            ({ productName, productCategory, colourName, sizeEu, quantity, fulfilmentType })),
        } : {}),
      })
    }
    const idempotencyKey = validateIdempotencyKey(body.idempotencyKey)
    const receiptToken = validateReceiptToken(body.receiptToken)
    const existingCheckout = await findExistingCheckout(env.DB, idempotencyKey, receiptToken)
    if (existingCheckout) return existingCheckout
    if (inventoryPlan && body.fulfilmentKey !== inventoryPlan.fulfilmentKey) {
      return json({ error: 'Stock availability changed. Refresh your checkout review before paying.' }, 409, { 'X-Request-ID': requestId })
    }

    const orderId = crypto.randomUUID()
    const receiptAccessHash = await hashReceiptToken(receiptToken)

    const statements = [
      env.DB.prepare(
        'INSERT INTO orders (id, payment_status, fulfilment_status, fulfilment_type, currency, purchaser_name, purchaser_email, purchaser_phone, purchaser_whatsapp, delivery_json, subtotal_pesewas, delivery_fee_pesewas, total_pesewas, receipt_access_hash, checkout_idempotency_key) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)' 
      ).bind(
        orderId, 'pending', 'awaiting_payment', order.fulfilmentType, 'GHS',
        delivery.fullName, delivery.email, delivery.phone, delivery.whatsapp, JSON.stringify(delivery),
        order.subtotalPesewas, deliveryFeePesewas, totalPesewas, receiptAccessHash, idempotencyKey,
      ),
      ...order.items.map((item) => env.DB.prepare(
        'INSERT INTO order_items (id, order_id, product_id, product_name, product_category, size_eu, colour_name, quantity, unit_price_pesewas, fulfilment_type, dispatch_window) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      ).bind(
        crypto.randomUUID(), orderId, item.productId, item.productName, item.productCategory,
        item.sizeEu, item.colourName, item.quantity, item.unitPricePesewas, item.fulfilmentType, item.dispatchWindow,
      )),
      ...(inventoryPlan ? reservationStatements(env.DB, orderId, inventoryPlan.reservations) : []),
      ...(inventoryEnabled ? [env.DB.prepare('UPDATE orders SET paystack_reference = ? WHERE id = ?').bind(orderId, orderId)] : []),
    ]

    try {
      await env.DB.batch(statements)
    } catch (error) {
      const existing = await findExistingCheckout(env.DB, idempotencyKey, receiptToken)
      if (existing) return existing
      if (String(error).includes('inventory_unavailable')) {
        return json({ error: 'Stock availability changed. Refresh your checkout review before paying.' }, 409, { 'X-Request-ID': requestId })
      }
      throw error
    }

    let payment
    try {
      payment = await initializePaystackPayment({
        secret: env.PAYSTACK_SECRET_KEY, request, orderId, email: delivery.email,
        amountPesewas: totalPesewas, fulfilmentType: order.fulfilmentType, dispatchWindow: order.dispatchWindow, receiptToken,
        ...(inventoryEnabled ? { reference: orderId } : {}),
      })
    } catch (error) {
      // A network failure may occur after Paystack accepted initialization.
      // Keep tracked stock reserved until reconciliation verifies the outcome.
      if (!inventoryEnabled) {
        await env.DB.prepare(
          "UPDATE orders SET payment_status = 'failed', updated_at = datetime('now') WHERE id = ? AND payment_status = 'pending'"
        ).bind(orderId).run()
      }
      throw error
    }

    await env.DB.prepare(
      "UPDATE orders SET paystack_reference = ?, paystack_authorization_url = ?, updated_at = datetime('now') WHERE id = ? AND payment_status = 'pending'"
    ).bind(payment.reference, payment.authorizationUrl, orderId).run()

    logEvent('info', 'checkout_initialized', { requestId, orderId, reference: payment.reference, totalPesewas })
    return json({
      orderId, receiptToken, authorizationUrl: payment.authorizationUrl, reference: payment.reference, currency: 'GHS',
      subtotalPesewas: order.subtotalPesewas, deliveryFeePesewas, totalPesewas,
      fulfilmentType: order.fulfilmentType, dispatchWindow: order.dispatchWindow,
    }, 201, { 'X-Request-ID': requestId })
  } catch (error) {
    if (error instanceof SanityCatalogUnavailableError) {
      logEvent('error', 'checkout_catalog_unavailable', { requestId })
      return json({ error: error.message }, 503, { 'X-Request-ID': requestId })
    }
    logEvent('error', 'checkout_failed', { requestId, errorType: errorType(error) })
    const message = error instanceof Error ? error.message : 'Checkout could not be prepared.'
    return json({ error: message }, isClientError(message) ? 400 : 500, { 'X-Request-ID': requestId })
  }
}

async function findExistingCheckout(db, idempotencyKey, receiptToken) {
  const existing = await db.prepare(
    'SELECT id, payment_status, fulfilment_type, currency, subtotal_pesewas, delivery_fee_pesewas, total_pesewas, paystack_reference, paystack_authorization_url, receipt_access_hash FROM orders WHERE checkout_idempotency_key = ?'
  ).bind(idempotencyKey).first()
  if (!existing) return null
  if (!await receiptTokenMatches(receiptToken, existing.receipt_access_hash)) throw new Error('Invalid checkout request.')

  if (existing.payment_status === 'pending' && existing.paystack_reference && existing.paystack_authorization_url) {
    return json({
      orderId: existing.id, receiptToken, authorizationUrl: existing.paystack_authorization_url,
      reference: existing.paystack_reference, currency: existing.currency,
      subtotalPesewas: existing.subtotal_pesewas, deliveryFeePesewas: existing.delivery_fee_pesewas,
      totalPesewas: existing.total_pesewas, fulfilmentType: existing.fulfilment_type,
      dispatchWindow: existing.fulfilment_type === 'in_stock' ? '24-48 hours' : '8-12 weeks',
    })
  }

  if (existing.payment_status === 'paid') throw new Error('This checkout has already been paid.')
  throw new Error('This checkout is still being prepared. Please wait a moment and try again.')
}

async function initializePaystackPayment({ secret, request, orderId, email, amountPesewas, fulfilmentType, dispatchWindow, receiptToken, reference: requestedReference }) {
  const callbackUrl = new URL('/order-confirmation?order=' + encodeURIComponent(orderId) + '&receipt=' + encodeURIComponent(receiptToken), request.url).toString()
  const response = await fetch('https://api.paystack.co/transaction/initialize', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + secret, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email, amount: amountPesewas, currency: 'GHS', callback_url: callbackUrl,
      ...(requestedReference ? { reference: requestedReference } : {}),
      metadata: { order_ref: orderId, fulfilment_type: fulfilmentType, dispatch_window: dispatchWindow },
    }),
  })
  const data = await response.json().catch(() => null)
  const authorizationUrl = data?.data?.authorization_url
  const reference = String(data?.data?.reference || '').trim()
  if (!response.ok || !authorizationUrl || !reference) {
    throw new Error(data?.message || 'Payment checkout could not be prepared. Please try again.')
  }
  return { authorizationUrl, reference }
}

function validateIdempotencyKey(value) {
  const key = String(value || '')
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(key)) {
    throw new Error('Invalid checkout request.')
  }
  return key
}

function validateReceiptToken(value) {
  const token = String(value || '')
  if (!/^[0-9a-f]{64}$/i.test(token)) throw new Error('Invalid checkout request.')
  return token
}

async function parseBody(request) {
  const length = Number(request.headers.get('content-length'))
  if (Number.isFinite(length) && length > MAX_CHECKOUT_BODY_BYTES) throw new Error('Checkout request is too large.')
  const text = await request.text()
  if (new TextEncoder().encode(text).byteLength > MAX_CHECKOUT_BODY_BYTES) throw new Error('Checkout request is too large.')
  try { return JSON.parse(text) } catch { throw new Error('Invalid checkout request.') }
}

function isClientError(message) {
  return /enter|choose|select|valid|empty|available|large|invalid|too many|pricing|paid|prepared/i.test(message)
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders },
  })
}
