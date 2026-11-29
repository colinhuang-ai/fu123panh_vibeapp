import { AppState, CostType, TxType } from '../types';
import { norm, addDays, todayStr, pad } from './format';
import { CATS, INCOME_KW, CAPEX_KW, WP_KW, CONTRACTORS } from '../data/constants';

const DW: Record<string, number> = {
  khong: 0,
  mot: 1,
  hai: 2,
  ba: 3,
  bon: 4,
  nam: 5,
  sau: 6,
  bay: 7,
  tam: 8,
  chin: 9,
  lam: 5
};

const WORDSET = new Set(Object.keys(DW).concat(['muoi', 'tram', 'linh', 'le']));
const WORDNUM: Record<string, number> = {
  mot: 1,
  hai: 2,
  ba: 3,
  bon: 4,
  nam: 5,
  sau: 6,
  bay: 7,
  tam: 8,
  chin: 9,
  muoi: 10
};

const UF: Record<string, number | string> = {
  k: 1e3,
  nghin: 1e3,
  ngan: 1e3,
  tr: 1e6,
  trieu: 1e6,
  cu: 1e6,
  ty: 1e9,
  ti: 1e9,
  t: 'T'
};

const QTY = new Set([
  'cai',
  'bao',
  'nguoi',
  'thang',
  'ngay',
  'lan',
  'chiec',
  'bo',
  'cay',
  'dem',
  'phong',
  'm2',
  'kg',
  'met',
  'tam',
  'cuon',
  'thung'
]);

function wordsToInt(seq: string[]): number {
  let total = 0;
  let digit: number | null = null;
  for (const t of seq) {
    if (t === 'muoi') {
      total += (digit == null ? 1 : digit) * 10;
      digit = null;
    } else if (t === 'tram') {
      total += (digit == null ? 1 : digit) * 100;
      digit = null;
    } else if (t === 'linh' || t === 'le') {
      // ignore
    } else if (t in DW) {
      digit = DW[t];
    }
  }
  if (digit != null) total += digit;
  return total;
}

function numTok(t: string): { v: number; suf: string | null; len: number } | null {
  const m = t.match(/^(\d+(?:[.,]\d+)*)(k|t|tr|cu|ty|ti|trieu|nghin|ngan)?$/);
  if (!m) return null;
  const ns = m[1];
  let v: number;
  if (/^\d{1,3}(\.\d{3})+$/.test(ns)) v = parseInt(ns.replace(/\./g, ''), 10);
  else if (/^\d{1,3}(,\d{3})+$/.test(ns)) v = parseInt(ns.replace(/,/g, ''), 10);
  else v = parseFloat(ns.replace(',', '.'));
  if (isNaN(v)) return null;
  return { v, suf: m[2] || null, len: ns.replace(/\D/g, '').length };
}

function readNum(
  tk: string[],
  i: number,
  trailing: boolean
): { v: number; suf: string | null; digits: number; end: number; word: boolean; tram: boolean } | null {
  const t = tk[i];
  if (t === undefined) return null;
  const n = numTok(t);
  if (n) return { v: n.v, suf: n.suf, digits: n.len, end: i + 1, word: false, tram: false };
  if (WORDSET.has(t) && t !== 'lam') {
    let j = i;
    const seq: string[] = [];
    while (j < tk.length) {
      const w = tk[j];
      if (!WORDSET.has(w)) break;
      if (w === 'lam' && seq[seq.length - 1] !== 'muoi') break;
      seq.push(w);
      j++;
    }
    const big = seq.indexOf('tram') >= 0 || seq.indexOf('muoi') >= 0;
    const nextU = UF[tk[j]] !== undefined && tk[j] !== 't';
    if (!(big || nextU || trailing)) return null;
    const v = wordsToInt(seq);
    return {
      v,
      suf: null,
      digits: String(v).length,
      end: j,
      word: true,
      tram: seq.indexOf('tram') >= 0
    };
  }
  return null;
}

export function findAmounts(tk: string[]): { val: number; explicit: boolean; ambiguous: boolean; start: number; end: number }[] {
  const res: { val: number; explicit: boolean; ambiguous: boolean; start: number; end: number }[] = [];
  let i = 0;
  while (i < tk.length) {
    const a = readNum(tk, i, false);
    if (!a) {
      i++;
      continue;
    }
    let j = a.end;
    let unit: number | null = null;
    let val = a.v;
    let explicit = false;
    let amb = false;
    const u = tk[j];

    if (a.suf && a.suf !== 't') {
      unit = UF[a.suf] as number;
      val = a.v * unit;
      explicit = true;
    } else if (a.suf === 't') {
      amb = true;
    } else if (UF[u] !== undefined) {
      if (u === 't') {
        amb = true;
        j++;
      } else {
        unit = UF[u] as number;
        val = a.v * unit;
        explicit = true;
        j++;
      }
    }

    if (unit) {
      let g = 0;
      while (g++ < 3) {
        if (tk[j] === 'ruoi') {
          val += unit / 2;
          j++;
          break;
        }
        const b = readNum(tk, j, true);
        if (!b) break;
        if (QTY.has(tk[b.end])) break;
        const u2 =
          b.suf && b.suf !== 't'
            ? (UF[b.suf] as number)
            : UF[tk[b.end]] !== undefined && tk[b.end] !== 't'
            ? (UF[tk[b.end]] as number)
            : null;
        if (u2) {
          if (u2 < unit) {
            val += b.v * u2;
            unit = u2;
            j = b.suf ? b.end : b.end + 1;
            continue;
          }
          break;
        }
        if (b.v < 1000 && !b.suf) {
          val += (b.v * unit) / Math.pow(10, String(Math.floor(b.v)).length);
          j = b.end;
        }
        break;
      }
    } else if (!amb) {
      if (!a.word && a.v >= 1000) {
        explicit = true;
      } else {
        amb = true;
        if (a.word && a.tram && tk[j] === 'ruoi') {
          val += 50;
          j++;
        }
      }
    }
    res.push({ val, explicit, ambiguous: amb && !explicit, start: i, end: j });
    i = Math.max(j, i + 1);
  }
  return res;
}

export function pickAmount(tk: string[]): { val: number; explicit: boolean; ambiguous: boolean; start: number; end: number } | null {
  const r = findAmounts(tk);
  if (!r.length) return null;
  const ex = r.filter(x => x.explicit);
  if (ex.length) return ex.reduce((a, b) => (b.val > a.val ? b : a));
  return r.reduce((a, b) => (b.val > a.val ? b : a));
}

const hasKw = (s: string, kw: string): boolean => (' ' + s + ' ').indexOf(' ' + kw + ' ') >= 0;

function bestCat(s: string, type: string) {
  let best: { cat: (typeof CATS)[0]; len: number; strong: boolean } | null = null;
  CATS.filter(c => c.type === type).forEach(c =>
    c.kw.forEach(raw => {
      const strong = raw[0] === '!';
      const k = strong ? raw.slice(1) : raw;
      if (hasKw(s, k) && (!best || k.length > best.len)) {
        best = { cat: c, len: k.length, strong };
      }
    })
  );
  return best;
}

function bestWpName(s: string) {
  let best: { name: string; len: number } | null = null;
  Object.keys(WP_KW).forEach(n =>
    WP_KW[n].forEach(k => {
      if (hasKw(s, k) && (!best || k.length > best.len)) {
        best = { name: n, len: k.length };
      }
    })
  );
  return best;
}

export interface VoiceParseResult {
  raw: string;
  type: TxType;
  costType: CostType;
  propertyId: string | null;
  categoryId: string | null;
  wpId: string | null;
  contractorId: string | null;
  catName: string | null;
  hint: { wpName?: string } | null;
  date: string;
  amount: number;
  amb: { base: number } | null;
  note: string;
  conf: {
    amount: number;
    property: number;
    category: number;
    costType: number;
  };
}

export function parseVoice(raw: string, st?: AppState): VoiceParseResult {
  const today = todayStr();
  let T = norm(raw)
    .split(' ')
    .map(t => t.replace(/^[.,\/]+|[.,\/]+$/g, ''))
    .filter(Boolean);

  const findSeq = (seq: string[]) => {
    outer: for (let i = 0; i <= T.length - seq.length; i++) {
      for (let j = 0; j < seq.length; j++) {
        if (T[i + j] !== seq[j]) continue outer;
      }
      return i;
    }
    return -1;
  };

  const cut = (i: number, n: number) => T.splice(i, n);

  /* ngày */
  let date = today;
  let k: number;
  if ((k = findSeq(['hom', 'qua'])) >= 0) {
    date = addDays(today, -1);
    cut(k, 2);
  } else if ((k = findSeq(['hom', 'kia'])) >= 0) {
    date = addDays(today, -2);
    cut(k, 2);
  } else if ((k = findSeq(['hom', 'nay'])) >= 0) {
    cut(k, 2);
  } else if ((k = T.indexOf('ngay')) >= 0 && T[k + 1] && /^\d{1,2}(\/\d{1,2})?$/.test(T[k + 1])) {
    const p = T[k + 1].split('/').map(Number);
    const n = new Date();
    let y = n.getFullYear();
    let m = p[1] || n.getMonth() + 1;
    let cand = y + '-' + pad(m) + '-' + pad(p[0]);
    if (cand > today) {
      m--;
      if (m < 1) {
        m = 12;
        y--;
      }
      cand = y + '-' + pad(m) + '-' + pad(p[0]);
    }
    date = cand;
    cut(k, 2);
  }

  /* homestay */
  let pr: (typeof st extends AppState ? (typeof st.properties)[0] : any) | null = null;
  const properties = st?.properties || [];

  for (let i = 0; i < T.length && !pr; i++) {
    if (['nha', 'homestay', 'can', 'villa'].indexOf(T[i]) < 0) continue;
    let j = i + 1;
    if (T[j] === 'so') j++;
    const tok = T[j];
    let num: number | null = null;
    if (tok && /^\d{1,2}$/.test(tok)) num = +tok;
    else if (tok && WORDNUM[tok]) num = WORDNUM[tok];
    const nx = T[j + 1];
    if (num && !(nx && (UF[nx] !== undefined || nx === 'tram' || nx === 'muoi'))) {
      const p = properties.find(p => p.code === 'H' + pad(num!));
      if (p) {
        pr = p;
        cut(i, j - i + 1);
      }
    }
  }

  if (!pr) {
    for (const p of properties) {
      if (p.shared) continue;
      const seq = norm(p.name).split(' ');
      const i = findSeq(seq);
      if (i >= 0) {
        pr = p;
        cut(i, seq.length);
        break;
      }
    }
  }

  if (!pr) {
    const shared = properties.find(p => p.shared);
    for (const seq of [
      ['khu', 'chung'],
      ['ha', 'tang'],
      ['ca', 'khu']
    ]) {
      const i = findSeq(seq);
      if (i >= 0 && shared) {
        pr = shared;
        cut(i, seq.length);
        break;
      }
    }
  }

  const s = T.join(' ');

  /* thu / chi */
  const isIncome = INCOME_KW.some(w => hasKw(s, w));
  const type: TxType = isIncome ? 'income' : 'expense';

  /* loại chi phí */
  const cat = bestCat(s, type);
  const wpGuess = bestWpName(s);
  let capexScore = 0;
  Object.keys(CAPEX_KW).forEach(w => {
    if (hasKw(s, w)) capexScore += CAPEX_KW[w];
  });
  if (wpGuess) capexScore += 1;
  const opexScore = cat ? (cat.strong ? 3 : 1) : 0;

  const project = pr && st ? st.projects.find(p => p.propertyId === pr!.id && p.status === 'active') : null;
  let costType: CostType;
  let ctConf: number;

  if (isIncome) {
    costType = 'opex';
    ctConf = 0.9;
  } else if (pr && !project) {
    costType = 'opex';
    ctConf = 0.6;
  } else if (capexScore > opexScore) {
    costType = 'capex';
    ctConf = 0.9;
  } else if (opexScore > capexScore) {
    costType = 'opex';
    ctConf = 0.9;
  } else {
    costType = pr && project && pr.lifecycle !== 'operating' ? 'capex' : 'opex';
    ctConf = 0.6;
  }

  /* hạng mục */
  let categoryId: string | null = null;
  let wpId: string | null = null;
  let catName: string | null = null;
  let hint: { wpName?: string } | null = null;

  if (costType === 'opex') {
    if (cat) {
      categoryId = cat.cat.id;
      catName = cat.cat.name;
    } else if (isIncome) {
      categoryId = 'i_khac';
      catName = 'Thu khác';
    }
  } else if (wpGuess) {
    hint = { wpName: wpGuess.name };
    const w = project && st ? st.wps.filter(w => w.projectId === project.id).find(w => w.name === wpGuess.name) : null;
    if (w) {
      wpId = w.id;
      catName = w.name;
    }
  }

  /* nhà thầu */
  let contractorId: string | null = null;
  if (costType === 'capex') {
    let bl = 0;
    CONTRACTORS.forEach(c =>
      c.keys.forEach(kw => {
        if (hasKw(s, kw) && kw.length > bl) {
          bl = kw.length;
          contractorId = c.id;
        }
      })
    );
  }

  /* số tiền */
  const cand = pickAmount(T);
  let amount = 0;
  let amb: { base: number } | null = null;
  const tUnit = costType === 'capex' ? st?.settings.tCapex || 1000000 : st?.settings.tOpex || 1000;

  if (cand) {
    if (cand.explicit) amount = Math.round(cand.val);
    else {
      amount = Math.round(cand.val * tUnit);
      amb = { base: cand.val };
    }
  }

  return {
    raw,
    type,
    costType,
    propertyId: pr ? pr.id : null,
    categoryId,
    wpId,
    contractorId,
    catName,
    hint,
    date,
    amount,
    amb,
    note: raw.trim().charAt(0).toUpperCase() + raw.trim().slice(1),
    conf: {
      amount: cand ? (amb ? 0.6 : 0.95) : 0,
      property: pr ? 0.95 : 0,
      category: categoryId || wpId ? 0.8 : 0,
      costType: ctConf
    }
  };
}
