import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { recordPaymentAlert } from '../../functions/lib/operations-alerts.js'
import { checkStorefrontHealth, processOperationsAlerts } from '../../workers/inventory-reconciliation/monitor.js'

function testDatabase() {
  const sqlite = new DatabaseSync(':memory:')
  sqlite.exec(readFileSync(new URL('../../migrations/0008_add_operations_alerts.sql', import.meta.url), 'utf8'))
  return {
    prepare(sql) {
      let args = []
      const statement = {
        bind(...values) { args = values; return statement },
        async run() { return sqlite.prepare(sql).run(...args) },
        async first() { return sqlite.prepare(sql).get(...args) || null },
      }
      return statement
    },
    close() { sqlite.close() },
  }
}

test('health requires both a successful response and an ok status', async () => {
  assert.equal(await checkStorefrontHealth(async () => Response.json({ status: 'ok' })), true)
  assert.equal(await checkStorefrontHealth(async () => Response.json({ status: 'unavailable' }, { status: 503 })), false)
  assert.equal(await checkStorefrontHealth(async () => { throw new Error('offline') }), false)
})

test('alerts are delayed, deduplicated, retried, and reset on recovery', async () => {
  const DB = testDatabase()
  const sent = []
  const env = { DB, ALERT_TO: 'developer@example.com', ALERT_FROM: 'alerts@example.com',
    ALERT_EMAIL: { async send(message) { sent.push(message) } } }
  try {
    await processOperationsAlerts(env, false, true, 1000)
    assert.equal(sent.length, 0)
    await processOperationsAlerts(env, false, true, 1300)
    assert.equal(sent.length, 1)
    await processOperationsAlerts(env, false, true, 1600)
    assert.equal(sent.length, 1)
    await processOperationsAlerts(env, true, true, 1900)
    await processOperationsAlerts(env, false, true, 2200)
    await processOperationsAlerts(env, false, true, 2500)
    assert.equal(sent.length, 2)
    await recordPaymentAlert(DB, 'webhook_payment_update_failed')
    await processOperationsAlerts({ ...env, ALERT_EMAIL: { async send() { throw new Error('offline') } } }, true, true, 2800)
    await processOperationsAlerts(env, true, true, 3100)
    assert.equal(sent.length, 3)
    await processOperationsAlerts(env, true, true, 3400)
    assert.equal(sent.length, 3)
    assert.equal(sent[2].to, 'developer@example.com')
    assert.match(sent[2].subject, /webhook_payment_update_failed/)
  } finally { DB.close() }
})

test('payment signals accept only fixed event names', async () => {
  const DB = testDatabase()
  try {
    await recordPaymentAlert(DB, 'customer@example.com')
    assert.equal(await DB.prepare('SELECT * FROM operations_alerts WHERE alert_key = ?').bind('customer@example.com').first(), null)
  } finally { DB.close() }
})
