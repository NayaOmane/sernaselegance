CREATE TABLE IF NOT EXISTS operations_alerts (
  alert_key TEXT PRIMARY KEY,
  failure_count INTEGER NOT NULL DEFAULT 0,
  pending_count INTEGER NOT NULL DEFAULT 0,
  last_sent_at INTEGER
);
