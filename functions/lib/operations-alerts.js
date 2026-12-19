// Only fixed event names are stored. Never include payment or customer data.
const PAYMENT_SIGNALS = new Set([
  'webhook_processing_failed',
  'webhook_payment_update_failed',
  'webhook_payment_rejected',
])

export async function recordPaymentAlert(db, key) {
  if (!db || !PAYMENT_SIGNALS.has(key)) return
  try {
    await db.prepare(
      'INSERT INTO operations_alerts (alert_key, pending_count) VALUES (?, 1) ON CONFLICT(alert_key) DO UPDATE SET pending_count = pending_count + 1'
    ).bind(key).run()
  } catch {
    console.error('operations_alert_record_failed', key)
  }
}
