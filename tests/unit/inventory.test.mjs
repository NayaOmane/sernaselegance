import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'
import { inventoryCheckoutEnabled, inventoryScope, planInventoryCheckout } from '../../functions/lib/inventory-checkout.js'

test('inventory planning aggregates duplicate variants and preserves explicit preorders', async () => {
  const db = {
    prepare: () => ({ bind: () => ({}) }),
    batch: async () => [{ results: [{ on_hand: 5, reserved: 2 }] }],
  }
  const base = { productId: 'aurelius', colourName: 'Obsidian', sizeEu: 39, quantity: 2, fulfilmentType: 'in_stock' }
  const result = await planInventoryCheckout(db, { items: [base, { ...base }, { ...base, fulfilmentType: 'preorder' }] })
  assert.deepEqual(result.order.items.map((item) => item.fulfilmentType), ['preorder', 'preorder', 'preorder'])
  assert.equal(result.reservations.length, 0)
  assert.equal(inventoryCheckoutEnabled({}), false)
  assert.equal(inventoryCheckoutEnabled({ INVENTORY_CHECKOUT_ENABLED: 'true' }), true)
})

test('scoped inventory only reserves the selected variant', async () => {
  const scope = inventoryScope('aurelius:obsidian:39')
  assert.throws(() => inventoryScope(''), /scope/)
  assert.equal(inventoryScope('all'), null)
  const db = { prepare: () => ({ bind: () => ({}) }), batch: async () => [{ results: [{ on_hand: 5, reserved: 0 }] }] }
  const item = { productId: 'aurelius', colourName: 'Obsidian', sizeEu: 39, quantity: 1, fulfilmentType: 'in_stock' }
  const result = await planInventoryCheckout(db, { items: [item, { ...item, sizeEu: 40 }] }, scope)
  assert.equal(result.reservations.length, 1)
  assert.equal(result.reservations[0].size, 39)
  assert.equal(result.order.items[1].fulfilmentType, 'in_stock')
})

let DatabaseSync
try { ({ DatabaseSync } = await import('node:sqlite')) } catch { /* Optional on older Node versions. */ }
test('reservation triggers prevent overselling and finalize or release exactly once', { skip: !DatabaseSync }, () => {
  const db = new DatabaseSync(':memory:')
  for (const file of ['0001_initial_commerce.sql', '0002_add_receipt_access.sql', '0003_add_checkout_idempotency.sql',
    '0004_add_payment_webhook_events.sql', '0005_add_inventory.sql', '0006_add_inventory_revision.sql',
    '0007_inventory_reservation_lifecycle.sql']) {
    db.exec(readFileSync(new URL('../../migrations/' + file, import.meta.url), 'utf8'))
  }
  db.exec(`INSERT INTO inventory_variants (product_id, colour_key, colour_name, size_eu, on_hand)
    VALUES ('aurelius', 'obsidian', 'Obsidian', 39, 5);
    INSERT INTO orders (id, fulfilment_type, purchaser_name, purchaser_email, purchaser_phone,
      purchaser_whatsapp, delivery_json, subtotal_pesewas, delivery_fee_pesewas, total_pesewas)
    VALUES ('a', 'in_stock', 'A', 'a@example.com', '1', '1', '{}', 1, 0, 1),
      ('b', 'in_stock', 'B', 'b@example.com', '1', '1', '{}', 1, 0, 1);
    INSERT INTO inventory_reservations (order_id, product_id, colour_key, size_eu, quantity, expires_at)
    VALUES ('a', 'aurelius', 'obsidian', 39, 4, datetime('now'));`)
  assert.throws(() => db.exec(`INSERT INTO inventory_reservations (order_id, product_id, colour_key, size_eu, quantity, expires_at)
    VALUES ('b', 'aurelius', 'obsidian', 39, 2, datetime('now'))`), /inventory_unavailable/)
  db.exec("UPDATE orders SET payment_status = 'paid' WHERE id = 'a'; UPDATE orders SET payment_status = 'paid' WHERE id = 'a';")
  assert.deepEqual({ ...db.prepare('SELECT on_hand, reserved FROM inventory_variants').get() }, { on_hand: 1, reserved: 0 })
  assert.equal(db.prepare("SELECT count(*) AS n FROM inventory_movements WHERE reason = 'sale'").get().n, 1)
  db.exec(`INSERT INTO inventory_reservations (order_id, product_id, colour_key, size_eu, quantity, expires_at)
    VALUES ('b', 'aurelius', 'obsidian', 39, 1, datetime('now'));
    UPDATE orders SET payment_status = 'failed' WHERE id = 'b';`)
  assert.deepEqual({ ...db.prepare('SELECT on_hand, reserved FROM inventory_variants').get() }, { on_hand: 1, reserved: 0 })
  db.exec("UPDATE orders SET payment_status = 'paid', fulfilment_status = 'processing' WHERE id = 'b'")
  assert.equal(db.prepare("SELECT fulfilment_status FROM orders WHERE id = 'b'").get().fulfilment_status, 'return_in_review')
  db.close()
})
