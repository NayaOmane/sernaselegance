import test from 'node:test'
import assert from 'node:assert/strict'
import { buildPaystackMetadata } from '../../functions/lib/paystack-metadata.js'
import { matchesVerifiedPayment } from '../../functions/lib/payment-verification.js'

const orderId = '123e4567-e89b-42d3-a456-426614174000'
const delivery = { fullName: 'Ama Test', email: 'ama@example.com', phone: '0241234567', whatsapp: '0541234567', region: 'Ashanti', city: 'Kumasi', address: 'AK-123-4567', notes: 'Call on arrival' }
const order = { fulfilmentType: 'mixed', dispatchWindow: '8-12 weeks', items: [
  { productName: 'Jorts', productCategory: 'Apparel', colourName: 'Blue', sizeEu: 8, quantity: 2, fulfilmentType: 'in_stock' },
  { productName: 'Pedro Bag', productCategory: 'Bags', colourName: 'Black', sizeEu: 0, quantity: 1, fulfilmentType: 'preorder' },
] }

test('Paystack metadata includes dashboard delivery fields and order lines', () => {
  const metadata = buildPaystackMetadata({ orderId, delivery, order })
  const fields = Object.fromEntries(metadata.custom_fields.map(field => [field.variable_name, field.value]))
  assert.equal(metadata.order_ref, orderId)
  assert.equal(fields.recipient_name, delivery.fullName)
  assert.equal(fields.delivery_phone, delivery.phone)
  assert.equal(fields.delivery_whatsapp, delivery.whatsapp)
  assert.equal(fields.delivery_region, delivery.region)
  assert.equal(fields.delivery_city, delivery.city)
  assert.equal(fields.delivery_address, delivery.address)
  assert.equal(fields.delivery_notes, delivery.notes)
  assert.match(fields.order_items, /Jorts \| Blue \| Size 8 \| Qty 2 \| In stock/)
  assert.match(fields.order_items, /Pedro Bag \| Black \| One Size \| Qty 1 \| Pre-order/)
  assert.ok(metadata.custom_fields.every(field => typeof field.value === 'string'))
  assert.equal(matchesVerifiedPayment({ id: orderId, paystack_reference: 'ref', total_pesewas: 100, currency: 'GHS' },
    { status: 'success', reference: 'ref', amount: 100, currency: 'GHS', metadata }), true)
})

test('omits empty notes', () => {
  const metadata = buildPaystackMetadata({ orderId, delivery: { ...delivery, notes: '' }, order })
  assert.equal(metadata.custom_fields.some(field => field.variable_name === 'delivery_notes'), false)
})

