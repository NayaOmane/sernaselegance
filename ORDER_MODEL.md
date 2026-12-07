# Loafers production order model

## Confirmed commercial rules

- Currency is GHS; store monetary amounts as integer pesewas.
- Delivery covers Ghana's 16 regions.
- Black/Obsidian variants are in stock. Artemisia Burgundy and Brown are also in stock. Other colourways are pre-orders.
- In-stock orders dispatch within 24–48 hours after verified payment.
- Pre-orders have an 8–12-week production and dispatch window after verified payment.
- Mixed carts ship as one order on the 8–12-week pre-order timeline.
- Delivery fees are calculated by the server.
- Pre-order cancellation/refund rules must be explicit in policy; do not infer them from the fulfilment-error return policy.

## Data contract

Each server-created order snapshots customer and delivery details, GHS totals, payment reference, payment state, fulfilment state, and every selected product/size/colour/price/dispatch promise. Product data supplied by the browser is never trusted for price or fulfilment classification.

Payment states: pending, paid, failed, refunded.

Fulfilment states: awaiting_payment, processing, ready_to_dispatch, dispatched, delivered, cancelled, return_in_review, returned.

Only verified Paystack server-side confirmation may move payment from pending to paid. Payment and fulfilment stay independent: paid pre-orders remain in processing until production and dispatch steps are complete.
