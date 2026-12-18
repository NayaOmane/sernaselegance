import { inventoryCheckoutEnabled, inventoryScope } from '../lib/inventory-checkout.js'

export function publicInventory(productId, scope, rows) {
  const variants = rows.map((row) => ({
    colour: row.colour_key, size: row.size_eu, available: row.on_hand - row.reserved,
  }))
  if (scope === null) return { enabled: true, all: true, variants }
  const tracked = [...scope].map((key) => key.split(':'))
    .filter(([id]) => id === productId)
    .map(([, colour, size]) => ({
      colour, size: Number(size),
      available: variants.find((row) => row.colour === colour && row.size === Number(size))?.available ?? 0,
    }))
  return { enabled: true, all: false, variants: tracked }
}

export async function onRequestGet({ request, env }) {
  const headers = { 'Cache-Control': 'no-store' }
  const productId = new URL(request.url).searchParams.get('productId') || ''
  if (!/^[a-z0-9-]{1,100}$/.test(productId)) return Response.json({ error: 'Invalid product ID.' }, { status: 400, headers })
  if (!inventoryCheckoutEnabled(env)) return Response.json({ enabled: false }, { headers })
  try {
    const scope = inventoryScope(env.INVENTORY_TRACKED_VARIANTS)
    if (!env.DB) throw new Error('Database unavailable')
    const rows = await env.DB.prepare(
      'SELECT colour_key, size_eu, on_hand, reserved FROM inventory_variants WHERE product_id = ?'
    ).bind(productId).all()
    return Response.json(publicInventory(productId, scope, rows.results || []), { headers })
  } catch {
    return Response.json({ error: 'Availability is temporarily unavailable.' }, { status: 503, headers })
  }
}
