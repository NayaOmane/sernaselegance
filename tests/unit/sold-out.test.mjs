import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveVariant } from '../../functions/lib/catalog.js'

test('sold-out products cannot be checked out', () => {
  const catalog = [{ id: 'sold-test', name: 'Sold test', category: 'Bags', unitPricePesewas: 100,
    isSoldOut: true, colors: [{ name: 'Black', availability: 'in_stock' }] }]
  assert.throws(() => resolveVariant({ productId: 'sold-test', size: 0, colour: 'Black', quantity: 1 }, catalog), /no longer available/)
})
