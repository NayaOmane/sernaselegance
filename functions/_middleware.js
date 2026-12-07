import { applySecurityHeaders } from './lib/security-headers.js'

export async function onRequest(context) {
  const requestId = crypto.randomUUID()
  context.data.requestId = requestId
  const response = await context.next()
  const headers = new Headers(response.headers)
  applySecurityHeaders(headers)
  headers.set('X-Request-ID', requestId)
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers })
}
