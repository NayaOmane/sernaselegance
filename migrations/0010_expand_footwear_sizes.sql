-- Preserve all order and inventory rows while widening the supported size values.
-- 0 denotes one size; 8–18 (even) denotes clothing; 35–45 denotes EU footwear.
CREATE TABLE _size_backup_items AS SELECT * FROM order_items;
CREATE TABLE _size_backup_variants AS SELECT * FROM inventory_variants;
CREATE TABLE _size_backup_reservations AS SELECT * FROM inventory_reservations;
CREATE TABLE _size_backup_movements AS SELECT * FROM inventory_movements;

DROP TRIGGER inventory_order_paid;
DROP TRIGGER inventory_order_failed;
DROP TRIGGER inventory_reserve_guard;
DROP TRIGGER inventory_reserve_apply;
DROP TRIGGER inventory_reservation_transition_guard;
DROP TRIGGER inventory_reservation_transition_apply;
DROP TABLE inventory_movements;
DROP TABLE inventory_reservations;
DROP TABLE inventory_variants;
DROP TABLE order_items;

CREATE TABLE order_items (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id),
  product_id TEXT NOT NULL,
  product_name TEXT NOT NULL,
  product_category TEXT NOT NULL,
  size_eu INTEGER NOT NULL CHECK (typeof(size_eu) = 'integer' AND (size_eu = 0 OR size_eu IN (8,10,12,14,16,18) OR size_eu BETWEEN 35 AND 45)),
  colour_name TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 20),
  unit_price_pesewas INTEGER NOT NULL CHECK (unit_price_pesewas > 0),
  fulfilment_type TEXT NOT NULL CHECK (fulfilment_type IN ('in_stock', 'preorder')),
  dispatch_window TEXT NOT NULL CHECK (dispatch_window IN ('24-48 hours', '8-12 weeks'))
);
CREATE TABLE inventory_variants (
  product_id TEXT NOT NULL,
  colour_key TEXT NOT NULL,
  colour_name TEXT NOT NULL,
  size_eu INTEGER NOT NULL CHECK (typeof(size_eu) = 'integer' AND (size_eu = 0 OR size_eu IN (8,10,12,14,16,18) OR size_eu BETWEEN 35 AND 45)),
  on_hand INTEGER NOT NULL DEFAULT 0 CHECK (typeof(on_hand) = 'integer' AND on_hand >= 0),
  reserved INTEGER NOT NULL DEFAULT 0 CHECK (typeof(reserved) = 'integer' AND reserved >= 0 AND reserved <= on_hand),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  revision INTEGER NOT NULL DEFAULT 0 CHECK (typeof(revision) = 'integer' AND revision >= 0),
  PRIMARY KEY (product_id, colour_key, size_eu)
);
CREATE TABLE inventory_reservations (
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
  FOREIGN KEY (product_id, colour_key, size_eu) REFERENCES inventory_variants(product_id, colour_key, size_eu)
);
CREATE TABLE inventory_movements (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL,
  colour_key TEXT NOT NULL,
  size_eu INTEGER NOT NULL,
  quantity_delta INTEGER NOT NULL CHECK (typeof(quantity_delta) = 'integer' AND quantity_delta != 0),
  reason TEXT NOT NULL CHECK (reason IN ('restock', 'correction', 'sale', 'return')),
  order_id TEXT REFERENCES orders(id),
  actor TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (product_id, colour_key, size_eu) REFERENCES inventory_variants(product_id, colour_key, size_eu)
);

INSERT INTO order_items SELECT * FROM _size_backup_items;
INSERT INTO inventory_variants (product_id, colour_key, colour_name, size_eu, on_hand, reserved, updated_at, revision)
  SELECT product_id, colour_key, colour_name, size_eu, on_hand, reserved, updated_at, revision FROM _size_backup_variants;
INSERT INTO inventory_reservations SELECT * FROM _size_backup_reservations;
INSERT INTO inventory_movements SELECT * FROM _size_backup_movements;
DROP TABLE _size_backup_items;
DROP TABLE _size_backup_variants;
DROP TABLE _size_backup_reservations;
DROP TABLE _size_backup_movements;

CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_inventory_reservations_expiry ON inventory_reservations(status, expires_at);
CREATE INDEX idx_inventory_movements_variant ON inventory_movements(product_id, colour_key, size_eu, created_at);
CREATE UNIQUE INDEX idx_inventory_sale_once ON inventory_movements(order_id, product_id, colour_key, size_eu)
  WHERE reason = 'sale' AND order_id IS NOT NULL;

-- Reservation writes and payment transitions run atomically in SQLite.
CREATE TRIGGER inventory_reserve_guard
BEFORE INSERT ON inventory_reservations
BEGIN
  SELECT CASE WHEN NEW.status != 'reserved' OR NOT EXISTS (
    SELECT 1 FROM inventory_variants
    WHERE product_id = NEW.product_id AND colour_key = NEW.colour_key
      AND size_eu = NEW.size_eu AND on_hand - reserved >= NEW.quantity
  ) THEN RAISE(ABORT, 'inventory_unavailable') END;
END;

CREATE TRIGGER inventory_reserve_apply
AFTER INSERT ON inventory_reservations
BEGIN
  UPDATE inventory_variants SET reserved = reserved + NEW.quantity,
    revision = revision + 1, updated_at = datetime('now')
  WHERE product_id = NEW.product_id AND colour_key = NEW.colour_key AND size_eu = NEW.size_eu;
END;

CREATE TRIGGER inventory_reservation_transition_guard
BEFORE UPDATE OF status ON inventory_reservations
WHEN OLD.status != NEW.status AND (OLD.status != 'reserved' OR NEW.status NOT IN ('sold', 'released'))
BEGIN
  SELECT RAISE(ABORT, 'invalid_inventory_transition');
END;

CREATE TRIGGER inventory_reservation_transition_apply
AFTER UPDATE OF status ON inventory_reservations
WHEN OLD.status = 'reserved' AND NEW.status IN ('sold', 'released')
BEGIN
  UPDATE inventory_variants SET reserved = reserved - OLD.quantity,
    on_hand = on_hand - CASE WHEN NEW.status = 'sold' THEN OLD.quantity ELSE 0 END,
    revision = revision + 1, updated_at = datetime('now')
  WHERE product_id = OLD.product_id AND colour_key = OLD.colour_key AND size_eu = OLD.size_eu;
  INSERT INTO inventory_movements (id, product_id, colour_key, size_eu, quantity_delta, reason, order_id, actor)
  SELECT lower(hex(randomblob(16))), OLD.product_id, OLD.colour_key, OLD.size_eu,
    -OLD.quantity, 'sale', OLD.order_id, 'payment'
  WHERE NEW.status = 'sold';
END;

CREATE TRIGGER inventory_order_paid
AFTER UPDATE OF payment_status ON orders
WHEN OLD.payment_status != 'paid' AND NEW.payment_status = 'paid'
BEGIN
  UPDATE inventory_reservations SET status = 'sold', updated_at = datetime('now')
  WHERE order_id = NEW.id AND status = 'reserved';
  -- A payment received after release needs staff review before fulfilment.
  UPDATE orders SET fulfilment_status = 'return_in_review', updated_at = datetime('now')
  WHERE id = NEW.id AND EXISTS (
    SELECT 1 FROM inventory_reservations WHERE order_id = NEW.id AND status = 'released'
  );
END;

CREATE TRIGGER inventory_order_failed
AFTER UPDATE OF payment_status ON orders
WHEN OLD.payment_status = 'pending' AND NEW.payment_status = 'failed'
BEGIN
  UPDATE inventory_reservations SET status = 'released', updated_at = datetime('now')
  WHERE order_id = NEW.id AND status = 'reserved';
END;

