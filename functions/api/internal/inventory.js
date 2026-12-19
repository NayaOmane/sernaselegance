import { accessConfigured, getAccessIdentity } from '../../lib/access-identity.js'
import { fetchSanityCommerceCatalog } from '../../lib/sanity-catalog.js'
import { errorType, getRequestId, logEvent } from '../../lib/observability.js'
import { bodyTextIsTooLarge, declaredBodyIsTooLarge } from '../../lib/request-size.js'
import { variantSizes, sizeLabel } from '../../lib/product-sizing.js'

const MAX_BODY_BYTES = 4096
const MAX_STOCK = 10000

export async function onRequest({ request, env, data }) {
  const requestId = getRequestId(data)
  const admins = String(env.INVENTORY_ADMIN_EMAILS || '').split(',').map((email) => email.trim().toLowerCase()).filter(Boolean)
  if (!env.DB || !accessConfigured(env) || !admins.length) {
    return json({ error: 'Inventory management is not configured.' }, 503, requestId)
  }
  const identity = await getAccessIdentity(request, env)
  if (!identity || !admins.includes(identity.email)) {
    logEvent('warn', 'inventory_unauthorized', { requestId })
    return json({ error: 'Unauthorized.' }, 403, requestId)
  }
  if (!['GET', 'POST'].includes(request.method)) return json({ error: 'Method not allowed.' }, 405, requestId)
  if (request.method === 'POST' && (
    request.headers.get('origin') !== new URL(request.url).origin ||
    request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json'
  )) return json({ error: 'Invalid request origin or content type.' }, 403, requestId)

  if (request.method === 'GET' && new URL(request.url).searchParams.get('view') === 'panel') {
    return new Response(INVENTORY_PANEL, { headers: {
      'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Request-ID': requestId,
    } })
  }

  try {
    let input
    if (request.method === 'GET') {
      input = { productId: new URL(request.url).searchParams.get('productId') }
    } else {
      if (declaredBodyIsTooLarge(request, MAX_BODY_BYTES)) return json({ error: 'Request too large.' }, 413, requestId)
      const body = await request.text()
      if (bodyTextIsTooLarge(body, MAX_BODY_BYTES)) return json({ error: 'Request too large.' }, 413, requestId)
      try { input = JSON.parse(body) } catch { return json({ error: 'Invalid JSON.' }, 400, requestId) }
    }
    if (!input || typeof input.productId !== 'string' || !/^[a-z0-9-]+$/.test(input.productId)) {
      return json({ error: 'Invalid product ID.' }, 400, requestId)
    }
    const catalog = await fetchSanityCommerceCatalog()
    const product = catalog.find((item) => item.id === input.productId)
    if (!product) return json({ error: 'Product not found.' }, 404, requestId)

    if (request.method === 'GET') {
      const rows = await env.DB.prepare(
        'SELECT colour_key, size_eu, on_hand, reserved, revision FROM inventory_variants WHERE product_id = ?'
      ).bind(product.id).all()
      const byVariant = new Map((rows.results || []).map((row) => [`${row.colour_key}:${row.size_eu}`, row]))
      const variants = product.colors.flatMap((colour) => variantSizes(product, colour.name).map((size) => {
        const key = colourKey(colour.name)
        const row = byVariant.get(`${key}:${size}`)
        return { colour: colour.name, size, sizeLabel: sizeLabel(product.category, size), onHand: row?.on_hand ?? 0, reserved: row?.reserved ?? 0,
          available: row ? row.on_hand - row.reserved : 0, revision: row?.revision ?? null }
      }))
      return json({ productId: product.id, variants }, 200, requestId)
    }

    const colour = product.colors.find((option) => colourKey(option.name) === colourKey(input.colour))
    if (!colour || !Number.isInteger(input.size) || !variantSizes(product, colour.name).includes(input.size) ||
      !Number.isInteger(input.onHand) || input.onHand < 0 || input.onHand > MAX_STOCK ||
      !Number.isInteger(input.expectedOnHand) || input.expectedOnHand < 0 || input.expectedOnHand > MAX_STOCK ||
      !(input.revision === null || (Number.isSafeInteger(input.revision) && input.revision >= 0)) ||
      !['restock', 'correction', 'return'].includes(input.reason)) {
      return json({ error: 'Invalid inventory adjustment.' }, 400, requestId)
    }
    const delta = input.onHand - input.expectedOnHand
    if (!delta || (input.revision === null && input.expectedOnHand !== 0) ||
      (['restock', 'return'].includes(input.reason) && delta < 0)) {
      return json({ error: 'Invalid inventory adjustment.' }, 400, requestId)
    }
    const key = colourKey(colour.name)
    const update = input.revision === null
      ? env.DB.prepare(
        'INSERT INTO inventory_variants (product_id, colour_key, colour_name, size_eu, on_hand, reserved, revision) VALUES (?, ?, ?, ?, ?, 0, 1) ON CONFLICT DO NOTHING'
      ).bind(product.id, key, colour.name, input.size, input.onHand)
      : env.DB.prepare(
        "UPDATE inventory_variants SET on_hand = ?, revision = revision + 1, updated_at = datetime('now') WHERE product_id = ? AND colour_key = ? AND size_eu = ? AND revision = ? AND on_hand = ? AND reserved <= ?"
      ).bind(input.onHand, product.id, key, input.size, input.revision, input.expectedOnHand, input.onHand)
    // changes() refers to the preceding guarded write in the same D1 batch.
    const movement = env.DB.prepare(
      'INSERT INTO inventory_movements (id, product_id, colour_key, size_eu, quantity_delta, reason, actor) SELECT ?, ?, ?, ?, ?, ?, ? WHERE changes() = 1'
    ).bind(crypto.randomUUID(), product.id, key, input.size, delta, input.reason, identity.email)
    const result = await env.DB.batch([update, movement])
    if (result[0].meta?.changes !== 1) return json({ error: 'Inventory changed or the quantity is below reserved stock. Refresh and try again.' }, 409, requestId)
    return json({ productId: product.id, colour: colour.name, size: input.size, onHand: input.onHand, revision: (input.revision ?? 0) + 1 }, 200, requestId)
  } catch (error) {
    logEvent('error', 'inventory_request_failed', { requestId, errorType: errorType(error) })
    return json({ error: 'Inventory management is temporarily unavailable.' }, 503, requestId)
  }
}

function colourKey(value) {
  return typeof value === 'string' ? value.trim().toLowerCase() : ''
}

function json(body, status, requestId) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', 'X-Request-ID': requestId } })
}

const INVENTORY_PANEL = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sernas Inventory</title><style>
body{font:16px system-ui,sans-serif;color:#26221e;background:#faf8f5;margin:0}main{max-width:880px;margin:32px auto;padding:0 16px}
h1{margin-bottom:8px}p{line-height:1.5}table{width:100%;border-collapse:collapse;background:white}th,td{text-align:left;padding:10px;border-bottom:1px solid #ddd}
input,select,button{font:inherit;padding:8px;border:1px solid #aaa;border-radius:4px}input{width:70px}button{background:#28231f;color:white;cursor:pointer}button:disabled{opacity:.5;cursor:default}
#message{min-height:1.5em} .scroll{overflow-x:auto}
</style><script src="/inventory-admin.js" defer></script></head>
<body><main><h1>Inventory</h1><p id="product"></p><p>On hand is the physical quantity. Available excludes reserved items. Save each size separately.</p>
<p id="message" role="status" aria-live="polite">Loading inventory…</p><button id="refresh" type="button">Refresh</button>
<div class="scroll"><table><thead><tr><th>Colour</th><th>Size</th><th>On hand</th><th>Reserved</th><th>Available</th><th>Reason</th><th>Action</th></tr></thead><tbody id="rows"></tbody></table></div>
</main></body></html>`
