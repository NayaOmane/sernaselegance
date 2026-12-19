import { consumeRateLimit } from '../../lib/rate-limit.js'
import { receiptTokenMatches } from '../../lib/receipt-access.js'
import { matchesVerifiedPayment } from '../../lib/payment-verification.js'
import { errorType, getRequestId, logEvent } from '../../lib/observability.js'
import { buildWhatsAppReceipt } from '../../lib/whatsapp-receipt.js'

const VERIFY_COOLDOWN_SECONDS = 60
const STATUS_LIMIT_PER_MINUTE = 30

export async function onRequestGet({ params, request, env, data }) {
  const requestId = getRequestId(data)
  const orderId = String(params.id || '')
  const receiptToken = new URL(request.url).searchParams.get('receipt') || ''
  if (!isUuid(orderId) || !env.DB || !env.RATE_LIMIT_SALT) return json({ error: 'Order not found.' }, 404)

  try {
    const limiter = await consumeRateLimit({ request, db: env.DB, salt: env.RATE_LIMIT_SALT, namespace: 'order-status', limit: STATUS_LIMIT_PER_MINUTE })
    if (!limiter.allowed) return json({ error: 'Too many status requests. Please try again in a minute.' }, 429, { 'Retry-After': String(limiter.retryAfterSeconds) })

    let order = await env.DB.prepare(
      'SELECT id, payment_status, fulfilment_status, fulfilment_type, currency, purchaser_name, delivery_json, subtotal_pesewas, delivery_fee_pesewas, total_pesewas, paystack_reference, payment_paid_at, receipt_access_hash, last_payment_check_at FROM orders WHERE id = ?'
    ).bind(orderId).first()
    if (!order || !await receiptTokenMatches(receiptToken, order.receipt_access_hash)) return json({ error: 'Order not found.' }, 404)

    if (order.payment_status === 'pending' && order.paystack_reference && env.PAYSTACK_SECRET_KEY) {
      const claimed = await env.DB.prepare(
        "UPDATE orders SET last_payment_check_at = datetime('now') WHERE id = ? AND payment_status = 'pending' AND (last_payment_check_at IS NULL OR last_payment_check_at <= datetime('now', ?))"
      ).bind(order.id, '-' + VERIFY_COOLDOWN_SECONDS + ' seconds').run()

      if (claimed.meta?.changes === 1) {
        await verifyPendingPayment(order, env)
        order = await env.DB.prepare(
          'SELECT id, payment_status, fulfilment_status, fulfilment_type, currency, purchaser_name, delivery_json, subtotal_pesewas, delivery_fee_pesewas, total_pesewas, paystack_reference, payment_paid_at, receipt_access_hash, last_payment_check_at FROM orders WHERE id = ?'
        ).bind(orderId).first()
      }
    }

    const items = order.payment_status === 'paid'
      ? await env.DB.prepare('SELECT product_id, product_name, product_category, size_eu, colour_name, quantity, unit_price_pesewas FROM order_items WHERE order_id = ? ORDER BY rowid').bind(order.id).all()
      : { results: [] }
    return json({ order: publicOrder(order, items.results || []) }, 200, { 'X-Request-ID': requestId })
  } catch (error) {
    logEvent('error', 'order_status_failed', { requestId, orderId, errorType: errorType(error) })
    return json({ error: 'Order status is temporarily unavailable.' }, 503, { 'X-Request-ID': requestId })
  }
}

async function verifyPendingPayment(order, env) {
  try {
    const response = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(order.paystack_reference), {
      headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY },
    })
    const result = await response.json().catch(() => null)
    const payment = result?.data
    const matches = response.ok && matchesVerifiedPayment(order, payment)
    if (!matches) return

    await env.DB.prepare(
      "UPDATE orders SET payment_status = 'paid', fulfilment_status = 'processing', payment_paid_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND payment_status = 'pending' AND paystack_reference = ? AND total_pesewas = ? AND currency = ?"
    ).bind(order.id, order.paystack_reference, order.total_pesewas, order.currency).run()
  } catch (error) {
    logEvent('warn', 'order_fallback_verification_failed', { orderId: order.id, errorType: errorType(error) })
  }
}

function publicOrder(order, items) {
  return {
    id: order.id,
    paymentStatus: order.payment_status,
    fulfilmentStatus: order.fulfilment_status,
    fulfilmentType: order.fulfilment_type,
    currency: order.currency,
    subtotalPesewas: order.subtotal_pesewas,
    deliveryFeePesewas: order.delivery_fee_pesewas,
    totalPesewas: order.total_pesewas,
    dispatchWindow: order.fulfilment_type === 'in_stock' ? '24-48 hours' : '8-12 weeks',
    ...(order.payment_status === 'paid' ? {
      purchaserName: order.purchaser_name,
      deliveryAddress: receiptAddress(order.delivery_json),
      paidAt: order.payment_paid_at,
      whatsappReceiptUrl: buildWhatsAppReceipt(order, items),
      items: items.map((item) => ({
        productId: item.product_id, productName: item.product_name, productCategory: item.product_category, sizeEu: item.size_eu, colourName: item.colour_name,
        quantity: item.quantity, unitPricePesewas: item.unit_price_pesewas,
      })),
    } : {}),
  }
}

function receiptAddress(raw) {
  try {
    const delivery = JSON.parse(raw)
    return [delivery.address, delivery.city, delivery.region].filter(value => typeof value === 'string' && value.trim()).join(', ')
  } catch {
    return null
  }
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...extraHeaders } })
}
