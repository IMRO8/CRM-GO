CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TABLE modules (
  name text PRIMARY KEY,
  label text NOT NULL,
  icon text NOT NULL DEFAULT 'mdi-view-grid-outline',
  position integer NOT NULL DEFAULT 0,
  enabled boolean NOT NULL DEFAULT true
);

CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  full_name text NOT NULL,
  enabled boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE user_roles (
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role text NOT NULL,
  PRIMARY KEY (user_id, role)
);

CREATE TABLE doctype_definitions (
  name text PRIMARY KEY,
  label text NOT NULL,
  module text NOT NULL REFERENCES modules(name),
  icon text NOT NULL DEFAULT 'mdi-file-document-outline',
  autoname text NOT NULL DEFAULT '.YYYY.-.#####',
  title_field text,
  fields jsonb NOT NULL DEFAULT '[]'::jsonb,
  list_fields text[] NOT NULL DEFAULT '{}',
  search_fields text[] NOT NULL DEFAULT '{}',
  permissions jsonb NOT NULL DEFAULT '{}'::jsonb,
  workflow jsonb NOT NULL DEFAULT '{}'::jsonb,
  is_submittable boolean NOT NULL DEFAULT false,
  track_changes boolean NOT NULL DEFAULT true,
  system boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doctype text NOT NULL REFERENCES doctype_definitions(name),
  name text NOT NULL,
  owner_id uuid REFERENCES users(id),
  docstatus smallint NOT NULL DEFAULT 0 CHECK (docstatus IN (0,1,2)),
  workflow_state text NOT NULL DEFAULT 'Draft',
  version integer NOT NULL DEFAULT 1,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  search_text text NOT NULL DEFAULT '',
  search_vector tsvector GENERATED ALWAYS AS (to_tsvector('simple', search_text)) STORED,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (doctype, name)
);
CREATE INDEX documents_doctype_updated_idx ON documents (doctype, updated_at DESC);
CREATE INDEX documents_search_vector_idx ON documents USING gin(search_vector);
CREATE INDEX documents_search_trgm_idx ON documents USING gin(search_text gin_trgm_ops);
CREATE INDEX documents_data_idx ON documents USING gin(data jsonb_path_ops);

CREATE TABLE number_series (
  series_key text PRIMARY KEY,
  current_value bigint NOT NULL DEFAULT 0
);

CREATE TABLE document_versions (
  id bigserial PRIMARY KEY,
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  version integer NOT NULL,
  data jsonb NOT NULL,
  changed_by uuid REFERENCES users(id),
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE audit_log (
  id bigserial PRIMARY KEY,
  actor_id uuid REFERENCES users(id),
  action text NOT NULL,
  doctype text,
  document_id uuid,
  document_name text,
  before_data jsonb,
  after_data jsonb,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_log_document_idx ON audit_log(document_id, created_at DESC);

CREATE TABLE comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  author_id uuid REFERENCES users(id),
  content text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE workflow_actions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid NOT NULL REFERENCES documents(id) ON DELETE CASCADE,
  action text NOT NULL,
  from_state text,
  to_state text NOT NULL,
  actor_id uuid REFERENCES users(id),
  note text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title text NOT NULL,
  body text NOT NULL,
  route text,
  read_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE ledger_entries (
  id bigserial PRIMARY KEY,
  voucher_type text NOT NULL,
  voucher_id uuid NOT NULL,
  voucher_name text NOT NULL,
  posting_date date NOT NULL,
  account text NOT NULL,
  party_type text,
  party text,
  debit numeric(18,2) NOT NULL DEFAULT 0,
  credit numeric(18,2) NOT NULL DEFAULT 0,
  remarks text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (debit >= 0 AND credit >= 0),
  CHECK (NOT (debit > 0 AND credit > 0))
);
CREATE INDEX ledger_account_date_idx ON ledger_entries(account, posting_date, id);

CREATE TABLE stock_ledger_entries (
  id bigserial PRIMARY KEY,
  voucher_type text NOT NULL,
  voucher_id uuid NOT NULL,
  voucher_name text NOT NULL,
  posting_date date NOT NULL,
  item text NOT NULL,
  warehouse text NOT NULL,
  actual_qty numeric(18,6) NOT NULL,
  valuation_rate numeric(18,6) NOT NULL DEFAULT 0,
  stock_value_difference numeric(18,2) NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX stock_item_warehouse_date_idx ON stock_ledger_entries(item, warehouse, posting_date, id);

