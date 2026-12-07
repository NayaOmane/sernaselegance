import { errorType, getRequestId, logEvent } from '../lib/observability.js'

export async function onRequestGet({ env, data }) {
  const requestId = getRequestId(data)
  if (!env.DB) {
    logEvent('error', 'health_database_unbound', { requestId })
    return json({ status: 'unavailable' }, 503, requestId)
  }
  try {
    await env.DB.prepare('SELECT 1').first()
    return json({ status: 'ok' }, 200, requestId)
  } catch (error) {
    logEvent('error', 'health_database_failed', { requestId, errorType: errorType(error) })
    return json({ status: 'unavailable' }, 503, requestId)
  }
}

function json(data, status = 200, requestId) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Request-ID': requestId },
  })
}
