const GHANA_REGIONS = new Set([
  'Greater Accra', 'Ashanti', 'Western', 'Eastern', 'Central', 'Volta',
  'Northern', 'Upper East', 'Upper West', 'Bono', 'Bono East', 'Ahafo',
  'Western North', 'Oti', 'Savannah', 'North East',
])

const GHANA_PHONE = /^(?:\+?233|0)\d{9}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength)
}

export function validateDelivery(value) {
  const delivery = {
    fullName: clean(value?.fullName, 80),
    phone: clean(value?.phone, 30),
    whatsapp: clean(value?.whatsapp, 30),
    email: clean(value?.email, 254).toLowerCase(),
    region: clean(value?.region, 40),
    city: clean(value?.city, 60),
    address: clean(value?.address, 180),
    notes: clean(value?.notes, 200),
  }

  if (delivery.fullName.length < 2) throw new Error("Enter the recipient's full name.")
  if (!GHANA_PHONE.test(delivery.phone)) throw new Error('Enter a valid Ghana mobile number.')
  if (!GHANA_PHONE.test(delivery.whatsapp)) throw new Error('Enter a valid Ghana WhatsApp number.')
  if (!EMAIL.test(delivery.email)) throw new Error('Enter a valid email address.')
  if (!GHANA_REGIONS.has(delivery.region)) throw new Error('Please select a valid Ghana region.')
  if (delivery.city.length < 2) throw new Error('Enter a city or town.')
  if (delivery.address.length < 4) throw new Error('Enter a digital address, street, or landmark.')

  return delivery
}
