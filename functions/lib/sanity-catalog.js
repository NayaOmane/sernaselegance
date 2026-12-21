const SANITY_PROJECT_ID = '2iuuv7gl'
const SANITY_DATASET = 'production'
const SANITY_API_VERSION = '2025-02-19'
const SANITY_TIMEOUT_MS = 5000

const COMMERCE_QUERY = `*[_type == "product" && defined(productId)] {
  productId,
  name,
  category,
  sizes,
  unitPricePesewas,
  isSoldOut,
  colours[]{name, availability, sizes}
}`

export class SanityCatalogUnavailableError extends Error {
  constructor() {
    super('The product catalog is temporarily unavailable.')
    this.name = 'SanityCatalogUnavailableError'
  }
}

export async function fetchSanityCommerceCatalog() {
  const queryUrl = new URL(`https://${SANITY_PROJECT_ID}.api.sanity.io/v${SANITY_API_VERSION}/data/query/${SANITY_DATASET}`)
  queryUrl.searchParams.set('query', COMMERCE_QUERY)
  queryUrl.searchParams.set('perspective', 'published')
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), SANITY_TIMEOUT_MS)

  try {
    const response = await fetch(queryUrl, {
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    })
    if (!response.ok) throw new SanityCatalogUnavailableError()

    const payload = await response.json()
    if (!Array.isArray(payload?.result) || payload.result.length === 0) {
      throw new SanityCatalogUnavailableError()
    }

    const productIds = new Set()
    const products = payload.result.map((product) => {
      if (
        !/^[a-z0-9-]+$/.test(product?.productId || '') ||
        productIds.has(product.productId) ||
        typeof product.name !== 'string' ||
        !product.name.trim() ||
        typeof product.category !== 'string' ||
        !product.category.trim() ||
        !Number.isSafeInteger(product.unitPricePesewas) ||
        product.unitPricePesewas < 1 || product.unitPricePesewas > 100_000_000 ||
        !Array.isArray(product.colours) ||
        product.colours.length === 0
      ) {
        throw new SanityCatalogUnavailableError()
      }

      productIds.add(product.productId)
      const colourNames = new Set()
      const colours = product.colours.map((colour) => {
        const name = String(colour?.name || '').trim()
        if (
          !name ||
          colourNames.has(name.toLowerCase()) ||
          !['in_stock', 'preorder'].includes(colour.availability)
        ) {
          throw new SanityCatalogUnavailableError()
        }
        colourNames.add(name.toLowerCase())
        return { name, availability: colour.availability, sizes: colour.sizes }
      })

      return {
        id: product.productId,
        name: product.name.trim(),
        category: product.category.trim(),
        sizes: product.sizes,
        unitPricePesewas: product.unitPricePesewas,
        isSoldOut: product.isSoldOut === true,
        colors: colours,
      }
    })

    return products
  } catch (error) {
    if (error instanceof SanityCatalogUnavailableError) throw error
    throw new SanityCatalogUnavailableError()
  } finally {
    clearTimeout(timeoutId)
  }
}
