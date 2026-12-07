ALTER TABLE orders ADD COLUMN receipt_access_hash TEXT;
ALTER TABLE orders ADD COLUMN last_payment_check_at TEXT;

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_receipt_access_hash
  ON orders(receipt_access_hash)
  WHERE receipt_access_hash IS NOT NULL;
