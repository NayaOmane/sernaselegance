-- Physical inventory is tracked separately for each product, colour and size.
-- Colour keys are normalized by the inventory API before writes.
CREATE TABLE IF NOT EXISTS inventory_variants (
  product_id TEXT NOT NULL,
  colour_key TEXT NOT NULL,
  colour_name TEXT NOT NULL,
  size_eu INTEGER NOT NULL CHECK (typeof(size_eu) = 'integer' AND size_eu BETWEEN 37 AND 45),
  on_hand INTEGER NOT NULL DEFAULT 0 CHECK (typeof(on_hand) = 'integer' AND on_hand >= 0),
  reserved INTEGER NOT NULL DEFAULT 0 CHECK (typeof(reserved) = 'integer' AND reserved >= 0 AND reserved <= on_hand),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (product_id, colour_key, size_eu)
);

-- A reservation is created for physical stock only. State changes must be
-- committed with the corresponding inventory changes in a D1 batch.
CREATE TABLE IF NOT EXISTS inventory_reservations (
  order_id TEXT NOT NULL REFERENCES orders(id),
  product_id TEXT NOT NULL,
  colour_key TEXT NOT NULL,
  size_eu INTEGER NOT NULL,
  quantity INTEGER NOT NULL CHECK (typeof(quantity) = 'integer' AND quantity > 0),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved', 'sold', 'released')),
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (order_id, product_id, colour_key, size_eu),
  FOREIGN KEY (product_id, colour_key, size_eu)
    REFERENCES inventory_variants(product_id, colour_key, size_eu)
);

CREATE INDEX IF NOT EXISTS idx_inventory_reservations_expiry
  ON inventory_reservations(status, expires_at);

-- Record manual adjustments and completed sales for review.
CREATE TABLE IF NOT EXISTS inventory_movements (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  colour_key TEXT NOT NULL,
  size_eu INTEGER NOT NULL,
  quantity_delta INTEGER NOT NULL CHECK (typeof(quantity_delta) = 'integer' AND quantity_delta != 0),
  reason TEXT NOT NULL CHECK (reason IN ('restock', 'correction', 'sale', 'return')),
  order_id TEXT REFERENCES orders(id),
  actor TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (product_id, colour_key, size_eu)
    REFERENCES inventory_variants(product_id, colour_key, size_eu)
);

CREATE INDEX IF NOT EXISTS idx_inventory_movements_variant
  ON inventory_movements(product_id, colour_key, size_eu, created_at);
CREATE UNIQUE INDEX IF NOT EXISTS idx_inventory_sale_once
  ON inventory_movements(order_id, product_id, colour_key, size_eu)
  WHERE reason = 'sale' AND order_id IS NOT NULL;
