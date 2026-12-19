const endpoint = '/api/internal/inventory'
const productId = new URLSearchParams(location.search).get('productId') || ''
const rows = document.getElementById('rows')
const message = document.getElementById('message')
const refresh = document.getElementById('refresh')
document.getElementById('product').textContent = `Product ID: ${productId}`

async function request(url, options) {
  const response = await fetch(url, { ...options, cache: 'no-store', redirect: 'error' })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) throw new Error(data?.error || 'Unable to reach inventory. Sign in again and refresh.')
  return data
}

function cell(row, value) {
  const element = row.insertCell()
  if (value instanceof Node) element.append(value)
  else element.textContent = String(value)
  return element
}

function renderVariant(variant) {
  const row = document.createElement('tr')
  const count = document.createElement('input')
  count.type = 'number'
  count.min = '0'
  count.max = '10000'
  count.step = '1'
  count.value = String(variant.onHand)
  const sizeLabel = variant.sizeLabel || `EU ${variant.size}`
  count.setAttribute('aria-label', `${variant.colour} ${sizeLabel} on hand`)
  const reason = document.createElement('select')
  reason.setAttribute('aria-label', `Adjustment reason for ${variant.colour} ${sizeLabel}`)
  for (const [value, label] of [['restock', 'Restock'], ['correction', 'Correction'], ['return', 'Return']]) {
    const option = document.createElement('option')
    option.value = value
    option.textContent = label
    reason.append(option)
  }
  const save = document.createElement('button')
  save.type = 'button'
  save.textContent = 'Save'
  save.addEventListener('click', async () => {
    const onHand = count.valueAsNumber
    if (!Number.isInteger(onHand) || onHand < variant.reserved || onHand > 10000) {
      message.textContent = 'Enter a whole number at least as large as the reserved quantity.'
      return
    }
    if (onHand === variant.onHand) {
      message.textContent = 'The quantity has not changed.'
      return
    }
    save.disabled = true
    try {
      const result = await request(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, colour: variant.colour, size: variant.size, onHand,
          expectedOnHand: variant.onHand, revision: variant.revision, reason: reason.value }),
      })
      variant.onHand = result.onHand
      variant.revision = result.revision
      available.textContent = String(variant.onHand - variant.reserved)
      message.textContent = `Saved ${variant.colour} ${sizeLabel}.`
    } catch (error) {
      message.textContent = `${error.message} Refresh before retrying if the result is uncertain.`
    } finally {
      save.disabled = false
    }
  })
  cell(row, variant.colour)
  cell(row, sizeLabel)
  cell(row, count)
  cell(row, variant.reserved)
  const available = cell(row, variant.available)
  cell(row, reason)
  cell(row, save)
  return row
}

async function load() {
  refresh.disabled = true
  message.textContent = 'Loading inventory…'
  try {
    const data = await request(`${endpoint}?productId=${encodeURIComponent(productId)}`)
    rows.replaceChildren(...data.variants.map(renderVariant))
    message.textContent = 'Inventory loaded.'
  } catch (error) {
    message.textContent = error.message
  } finally {
    refresh.disabled = false
  }
}

refresh.addEventListener('click', load)
void load()
