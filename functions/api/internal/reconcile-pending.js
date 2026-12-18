import { errorType, getRequestId, logEvent } from '../../lib/observability.js'
import { reconciliationOutcome } from '../../lib/pending-reconciliation.js'

const MAX_BODY_BYTES = 4096
const DEFAULT_MIN_AGE_HOURS = 24
const MAX_MIN_AGE_HOURS = 24 * 30
const DEFAULT_LIMIT = 25
const MAX_LIMIT = 50

export async function onRequestPost({ request, env, data }) {
  const requestId = getRequestId(data)
  if (!env.DB || !env.PAYSTACK_SECRET_KEY || !env.RECONCILIATION_TOKEN) {
    logEvent('error', 'reconciliation_unconfigured', { requestId })
    return json({ error: 'Reconciliation is not configured.' }, 503, requestId)
  }
  if (!tokenMatches(request.headers.get('authorization'), env.RECONCILIATION_TOKEN)) {
    logEvent('warn', 'reconciliation_unauthorized', { requestId })
    return json({ error: 'Unauthorized.' }, 401, requestId)
  }

  try {
    const options = await parseOptions(request)
    const candidates = await env.DB.prepare(
      "SELECT id, paystack_reference, total_pesewas, currency, EXISTS (SELECT 1 FROM inventory_reservations r WHERE r.order_id = orders.id AND r.status = 'reserved' AND r.expires_at <= datetime('now')) AS expired_reservation FROM orders WHERE payment_status = 'pending' AND paystack_reference IS NOT NULL AND ((? = 0 AND created_at <= datetime('now', ?)) OR EXISTS (SELECT 1 FROM inventory_reservations r WHERE r.order_id = orders.id AND r.status = 'reserved' AND r.expires_at <= datetime('now'))) ORDER BY created_at ASC LIMIT ?"
    ).bind(options.inventoryOnly ? 1 : 0, `-${options.minAgeHours} hours`, options.limit).all()

    const results = []
    for (const order of candidates.results || []) {
      const verification = await verifyPayment(order.paystack_reference, env.PAYSTACK_SECRET_KEY)
      const outcome = reconciliationOutcome(order, verification.payment, verification.available)
      let action = outcome
      if (outcome === 'verified_paid' && !options.dryRun) {
        const update = await env.DB.prepare(
          "UPDATE orders SET payment_status = 'paid', fulfilment_status = 'processing', payment_paid_at = datetime('now'), updated_at = datetime('now') WHERE id = ? AND payment_status = 'pending' AND paystack_reference = ? AND total_pesewas = ? AND currency = ?"
        ).bind(order.id, order.paystack_reference, order.total_pesewas, order.currency).run()
        action = update.meta?.changes === 1 ? 'marked_paid' : 'already_reconciled'
      }
      if (order.expired_reservation && verification.available &&
          ['failed', 'abandoned'].includes(verification.payment?.status) &&
          verification.payment?.reference === order.paystack_reference &&
          verification.payment?.metadata?.order_ref === order.id &&
          verification.payment?.amount === order.total_pesewas &&
          verification.payment?.currency === order.currency) {
        action = 'release_eligible'
        if (!options.dryRun) {
          const update = await env.DB.prepare(
            "UPDATE orders SET payment_status = 'failed', fulfilment_status = 'cancelled', updated_at = datetime('now') WHERE id = ? AND payment_status = 'pending' AND paystack_reference = ? AND EXISTS (SELECT 1 FROM inventory_reservations WHERE order_id = orders.id AND status = 'reserved' AND expires_at <= datetime('now'))"
          ).bind(order.id, order.paystack_reference).run()
          action = update.meta?.changes === 1 ? 'released' : 'already_reconciled'
        }
      }
      if (outcome === 'review_required_mismatch') {
        logEvent('error', 'reconciliation_payment_mismatch', { requestId, orderId: order.id, reference: order.paystack_reference })
      }
      results.push({ orderId: order.id, reference: order.paystack_reference, outcome, action })
    }

    logEvent('info', 'reconciliation_completed', { requestId, dryRun: options.dryRun, candidateCount: results.length })
    return json({ dryRun: options.dryRun, minAgeHours: options.minAgeHours, results }, 200, requestId)
  } catch (error) {
    logEvent('error', 'reconciliation_failed', { requestId, errorType: errorType(error) })
    return json({ error: 'Reconciliation is temporarily unavailable.' }, 503, requestId)
  }
}

async function verifyPayment(reference, secret) {
  try {
    const response = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(reference), {
      headers: { Authorization: 'Bearer ' + secret },
    })
    const body = await response.json().catch(() => null)
    return { available: response.ok, payment: body?.data || null }
  } catch {
    return { available: false, payment: null }
  }
}

async function parseOptions(request) {
  const length = Number(request.headers.get('content-length'))
  if (Number.isFinite(length) && length > MAX_BODY_BYTES) throw new Error('Request body is too large.')
  const body = await request.text()
  if (new TextEncoder().encode(body).byteLength > MAX_BODY_BYTES) throw new Error('Request body is too large.')
  const value = body ? JSON.parse(body) : {}
  const minAgeHours = Number(value.minAgeHours ?? DEFAULT_MIN_AGE_HOURS)
  const limit = Number(value.limit ?? DEFAULT_LIMIT)
  if (!Number.isInteger(minAgeHours) || minAgeHours < 1 || minAgeHours > MAX_MIN_AGE_HOURS) throw new Error('Invalid minimum age.')
  if (!Number.isInteger(limit) || limit < 1 || limit > MAX_LIMIT) throw new Error('Invalid limit.')
  return { dryRun: value.dryRun !== false, inventoryOnly: value.inventoryOnly === true, minAgeHours, limit }
}

function tokenMatches(header, expectedToken) {
  const candidate = String(header || '').replace(/^Bearer\s+/i, '')
  const expected = String(expectedToken || '')
  if (!candidate || candidate.length !== expected.length) return false
  let mismatch = 0
  for (let index = 0; index < expected.length; index += 1) mismatch |= candidate.charCodeAt(index) ^ expected.charCodeAt(index)
  return mismatch === 0
}

function json(data, status, requestId) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Request-ID': requestId },
  })
}
