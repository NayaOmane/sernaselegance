import { readFileSync, writeFileSync } from 'node:fs'
import { createClient } from '@sanity/client'

const ids = JSON.parse(readFileSync(new URL('./sold-out-product-ids.json', import.meta.url), 'utf8'))
if (ids.length !== 47 || new Set(ids).size !== ids.length || ids.includes('artemisia') ||
    ids.includes('amalfi') || ids.includes('imperia') || ids.includes('positano') || ids.includes('verona')) {
  throw new Error('Invalid sold-out product list')
}
const apply = process.argv.includes('--apply')
if (apply && !process.env.SANITY_API_TOKEN) throw new Error('Set SANITY_API_TOKEN before applying.')
const client = createClient({
  projectId: '2iuuv7gl', dataset: 'production', apiVersion: '2025-02-19',
  useCdn: false, perspective: 'published', token: process.env.SANITY_API_TOKEN,
})
const docs = await client.fetch(
  '*[_type == "product" && productId in $ids]{_id, _rev, productId, name, isSoldOut}', { ids }
)
for (const id of ids) {
  const matches = docs.filter(doc => doc.productId === id)
  if (matches.length !== 1 || matches[0]._id.startsWith('drafts.')) throw new Error('Published match issue: ' + id)
}
console.log(JSON.stringify({ matched: docs.length, alreadySoldOut: docs.filter(d => d.isSoldOut === true).length, apply }, null, 2))
if (!apply) {
  for (const doc of docs) console.log(doc.productId + ' | ' + doc.name)
  console.log('Dry run. No changes made.')
} else {
  const backupPath = new URL('./sold-out-backup-' + Date.now() + '.json', import.meta.url)
  writeFileSync(backupPath, JSON.stringify(docs, null, 2), { flag: 'wx' })
  let transaction = client.transaction()
  for (const doc of docs) {
    if (doc.isSoldOut !== true) transaction = transaction.patch(doc._id, patch => patch.ifRevisionId(doc._rev).set({ isSoldOut: true }))
  }
  if (docs.some(doc => doc.isSoldOut !== true)) await transaction.commit()
  const verified = await client.fetch('*[_type == "product" && productId in $ids && isSoldOut == true].productId', { ids })
  if (verified.length !== ids.length) throw new Error('Verification failed; inspect Sanity and backup.')
  console.log('Verified ' + verified.length + ' published products marked sold out. Backup: ' + backupPath.pathname)
}
