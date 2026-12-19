import { sizeLabel } from './product-sizing.js'

const SERNAS_WHATSAPP = '233545308130'

// Only call with a paid order retrieved through the receipt-protected endpoint.
export function buildWhatsAppReceipt(order, items) {
  let delivery
  try { delivery = JSON.parse(order.delivery_json) } catch { return null }
  if (!delivery || typeof delivery !== 'object' || !delivery.fullName || !delivery.address) return null
  const lines = [
    'Hello Sernas, here is my paid order receipt.',
    '',
    'Order ID: ' + order.id,
    'Payment reference: ' + (order.paystack_reference || order.id),
    'Customer: ' + delivery.fullName,
    'Phone: ' + (delivery.phone || ''),
    ...(delivery.whatsapp && delivery.whatsapp !== delivery.phone ? ['WhatsApp: ' + delivery.whatsapp] : []),
    'Delivery: ' + [delivery.address, delivery.city, delivery.region].filter(Boolean).join(', '),
    ...(delivery.notes ? ['Delivery notes: ' + delivery.notes] : []),
    '',
    'Items:',
    ...items.map(item => item.product_name + ' · ' + item.colour_name + ' · ' +
      sizeLabel(item.product_category, item.size_eu) + ' · Qty ' + item.quantity),
    '',
    'Paid online: GHS ' + (order.total_pesewas / 100).toFixed(2),
    ...(order.delivery_fee_pesewas === 0 ? ['Courier delivery fee payable upon delivery.'] : []),
  ]
  return 'https://wa.me/' + SERNAS_WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n'))
}

