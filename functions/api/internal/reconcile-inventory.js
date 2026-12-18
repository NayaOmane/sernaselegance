import { onRequestPost as reconcilePending } from './reconcile-pending.js'

// This endpoint always restricts the existing reconciler to expired reservations.
export async function onRequestPost(context) {
  const request = new Request(context.request.url, {
    method: 'POST',
    headers: context.request.headers,
    body: JSON.stringify({ dryRun: false, inventoryOnly: true, limit: 10 }),
  })
  return reconcilePending({ ...context, request })
}
