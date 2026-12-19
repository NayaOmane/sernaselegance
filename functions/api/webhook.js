import { classifySignedWebhookEvent, isUuid } from '../lib/payment-verification.js'
import { bodyTextIsTooLarge, declaredBodyIsTooLarge } from '../lib/request-size.js'
import { errorType, getRequestId, logEvent } from '../lib/observability.js'
import { recordPaymentAlert } from '../lib/operations-alerts.js'

const MAX_WEBHOOK_BODY_BYTES = 32 * 1024

export async function onRequestPost({ request, env, data }) {
  const requestId = getRequestId(data)
  if (!env.DB || !env.PAYSTACK_SECRET_KEY) return text('Webhook is not configured.', 503, requestId)
  if (declaredBodyIsTooLarge(request, MAX_WEBHOOK_BODY_BYTES)) return text('Payload too large', 413, requestId)

  const rawBody = await request.text()
  if (bodyTextIsTooLarge(rawBody, MAX_WEBHOOK_BODY_BYTES)) return text('Payload too large', 413, requestId)
  const signature = request.headers.get('x-paystack-signature') || ''
  if (!await verifySignature(rawBody, signature, env.PAYSTACK_SECRET_KEY)) {
    logEvent('warn', 'webhook_invalid_signature', { requestId })
    return text('Invalid signature', 401, requestId)
  }

  let event
  try { event = JSON.parse(rawBody) } catch { return text('Invalid JSON', 400, requestId) }

  const payment = event.data
  const orderId = String(payment?.metadata?.order_ref || '')
  let order
  let classified
  let inserted
  try {
    order = isUuid(orderId)
      ? await env.DB.prepare('SELECT id, payment_status, paystack_reference, total_pesewas, currency FROM orders WHERE id = ?').bind(orderId).first()
      : null
    classified = classifySignedWebhookEvent(event, order)
    inserted = await recordWebhookEvent(env.DB, classified)
  } catch (error) {
    logEvent('error', 'webhook_processing_failed', { requestId, orderId: isUuid(orderId) ? orderId : null, errorType: errorType(error) })
    await recordPaymentAlert(env.DB, 'webhook_processing_failed')
    return text('Temporary webhook failure', 500, requestId)
  }
  if (!inserted) {
    logEvent('info', 'webhook_duplicate', { requestId, eventType: classified.eventType, orderId: classified.orderId, reference: classified.reference })
    // Retry the guarded payment update if a previous delivery failed after logging.
    if (classified.outcome !== 'accepted') return text('OK', 200, requestId)
  }

  if (classified.outcome !== 'accepted') {
    logEvent(classified.outcome === 'rejected' ? 'error' : 'warn', 'webhook_not_accepted', { requestId, eventType: classified.eventType, outcome: classified.outcome, orderId: classified.orderId, reference: classified.reference })
    if (classified.outcome === 'rejected') await recordPaymentAlert(env.DB, 'webhook_payment_rejected')
    return text('OK', 200, requestId)
  }

  try {
    await env.DB.prepare(
      "UPDATE orders SET payment_status = 'paid', fulfilment_status = 'processing', payment_paid_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND payment_status IN ('pending', 'failed') AND paystack_reference = ? AND total_pesewas = ? AND currency = ?"
    ).bind(order.id, classified.payment.reference, classified.payment.amount, classified.payment.currency).run()
  } catch (error) {
    logEvent('error', 'webhook_payment_update_failed', { requestId, orderId: classified.orderId, reference: classified.reference, errorType: errorType(error) })
    await recordPaymentAlert(env.DB, 'webhook_payment_update_failed')
    return text('Temporary webhook failure', 500, requestId)
  }

  logEvent('info', 'webhook_payment_accepted', { requestId, orderId: classified.orderId, reference: classified.reference })
  return text('OK', 200, requestId)
}

function text(body, status, requestId) {
  return new Response(body, { status, headers: { 'X-Request-ID': requestId } })
}

async function recordWebhookEvent(db, event) {
  const result = await db.prepare(
    'INSERT OR IGNORE INTO payment_webhook_events (id, event_type, provider_reference, order_id, verification_outcome) VALUES (?, ?, ?, ?, ?)'
  ).bind(crypto.randomUUID(), event.eventType || 'unknown', event.reference, event.orderId, event.outcome).run()
  return result.meta?.changes === 1
}

async function verifySignature(rawBody, signatureHex, secret) {
  if (!signatureHex || !secret) return false
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-512' }, false, ['sign'])
  const mac = await crypto.subtle.sign('HMAC', key, encoder.encode(rawBody))
  const expected = [...new Uint8Array(mac)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
  if (expected.length !== signatureHex.length) return false
  let mismatch = 0
  for (let index = 0; index < expected.length; index += 1) mismatch |= expected.charCodeAt(index) ^ signatureHex.charCodeAt(index)
  return mismatch === 0
}
