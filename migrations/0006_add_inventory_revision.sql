-- Used for optimistic concurrency when staff edit inventory.
ALTER TABLE inventory_variants ADD COLUMN revision INTEGER NOT NULL DEFAULT 0
  CHECK (typeof(revision) = 'integer' AND revision >= 0);
