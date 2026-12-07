import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveOrderItems } from '../../functions/lib/catalog.js'
import { validateDelivery } from '../../functions/lib/delivery.js'
import { hashReceiptToken, receiptTokenMatches } from '../../functions/lib/receipt-access.js'
import { classifySignedWebhookEvent, matchesVerifiedPayment } from '../../functions/lib/payment-verification.js'
import { bodyTextIsTooLarge, declaredBodyIsTooLarge } from '../../functions/lib/request-size.js'
import { applySecurityHeaders } from '../../functions/lib/security-headers.js'
import { errorType, getRequestId } from '../../functions/lib/observability.js'
import { reconciliationOutcome } from '../../functions/lib/pending-reconciliation.js'

const ORDER_ID = 'a6ffb92e-1c4a-4d80-8942-8920fec6ed1d'

test('catalog pricing is resolved from trusted server product data', () => {
  const order = resolveOrderItems([{ productId: 'aurelius', size: 37, colour: 'Obsidian', quantity: 2 }])
  assert.equal(order.subtotalPesewas, 80000)
  assert.equal(order.fulfilmentType, 'in_stock')
  assert.equal(order.items[0].unitPricePesewas, 40000)
})

test('catalog rejects invalid quantities and unavailable variants', () => {
  assert.throws(() => resolveOrderItems([{ productId: 'aurelius', size: 37, colour: 'Obsidian', quantity: 21 }]), /valid quantity/)
  assert.throws(() => resolveOrderItems([{ productId: 'aurelius', size: 37, colour: 'Not a colour', quantity: 1 }]), /available colour/)
})

test('delivery data is normalized and invalid phone numbers are rejected', () => {
  const delivery = validateDelivery({
    fullName: '  Preview Customer ', phone: '0241234567', whatsapp: '0241234567', email: ' CUSTOMER@EXAMPLE.COM ',
    region: 'Greater Accra', city: 'Accra', address: 'GH-000-0000', notes: '',
  })
  assert.equal(delivery.email, 'customer@example.com')
  assert.throws(() => validateDelivery({ ...delivery, phone: '123' }), /valid Ghana mobile number/)
})

test('receipt tokens only authorize the matching stored hash', async () => {
  const token = 'c4d1e56b3aa761923e9b68bdbb8091fbe1b8500aae2bdfe740fe7cfcdc6de308'
  const hash = await hashReceiptToken(token)
  assert.equal(await receiptTokenMatches(token, hash), true)
  assert.equal(await receiptTokenMatches(token.replace(/.$/, '0'), hash), false)
})

test('verified payments must match order ID, status, reference, amount, and currency', () => {
  const order = { id: ORDER_ID, paystack_reference: 'test-reference', total_pesewas: 42500, currency: 'GHS' }
  const payment = { status: 'success', reference: 'test-reference', amount: 42500, currency: 'GHS', metadata: { order_ref: ORDER_ID } }
  assert.equal(matchesVerifiedPayment(order, payment), true)
  assert.equal(matchesVerifiedPayment(order, { ...payment, amount: 1 }), false)
  assert.equal(matchesVerifiedPayment(order, { ...payment, status: 'failed' }), false)
  assert.equal(matchesVerifiedPayment(order, { ...payment, reference: 'other-reference' }), false)
})

test('signed webhook events are classified before any order update', () => {
  const order = { id: ORDER_ID, paystack_reference: 'test-reference', total_pesewas: 42500, currency: 'GHS' }
  const payment = { status: 'success', reference: 'test-reference', amount: 42500, currency: 'GHS', metadata: { order_ref: ORDER_ID } }
  assert.equal(classifySignedWebhookEvent({ event: 'charge.success', data: payment }, order).outcome, 'accepted')
  assert.equal(classifySignedWebhookEvent({ event: 'charge.success', data: { ...payment, amount: 1 } }, order).outcome, 'rejected')
  assert.equal(classifySignedWebhookEvent({ event: 'customeridentification.success', data: payment }, order).outcome, 'ignored')
  assert.equal(classifySignedWebhookEvent({ event: 'charge.success', data: { ...payment, metadata: {} } }, order).outcome, 'invalid_payload')
})

test('webhook request bodies are limited by declared and actual byte size', () => {
  const maxBytes = 32
  assert.equal(declaredBodyIsTooLarge(new Request('https://example.test', { headers: { 'content-length': '33' } }), maxBytes), true)
  assert.equal(declaredBodyIsTooLarge(new Request('https://example.test', { headers: { 'content-length': '32' } }), maxBytes), false)
  assert.equal(bodyTextIsTooLarge('a'.repeat(32), maxBytes), false)
  assert.equal(bodyTextIsTooLarge('€'.repeat(11), maxBytes), true)
})

test('security policy permits the hosted font files used by the storefront', () => {
  const headers = new Headers()
  applySecurityHeaders(headers)
  assert.match(headers.get('Content-Security-Policy'), /font-src 'self' https:\/\/fonts\.gstatic\.com/)
})

test('observability uses request IDs and error types without error messages', () => {
  const requestId = 'a6ffb92e-1c4a-4d80-8942-8920fec6ed1d'
  assert.equal(getRequestId({ requestId }), requestId)
  assert.match(getRequestId({ requestId: 'untrusted-value' }), /^[0-9a-f-]{36}$/i)
  assert.equal(errorType(new Error('customer@example.com must not be logged')), 'Error')
})

test('pending reconciliation only permits an independently verified payment to be marked paid', () => {
  const order = { id: ORDER_ID, paystack_reference: 'test-reference', total_pesewas: 42500, currency: 'GHS' }
  const verifiedPayment = { status: 'success', reference: 'test-reference', amount: 42500, currency: 'GHS', metadata: { order_ref: ORDER_ID } }
  assert.equal(reconciliationOutcome(order, verifiedPayment, true), 'verified_paid')
  assert.equal(reconciliationOutcome(order, { ...verifiedPayment, amount: 1 }, true), 'review_required_mismatch')
  assert.equal(reconciliationOutcome(order, { ...verifiedPayment, status: 'failed' }, true), 'review_required_failed')
  assert.equal(reconciliationOutcome(order, null, false), 'verification_unavailable')
})
