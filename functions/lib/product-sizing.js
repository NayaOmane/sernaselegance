const LEGACY_FOOTWEAR = ['Mary Jane Platform Loafers', 'Flat Sole Loafers', 'Chunky Loafers', 'Extra Chunky Loafers', 'New Piece']
const FOOTWEAR = [...LEGACY_FOOTWEAR, 'Shoes', 'Sandals', 'Heels']
export const EU_SIZES = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45]
const LEGACY_EU_SIZES = EU_SIZES.filter(size => size >= 37)
export const CLOTHING_SIZES = [8, 10, 12, 14, 16, 18]

export function sizeSystem(category) {
  if (category === 'Bags') return 'one'
  if (category === 'Apparel') return 'clothing'
  return FOOTWEAR.includes(category) ? 'eu' : null
}

export function productSizes(product) {
  const system = sizeSystem(product?.category)
  if (system === 'one') return [0]
  const allowed = system === 'eu' ? EU_SIZES : system === 'clothing' ? CLOTHING_SIZES : []
  if (Array.isArray(product?.sizes) && product.sizes.length) {
    return [...new Set(product.sizes.filter((size) => Number.isInteger(size) && allowed.includes(size)))].sort((a, b) => a - b)
  }
  return LEGACY_FOOTWEAR.includes(product?.category) ? [...LEGACY_EU_SIZES] : []
}

export function variantSizes(product, colourName) {
  const colours = product?.colors || product?.colours || []
  const colour = colours.find((entry) => typeof entry !== 'string' && entry?.name?.trim().toLowerCase() === String(colourName || '').trim().toLowerCase())
  if (Array.isArray(colour?.sizes) && colour.sizes.length && sizeSystem(product.category) !== 'one') {
    return productSizes({ ...product, sizes: colour.sizes }).filter((size) => productSizes(product).includes(size))
  }
  return productSizes(product)
}

export function sizeLabel(category, size) {
  if (size === 0) return 'One Size'
  return sizeSystem(category) === 'eu' || !sizeSystem(category) ? `EU ${size}` : `Size ${size}`
}
