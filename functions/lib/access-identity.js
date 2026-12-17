const KEY_CACHE_MS = 300_000
let cachedKeys

function decodePart(part) {
  const base64 = part.replace(/-/g, '+').replace(/_/g, '/')
  return Uint8Array.from(atob(base64), (character) => character.charCodeAt(0))
}

function decodeJson(part) {
  return JSON.parse(new TextDecoder().decode(decodePart(part)))
}

export function accessConfigured(env) {
  return /^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(env.ACCESS_TEAM_DOMAIN || '') && Boolean(env.ACCESS_AUD)
}

async function signingKeys(issuer, refresh = false) {
  if (!refresh && cachedKeys?.issuer === issuer && cachedKeys.expires > Date.now()) return cachedKeys.keys
  if (refresh && cachedKeys?.issuer === issuer && cachedKeys.fetchedAt > Date.now() - 30000) return cachedKeys.keys
  const response = await fetch(`${issuer}/cdn-cgi/access/certs`, { signal: AbortSignal.timeout(5000) })
  if (!response.ok) throw new Error('Access signing keys unavailable.')
  const body = await response.json()
  if (!Array.isArray(body.keys)) throw new Error('Invalid Access signing keys.')
  cachedKeys = { issuer, keys: body.keys, fetchedAt: Date.now(), expires: Date.now() + KEY_CACHE_MS }
  return body.keys
}

// Verify the Access application token on every request, including direct
// requests to alternate Pages hostnames. Never trust an email header alone.
export async function getAccessIdentity(request, env) {
  if (!accessConfigured(env)) return null
  const token = request.headers.get('cf-access-jwt-assertion')
  if (!token || token.length > 16384) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const header = decodeJson(parts[0])
    if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null
    let keys = await signingKeys(env.ACCESS_TEAM_DOMAIN)
    let jwk = keys.find((key) => key.kid === header.kid && key.kty === 'RSA')
    if (!jwk) {
      keys = await signingKeys(env.ACCESS_TEAM_DOMAIN, true)
      jwk = keys.find((key) => key.kid === header.kid && key.kty === 'RSA')
    }
    if (!jwk) return null
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify'])
    const valid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, decodePart(parts[2]), new TextEncoder().encode(`${parts[0]}.${parts[1]}`))
    if (!valid) return null
    const claims = decodeJson(parts[1])
    const now = Math.floor(Date.now() / 1000)
    const audiences = Array.isArray(claims.aud) ? claims.aud : [claims.aud]
    if (claims.iss !== env.ACCESS_TEAM_DOMAIN || !audiences.includes(env.ACCESS_AUD) ||
      !Number.isFinite(claims.exp) || claims.exp <= now || (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > now)) ||
      typeof claims.email !== 'string' || !claims.email.trim()) return null
    return { email: claims.email.trim().toLowerCase() }
  } catch {
    return null
  }
}
