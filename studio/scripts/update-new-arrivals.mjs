import { getCliClient } from 'sanity/cli'

const client = getCliClient({ apiVersion: '2025-02-19' }).withConfig({ perspective: 'raw', useCdn: false })
const config = client.config()
if (config.projectId !== '2iuuv7gl' || config.dataset !== 'production') throw new Error('Unexpected Sanity project or dataset.')

const featured = new Set([
  'zara-crystal-heels', 'mango-classy-heels', 'mango-sandal',
  'the-giselle-flats', 'the-odette-ballerinas',
  'tote-bag-with-purse', 'yellow-classy-bag', 'pedro-bag',
  'barrel-jeans', 'jorts',
])
const docs = await client.fetch('*[_type == "product" && defined(productId)]{_id,_rev,productId,name,isNewArrival}')
const published = docs.filter(doc => !doc._id.startsWith('drafts.') && !doc._id.startsWith('versions.'))
if ([...featured].some(id => published.filter(doc => doc.productId === id).length !== 1)) {
  throw new Error('A selected product is missing or duplicated. No changes made.')
}
const changes = published.filter(doc => Boolean(doc.isNewArrival) !== featured.has(doc.productId))
const allIds = await client.fetch('*[_type == "product" && _id in $ids]._id', { ids: changes.map(doc => 'drafts.' + doc._id) })
if (allIds.length) throw new Error('Unpublished drafts exist for affected products. Review them first: ' + allIds.join(', '))
for (const doc of changes) console.log((featured.has(doc.productId) ? 'ON ' : 'OFF ') + doc.name + ' (' + doc.productId + ')')
if (!process.argv.includes('--apply')) {
  console.log('Dry run only. No changes made.')
} else {
  if (changes.length) {
    let tx = client.transaction()
    for (const doc of changes) tx = tx.patch(doc._id, patch => patch.ifRevisionId(doc._rev).set({ isNewArrival: featured.has(doc.productId) }))
    await tx.commit()
  }
  const current = await client.fetch('*[_type == "product" && isNewArrival == true && !(_id in path("drafts.**")) && !(_id in path("versions.**"))].productId')
  if (current.length !== featured.size || current.some(id => !featured.has(id))) throw new Error('Post-update verification needs review.')
  console.log('Verified ' + current.length + ' published New Arrivals.')
}

