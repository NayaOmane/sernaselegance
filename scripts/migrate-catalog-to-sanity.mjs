import { createClient } from '@sanity/client'
import { createReadStream, existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const projectId = '2iuuv7gl'
const dataset = 'production'
const root = process.cwd()
const apply = process.argv.includes('--apply')
const client = createClient({ projectId, dataset, apiVersion: '2025-02-19', useCdn: false, token: process.env.SANITY_API_TOKEN })

if (apply && !process.env.SANITY_API_TOKEN) throw new Error('Set SANITY_API_TOKEN in this shell before using --apply.')

const catalogModule = await import(new URL('../functions/lib/catalog.js', import.meta.url))
const sourcePath = path.join(root, 'src/lib/products.ts')
const source = ts.createSourceFile(sourcePath, readFileSync(sourcePath, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
const bindings = new Map()
const variables = new Map()

for (const statement of source.statements) {
  if (ts.isImportDeclaration(statement) && statement.importClause) {
    const importedPath = statement.moduleSpecifier.text
    const localPath = path.resolve(root, 'src', importedPath.replace(/^@\//, ''))
    if (statement.importClause.name) bindings.set(statement.importClause.name.text, localPath)
    if (statement.importClause.namedBindings && ts.isNamedImports(statement.importClause.namedBindings)) {
      for (const element of statement.importClause.namedBindings.elements) bindings.set(element.name.text, localPath)
    }
  }
  if (ts.isVariableStatement(statement)) {
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && declaration.initializer) variables.set(declaration.name.text, declaration.initializer)
    }
  }
}

const ids = new Set()
const visualProducts = [
  ...readVariableArray('PRODUCT_PRESENTATION'),
  ...readVariableArray('NEW_PIECES_PRESENTATION'),
]
const commerceProducts = new Map(catalogModule.COMMERCE_PRODUCTS.map((product) => [product.id, product]))
const palette = evaluate(variables.get('COLOR_HEX'))
if (visualProducts.length !== 30) throw new Error(`Expected 30 storefront products, found ${visualProducts.length}.`)

const products = visualProducts.map((visual, index) => {
  const commerce = commerceProducts.get(visual.id)
  if (!commerce) throw new Error(`No trusted commerce record for ${visual.id}.`)
  if (ids.has(visual.id)) throw new Error(`Duplicate storefront product ID: ${visual.id}`)
  ids.add(visual.id)
  const imagePath = resolveImagePath(visual.image)
  return {
    id: visual.id,
    name: commerce.name,
    category: commerce.category,
    unitPricePesewas: commerce.unitPricePesewas,
    description: visual.details?.description || `${commerce.name} by Sernas Elegance.`,
    featureBullets: visual.details?.bullets || [],
    colours: commerce.colors.map((name) => ({
      _type: 'colourVariant',
      name,
      swatchHex: palette[name] || visual.colors.find((colour) => colour.name === name)?.hex || '#6B665E',
      availability: catalogModule.isInStock(visual.id, name) ? 'in_stock' : 'preorder',
    })),
    imagePath,
    isNewArrival: Boolean(visual.isNewArrival),
    isTrending: Boolean(visual.isTrending),
    sortOrder: index * 10,
  }
})

const existingIds = new Set(await client.fetch('*[_type == "product" && defined(productId)].productId'))
console.log(`Catalog migration plan: ${products.length} current products; ${existingIds.size} matching Sanity IDs already published.`)
for (const product of products) {
  console.log(`${existingIds.has(product.id) ? 'SKIP existing' : apply ? 'IMPORT' : 'DRY RUN'} ${product.id} | ${product.name} | GHS ${(product.unitPricePesewas / 100).toFixed(2)} | ${product.imagePath}`)
}

if (!apply) {
  console.log('Dry run only. No Sanity records or assets were changed.')
} else {
  for (const product of products) {
    if (existingIds.has(product.id)) continue
    const asset = await client.assets.upload('image', createReadStream(product.imagePath), { filename: path.basename(product.imagePath) })
    await client.createIfNotExists({
      _id: `product-${product.id}`,
      _type: 'product',
      productId: product.id,
      name: product.name,
      slug: { _type: 'slug', current: product.id },
      category: product.category,
      unitPricePesewas: product.unitPricePesewas,
      description: product.description,
      featureBullets: product.featureBullets,
      colours: product.colours,
      images: [{
        _type: 'image',
        alt: `${product.name} leather loafer in ${product.colours[0]?.name || 'leather'}`,
        asset: { _type: 'reference', _ref: asset._id },
      }],
      isNewArrival: product.isNewArrival,
      isTrending: product.isTrending,
      sortOrder: product.sortOrder,
    })
    console.log(`Created ${product.id}`)
  }
  console.log('Catalog migration complete. Existing product IDs were left unchanged.')
}

function readVariableArray(name) {
  const initializer = variables.get(name)
  if (!initializer || !ts.isArrayLiteralExpression(initializer)) throw new Error(`Could not find ${name} in storefront catalog.`)
  return initializer.elements.map((element) => evaluate(element))
}

function evaluate(node) {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text
  if (ts.isNumericLiteral(node)) return Number(node.text)
  if (node.kind === ts.SyntaxKind.TrueKeyword) return true
  if (node.kind === ts.SyntaxKind.FalseKeyword) return false
  if (node.kind === ts.SyntaxKind.NullKeyword) return null
  if (ts.isIdentifier(node)) {
    const image = bindings.get(node.text)
    if (image) return image
    const initializer = variables.get(node.text)
    if (initializer) return evaluate(initializer)
    throw new Error(`Unsupported identifier in product source: ${node.text}`)
  }
  if (ts.isArrayLiteralExpression(node)) return node.elements.map(evaluate)
  if (ts.isObjectLiteralExpression(node)) {
    return Object.fromEntries(node.properties.flatMap((property) => {
      if (!ts.isPropertyAssignment(property)) return []
      const key = ts.isIdentifier(property.name) || ts.isStringLiteral(property.name) ? property.name.text : null
      return key ? [[key, evaluate(property.initializer)]] : []
    }))
  }
  throw new Error(`Unsupported syntax in product source: ${node.getText(source).slice(0, 80)}`)
}

function resolveImagePath(imagePath) {
  const resolved = path.resolve(imagePath)
  if (!existsSync(resolved)) throw new Error(`Could not find product image: ${resolved}`)
  return resolved
}
