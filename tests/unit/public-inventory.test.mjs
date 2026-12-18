import test from 'node:test'
import assert from 'node:assert/strict'
import { publicInventory } from '../../functions/api/inventory-availability.js'
import { inventoryScope } from '../../functions/lib/inventory-checkout.js'

test('public inventory exposes available quantities for scoped variants only', () => {
  const rows = [{ colour_key: 'obsidian', size_eu: 39, on_hand: 5, reserved: 2 },
    { colour_key: 'obsidian', size_eu: 40, on_hand: 8, reserved: 0 }]
  assert.deepEqual(publicInventory('aurelius', inventoryScope('aurelius:obsidian:39,aurelius:obsidian:38'), rows), {
    enabled: true, all: false, variants: [{ colour: 'obsidian', size: 39, available: 3 }, { colour: 'obsidian', size: 38, available: 0 }],
  })
  assert.equal(publicInventory('aurelius', null, rows).all, true)
})
