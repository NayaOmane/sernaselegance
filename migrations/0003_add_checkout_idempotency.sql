ALTER TABLE orders ADD COLUMN checkout_idempotency_key TEXT;
ALTER TABLE orders ADD COLUMN paystack_authorization_url TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_checkout_idempotency_key
  ON orders(checkout_idempotency_key)
  WHERE checkout_idempotency_key IS NOT NULL;
