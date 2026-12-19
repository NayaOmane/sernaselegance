import { sizeLabel } from './product-sizing.js'

// Paystack displays custom_fields on the transaction detail page.
export function buildPaystackMetadata({ orderId, delivery, order }) {
  const field = (display_name, variable_name, value) => ({ display_name, variable_name, value: String(value) })
  const itemSummary = order.items.map((item) =>
    `${item.productName} | ${item.colourName} | ${sizeLabel(item.productCategory, item.sizeEu)} | Qty ${item.quantity} | ${item.fulfilmentType === 'preorder' ? 'Pre-order' : 'In stock'}`
  ).join('\n')
  return {
    order_ref: orderId,
    fulfilment_type: order.fulfilmentType,
    dispatch_window: order.dispatchWindow,
    custom_fields: [
      field('Order ID', 'order_id', orderId),
      field('Recipient name', 'recipient_name', delivery.fullName),
      field('Phone', 'delivery_phone', delivery.phone),
      field('WhatsApp', 'delivery_whatsapp', delivery.whatsapp),
      field('Region', 'delivery_region', delivery.region),
      field('City or town', 'delivery_city', delivery.city),
      field('Delivery address', 'delivery_address', delivery.address),
      ...(delivery.notes ? [field('Delivery notes', 'delivery_notes', delivery.notes)] : []),
      field('Order items', 'order_items', itemSummary),
      field('Fulfilment type', 'fulfilment_type', order.fulfilmentType),
      field('Estimated fulfilment', 'fulfilment_window', order.dispatchWindow),
    ],
  }
}

