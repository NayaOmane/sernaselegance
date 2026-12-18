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
