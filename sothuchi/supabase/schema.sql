-- =====================================================================
-- SỔ THU CHI HOMESTAY - SUPABASE SCHEMA
-- Chạy toàn bộ script này trong Supabase Dashboard -> SQL Editor -> New Query
-- =====================================================================

-- 1. Bảng Cấu hình ứng dụng (app_settings)
CREATE TABLE IF NOT EXISTS public.app_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  seq INTEGER NOT NULL DEFAULT 1000,
  t_opex INTEGER NOT NULL DEFAULT 1000,
  t_capex INTEGER NOT NULL DEFAULT 1000000,
  pos_fail BOOLEAN NOT NULL DEFAULT FALSE,
  theme TEXT NOT NULL DEFAULT 'auto',
  banner BOOLEAN NOT NULL DEFAULT TRUE,
  pos_last_ok BIGINT NOT NULL DEFAULT 0,
  pos_err BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Bảng Homestay / Tài sản (properties)
CREATE TABLE IF NOT EXISTS public.properties (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  lifecycle TEXT NOT NULL CHECK (lifecycle IN ('operating', 'building', 'planning')),
  shared BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- 3. Bảng Dự án xây dựng (projects)
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  property_id TEXT NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('new_build', 'renovation', 'shared')),
  budget BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active'
);

-- 4. Bảng Hạng mục thi công (work_packages)
CREATE TABLE IF NOT EXISTS public.work_packages (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  group_name TEXT NOT NULL,
  name TEXT NOT NULL,
  budget BIGINT NOT NULL DEFAULT 0,
  sort INTEGER NOT NULL DEFAULT 0
);

-- 5. Bảng Hóa đơn OCR & Ảnh (receipts)
CREATE TABLE IF NOT EXISTS public.receipts (
  id TEXT PRIMARY KEY,
  vendor TEXT NOT NULL,
  total BIGINT NOT NULL DEFAULT 0,
  date TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  conf NUMERIC(5,2) NOT NULL DEFAULT 1,
  image_data TEXT
);

-- 6. Bảng Giao dịch Thu / Chi (transactions)
CREATE TABLE IF NOT EXISTS public.transactions (
  id TEXT PRIMARY KEY,
  property_id TEXT,
  type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
  cost_type TEXT NOT NULL CHECK (cost_type IN ('opex', 'capex')),
  amount BIGINT NOT NULL DEFAULT 0,
  category_id TEXT,
  project_id TEXT,
  wp_id TEXT,
  contractor_id TEXT,
  date TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL CHECK (source IN ('voice', 'receipt', 'manual', 'pos')),
  status TEXT NOT NULL CHECK (status IN ('draft', 'confirmed')),
  confidence NUMERIC(5,2) NOT NULL DEFAULT 1,
  receipt_id TEXT,
  voice_text TEXT NOT NULL DEFAULT '',
  allocations JSONB,
  split_mode TEXT,
  flags JSONB NOT NULL DEFAULT '[]'::jsonb,
  conf JSONB,
  amb JSONB,
  hint JSONB,
  dup_of TEXT,
  created_at BIGINT NOT NULL
);

-- 7. Bảng Doanh thu POS theo ngày (pos_revenues)
CREATE TABLE IF NOT EXISTS public.pos_revenues (
  date TEXT NOT NULL,
  property_id TEXT NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  gross BIGINT NOT NULL DEFAULT 0,
  synced_at BIGINT NOT NULL,
  PRIMARY KEY (date, property_id)
);

-- 8. Bảng Lịch sử kiểm toán (audit_logs)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id BIGINT PRIMARY KEY,
  tx_id TEXT NOT NULL,
  at BIGINT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT ''
);

-- =====================================================================
-- PHÂN QUYỀN TRUY CẬP (Table Grants & RLS Policies cho Publishable/Anon Key)
-- =====================================================================
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;

ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.work_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.receipts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pos_revenues ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

DO $$
DECLARE
  t TEXT;
BEGIN
  FOREACH t IN ARRAY ARRAY['app_settings', 'properties', 'projects', 'work_packages', 'receipts', 'transactions', 'pos_revenues', 'audit_logs']
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS "Allow public full access on %I" ON public.%I', t, t);
    EXECUTE format('CREATE POLICY "Allow public full access on %I" ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)', t, t);
  END LOOP;
END $$;
