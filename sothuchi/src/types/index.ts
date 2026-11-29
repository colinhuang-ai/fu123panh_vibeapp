export type Lifecycle = 'operating' | 'building' | 'planning';
export type ProjectType = 'new_build' | 'renovation' | 'shared';
export type CostType = 'opex' | 'capex';
export type TxType = 'income' | 'expense';
export type TxSource = 'voice' | 'receipt' | 'manual' | 'pos';
export type TxStatus = 'draft' | 'confirmed';
export type SplitMode = 'even' | 'pct';

export interface Property {
  id: string;
  code: string;
  name: string;
  lifecycle: Lifecycle;
  shared?: boolean;
}

export interface Project {
  id: string;
  propertyId: string;
  name: string;
  type: ProjectType;
  budget: number;
  status: 'active';
}

export interface WorkPackage {
  id: string;
  projectId: string;
  group: string;
  name: string;
  budget: number;
  sort: number;
}

export interface Contractor {
  id: string;
  name: string;
  keys: string[];
}

export interface TxAllocation {
  propertyId: string;
  share: number;
}

export interface TxFlag {
  type: 'over_budget';
  wpId: string;
  pct: number;
  reviewed: boolean;
}

export interface TxConfidence {
  amount?: number;
  property?: number;
  category?: number;
  costType?: number;
}

export interface Transaction {
  id: string;
  propertyId: string | null;
  type: TxType;
  costType: CostType;
  amount: number;
  categoryId: string | null;
  projectId: string | null;
  wpId: string | null;
  contractorId: string | null;
  date: string; // YYYY-MM-DD
  note: string;
  source: TxSource;
  status: TxStatus;
  confidence: number;
  receiptId: string | null;
  voiceText: string;
  allocations: TxAllocation[] | null;
  splitMode?: SplitMode | null;
  flags?: TxFlag[];
  conf?: TxConfidence;
  amb?: { base: number } | null;
  hint?: { wpName?: string; costType?: CostType; catId?: string } | null;
  dupOf?: string | null;
  createdAt: number;
}

export interface ReceiptItem {
  [index: number]: string;
}

export interface Receipt {
  id: string;
  vendor: string;
  total: number;
  date: string;
  items: [string, string, string][];
  conf: number;
}

export interface AuditRecord {
  id: number;
  txId: string;
  at: number;
  action: string;
  detail: string;
}

export interface AppSettings {
  tOpex: number;
  tCapex: number;
  posFail: boolean;
  theme: 'auto' | 'light' | 'dark';
  banner: boolean;
}

export interface AppState {
  version: number;
  seq: number;
  settings: AppSettings;
  properties: Property[];
  projects: Project[];
  wps: WorkPackage[];
  tx: Transaction[];
  receipts: Record<string, Receipt>;
  pos: Record<string, Record<string, { gross: number; syncedAt: number }>>;
  posMeta: { lastOk: number; err: boolean };
  audit: AuditRecord[];
}

export interface DraftTransaction {
  id: string | null;
  propertyId: string | null;
  type: TxType;
  costType: CostType;
  amount: number;
  categoryId: string | null;
  projectId?: string | null;
  wpId: string | null;
  contractorId: string | null;
  date: string;
  note: string;
  source: TxSource;
  status?: TxStatus;
  confidence?: number;
  receiptId?: string | null;
  voiceText?: string;
  allocations?: TxAllocation[] | null;
  splitMode?: SplitMode | null;
  flags?: TxFlag[];
  conf?: TxConfidence;
  amb?: { base: number } | null;
  hint?: { wpName?: string; costType?: CostType; catId?: string } | null;
  dupOf?: string | null;
  createdAt?: number;
  split: {
    on: boolean;
    mode: SplitMode;
    sel: Record<string, boolean>;
    pct: Record<string, number>;
  };
  fresh?: boolean;
}

export type MainTab = 'home' | 'inbox' | 'ledger' | 'build';
export type HomeTab = 'ops' | 'capex';
export type DateRange = 'today' | '7' | '30';
export type LedgerFilterType = 'all' | 'income' | 'opex' | 'capex';
export type LedgerRange = 'today' | '7' | '30' | 'all';

export type OverlayState =
  | { k: 'capture' }
  | { k: 'voice' }
  | { k: 'editor' }
  | { k: 'photos' }
  | { k: 'detail'; id: string }
  | { k: 'project'; id: string }
  | { k: 'settings' }
  | { k: 'tests' }
  | { k: 'budget'; id: string }
  | { k: 'image'; id: string }
  | { k: 'confirmDel'; id: string };
