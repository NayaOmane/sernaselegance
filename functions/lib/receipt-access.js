export function createReceiptToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32))
  return [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function hashReceiptToken(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function receiptTokenMatches(token, expectedHash) {
  if (!token || !expectedHash) return false
  const actualHash = await hashReceiptToken(token)
  if (actualHash.length !== expectedHash.length) return false
  let mismatch = 0
  for (let index = 0; index < actualHash.length; index += 1) mismatch |= actualHash.charCodeAt(index) ^ expectedHash.charCodeAt(index)
  return mismatch === 0
}
