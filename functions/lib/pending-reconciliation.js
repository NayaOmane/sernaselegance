import { matchesVerifiedPayment } from './payment-verification.js'

export function reconciliationOutcome(order, payment, verificationAvailable) {
  if (!verificationAvailable) return 'verification_unavailable'
  if (matchesVerifiedPayment(order, payment)) return 'verified_paid'
  if (payment?.status === 'success') return 'review_required_mismatch'
  const status = String(payment?.status || 'unknown').toLowerCase().replace(/[^a-z0-9_-]/g, '_')
  return `review_required_${status}`
}
