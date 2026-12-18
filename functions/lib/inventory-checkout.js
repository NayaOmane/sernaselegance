export function inventoryCheckoutEnabled(env) {
  return env.INVENTORY_CHECKOUT_ENABLED === 'true'
}

function variantKey(item) {
  return JSON.stringify([item.productId, item.colourName.trim().toLowerCase(), item.sizeEu])
}

// A whole variant is preordered when the requested quantity exceeds availability.
// Explicit Sanity preorders remain preorders even when physical stock exists.
export async function planInventoryCheckout(db, order) {
  const requested = new Map()
  for (const item of order.items) {
    if (item.fulfilmentType !== 'in_stock') continue
    const key = variantKey(item)
    const entry = requested.get(key) || { productId: item.productId, colourKey: item.colourName.trim().toLowerCase(), size: item.sizeEu, quantity: 0 }
    entry.quantity += item.quantity
    requested.set(key, entry)
  }
  const entries = [...requested.entries()]
  const rows = entries.length ? await db.batch(entries.map(([, entry]) => db.prepare(
    'SELECT on_hand, reserved FROM inventory_variants WHERE product_id = ? AND colour_key = ? AND size_eu = ?'
  ).bind(entry.productId, entry.colourKey, entry.size))) : []
  const available = new Set(entries.filter(([, entry], index) => {
    const row = rows[index].results?.[0]
    return row && row.on_hand - row.reserved >= entry.quantity
  }).map(([key]) => key))
  const items = order.items.map((item) => item.fulfilmentType === 'in_stock' && !available.has(variantKey(item))
    ? { ...item, fulfilmentType: 'preorder', dispatchWindow: '8-12 weeks' } : item)
  const hasStock = items.some((item) => item.fulfilmentType === 'in_stock')
  const hasPreorder = items.some((item) => item.fulfilmentType === 'preorder')
  const reservations = entries.filter(([key]) => available.has(key)).map(([, entry]) => entry)
  return {
    order: { ...order, items, fulfilmentType: hasStock && hasPreorder ? 'mixed' : hasPreorder ? 'preorder' : 'in_stock',
      dispatchWindow: hasPreorder ? '8-12 weeks' : '24-48 hours' },
    reservations,
    fulfilmentKey: JSON.stringify(items.map((item) => [item.productId, item.colourName, item.sizeEu, item.quantity, item.fulfilmentType])),
  }
}

export function reservationStatements(db, orderId, reservations) {
  return reservations.map((entry) => db.prepare(
    "INSERT INTO inventory_reservations (order_id, product_id, colour_key, size_eu, quantity, expires_at) VALUES (?, ?, ?, ?, ?, datetime('now', '+30 minutes'))"
  ).bind(orderId, entry.productId, entry.colourKey, entry.size, entry.quantity))
}
