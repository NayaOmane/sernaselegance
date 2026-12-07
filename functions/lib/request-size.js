export function declaredBodyIsTooLarge(request, maxBytes) {
  const length = Number(request.headers.get('content-length'))
  return Number.isFinite(length) && length > maxBytes
}

export function bodyTextIsTooLarge(text, maxBytes) {
  return new TextEncoder().encode(text).byteLength > maxBytes
}
