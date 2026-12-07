CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  payment_status TEXT NOT NULL DEFAULT 'pending'
    CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  fulfilment_status TEXT NOT NULL DEFAULT 'awaiting_payment'
    CHECK (fulfilment_status IN ('awaiting_payment', 'processing', 'ready_to_dispatch', 'dispatched', 'delivered', 'cancelled', 'return_in_review', 'returned')),
  fulfilment_type TEXT NOT NULL
    CHECK (fulfilment_type IN ('in_stock', 'preorder', 'mixed')),
  currency TEXT NOT NULL DEFAULT 'GHS' CHECK (currency = 'GHS'),
  purchaser_name TEXT NOT NULL,
  purchaser_email TEXT NOT NULL,
  purchaser_phone TEXT NOT NULL,
  purchaser_whatsapp TEXT NOT NULL,
  delivery_json TEXT NOT NULL,
  subtotal_pesewas INTEGER NOT NULL CHECK (subtotal_pesewas >= 0),
  delivery_fee_pesewas INTEGER NOT NULL CHECK (delivery_fee_pesewas >= 0),
  total_pesewas INTEGER NOT NULL CHECK (total_pesewas > 0),
  paystack_reference TEXT UNIQUE,
  payment_paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id),
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_category TEXT NOT NULL,
  size_eu INTEGER NOT NULL CHECK (size_eu BETWEEN 37 AND 45),
  colour_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  unit_price_pesewas INTEGER NOT NULL CHECK (unit_price_pesewas > 0),
  fulfilment_type TEXT NOT NULL CHECK (fulfilment_type IN ('in_stock', 'preorder')),
  dispatch_window TEXT NOT NULL CHECK (dispatch_window IN ('24-48 hours', '8-12 weeks'))
);

CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);
CREATE INDEX IF NOT EXISTS idx_orders_fulfilment_status ON orders(fulfilment_status);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);

CREATE TABLE IF NOT EXISTS api_rate_limits (
  bucket_start TEXT NOT NULL,
  scope TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0),
  PRIMARY KEY (bucket_start, scope)
);
