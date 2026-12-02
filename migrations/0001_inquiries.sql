CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  project_type TEXT NOT NULL,
  requirements_json TEXT NOT NULL DEFAULT '[]',
  budget TEXT,
  timeline TEXT,
  message TEXT,
  locale TEXT NOT NULL DEFAULT 'en' CHECK (locale IN ('en', 'my')),
  template TEXT,
  consent INTEGER NOT NULL DEFAULT 1 CHECK (consent = 1),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS inquiries_created_at_idx
  ON inquiries (created_at DESC);
