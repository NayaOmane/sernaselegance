async function hash(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function consumeRateLimit({ request, db, salt, namespace, limit }) {
  if (!salt) throw new Error('Rate limiter is not configured.')
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown'
  const bucketStart = new Date().toISOString().slice(0, 16)
  const scope = namespace + ':' + await hash(salt + ':' + ip)
  const row = await db.prepare(
    'INSERT INTO api_rate_limits (bucket_start, scope, request_count) VALUES (?, ?, 1) ON CONFLICT(bucket_start, scope) DO UPDATE SET request_count = request_count + 1 RETURNING request_count'
  ).bind(bucketStart, scope).first()
  const count = Number(row?.request_count || 0)
  return { allowed: count > 0 && count <= limit, retryAfterSeconds: 60 }
}
