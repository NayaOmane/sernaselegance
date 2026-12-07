CREATE TABLE IF NOT EXISTS payment_webhook_events (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  provider_reference TEXT,
  order_id TEXT,
  verification_outcome TEXT NOT NULL
    CHECK (verification_outcome IN ('accepted', 'rejected', 'ignored', 'invalid_payload')),
  received_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_payment_webhook_events_provider_event
  ON payment_webhook_events(event_type, provider_reference)
  WHERE provider_reference IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_payment_webhook_events_order_id
  ON payment_webhook_events(order_id);
