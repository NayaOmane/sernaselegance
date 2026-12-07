export function matchesVerifiedPayment(order, payment) {
  const orderId = String(payment?.metadata?.order_ref || '')
  const reference = String(payment?.reference || '')
  const amount = Number(payment?.amount)
  const currency = String(payment?.currency || '')

  return payment?.status === 'success'
    && isUuid(orderId)
    && order?.id === orderId
    && Boolean(reference)
    && order?.paystack_reference === reference
    && Number.isInteger(amount)
    && order?.total_pesewas === amount
    && order?.currency === currency
}

export function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(value || ''))
}

export function classifySignedWebhookEvent(event, order) {
  const eventType = String(event?.event || '')
  const payment = event?.data
  const reference = String(payment?.reference || '').trim() || null
  const orderId = String(payment?.metadata?.order_ref || '').trim() || null

  if (eventType !== 'charge.success') return { eventType, reference, orderId, outcome: 'ignored', payment }
  if (!isUuid(orderId) || !reference) return { eventType, reference, orderId, outcome: 'invalid_payload', payment }
  if (!matchesVerifiedPayment(order, payment)) return { eventType, reference, orderId, outcome: 'rejected', payment }
  return { eventType, reference, orderId, outcome: 'accepted', payment }
}
