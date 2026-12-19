import { checkStorefrontHealth, processOperationsAlerts, reportMonitoringFailure } from './monitor.js'

const ENDPOINT = 'https://shopsernas.com/api/internal/reconcile-inventory'

export async function reconcileInventory(env, fetcher = fetch) {
  if (!env.RECONCILIATION_TOKEN) throw new Error('Reconciliation token is missing.')
  const response = await fetcher(ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + env.RECONCILIATION_TOKEN,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ dryRun: false, inventoryOnly: true, limit: 10 }),
    // Workers supports manual redirects. Reject non-2xx responses below.
    redirect: 'manual',
  })
  if (!response.ok) throw new Error('Reconciliation endpoint returned HTTP ' + response.status)
  const body = await response.json()
  if (body.dryRun !== false || !Array.isArray(body.results)) throw new Error('Invalid reconciliation response.')
  const counts = {}
  for (const result of body.results) {
    const action = String(result.action || 'unknown')
    counts[action] = (counts[action] || 0) + 1
  }
  return { checked: body.results.length, actions: counts }
}

export default {
  async scheduled(_controller, env) {
    const healthOk = await checkStorefrontHealth()
    let reconciliationOk = false
    try {
      const result = await reconcileInventory(env)
      console.log('inventory_reconciliation_completed', JSON.stringify(result))
      reconciliationOk = !result.actions.verification_unavailable && !result.actions.review_required_mismatch
    } catch {
      console.error('inventory_reconciliation_failed')
    }
    try {
      await processOperationsAlerts(env, healthOk, reconciliationOk)
    } catch {
      await reportMonitoringFailure(env)
    }
  },
}
