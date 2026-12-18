import test from 'node:test'
import assert from 'node:assert/strict'

test('checkout and payment functions load', async () => {
  for (const path of ['../../functions/api/checkout.js', '../../functions/api/webhook.js',
    '../../functions/api/internal/reconcile-pending.js']) {
    const route = await import(path)
    assert.equal(typeof route.onRequestPost, 'function')
  }
})
