import React, { createContext, useContext, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  AppState,
  AppSettings,
  AuditRecord,
  DraftTransaction,
  MainTab,
  HomeTab,
  DateRange,
  LedgerFilterType,
  LedgerRange,
  OverlayState,
  Project,
  Property,
  Receipt,
  Transaction,
  WorkPackage,
  TxAllocation
} from '../types';
import { STORAGE_KEY, IMG_STORAGE_KEY, CATS, WP_CONTRACTOR, LIFE } from '../data/constants';
import { buildSeed } from '../data/seed';
import {
  todayStr,
  addDays,
  vnd,
  dmy,
  short,
  median,
  hash,
  delay
} from '../utils/format';
import {
  CloudSyncStatus,
  fetchAppStateFromSupabase,
  pushFullStateToSupabase,
  syncTransactionToSupabase,
  deleteTransactionFromSupabase,
  syncReceiptToSupabase,
  syncAuditToSupabase,
  syncWorkPackageBudgetToSupabase,
  syncPropertyLifecycleToSupabase,
  syncSettingsToSupabase,
  syncPosToSupabase
} from '../services/supabase';

interface SplitResult {
  ids: string[];
  shares: number[] | null;
  err: string | null;
}

interface WarningItem {
  k: 'warn' | 'err' | 'info';
  m: string;
}

interface CapexLine {
  propertyId: string;
  projectId: string;
  wpId: string;
  amount: number;
}

export interface BatchReceiptEntry {
  receipt: Receipt;
  imageData?: string;
  tx: Transaction;
  auditRecord: AuditRecord;
}

interface LedgerContextType {
  state: AppState;
  images: Record<string, string>;
  setImage: (id: string, dataUrl: string) => void;
  cloudStatus: CloudSyncStatus;
  cloudError: string | null;
  syncWithCloud: (forcePush?: boolean) => Promise<void>;
  activeTab: MainTab;
  setActiveTab: (t: MainTab) => void;
  homeTab: HomeTab;
  setHomeTab: (t: HomeTab) => void;
  range: DateRange;
  setRange: (r: DateRange) => void;
  ledgerFilter: { prop: string; type: LedgerFilterType; range: LedgerRange; q: string };
  setLedgerFilter: (fn: (prev: { prop: string; type: LedgerFilterType; range: LedgerRange; q: string }) => { prop: string; type: LedgerFilterType; range: LedgerRange; q: string }) => void;
  openWp: Record<string, boolean>;
  toggleWp: (id: string) => void;
  posBusy: boolean;
  syncPos: () => Promise<void>;
  overlays: OverlayState[];
  openOverlay: (o: OverlayState) => void;
  closeOverlay: () => void;
  closeAllOverlays: () => void;
  toastMessage: string | null;
  showToast: (m: string) => void;
  editorDraft: DraftTransaction | null;
  setEditorDraft: React.Dispatch<React.SetStateAction<DraftTransaction | null>>;
  startDraft: (init?: Partial<DraftTransaction>) => void;
  editTransaction: (id: string) => void;
  saveDraft: (asDraft: boolean) => boolean;
  deleteTransaction: (id: string) => void;
  addBatchReceipts: (entries: BatchReceiptEntry[], nextSeq: number) => void;
  updateSettings: (s: Partial<AppSettings>) => void;
  resetToSeed: () => void;
  dismissBanner: () => void;
  markFlagSeen: (txId: string, wpId: string) => void;
  mergeDuplicate: (existingTxId: string) => void;
  saveWorkPackageBudget: (wpId: string, budget: number) => void;
  updatePropertyLifecycle: (propId: string, lifecycle: Property['lifecycle']) => void;
  inboxCount: number;
  spentMap: Record<string, number>;
  projStats: (pr: Project) => { budget: number; spent: number; left: number; pct: number; over: number; near: number };
  capexLines: (t: Partial<Transaction>) => CapexLine[];
  agg: (from: string, to: string) => Record<string, { income: number; opex: number; capex: number; pos: number }>;
  prop: (id: string | null | undefined) => Property | undefined;
  propName: (id: string | null | undefined) => string;
  activeProject: (propId: string) => Project | undefined;
  wpsOf: (projectId: string) => WorkPackage[];
  catName: (t: Partial<Transaction>) => string;
  findDup: (d: DraftTransaction) => Transaction | undefined;
  validate: (d: DraftTransaction) => string[];
  warnings: (d: DraftTransaction) => WarningItem[];
  splitShares: (d: DraftTransaction) => SplitResult | null;
  applyHints: (d: DraftTransaction) => void;
  setProperty: (d: DraftTransaction, id: string) => void;
  setCostType: (d: DraftTransaction, ct: 'opex' | 'capex') => void;
}

const LedgerContext = createContext<LedgerContextType | null>(null);

export const LedgerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const j = localStorage.getItem(STORAGE_KEY);
      if (j) {
        const parsed = JSON.parse(j);
        if (parsed.version === 1) return parsed;
      }
    } catch (e) {
      // ignore
    }
    return buildSeed();
  });

  const [images, setImages] = useState<Record<string, string>>(() => {
    try {
      const k = localStorage.getItem(IMG_STORAGE_KEY);
      if (k) return JSON.parse(k);
    } catch (e) {
      // ignore
    }
    return {};
  });

  const [cloudStatus, setCloudStatus] = useState<CloudSyncStatus>('connecting');
  const [cloudError, setCloudError] = useState<string | null>(null);
  const stateRef = useRef(state);
  const imagesRef = useRef(images);
  stateRef.current = state;
  imagesRef.current = images;

  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [homeTab, setHomeTab] = useState<HomeTab>('ops');
  const [range, setRange] = useState<DateRange>('today');
  const [ledgerFilter, setLedgerFilter] = useState<{
    prop: string;
    type: LedgerFilterType;
    range: LedgerRange;
    q: string;
  }>({
    prop: '',
    type: 'all',
    range: '7',
    q: ''
  });
  const [openWp, setOpenWp] = useState<Record<string, boolean>>({});
  const [posBusy, setPosBusy] = useState(false);
  const [overlays, setOverlays] = useState<OverlayState[]>([]);
  const [editorDraft, setEditorDraft] = useState<DraftTransaction | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((m: string) => {
    setToastMessage(m);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Apply theme to document
  useEffect(() => {
    const t = state.settings.theme;
    if (t === 'auto') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', t);
    }
  }, [state.settings.theme]);

  // Persist state locally as cache
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota
    }
  }, [state]);

  // Persist images locally as cache
  useEffect(() => {
    try {
      localStorage.setItem(IMG_STORAGE_KEY, JSON.stringify(images));
    } catch (e) {
      // ignore
    }
  }, [images]);

  const runCloudTask = useCallback(async (fn: () => Promise<void>) => {
    if (cloudStatus === 'missing_tables') return;
    setCloudStatus('syncing');
    try {
      await fn();
      setCloudStatus('synced');
      setCloudError(null);
    } catch (e: any) {
      setCloudStatus('error');
      setCloudError(e?.message || 'Lỗi lưu dữ liệu lên Supabase');
    }
  }, [cloudStatus]);

  const syncWithCloud = useCallback(async (forcePush = false) => {
    setCloudStatus('syncing');
    setCloudError(null);

    if (forcePush) {
      const res = await pushFullStateToSupabase(stateRef.current, imagesRef.current, false);
      if (res.ok) {
        setCloudStatus('synced');
        showToast('Đã đồng bộ toàn bộ dữ liệu lên Supabase');
      } else if (res.missingTables) {
        setCloudStatus('missing_tables');
        setCloudError('Chưa khởi tạo bảng trên Supabase. Hãy chạy script SQL trong Cài đặt.');
        showToast('Bảng Supabase chưa được tạo. Xem mục Cài đặt để lấy SQL.');
      } else {
        setCloudStatus('error');
        setCloudError(res.error || 'Lỗi đẩy dữ liệu lên Supabase');
        showToast('Lỗi đồng bộ Supabase: ' + (res.error || ''));
      }
      return;
    }

    const res = await fetchAppStateFromSupabase();
    if (res.status === 'missing_tables') {
      setCloudStatus('missing_tables');
      setCloudError(res.error);
    } else if (res.status === 'error') {
      setCloudStatus('error');
      setCloudError(res.error);
    } else if (res.status === 'empty') {
      // Seed current state into empty Supabase database
      const pushRes = await pushFullStateToSupabase(stateRef.current, imagesRef.current, false);
      if (pushRes.ok) {
        setCloudStatus('synced');
        showToast('Đã khởi tạo dữ liệu lên Supabase thành công');
      } else {
        setCloudStatus('error');
        setCloudError(pushRes.error || 'Không thể khởi tạo dữ liệu mẫu lên Supabase');
      }
    } else if (res.status === 'loaded') {
      setState(res.state);
      setImages(prev => ({ ...prev, ...res.images }));
      setCloudStatus('synced');
    }
  }, [showToast]);

  // Initial load from Supabase on mount
  useEffect(() => {
    syncWithCloud(false);
  }, [syncWithCloud]);

  const setImage = useCallback((id: string, dataUrl: string) => {
    setImages(prev => ({ ...prev, [id]: dataUrl }));
  }, []);

  const openOverlay = useCallback((o: OverlayState) => {
    setOverlays(prev => [...prev, o]);
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlays(prev => prev.slice(0, prev.length - 1));
  }, []);

  const closeAllOverlays = useCallback(() => {
    setOverlays([]);
    setEditorDraft(null);
  }, []);

  const toggleWp = useCallback((id: string) => {
    setOpenWp(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const prop = useCallback((id: string | null | undefined): Property | undefined => {
    if (!id) return undefined;
    return state.properties.find(p => p.id === id);
  }, [state.properties]);

  const propName = useCallback((id: string | null | undefined): string => {
    const p = prop(id);
    return p ? (p.shared ? p.name : p.code + ' ' + p.name) : 'Chưa chọn homestay';
  }, [prop]);

  const activeProject = useCallback((propId: string): Project | undefined => {
    return state.projects.find(p => p.propertyId === propId && p.status === 'active');
  }, [state.projects]);

  const wpsOf = useCallback((projectId: string): WorkPackage[] => {
    return state.wps.filter(w => w.projectId === projectId);
  }, [state.wps]);

  const catName = useCallback((t: Partial<Transaction>): string => {
    if (t.type === 'income' || t.costType === 'opex') {
      const c = CATS.find(c => c.id === t.categoryId);
      return c ? c.name : 'Chưa chọn hạng mục';
    }
    const w = state.wps.find(w => w.id === t.wpId);
    return w ? w.name : 'Chưa chọn hạng mục';
  }, [state.wps]);

  const allocs = useCallback((t: Partial<Transaction>): TxAllocation[] => {
    if (t.allocations && t.allocations.length) return t.allocations;
    return [{ propertyId: t.propertyId || '', share: t.amount || 0 }];
  }, []);

  const capexLines = useCallback((t: Partial<Transaction>): CapexLine[] => {
    return allocs(t)
      .map(a => {
        const pr = activeProject(a.propertyId);
        if (!pr) return null;
        const orig = state.wps.find(w => w.id === t.wpId);
        let wp = a.propertyId === t.propertyId ? orig : null;
        if (!wp || wp.projectId !== pr.id) {
          wp =
            state.wps.find(w => w.projectId === pr.id && orig && w.name === orig.name) ||
            state.wps.find(w => w.projectId === pr.id && w.name === 'Chi phí chung & khác');
        }
        return wp ? { propertyId: a.propertyId, projectId: pr.id, wpId: wp.id, amount: a.share } : null;
      })
      .filter((x): x is CapexLine => Boolean(x));
  }, [allocs, activeProject, state.wps]);

  const spentMap = useMemo(() => {
    const m: Record<string, number> = {};
    state.tx.forEach(t => {
      if (t.status !== 'confirmed' || t.type !== 'expense' || t.costType !== 'capex') return;
      capexLines(t).forEach(l => {
        m[l.wpId] = (m[l.wpId] || 0) + l.amount;
      });
    });
    return m;
  }, [state.tx, capexLines]);

  const projStats = useCallback((pr: Project) => {
    const ws = wpsOf(pr.id);
    const spent = ws.reduce((a, w) => a + (spentMap[w.id] || 0), 0);
    const budget = ws.reduce((a, w) => a + w.budget, 0) || pr.budget;
    return {
      budget,
      spent,
      left: budget - spent,
      pct: budget ? spent / budget : 0,
      over: ws.filter(w => (spentMap[w.id] || 0) > w.budget).length,
      near: ws.filter(w => {
        const x = (spentMap[w.id] || 0) / w.budget;
        return x >= 0.9 && x <= 1;
      }).length
    };
  }, [wpsOf, spentMap]);

  const agg = useCallback((from: string, to: string) => {
    const by: Record<string, { income: number; opex: number; capex: number; pos: number }> = {};
    const e = (id: string) => by[id] || (by[id] = { income: 0, opex: 0, capex: 0, pos: 0 });

    Object.keys(state.pos).forEach(d => {
      if (d >= from && d <= to) {
        Object.keys(state.pos[d]).forEach(id => {
          e(id).income += state.pos[d][id].gross;
          e(id).pos += state.pos[d][id].gross;
        });
      }
    });

    state.tx.forEach(t => {
      if (t.status !== 'confirmed' || t.date < from || t.date > to) return;
      if (t.type === 'income') {
        allocs(t).forEach(a => {
          if (a.propertyId) e(a.propertyId).income += a.share;
        });
      } else if (t.costType === 'opex') {
        allocs(t).forEach(a => {
          if (a.propertyId) e(a.propertyId).opex += a.share;
        });
      } else {
        capexLines(t).forEach(l => {
          e(l.propertyId).capex += l.amount;
        });
      }
    });

    return by;
  }, [state.pos, state.tx, allocs, capexLines]);

  const inboxCount = useMemo(() => {
    return (
      state.tx.filter(t => t.status === 'draft').length +
      state.tx.filter(t => t.status === 'confirmed' && (t.flags || []).some(f => !f.reviewed)).length
    );
  }, [state.tx]);

  const createAuditRecord = useCallback((txId: string, action: string, detail: string): AuditRecord => {
    const maxId = stateRef.current.audit.reduce((m, r) => Math.max(m, r.id), 0);
    const record: AuditRecord = {
      id: maxId + 1,
      txId,
      at: Date.now(),
      action,
      detail: detail || ''
    };
    setState(prev => {
      const nextAudit = [record, ...prev.audit];
      if (nextAudit.length > 400) nextAudit.length = 400;
      return { ...prev, audit: nextAudit };
    });
    runCloudTask(() => syncAuditToSupabase(record));
    return record;
  }, [runCloudTask]);

  const splitShares = useCallback((d: DraftTransaction): SplitResult | null => {
    if (!d.split.on) return null;
    const ids = Object.keys(d.split.sel).filter(k => d.split.sel[k]);
    if (ids.length < 2) return { ids, shares: null, err: 'Chọn ít nhất 2 homestay để chia' };
    let shares: number[];
    if (d.split.mode === 'even') {
      shares = ids.map(() => Math.floor(d.amount / ids.length));
    } else {
      const sum = ids.reduce((a, id) => a + (+d.split.pct[id] || 0), 0);
      if (Math.abs(sum - 100) > 0.05) {
        return {
          ids,
          shares: null,
          err: 'Tỷ lệ phải cộng đủ 100% (đang ' + +sum.toFixed(2) + '%)'
        };
      }
      shares = ids.map(id => Math.round((d.amount * (+d.split.pct[id] || 0)) / 100));
    }
    shares[0] += d.amount - shares.reduce((a, b) => a + b, 0);
    return { ids, shares, err: null };
  }, []);

  const draftLines = useCallback((d: DraftTransaction): CapexLine[] => {
    if (d.type !== 'expense' || d.costType !== 'capex') return [];
    const sh = splitShares(d);
    const tmp: Partial<Transaction> = {
      propertyId: sh && sh.ids.length ? sh.ids[0] : d.propertyId,
      wpId: d.wpId,
      amount: d.amount,
      allocations: sh && sh.shares ? sh.ids.map((id, i) => ({ propertyId: id, share: sh.shares![i] })) : null
    };
    return capexLines(tmp);
  }, [splitShares, capexLines]);

  const findDup = useCallback((d: DraftTransaction): Transaction | undefined => {
    if (!d.amount) return undefined;
    return state.tx.find(
      t =>
        t.id !== d.id &&
        t.type === d.type &&
        t.date === d.date &&
        Math.abs(t.amount - d.amount) <= Math.max(1, d.amount * 0.01) &&
        (!t.propertyId || !d.propertyId || t.propertyId === d.propertyId) &&
        !(d.receiptId && t.receiptId === d.receiptId)
    );
  }, [state.tx]);

  const validate = useCallback((d: DraftTransaction): string[] => {
    const e: string[] = [];
    if (!(d.amount > 0)) e.push('Nhập số tiền');
    if (d.amb) e.push('Xác nhận đơn vị tiền (nghìn hay triệu)');
    if (d.split.on) {
      const sh = splitShares(d);
      if (sh && sh.err) e.push(sh.err);
    } else if (!d.propertyId) {
      e.push('Chọn homestay');
    }
    if (d.type === 'income' || d.costType === 'opex') {
      if (!d.categoryId) e.push('Chọn hạng mục ' + (d.type === 'income' ? 'thu' : 'chi'));
    } else {
      const pids = d.split.on ? Object.keys(d.split.sel).filter(k => d.split.sel[k]) : [d.propertyId];
      pids.filter(Boolean).forEach(id => {
        if (!activeProject(id!)) {
          e.push(propName(id) + ' chưa có dự án xây dựng. Chuyển sang chi vận hành hoặc chọn homestay khác');
        }
      });
      if (!d.wpId) e.push('Chọn hạng mục thi công');
    }
    if (!d.date) e.push('Chọn ngày');
    return e;
  }, [splitShares, activeProject, propName]);

  const warnings = useCallback((d: DraftTransaction): WarningItem[] => {
    const w: WarningItem[] = [];
    if (d.amount > 0 && d.type === 'expense') {
      if (d.costType === 'opex' && d.amount > 20e6) {
        w.push({
          k: 'warn',
          m: 'Khoản chi vận hành lớn bất thường (' + short(d.amount) + '). Có phải khoản đầu tư xây dựng?'
        });
      }
      if (d.costType === 'capex' && d.amount < 200e3) {
        w.push({
          k: 'warn',
          m: 'Khoản đầu tư xây dựng khá nhỏ (' + vnd(d.amount) + '). Kiểm tra lại đơn vị tiền.'
        });
      }
      if (d.costType === 'opex' && d.categoryId) {
        const same = state.tx
          .filter(
            t =>
              t.id !== d.id &&
              t.status === 'confirmed' &&
              t.type === 'expense' &&
              t.costType === 'opex' &&
              t.categoryId === d.categoryId
          )
          .map(t => t.amount);
        if (same.length >= 3) {
          const m = median(same);
          if (m > 0 && d.amount >= m * 5) {
            w.push({
              k: 'warn',
              m: 'Lớn gấp ' + Math.round(d.amount / m) + ' lần thường lệ (trung vị ' + vnd(m) + ').'
            });
          } else if (m > 0 && d.amount <= m / 10) {
            w.push({
              k: 'warn',
              m: 'Nhỏ hơn nhiều so với thường lệ (trung vị ' + vnd(m) + ').'
            });
          }
        }
      }
      const p = d.propertyId ? prop(d.propertyId) : undefined;
      if (p && d.costType === 'opex' && p.lifecycle !== 'operating' && !d.split.on) {
        w.push({
          k: 'info',
          m: p.name + ' đang ở giai đoạn “' + LIFE[p.lifecycle] + '”. Chi này tính vào vận hành, không tính vào vốn đầu tư.'
        });
      }
      if (d.costType === 'capex') {
        const own: Record<string, number> = {};
        if (d.id) {
          const ex = state.tx.find(t => t.id === d.id);
          if (ex && ex.status === 'confirmed' && ex.costType === 'capex' && ex.type === 'expense') {
            capexLines(ex).forEach(l => {
              own[l.wpId] = (own[l.wpId] || 0) + l.amount;
            });
          }
        }
        draftLines(d).forEach(l => {
          const wp = state.wps.find(x => x.id === l.wpId);
          if (!wp) return;
          const after = (spentMap[wp.id] || 0) - (own[wp.id] || 0) + l.amount;
          const pct = after / wp.budget;
          if (pct > 1) {
            w.push({
              k: 'err',
              m: 'Vượt ngân sách “' + wp.name + '” (' + propName(l.propertyId) + '): sẽ đạt ' + Math.round(pct * 100) + '%, vượt ' + vnd(after - wp.budget) + '. Vẫn lưu được, Owner sẽ nhận cảnh báo.'
            });
          } else if (pct >= 0.9) {
            w.push({
              k: 'warn',
              m: '“' + wp.name + '” (' + propName(l.propertyId) + ') sẽ đạt ' + Math.round(pct * 100) + '% ngân sách.'
            });
          }
        });
      }
    }
    return w;
  }, [state.tx, prop, capexLines, draftLines, spentMap, state.wps, propName]);

  const applyHints = useCallback((d: DraftTransaction) => {
    if (d.costType === 'capex' && d.propertyId && d.hint && d.hint.wpName && !d.wpId) {
      const pr = activeProject(d.propertyId);
      const w = pr ? wpsOf(pr.id).find(w => w.name === d.hint!.wpName) : null;
      if (w) d.wpId = w.id;
    }
    if (d.costType === 'capex' && d.wpId) {
      const w = state.wps.find(w => w.id === d.wpId);
      if (w && !d.contractorId && WP_CONTRACTOR[w.name] && d.fresh) {
        d.contractorId = WP_CONTRACTOR[w.name];
      }
    }
  }, [activeProject, wpsOf, state.wps]);

  const setProperty = useCallback((d: DraftTransaction, id: string) => {
    d.propertyId = id;
    const pr = activeProject(id);
    if (d.wpId) {
      const w = state.wps.find(w => w.id === d.wpId);
      if (!pr || !w || w.projectId !== pr.id) {
        const same = pr && w ? wpsOf(pr.id).find(x => x.name === w.name) : null;
        if (same) d.wpId = same.id;
        else {
          d.hint = d.hint || (w ? { wpName: w.name } : null);
          d.wpId = null;
        }
      }
    }
    applyHints(d);
  }, [activeProject, state.wps, wpsOf, applyHints]);

  const setCostType = useCallback((d: DraftTransaction, ct: 'opex' | 'capex') => {
    d.costType = ct;
    if (d.amb) {
      d.amount = Math.round(d.amb.base * (ct === 'capex' ? state.settings.tCapex : state.settings.tOpex));
    }
    if (ct === 'capex') {
      applyHints(d);
    }
  }, [state.settings, applyHints]);

  const startDraft = useCallback((init?: Partial<DraftTransaction>) => {
    const fresh: DraftTransaction = {
      id: null,
      type: 'expense',
      costType: 'opex',
      propertyId: null,
      categoryId: null,
      wpId: null,
      contractorId: null,
      date: todayStr(),
      amount: 0,
      note: '',
      source: 'manual',
      voiceText: '',
      receiptId: null,
      amb: null,
      conf: {},
      hint: null,
      status: 'draft',
      confidence: 1,
      flags: [],
      dupOf: null,
      allocations: null,
      split: { on: false, mode: 'even', sel: {}, pct: {} },
      fresh: true,
      createdAt: Date.now(),
      ...init
    };
    applyHints(fresh);
    setEditorDraft(fresh);
    openOverlay({ k: 'editor' });
  }, [applyHints, openOverlay]);

  const editTransaction = useCallback((id: string) => {
    const t = state.tx.find(x => x.id === id);
    if (!t) return;
    const draft: DraftTransaction = {
      ...JSON.parse(JSON.stringify(t)),
      fresh: false,
      split:
        t.allocations && t.allocations.length
          ? {
              on: true,
              mode: t.splitMode || 'pct',
              sel: t.allocations.reduce((acc, a) => ({ ...acc, [a.propertyId]: true }), {}),
              pct: t.allocations.reduce(
                (acc, a) => ({ ...acc, [a.propertyId]: +((a.share / t.amount) * 100).toFixed(2) }),
                {}
              )
            }
          : { on: false, mode: 'even', sel: {}, pct: {} }
    };
    applyHints(draft);
    setEditorDraft(draft);
    openOverlay({ k: 'editor' });
  }, [state.tx, applyHints, openOverlay]);

  const saveDraft = useCallback((asDraft: boolean): boolean => {
    if (!editorDraft) return false;
    const d = editorDraft;
    if (!asDraft) {
      const errs = validate(d);
      if (errs.length) {
        showToast(errs[0]);
        return false;
      }
    }

    const sh = splitShares(d);
    const alloc = sh && sh.shares ? sh.ids.map((id, i) => ({ propertyId: id, share: sh.shares![i] })) : null;
    const pid = alloc ? alloc[0].propertyId : d.propertyId;
    const pr = pid ? activeProject(pid) : null;
    const status = asDraft ? 'draft' : 'confirmed';

    let newId = d.id;
    let nextSeq = state.seq;
    if (!newId) {
      newId = 't' + nextSeq++;
    }

    const newTx: Transaction = {
      id: newId,
      propertyId: pid || null,
      type: d.type,
      costType: d.type === 'income' ? 'opex' : d.costType,
      amount: d.amount,
      categoryId: d.type === 'income' || d.costType === 'opex' ? d.categoryId : null,
      projectId: d.type === 'expense' && d.costType === 'capex' && pr ? pr.id : null,
      wpId: d.type === 'expense' && d.costType === 'capex' ? d.wpId : null,
      contractorId: d.type === 'expense' && d.costType === 'capex' ? d.contractorId : null,
      date: d.date,
      note: d.note,
      source: d.source,
      status,
      confidence: d.confidence ?? 1,
      receiptId: d.receiptId || null,
      voiceText: d.voiceText || '',
      allocations: alloc,
      splitMode: alloc ? d.split.mode : null,
      flags: d.flags || [],
      conf: d.conf,
      amb: status === 'confirmed' ? null : d.amb,
      hint: d.hint,
      dupOf: d.dupOf || null,
      createdAt: d.createdAt || Date.now()
    };

    const idx = state.tx.findIndex(x => x.id === newTx.id);
    const before = idx >= 0 ? state.tx[idx] : null;

    if (status === 'confirmed' && newTx.type === 'expense' && newTx.costType === 'capex') {
      newTx.flags = (newTx.flags || []).filter(f => f.type !== 'over_budget');
      capexLines(newTx).forEach(l => {
        const wp = state.wps.find(w => w.id === l.wpId);
        const totalAfter = (spentMap[wp?.id || ''] || 0) + (before && before.status === 'confirmed' ? 0 : l.amount);
        if (wp && totalAfter > wp.budget) {
          newTx.flags = newTx.flags || [];
          newTx.flags.push({
            type: 'over_budget',
            wpId: wp.id,
            pct: Math.round((totalAfter / wp.budget) * 100),
            reviewed: false
          });
        }
      });
    }

    const nextTx = [...state.tx];
    if (idx >= 0) {
      nextTx[idx] = newTx;
    } else {
      nextTx.push(newTx);
    }

    if (!before) {
      createAuditRecord(newTx.id, status === 'confirmed' ? 'Tạo và xác nhận' : 'Lưu vào Inbox', vnd(newTx.amount));
    } else if (before.status === 'draft' && status === 'confirmed') {
      createAuditRecord(newTx.id, 'Xác nhận', vnd(newTx.amount));
    } else {
      const ch: string[] = [];
      if (before.amount !== newTx.amount) ch.push('tiền ' + vnd(before.amount) + ' thành ' + vnd(newTx.amount));
      if (before.propertyId !== newTx.propertyId) ch.push('homestay ' + (before.propertyId || '—') + ' thành ' + (newTx.propertyId || '—'));
      if ((before.wpId || before.categoryId) !== (newTx.wpId || newTx.categoryId)) ch.push('đổi hạng mục');
      if (before.date !== newTx.date) ch.push('ngày ' + dmy(before.date) + ' thành ' + dmy(newTx.date));
      createAuditRecord(newTx.id, 'Sửa', ch.join('; ') || 'cập nhật ghi chú');
    }

    setState(prev => ({
      ...prev,
      seq: nextSeq,
      tx: nextTx
    }));

    runCloudTask(() => syncTransactionToSupabase(newTx, nextSeq));

    closeAllOverlays();
    showToast(
      asDraft
        ? 'Đã lưu vào Inbox'
        : (newTx.flags || []).some(f => f.type === 'over_budget' && !f.reviewed)
        ? 'Đã lưu. Vượt ngân sách, đã báo vào Inbox'
        : 'Đã lưu giao dịch'
    );
    return true;
  }, [
    editorDraft,
    validate,
    splitShares,
    activeProject,
    state.seq,
    state.tx,
    state.wps,
    spentMap,
    capexLines,
    createAuditRecord,
    runCloudTask,
    closeAllOverlays,
    showToast
  ]);

  const deleteTransaction = useCallback((id: string) => {
    const t = state.tx.find(x => x.id === id);
    if (!t) return;
    createAuditRecord(id, 'Xóa', vnd(t.amount) + ' ' + (t.note || ''));
    setState(prev => ({
      ...prev,
      tx: prev.tx.filter(x => x.id !== id)
    }));
    runCloudTask(() => deleteTransactionFromSupabase(id));
    closeAllOverlays();
    showToast('Đã xóa giao dịch');
  }, [state.tx, createAuditRecord, runCloudTask, closeAllOverlays, showToast]);

  const addBatchReceipts = useCallback((entries: BatchReceiptEntry[], nextSeq: number) => {
    if (!entries.length) return;

    setImages(prev => {
      const next = { ...prev };
      entries.forEach(e => {
        if (e.imageData) next[e.receipt.id] = e.imageData;
      });
      return next;
    });

    setState(prev => {
      const nextReceipts = { ...prev.receipts };
      const nextTx = [...prev.tx];
      const nextAudit = [...prev.audit];

      entries.forEach(e => {
        nextReceipts[e.receipt.id] = e.receipt;
        nextTx.push(e.tx);
        nextAudit.unshift(e.auditRecord);
      });

      if (nextAudit.length > 400) nextAudit.length = 400;

      return {
        ...prev,
        seq: nextSeq,
        receipts: nextReceipts,
        tx: nextTx,
        audit: nextAudit
      };
    });

    runCloudTask(async () => {
      for (const e of entries) {
        await Promise.all([
          syncReceiptToSupabase(e.receipt, e.imageData),
          syncTransactionToSupabase(e.tx, nextSeq),
          syncAuditToSupabase(e.auditRecord)
        ]);
      }
    });
  }, [runCloudTask]);

  const updateSettings = useCallback((s: Partial<AppSettings>) => {
    setState(prev => {
      const next = {
        ...prev,
        settings: { ...prev.settings, ...s }
      };
      runCloudTask(() => syncSettingsToSupabase(next));
      return next;
    });
  }, [runCloudTask]);

  const resetToSeed = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(IMG_STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    const freshSeed = buildSeed();
    setImages({});
    setState(freshSeed);
    closeAllOverlays();
    setActiveTab('home');
    setHomeTab('ops');
    setRange('today');
    setLedgerFilter({ prop: '', type: 'all', range: '7', q: '' });
    runCloudTask(async () => {
      await pushFullStateToSupabase(freshSeed, {}, true);
    });
    showToast('Đã khôi phục dữ liệu mẫu & đồng bộ Supabase');
  }, [closeAllOverlays, runCloudTask, showToast]);

  const dismissBanner = useCallback(() => {
    updateSettings({ banner: false });
  }, [updateSettings]);

  const markFlagSeen = useCallback((txId: string, wpId: string) => {
    let updatedTx: Transaction | null = null;
    setState(prev => ({
      ...prev,
      tx: prev.tx.map(t => {
        if (t.id === txId) {
          updatedTx = {
            ...t,
            flags: (t.flags || []).map(f => (f.wpId === wpId ? { ...f, reviewed: true } : f))
          };
          return updatedTx;
        }
        return t;
      })
    }));
    if (updatedTx) {
      const txToSync = updatedTx;
      runCloudTask(() => syncTransactionToSupabase(txToSync));
    }
  }, [runCloudTask]);

  const mergeDuplicate = useCallback((existingTxId: string) => {
    if (!editorDraft) return;
    const rc = editorDraft.receiptId ? state.receipts[editorDraft.receiptId] : undefined;
    const draftIdToRemove = editorDraft.id;
    let updatedExisting: Transaction | null = null;

    setState(prev => {
      const nextTx = prev.tx
        .filter(t => t.id !== draftIdToRemove)
        .map(t => {
          if (t.id === existingTxId) {
            updatedExisting = {
              ...t,
              receiptId: editorDraft.receiptId || null,
              dupOf: null
            };
            return updatedExisting;
          }
          return t;
        });
      return { ...prev, tx: nextTx };
    });

    createAuditRecord(existingTxId, 'Ghép ảnh hóa đơn', rc ? rc.vendor : '');
    runCloudTask(async () => {
      if (updatedExisting) {
        await syncTransactionToSupabase(updatedExisting);
      }
      if (draftIdToRemove) {
        await deleteTransactionFromSupabase(draftIdToRemove);
      }
    });
    closeAllOverlays();
    showToast('Đã ghép ảnh vào khoản đã có, không tạo trùng');
  }, [editorDraft, state.receipts, createAuditRecord, runCloudTask, closeAllOverlays, showToast]);

  const saveWorkPackageBudget = useCallback((wpId: string, budget: number) => {
    const wp = state.wps.find(w => w.id === wpId);
    if (!wp) return;
    createAuditRecord('wp-' + wpId, 'Sửa ngân sách ' + wp.name, vnd(wp.budget) + ' thành ' + vnd(budget));
    setState(prev => ({
      ...prev,
      wps: prev.wps.map(w => (w.id === wpId ? { ...w, budget } : w))
    }));
    runCloudTask(() => syncWorkPackageBudgetToSupabase(wpId, budget));
    showToast('Đã cập nhật ngân sách');
  }, [state.wps, createAuditRecord, runCloudTask, showToast]);

  const updatePropertyLifecycle = useCallback((propId: string, lifecycle: Property['lifecycle']) => {
    setState(prev => ({
      ...prev,
      properties: prev.properties.map(p => (p.id === propId ? { ...p, lifecycle } : p))
    }));
    runCloudTask(() => syncPropertyLifecycleToSupabase(propId, lifecycle));
  }, [runCloudTask]);

  const syncPos = useCallback(async () => {
    if (posBusy) return;
    setPosBusy(true);
    const t = todayStr();
    let failed = false;

    await delay(650 + Math.random() * 500);

    if (state.settings.posFail) {
      failed = true;
    }

    let syncedForToday: Record<string, { gross: number; syncedAt: number }> = {};
    let nextMeta = { lastOk: state.posMeta.lastOk, err: true };

    setState(prev => {
      const nextPos = { ...prev.pos };
      if (!failed) {
        nextPos[t] = { ...(nextPos[t] || {}) };
        prev.properties
          .filter(p => p.lifecycle === 'operating')
          .forEach(p => {
            const prevVal = nextPos[t][p.id] ? nextPos[t][p.id].gross : 0;
            const extra = Math.random() < 0.5 ? 0 : Math.round(Math.random() * 8) * 10000;
            nextPos[t][p.id] = {
              gross: Math.max(prevVal, 1500000 + (hash(p.code + t) % 1800000)) + extra,
              syncedAt: Date.now()
            };
          });
        syncedForToday = nextPos[t];
        nextMeta = { lastOk: Date.now(), err: false };
      } else {
        nextMeta = { lastOk: prev.posMeta.lastOk, err: true };
      }
      return {
        ...prev,
        pos: nextPos,
        posMeta: nextMeta
      };
    });

    runCloudTask(() => syncPosToSupabase(t, syncedForToday, nextMeta));

    setPosBusy(false);
    showToast(failed ? 'Không kết nối được POS. Giữ số cũ.' : 'Đã cập nhật doanh thu POS');
  }, [posBusy, state.settings.posFail, state.posMeta.lastOk, runCloudTask, showToast]);

  const value: LedgerContextType = {
    state,
    images,
    setImage,
    cloudStatus,
    cloudError,
    syncWithCloud,
    activeTab,
    setActiveTab,
    homeTab,
    setHomeTab,
    range,
    setRange,
    ledgerFilter,
    setLedgerFilter,
    openWp,
    toggleWp,
    posBusy,
    syncPos,
    overlays,
    openOverlay,
    closeOverlay,
    closeAllOverlays,
    toastMessage,
    showToast,
    editorDraft,
    setEditorDraft,
    startDraft,
    editTransaction,
    saveDraft,
    deleteTransaction,
    addBatchReceipts,
    updateSettings,
    resetToSeed,
    dismissBanner,
    markFlagSeen,
    mergeDuplicate,
    saveWorkPackageBudget,
    updatePropertyLifecycle,
    inboxCount,
    spentMap,
    projStats,
    capexLines,
    agg,
    prop,
    propName,
    activeProject,
    wpsOf,
    catName,
    findDup,
    validate,
    warnings,
    splitShares,
    applyHints,
    setProperty,
    setCostType
  };

  return <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>;
};

export const useLedger = () => {
  const context = useContext(LedgerContext);
  if (!context) throw new Error('useLedger must be used within a LedgerProvider');
  return context;
};
