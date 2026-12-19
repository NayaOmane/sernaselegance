const HEALTH_URL = 'https://shopsernas.com/api/health'
const COOLDOWN_SECONDS = 3600
const CHECKS = ['storefront_health', 'inventory_reconciliation']
const SIGNALS = ['webhook_processing_failed', 'webhook_payment_update_failed', 'webhook_payment_rejected', 'delivery_test']

export async function checkStorefrontHealth(fetcher = fetch) {
  try {
    const response = await fetcher(HEALTH_URL, {
      redirect: 'manual',
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    })
    if (!response.ok) {
      console.error('storefront_health_http_error', response.status)
      return false
    }
    const ok = (await response.json())?.status === 'ok'
    if (!ok) console.error('storefront_health_unexpected_status')
    return ok
  } catch (error) {
    console.error('storefront_health_request_failed', error?.name || 'unknown')
    return false
  }
}

async function observeCheck(db, key, healthy) {
  if (healthy) {
    await db.prepare(
      'INSERT INTO operations_alerts (alert_key) VALUES (?) ON CONFLICT(alert_key) DO UPDATE SET failure_count = 0, last_sent_at = NULL'
    ).bind(key).run()
  } else {
    await db.prepare(
      'INSERT INTO operations_alerts (alert_key, failure_count) VALUES (?, 1) ON CONFLICT(alert_key) DO UPDATE SET failure_count = failure_count + 1'
    ).bind(key).run()
  }
}

async function sendAlert(env, key, count) {
  if (!env.ALERT_EMAIL || !env.ALERT_TO || !env.ALERT_FROM) throw new Error('Alert email is not configured')
  await env.ALERT_EMAIL.send({
    from: env.ALERT_FROM,
    to: env.ALERT_TO,
    subject: '[Sernas production] ' + key,
    text: (key === 'delivery_test' ? 'This is a requested email delivery test. No production failure was triggered.' : 'Production monitor detected ' + key + '. Count: ' + count) +
      '. Review Cloudflare Worker and Pages logs. No customer data is included in this alert.',
  })
}

export async function processOperationsAlerts(env, healthOk, reconciliationOk, now = Math.floor(Date.now() / 1000)) {
  if (!env.DB) throw new Error('Monitoring database binding is missing')
  await observeCheck(env.DB, CHECKS[0], healthOk)
  await observeCheck(env.DB, CHECKS[1], reconciliationOk)

  for (const key of [...CHECKS, ...SIGNALS]) {
    const state = await env.DB.prepare(
      'SELECT failure_count, pending_count, last_sent_at FROM operations_alerts WHERE alert_key = ?'
    ).bind(key).first()
    if (!state) continue
    const count = CHECKS.includes(key) ? state.failure_count : state.pending_count
    const threshold = CHECKS.includes(key) ? 2 : 1
    if (count < threshold || (state.last_sent_at != null && now - state.last_sent_at < COOLDOWN_SECONDS)) continue
    try {
      await sendAlert(env, key, count)
      // Preserve signals recorded while email was in flight.
      await env.DB.prepare(
        'UPDATE operations_alerts SET last_sent_at = ?, pending_count = MAX(0, pending_count - ?) WHERE alert_key = ?'
      ).bind(now, SIGNALS.includes(key) ? count : 0, key).run()
      console.log('operations_alert_sent', key)
    } catch {
      // Keep the pending state for the next scheduled attempt.
      console.error('operations_alert_delivery_failed', key)
    }
  }
}

export async function reportMonitoringFailure(env) {
  console.error('operations_monitor_storage_unavailable')
  try {
    await sendAlert(env, 'monitor_storage_unavailable', 1)
  } catch {
    console.error('operations_monitor_fallback_delivery_failed')
  }
}
