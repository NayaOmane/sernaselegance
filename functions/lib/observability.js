export function getRequestId(data) {
  const value = String(data?.requestId || '')
  return /^[0-9a-f-]{36}$/i.test(value) ? value : crypto.randomUUID()
}

export function logEvent(level, event, fields = {}) {
  const entry = { event, ...fields }
  console[level](JSON.stringify(entry))
}

export function errorType(error) {
  return error instanceof Error && error.name ? error.name : 'UnknownError'
}
