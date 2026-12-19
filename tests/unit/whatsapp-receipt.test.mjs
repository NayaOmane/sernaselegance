import test from 'node:test'
import assert from 'node:assert/strict'
import { buildWhatsAppReceipt } from '../../functions/lib/whatsapp-receipt.js'

test('WhatsApp receipt uses stored delivery and item details', () => {
  const order = { id: 'order-123', paystack_reference: 'pay-123', total_pesewas: 10000, delivery_fee_pesewas: 0,
    delivery_json: JSON.stringify({ fullName: 'Ama Test', phone: '0241234567', whatsapp: '0541234567',
      address: 'AK-123-4567', city: 'Kumasi', region: 'Ashanti', notes: 'Call on arrival' }) }
  const url = new URL(buildWhatsAppReceipt(order, [
    { product_name: 'Jorts', product_category: 'Apparel', colour_name: 'Blue', size_eu: 8, quantity: 1 },
    { product_name: 'Pedro Bag', product_category: 'Bags', colour_name: 'Black', size_eu: 0, quantity: 2 },
  ]))
  assert.equal(url.origin, 'https://wa.me')
  assert.equal(url.pathname, '/233545308130')
  const text = url.searchParams.get('text')
  for (const value of ['order-123', 'pay-123', 'Ama Test', 'Kumasi', 'Ashanti', 'AK-123-4567', '0541234567', 'Call on arrival', 'Size 8', 'One Size', 'Qty 2', 'GHS 100.00']) assert.ok(text.includes(value))
  assert.equal(buildWhatsAppReceipt({ delivery_json: 'invalid' }, []), null)
})

