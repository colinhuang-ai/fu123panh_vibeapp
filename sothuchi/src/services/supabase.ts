import { createClient } from '@supabase/supabase-js';
import {
  AppState,
  AuditRecord,
  Project,
  Property,
  Receipt,
  Transaction,
  WorkPackage
} from '../types';

export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://mobhledxoccsfyjnzalf.supabase.co';
export const SUPABASE_KEY =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  'sb_publishable_424gX6MU0r8xoZQLVMcShg_0SecuC6c';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export type CloudSyncStatus =
  | 'connecting'
  | 'synced'
  | 'syncing'
  | 'missing_tables'
  | 'error';

export const SUPABASE_SCHEMA_SQL = `-- Chạy script này trong Supabase Dashboard -> SQL Editor -> New Query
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

CREATE TABLE IF NOT EXISTS public.properties (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  name TEXT NOT NULL,
  lifecycle TEXT NOT NULL CHECK (lifecycle IN ('operating', 'building', 'planning')),
  shared BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  property_id TEXT NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('new_build', 'renovation', 'shared')),
  budget BIGINT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS public.work_packages (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  group_name TEXT NOT NULL,
  name TEXT NOT NULL,
  budget BIGINT NOT NULL DEFAULT 0,
  sort INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.receipts (
  id TEXT PRIMARY KEY,
  vendor TEXT NOT NULL,
  total BIGINT NOT NULL DEFAULT 0,
  date TEXT NOT NULL,
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  conf NUMERIC(5,2) NOT NULL DEFAULT 1,
  image_data TEXT
);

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

CREATE TABLE IF NOT EXISTS public.pos_revenues (
  date TEXT NOT NULL,
  property_id TEXT NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  gross BIGINT NOT NULL DEFAULT 0,
  synced_at BIGINT NOT NULL,
  PRIMARY KEY (date, property_id)
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id BIGINT PRIMARY KEY,
  tx_id TEXT NOT NULL,
  at BIGINT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT ''
);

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
END $$;`;

function isMissingTableError(err: any): boolean {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '').toLowerCase();
  return (
    code === 'PGRST205' ||
    code === '42P01' ||
    msg.includes('could not find the table') ||
    msg.includes('relation') ||
    msg.includes('not found')
  );
}

export async function fetchAppStateFromSupabase(): Promise<
  | { status: 'missing_tables'; error: string }
  | { status: 'empty' }
  | { status: 'error'; error: string }
  | { status: 'loaded'; state: AppState; images: Record<string, string> }
> {
  try {
    const [
      settingsRes,
      propsRes,
      projsRes,
      wpsRes,
      receiptsRes,
      txRes,
      posRes,
      auditRes
    ] = await Promise.all([
      supabase.from('app_settings').select('*').eq('id', 'default').maybeSingle(),
      supabase.from('properties').select('*').order('sort_order', { ascending: true }),
      supabase.from('projects').select('*'),
      supabase.from('work_packages').select('*').order('sort', { ascending: true }),
      supabase.from('receipts').select('*'),
      supabase.from('transactions').select('*'),
      supabase.from('pos_revenues').select('*'),
      supabase.from('audit_logs').select('*').order('id', { ascending: false }).limit(400)
    ]);

    const firstError =
      propsRes.error ||
      settingsRes.error ||
      projsRes.error ||
      wpsRes.error ||
      receiptsRes.error ||
      txRes.error ||
      posRes.error ||
      auditRes.error;

    if (firstError) {
      if (isMissingTableError(firstError)) {
        return {
          status: 'missing_tables',
          error: 'Chưa khởi tạo bảng trên Supabase. Hãy chạy script SQL trong Cài đặt.'
        };
      }
      return { status: 'error', error: firstError.message || 'Lỗi kết nối Supabase' };
    }

    if (!propsRes.data || propsRes.data.length === 0) {
      return { status: 'empty' };
    }

    const properties: Property[] = propsRes.data.map((r: any) => ({
      id: r.id,
      code: r.code,
      name: r.name,
      lifecycle: r.lifecycle,
      shared: Boolean(r.shared)
    }));

    const projects: Project[] = (projsRes.data || []).map((r: any) => ({
      id: r.id,
      propertyId: r.property_id,
      name: r.name,
      type: r.type,
      budget: Number(r.budget),
      status: r.status || 'active'
    }));

    const wps: WorkPackage[] = (wpsRes.data || []).map((r: any) => ({
      id: r.id,
      projectId: r.project_id,
      group: r.group_name,
      name: r.name,
      budget: Number(r.budget),
      sort: Number(r.sort)
    }));

    const receipts: Record<string, Receipt> = {};
    const images: Record<string, string> = {};
    (receiptsRes.data || []).forEach((r: any) => {
      receipts[r.id] = {
        id: r.id,
        vendor: r.vendor,
        total: Number(r.total),
        date: r.date,
        items: r.items || [],
        conf: Number(r.conf)
      };
      if (r.image_data) {
        images[r.id] = r.image_data;
      }
    });

    const tx: Transaction[] = (txRes.data || []).map((r: any) => ({
      id: r.id,
      propertyId: r.property_id || null,
      type: r.type,
      costType: r.cost_type,
      amount: Number(r.amount),
      categoryId: r.category_id || null,
      projectId: r.project_id || null,
      wpId: r.wp_id || null,
      contractorId: r.contractor_id || null,
      date: r.date,
      note: r.note || '',
      source: r.source,
      status: r.status,
      confidence: Number(r.confidence ?? 1),
      receiptId: r.receipt_id || null,
      voiceText: r.voice_text || '',
      allocations: r.allocations || null,
      splitMode: r.split_mode || null,
      flags: r.flags || [],
      conf: r.conf || undefined,
      amb: r.amb || null,
      hint: r.hint || null,
      dupOf: r.dup_of || null,
      createdAt: Number(r.created_at)
    }));

    const pos: Record<string, Record<string, { gross: number; syncedAt: number }>> = {};
    (posRes.data || []).forEach((r: any) => {
      pos[r.date] = pos[r.date] || {};
      pos[r.date][r.property_id] = {
        gross: Number(r.gross),
        syncedAt: Number(r.synced_at)
      };
    });

    const audit: AuditRecord[] = (auditRes.data || []).map((r: any) => ({
      id: Number(r.id),
      txId: r.tx_id,
      at: Number(r.at),
      action: r.action,
      detail: r.detail || ''
    }));

    const sRow = settingsRes.data;
    const state: AppState = {
      version: 1,
      seq: sRow ? Number(sRow.seq) : 1500,
      settings: {
        tOpex: sRow ? Number(sRow.t_opex) : 1000,
        tCapex: sRow ? Number(sRow.t_capex) : 1000000,
        posFail: sRow ? Boolean(sRow.pos_fail) : false,
        theme: (sRow?.theme as any) || 'auto',
        banner: sRow ? Boolean(sRow.banner) : true
      },
      properties,
      projects,
      wps,
      tx,
      receipts,
      pos,
      posMeta: {
        lastOk: sRow && sRow.pos_last_ok ? Number(sRow.pos_last_ok) : Date.now(),
        err: sRow ? Boolean(sRow.pos_err) : false
      },
      audit
    };

    return { status: 'loaded', state, images };
  } catch (e: any) {
    return { status: 'error', error: e?.message || 'Lỗi không xác định khi tải từ Supabase' };
  }
}

function mapTransactionToRow(t: Transaction) {
  return {
    id: t.id,
    property_id: t.propertyId || null,
    type: t.type,
    cost_type: t.costType,
    amount: Math.round(t.amount || 0),
    category_id: t.categoryId || null,
    project_id: t.projectId || null,
    wp_id: t.wpId || null,
    contractor_id: t.contractorId || null,
    date: t.date,
    note: t.note || '',
    source: t.source,
    status: t.status,
    confidence: t.confidence ?? 1,
    receipt_id: t.receiptId || null,
    voice_text: t.voiceText || '',
    allocations: t.allocations || null,
    split_mode: t.splitMode || null,
    flags: t.flags || [],
    conf: t.conf || null,
    amb: t.amb || null,
    hint: t.hint || null,
    dup_of: t.dupOf || null,
    created_at: Math.round(t.createdAt || Date.now())
  };
}

export async function pushFullStateToSupabase(
  state: AppState,
  images: Record<string, string>,
  clearExisting = false
): Promise<{ ok: boolean; error?: string; missingTables?: boolean }> {
  try {
    if (clearExisting) {
      await Promise.all([
        supabase.from('transactions').delete().neq('id', '__none__'),
        supabase.from('receipts').delete().neq('id', '__none__'),
        supabase.from('pos_revenues').delete().neq('date', '__none__'),
        supabase.from('audit_logs').delete().gte('id', 0),
        supabase.from('work_packages').delete().neq('id', '__none__'),
        supabase.from('projects').delete().neq('id', '__none__')
      ]);
    }

    const settingsRow = {
      id: 'default',
      seq: state.seq,
      t_opex: state.settings.tOpex,
      t_capex: state.settings.tCapex,
      pos_fail: state.settings.posFail,
      theme: state.settings.theme,
      banner: state.settings.banner,
      pos_last_ok: state.posMeta.lastOk,
      pos_err: state.posMeta.err,
      updated_at: new Date().toISOString()
    };

    const { error: setErr } = await supabase.from('app_settings').upsert(settingsRow);
    if (setErr) {
      return {
        ok: false,
        error: setErr.message,
        missingTables: isMissingTableError(setErr)
      };
    }

    const propRows = state.properties.map((p, idx) => ({
      id: p.id,
      code: p.code,
      name: p.name,
      lifecycle: p.lifecycle,
      shared: Boolean(p.shared),
      sort_order: idx
    }));
    if (propRows.length) {
      const { error } = await supabase.from('properties').upsert(propRows);
      if (error) return { ok: false, error: error.message };
    }

    const projRows = state.projects.map(p => ({
      id: p.id,
      property_id: p.propertyId,
      name: p.name,
      type: p.type,
      budget: Math.round(p.budget),
      status: p.status
    }));
    if (projRows.length) {
      const { error } = await supabase.from('projects').upsert(projRows);
      if (error) return { ok: false, error: error.message };
    }

    const wpRows = state.wps.map(w => ({
      id: w.id,
      project_id: w.projectId,
      group_name: w.group,
      name: w.name,
      budget: Math.round(w.budget),
      sort: w.sort
    }));
    if (wpRows.length) {
      const { error } = await supabase.from('work_packages').upsert(wpRows);
      if (error) return { ok: false, error: error.message };
    }

    const receiptRows = Object.values(state.receipts).map(r => ({
      id: r.id,
      vendor: r.vendor,
      total: Math.round(r.total),
      date: r.date,
      items: r.items,
      conf: r.conf,
      image_data: images[r.id] || null
    }));
    if (receiptRows.length) {
      const { error } = await supabase.from('receipts').upsert(receiptRows);
      if (error) return { ok: false, error: error.message };
    }

    const txRows = state.tx.map(mapTransactionToRow);
    if (txRows.length) {
      // Batch in chunks of 100
      for (let i = 0; i < txRows.length; i += 100) {
        const chunk = txRows.slice(i, i + 100);
        const { error } = await supabase.from('transactions').upsert(chunk);
        if (error) return { ok: false, error: error.message };
      }
    }

    const posRows: { date: string; property_id: string; gross: number; synced_at: number }[] = [];
    Object.keys(state.pos).forEach(date => {
      Object.keys(state.pos[date]).forEach(propId => {
        posRows.push({
          date,
          property_id: propId,
          gross: Math.round(state.pos[date][propId].gross),
          synced_at: Math.round(state.pos[date][propId].syncedAt)
        });
      });
    });
    if (posRows.length) {
      for (let i = 0; i < posRows.length; i += 100) {
        const chunk = posRows.slice(i, i + 100);
        const { error } = await supabase.from('pos_revenues').upsert(chunk);
        if (error) return { ok: false, error: error.message };
      }
    }

    const auditRows = state.audit.map(a => ({
      id: a.id,
      tx_id: a.txId,
      at: a.at,
      action: a.action,
      detail: a.detail || ''
    }));
    if (auditRows.length) {
      const { error } = await supabase.from('audit_logs').upsert(auditRows);
      if (error) return { ok: false, error: error.message };
    }

    return { ok: true };
  } catch (e: any) {
    return { ok: false, error: e?.message || 'Lỗi đồng bộ lên Supabase' };
  }
}

export async function syncTransactionToSupabase(t: Transaction, nextSeq?: number) {
  const tasks: PromiseLike<any>[] = [
    supabase.from('transactions').upsert(mapTransactionToRow(t))
  ];
  if (nextSeq != null) {
    tasks.push(
      supabase
        .from('app_settings')
        .update({ seq: nextSeq, updated_at: new Date().toISOString() })
        .eq('id', 'default')
    );
  }
  await Promise.all(tasks);
}

export async function deleteTransactionFromSupabase(id: string) {
  await supabase.from('transactions').delete().eq('id', id);
}

export async function syncReceiptToSupabase(r: Receipt, imageData?: string) {
  await supabase.from('receipts').upsert({
    id: r.id,
    vendor: r.vendor,
    total: Math.round(r.total),
    date: r.date,
    items: r.items,
    conf: r.conf,
    image_data: imageData || null
  });
}

export async function syncAuditToSupabase(record: AuditRecord) {
  await supabase.from('audit_logs').upsert({
    id: record.id,
    tx_id: record.txId,
    at: record.at,
    action: record.action,
    detail: record.detail || ''
  });
}

export async function syncWorkPackageBudgetToSupabase(wpId: string, budget: number) {
  await supabase
    .from('work_packages')
    .update({ budget: Math.round(budget) })
    .eq('id', wpId);
}

export async function syncPropertyLifecycleToSupabase(propId: string, lifecycle: string) {
  await supabase.from('properties').update({ lifecycle }).eq('id', propId);
}

export async function syncSettingsToSupabase(state: AppState) {
  await supabase.from('app_settings').upsert({
    id: 'default',
    seq: state.seq,
    t_opex: state.settings.tOpex,
    t_capex: state.settings.tCapex,
    pos_fail: state.settings.posFail,
    theme: state.settings.theme,
    banner: state.settings.banner,
    pos_last_ok: state.posMeta.lastOk,
    pos_err: state.posMeta.err,
    updated_at: new Date().toISOString()
  });
}

export async function syncPosToSupabase(
  date: string,
  posByProp: Record<string, { gross: number; syncedAt: number }>,
  posMeta: { lastOk: number; err: boolean }
) {
  const rows = Object.keys(posByProp).map(pid => ({
    date,
    property_id: pid,
    gross: Math.round(posByProp[pid].gross),
    synced_at: Math.round(posByProp[pid].syncedAt)
  }));
  await Promise.all([
    rows.length ? supabase.from('pos_revenues').upsert(rows) : Promise.resolve(),
    supabase
      .from('app_settings')
      .update({
        pos_last_ok: posMeta.lastOk,
        pos_err: posMeta.err,
        updated_at: new Date().toISOString()
      })
      .eq('id', 'default')
  ]);
}
