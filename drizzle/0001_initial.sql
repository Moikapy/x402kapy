-- x402kapy initial schema
CREATE TABLE IF NOT EXISTS services (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  endpoint TEXT NOT NULL,
  method TEXT NOT NULL DEFAULT 'GET',
  category TEXT NOT NULL DEFAULT 'api',
  mime_type TEXT DEFAULT 'application/json',
  pay_to TEXT NOT NULL,
  network TEXT NOT NULL DEFAULT 'eip155:8453',
  kapy_price TEXT,
  usdc_price TEXT,
  accepts_tokens TEXT NOT NULL DEFAULT 'kapy,usdc',
  homepage TEXT,
  author TEXT,
  author_address TEXT,
  tags TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_services_status ON services(status);
CREATE INDEX IF NOT EXISTS idx_services_category ON services(category);
CREATE INDEX IF NOT EXISTS idx_services_pay_to ON services(pay_to);