import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { productSizes, variantSizes, sizeLabel } from '../../functions/lib/product-sizing.js'
import { resolveVariant } from '../../functions/lib/catalog.js'
import { inventoryScope } from '../../functions/lib/inventory-checkout.js'

test('sizes follow the published product and reject unrelated sizes', () => {
  const bag = { id: 'tote', name: 'Tote', category: 'Bags', unitPricePesewas: 9900,
    colors: [{ name: 'Black', availability: 'in_stock' }] }
  const jeans = { ...bag, id: 'jeans', category: 'Apparel', sizes: [8, 10, 18] }
  const heels = { ...bag, id: 'heel', category: 'Heels', sizes: [39, 40] }
  assert.deepEqual(productSizes(bag), [0])
  assert.equal(sizeLabel('Bags', 0), 'One Size')
  assert.equal(sizeLabel('Apparel', 10), 'Size 10')
  assert.equal(resolveVariant({ productId: 'tote', size: 0, colour: 'Black', quantity: 1 }, [bag]).sizeEu, 0)
  assert.equal(resolveVariant({ productId: 'jeans', size: 10, colour: 'Black', quantity: 1 }, [jeans]).sizeEu, 10)
  assert.throws(() => resolveVariant({ productId: 'heel', size: 41, colour: 'Black', quantity: 1 }, [heels]))
  assert.throws(() => resolveVariant({ productId: 'tote', size: null, colour: 'Black', quantity: 1 }, [bag]))
  const flats = { ...heels, id: 'giselle', category: 'Shoes', sizes: [39,40,41], colors: [
    { name: 'Wine', availability: 'in_stock', sizes: [39] },
    { name: 'Black', availability: 'in_stock', sizes: [40,41] },
    { name: 'Orange', availability: 'in_stock', sizes: [40] },
  ] }
  assert.deepEqual(variantSizes(flats, 'Black'), [40,41])
  assert.throws(() => resolveVariant({ productId: 'giselle', size: 41, colour: 'Wine', quantity: 1 }, [flats]))
  assert.deepEqual([...inventoryScope('tote:black:0,jeans:blue:10')], ['tote:black:0', 'jeans:blue:10'])
  assert.deepEqual(productSizes({ category: 'Chunky Loafers' }), [37,38,39,40,41,42,43,44,45])
  assert.deepEqual(productSizes({ category: 'Chunky Loafers', sizes: [35,37,40] }), [35,37,40])
  assert.deepEqual([...inventoryScope('valleria:black:35')], ['valleria:black:35'])
})

test('size migration preserves orders, stock, reservations and payment transitions', () => {
  const db = new DatabaseSync(':memory:')
  try {
    db.exec('PRAGMA foreign_keys = ON')
    for (const file of ['0001_initial_commerce.sql', '0002_add_receipt_access.sql', '0003_add_checkout_idempotency.sql',
      '0004_add_payment_webhook_events.sql', '0005_add_inventory.sql', '0006_add_inventory_revision.sql',
      '0007_inventory_reservation_lifecycle.sql', '0008_add_operations_alerts.sql']) {
      db.exec(readFileSync(new URL('../../migrations/' + file, import.meta.url), 'utf8'))
    }
    db.exec(`INSERT INTO orders (id, fulfilment_type, purchaser_name, purchaser_email, purchaser_phone, purchaser_whatsapp, delivery_json, subtotal_pesewas, delivery_fee_pesewas, total_pesewas)
      VALUES ('order1', 'in_stock', 'Test', 'test@example.com', '1', '1', '{}', 100, 0, 100);
      INSERT INTO order_items VALUES ('item1','order1','shoe','Shoe','Chunky Loafers',39,'Black',1,100,'in_stock','24-48 hours');
      INSERT INTO inventory_variants (product_id,colour_key,colour_name,size_eu,on_hand) VALUES ('shoe','black','Black',39,5);
      INSERT INTO inventory_reservations (order_id,product_id,colour_key,size_eu,quantity,expires_at) VALUES ('order1','shoe','black',39,1,'2099-01-01');`)
    db.exec(readFileSync(new URL('../../migrations/0009_expand_product_sizes.sql', import.meta.url), 'utf8'))
    assert.equal(db.prepare('SELECT reserved FROM inventory_variants WHERE product_id = ?').get('shoe').reserved, 1)
    assert.equal(db.prepare('SELECT size_eu FROM order_items WHERE id = ?').get('item1').size_eu, 39)
    db.exec("UPDATE orders SET payment_status = 'paid' WHERE id = 'order1'")
    assert.equal(db.prepare('SELECT on_hand FROM inventory_variants WHERE product_id = ?').get('shoe').on_hand, 4)
    assert.equal(db.prepare('SELECT status FROM inventory_reservations').get().status, 'sold')
    assert.equal(db.prepare('SELECT quantity_delta FROM inventory_movements').get().quantity_delta, -1)
    db.exec("INSERT INTO inventory_variants (product_id,colour_key,colour_name,size_eu,on_hand) VALUES ('bag','black','Black',0,5), ('jeans','blue','Blue',10,5)")
    db.exec(readFileSync(new URL('../../migrations/0010_expand_footwear_sizes.sql', import.meta.url), 'utf8'))
    db.exec("INSERT INTO inventory_variants (product_id,colour_key,colour_name,size_eu,on_hand) VALUES ('valleria','black','Black',35,1)")
    assert.equal(db.prepare('SELECT on_hand FROM inventory_variants WHERE product_id = ?').get('shoe').on_hand, 4)
    assert.equal(db.prepare('SELECT quantity_delta FROM inventory_movements').get().quantity_delta, -1)
    assert.throws(() => db.exec("INSERT INTO inventory_variants (product_id,colour_key,colour_name,size_eu,on_hand) VALUES ('invalid','black','Black',34,1)"))
    assert.equal(db.prepare('PRAGMA foreign_key_check').all().length, 0)
  } finally { db.close() }
})
