import test from 'node:test'
import assert from 'node:assert/strict'
import { reconcileInventory } from '../../workers/inventory-reconciliation/index.js'

test('scheduled reconciliation only requests expired inventory reservations', async () => {
  const result = await reconcileInventory({ RECONCILIATION_TOKEN: 'test-token' }, async (url, options) => {
    assert.equal(url, 'https://shopsernas.com/api/internal/reconcile-inventory')
    assert.equal(options.headers.Authorization, 'Bearer test-token')
    assert.deepEqual(JSON.parse(options.body), { dryRun: false, inventoryOnly: true, limit: 10 })
    assert.equal(options.redirect, 'manual')
    return Response.json({ dryRun: false, results: [{ action: 'released' }] })
  })
  assert.deepEqual(result, { checked: 1, actions: { released: 1 } })
})

test('scheduled reconciliation fails closed without a token or on HTTP errors', async () => {
  await assert.rejects(() => reconcileInventory({}, () => { throw new Error('unexpected fetch') }), /token is missing/)
  await assert.rejects(() => reconcileInventory({ RECONCILIATION_TOKEN: 'test-token' },
    async () => new Response('', { status: 503 })), /HTTP 503/)
})
