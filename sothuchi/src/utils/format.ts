export const esc = (s: unknown): string =>
  String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] || c));

export const norm = (s: unknown): string =>
  String(s || '')
    .toLowerCase()
    .replace(/đ/g, 'd')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9.,\/\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const nf = new Intl.NumberFormat('vi-VN');

export const vnd = (n: number): string => nf.format(Math.round(n || 0)) + 'đ';

export const short = (n: number): string => {
  const a = Math.abs(n || 0);
  const s = n < 0 ? '−' : '';
  if (a >= 1e9) return s + (a / 1e9).toFixed(2).replace(/\.?0+$/, '') + ' tỷ';
  if (a >= 1e6) return s + (a / 1e6).toFixed(1).replace(/\.0$/, '') + ' tr';
  if (a >= 1e3) return s + Math.round(a / 1e3) + 'k';
  return s + Math.round(a);
};

export const pad = (n: number): string => String(n).padStart(2, '0');

export const ymd = (d: Date): string =>
  d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());

export const parseYmd = (s: string): Date => {
  const a = s.split('-').map(Number);
  return new Date(a[0], a[1] - 1, a[2]);
};

export const todayStr = (): string => ymd(new Date());

export const addDays = (s: string, n: number): string => {
  const d = parseYmd(s);
  d.setDate(d.getDate() + n);
  return ymd(d);
};

export const dmy = (s: string): string => {
  const a = s.split('-');
  return a[2] + '/' + a[1] + '/' + a[0];
};

export const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export function dateLabel(s: string): string {
  const t = todayStr();
  if (s === t) return 'Hôm nay';
  if (s === addDays(t, -1)) return 'Hôm qua';
  const d = parseYmd(s);
  return DOW[d.getDay()] + ' ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1);
}

export const hhmm = (ts: number): string => {
  const d = new Date(ts);
  return pad(d.getHours()) + ':' + pad(d.getMinutes());
};

export const delay = (ms: number): Promise<void> => new Promise(r => setTimeout(r, ms));

export function mulberry(a: number): () => number {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export const clamp = (v: number, a: number, b: number): number => Math.min(b, Math.max(a, v));

export const median = (a: number[]): number => {
  const s = a.slice().sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length ? (s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2) : 0;
};

/* Đọc số tiền thành chữ */
const DG = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];

function three(n: number, full: boolean): string {
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  const p: string[] = [];
  if (h > 0 || (full && (t > 0 || u > 0))) p.push(DG[h] + ' trăm');
  if (t > 1) {
    p.push(DG[t] + ' mươi');
    if (u === 1) p.push('mốt');
    else if (u === 5) p.push('lăm');
    else if (u > 0) p.push(DG[u]);
  } else if (t === 1) {
    p.push('mười');
    if (u === 5) p.push('lăm');
    else if (u > 0) p.push(DG[u]);
  } else if (u > 0) {
    if (h > 0 || full) p.push('lẻ');
    p.push(DG[u]);
  }
  return p.join(' ');
}

export function vnWords(n: number): string {
  n = Math.round(n || 0);
  if (n <= 0) return 'Chưa có số tiền';
  const ty = Math.floor(n / 1e9);
  let r = n % 1e9;
  const tr = Math.floor(r / 1e6);
  r %= 1e6;
  const ng = Math.floor(r / 1e3);
  r %= 1e3;
  const parts: string[] = [];
  if (ty) parts.push(three(ty, false) + ' tỷ');
  if (tr) parts.push(three(tr, !!ty) + ' triệu');
  if (ng) parts.push(three(ng, !!(ty || tr)) + ' nghìn');
  if (r) parts.push(three(r, !!(ty || tr || ng)));
  const s = parts.join(' ');
  return s.charAt(0).toUpperCase() + s.slice(1) + ' đồng';
}
