import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' }).withConfig({ perspective: 'raw', useCdn: false })
const config = client.config()
if (config.projectId !== '2iuuv7gl' || config.dataset !== 'production') throw new Error('Unexpected Sanity project or dataset.')

const featured = new Set([
  'mango-transparent-heels', 'zara-dolly-heels', 'the-giselle-flats', 'textured-ballet-shoes',
  'tote-bag-with-fluff', 'mini-bag-with-keychain', 'baggy-jeans', 'barrel-jeans',
])
const docs = await client.fetch('*[_type == "product" && defined(productId)]{_id,_rev,productId,name,isTrending}')
const published = docs.filter(doc => !doc._id.startsWith('drafts.') && !doc._id.startsWith('versions.'))
if ([...featured].some(id => published.filter(doc => doc.productId === id).length !== 1)) {
  throw new Error('A selected product is missing or duplicated. No changes made.')
}
const changes = published.filter(doc => Boolean(doc.isTrending) !== featured.has(doc.productId))
const drafts = await client.fetch('*[_type == "product" && _id in $ids]._id', { ids: changes.map(doc => 'drafts.' + doc._id) })
if (drafts.length) throw new Error('Unpublished drafts exist for affected products: ' + drafts.join(', '))
for (const doc of changes) console.log((featured.has(doc.productId) ? 'ON ' : 'OFF ') + doc.name + ' (' + doc.productId + ')')
if (!process.argv.includes('--apply')) {
  console.log('Dry run only. No changes made.')
} else {
  if (changes.length) {
    let tx = client.transaction()
    for (const doc of changes) tx = tx.patch(doc._id, patch => patch.ifRevisionId(doc._rev).set({ isTrending: featured.has(doc.productId) }))
    await tx.commit()
  }
  const current = await client.fetch('*[_type == "product" && isTrending == true && !(_id in path("drafts.**")) && !(_id in path("versions.**"))].productId')
  if (current.length !== featured.size || current.some(id => !featured.has(id))) throw new Error('Post-update verification needs review.')
  console.log('Verified ' + current.length + ' published trending products.')
}
