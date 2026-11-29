import { AppState, Project, Property, Transaction, WorkPackage } from '../types';
import {
  mulberry,
  todayStr,
  addDays,
  hash,
  clamp,
  short
} from '../utils/format';
import {
  TPL_NEW,
  TPL_REN,
  TPL_SHARED,
  WP_CONTRACTOR
} from './constants';

export function buildSeed(): AppState {
  const rnd = mulberry(20260915);
  const today = todayStr();
  let seq = 1000;
  const uid = () => 't' + seq++;

  const st: AppState = {
    version: 1,
    seq: 1000,
    settings: {
      tOpex: 1000,
      tCapex: 1000000,
      posFail: false,
      theme: 'auto',
      banner: true
    },
    properties: [],
    projects: [],
    wps: [],
    tx: [],
    receipts: {},
    pos: {},
    posMeta: { lastOk: Date.now(), err: false },
    audit: []
  };

  const P: [string, string, 'operating' | 'building' | 'planning'][] = [
    ['H01', 'Hoa Sen', 'operating'],
    ['H02', 'Trúc Xanh', 'operating'],
    ['H03', 'Mây Núi', 'operating'],
    ['H04', 'Suối Reo', 'operating'],
    ['H05', 'Đồi Chè', 'building'],
    ['H06', 'Nắng Sớm', 'building'],
    ['H07', 'Gió Biển', 'building'],
    ['H08', 'Cánh Đồng', 'building'],
    ['H09', 'Lá Cọ', 'planning'],
    ['H10', 'Sương Mai', 'planning'],
    ['CHUNG', 'Hạ tầng chung', 'building']
  ];

  P.forEach(p => {
    st.properties.push({
      id: p[0],
      code: p[0],
      name: p[1],
      lifecycle: p[2],
      shared: p[0] === 'CHUNG'
    });
  });

  const PR: [string, string, string, 'new_build' | 'renovation' | 'shared', number, number, [string, string, number][]][] = [
    ['PR01', 'H01', 'Cải tạo khu bếp & sân', 'renovation', 180e6, 0.6, TPL_REN],
    ['PR05', 'H05', 'Xây mới Đồi Chè', 'new_build', 2.2e9, 0.55, TPL_NEW],
    ['PR06', 'H06', 'Xây mới Nắng Sớm', 'new_build', 1.9e9, 0.35, TPL_NEW],
    ['PR07', 'H07', 'Xây mới Gió Biển', 'new_build', 2.4e9, 0.8, TPL_NEW],
    ['PR08', 'H08', 'Xây mới Cánh Đồng', 'new_build', 2.0e9, 0.93, TPL_NEW],
    ['PR09', 'H09', 'Xây mới Lá Cọ', 'new_build', 1.8e9, 0.03, TPL_NEW],
    ['PR10', 'H10', 'Xây mới Sương Mai', 'new_build', 1.8e9, 0, TPL_NEW],
    ['PRC', 'CHUNG', 'Hạ tầng khu nghỉ dưỡng', 'shared', 600e6, 0.4, TPL_SHARED]
  ];

  const over: Record<string, number> = {
    'PR08|Cảnh quan sân vườn': 1.08,
    'PR07|Điện': 0.93,
    'PR08|Nội thất': 0.97,
    'PR09|Chi phí chung & khác': 0.55
  };

  const DESC: Record<string, string[]> = {
    'San lấp & móng': ['San lấp mặt bằng', 'Ép cọc', 'Đổ móng'],
    'Vật tư phần thô': ['Mua xi măng', 'Mua thép', 'Cát đá gạch'],
    'Nhân công phần thô': ['Ứng thầu xây', 'Thanh toán đợt thầu thô', 'Công nhật'],
    Điện: ['Ứng thầu điện', 'Mua dây điện, ống luồn'],
    'Cấp thoát nước': ['Ống nước và bể phốt', 'Thợ nước'],
    'Sơn & bả': ['Bả matit', 'Sơn nước'],
    'Ốp lát': ['Gạch men ốp lát', 'Công thợ ốp lát'],
    'Cửa & lan can': ['Cửa nhôm kính', 'Lan can'],
    'Nội thất': ['Giường tủ', 'Bàn ghế'],
    'Thiết bị & điện lạnh': ['Điều hòa', 'Máy nước nóng'],
    'Cảnh quan sân vườn': ['Cây xanh', 'Lát sân'],
    'Đường nội bộ': ['Đổ đường nội bộ'],
    'Điện & nước chung': ['Kéo điện nước chung'],
    'Cổng & hàng rào': ['Cổng chính', 'Hàng rào'],
    'Chi phí chung & khác': ['Thiết kế', 'Giấy phép', 'Chi phí chung']
  };

  PR.forEach(pr => {
    st.projects.push({
      id: pr[0],
      propertyId: pr[1],
      name: pr[2],
      type: pr[3],
      budget: pr[4],
      status: 'active'
    });

    const tpl = pr[6];
    const n = tpl.length;
    tpl.forEach((w, i) => {
      const wp: WorkPackage = {
        id: pr[0] + '-' + i,
        projectId: pr[0],
        group: w[0],
        name: w[1],
        budget: Math.round((pr[4] * w[2]) / 100 / 1e5) * 1e5,
        sort: i
      };
      st.wps.push(wp);

      const p = pr[5];
      const q = n > 1 ? i / (n - 1) : 0;
      let frac = clamp((p - q * 0.85) / 0.25, 0, 1) * (0.88 + rnd() * 0.12);
      if (w[1] === 'Chi phí chung & khác') frac = p === 0 ? 0 : Math.min(1, 0.3 + p);
      const k = pr[0] + '|' + w[1];
      if (over[k] != null) frac = over[k];
      const target = Math.round((wp.budget * frac) / 1e5) * 1e5;
      if (target <= 0) return;

      const parts = target > 150e6 ? 4 : target > 30e6 ? 3 : 2;
      const ws = Array.from({ length: parts }, () => 0.5 + rnd());
      const sw = ws.reduce((a, b) => a + b, 0);
      let left = target;
      const base = 78 - q * 74;

      for (let j = 0; j < parts; j++) {
        const amt = j === parts - 1 ? left : Math.round((target * ws[j]) / sw / 1e5) * 1e5;
        left -= amt;
        if (amt <= 0) continue;
        const off = Math.max(
          j === parts - 1 && k === 'PR08|Cảnh quan sân vườn' ? 2 : 1,
          Math.round(base * (1 - j * 0.28) + rnd() * 5)
        );
        const date = addDays(today, -off);
        const ds = DESC[w[1]] || ['Chi phí'];
        const desc = ds[Math.floor(rnd() * ds.length)];
        const src = rnd() < 0.5 ? 'manual' : 'voice';
        const t: Transaction = {
          id: uid(),
          propertyId: pr[1],
          type: 'expense',
          costType: 'capex',
          amount: amt,
          categoryId: null,
          projectId: pr[0],
          wpId: wp.id,
          contractorId: WP_CONTRACTOR[w[1]] || null,
          date,
          note: desc,
          source: src,
          status: 'confirmed',
          confidence: 1,
          receiptId: null,
          voiceText:
            src === 'voice'
              ? desc.toLowerCase() +
                ' ' +
                short(amt).replace('tr', 'triệu').replace('k', ' nghìn') +
                ' nhà ' +
                parseInt(String(pr[1]).replace(/\D/g, '') || '0')
              : '',
          allocations: null,
          flags: [],
          createdAt: Date.parse(date + 'T09:00:00')
        };
        if (k === 'PR08|Cảnh quan sân vườn' && j === parts - 1) {
          t.flags = [{ type: 'over_budget', wpId: wp.id, pct: 108, reviewed: false }];
        }
        st.tx.push(t);
      }
    });
  });

  const ops = ['H01', 'H02', 'H03', 'H04'];
  const rr = (a: number, b: number) => Math.round((a + rnd() * (b - a)) / 10000) * 10000;
  const mk = (pid: string, off: number, cat: string, amt: number, note: string, src?: 'voice' | 'manual') => {
    st.tx.push({
      id: uid(),
      propertyId: pid,
      type: cat.indexOf('i_') === 0 ? 'income' : 'expense',
      costType: 'opex',
      amount: amt,
      categoryId: cat,
      projectId: null,
      wpId: null,
      contractorId: null,
      date: addDays(today, -off),
      note,
      source: src || (rnd() < 0.5 ? 'voice' : 'manual'),
      status: 'confirmed',
      confidence: 1,
      receiptId: null,
      voiceText: '',
      allocations: null,
      flags: [],
      createdAt: Date.parse(addDays(today, -off) + 'T10:00:00')
    });
  };

  ops.forEach(pid => {
    const hh = hash(pid) % 3;
    for (let d = 0; d < 28; d++) {
      if (d % 3 === hh) mk(pid, d, 'giat', rr(300e3, 900e3), 'Giặt ga, khăn');
      if (rnd() < 0.33) mk(pid, d, 'vesinh', rr(150e3, 400e3), 'Dọn phòng sau khách');
      if (rnd() < 0.28) mk(pid, d, 'vattu', rr(80e3, 600e3), 'Mua đồ dùng phòng');
      if (rnd() < 0.09) mk(pid, d, 'sua', rr(50e3, 1.5e6), 'Gọi thợ sửa');
      if (d % 5 === 0) mk(pid, d, 'hoahong', rr(500e3, 2e6), 'Hoa hồng Booking/Airbnb');
      if (rnd() < 0.04) mk(pid, d, 'tiep', rr(300e3, 700e3), 'Tiếp khách');
    }
    mk(pid, 12, 'dien', rr(1.1e6, 2.2e6), 'Tiền điện tháng');
    mk(pid, 14, 'nuoc', rr(280e3, 520e3), 'Tiền nước');
    mk(pid, 20, 'net', 250e3, 'Internet');
    mk(pid, 3, 'luong', 6.5e6, 'Lương nhân viên');
  });

  mk('H04', 6, 'i_coc', 2e6, 'Khách đặt cọc 2 đêm', 'manual');
  mk('H02', 9, 'i_phu', 450e3, 'Thuê xe máy, BBQ', 'manual');

  st.tx.push({
    id: uid(),
    propertyId: 'H03',
    type: 'expense',
    costType: 'opex',
    amount: 50000,
    categoryId: 'sua',
    projectId: null,
    wpId: null,
    contractorId: null,
    date: today,
    note: '50T gọi thợ nhà số 3',
    source: 'voice',
    status: 'confirmed',
    confidence: 0.9,
    receiptId: null,
    voiceText: '50T gọi thợ nhà số 3',
    allocations: null,
    flags: [],
    createdAt: Date.now() - 36e5
  });

  st.tx.push({
    id: uid(),
    propertyId: null,
    type: 'expense',
    costType: 'opex',
    amount: 1200000,
    categoryId: 'dien',
    projectId: null,
    wpId: null,
    contractorId: null,
    date: today,
    note: 'tiền điện 1 triệu 2',
    source: 'voice',
    status: 'draft',
    confidence: 0.6,
    receiptId: null,
    voiceText: 'tiền điện 1 triệu 2',
    allocations: null,
    flags: [],
    createdAt: Date.now() - 18e5,
    conf: { amount: 0.95, property: 0, category: 0.8 }
  });

  st.tx.push({
    id: uid(),
    propertyId: null,
    type: 'expense',
    costType: 'opex',
    amount: 385000,
    categoryId: 'vattu',
    projectId: null,
    wpId: null,
    contractorId: null,
    date: addDays(today, -1),
    note: 'Siêu thị Co.op (ảnh mờ)',
    source: 'receipt',
    status: 'draft',
    confidence: 0.52,
    receiptId: null,
    voiceText: '',
    allocations: null,
    flags: [],
    createdAt: Date.now() - 9e7,
    conf: { amount: 0.5, property: 0, category: 0.6 }
  });

  // POS initial data
  const posFull = (code: string, date: string) => {
    const d = parseYmd(date).getDay();
    const base = 2200000 + (hash(code) % 2800000);
    const f = [1.3, 0.8, 0.8, 0.85, 0.9, 1.25, 1.5][d];
    const noise = 0.9 + (hash(code + date) % 200) / 1000;
    return Math.round((base * f * noise) / 10000) * 10000;
  };

  const posNow = (code: string, date: string) => {
    const full = posFull(code, date);
    if (date !== today) return full;
    const n = new Date();
    const h = n.getHours() + n.getMinutes() / 60;
    return Math.round((full * clamp((h - 6) / 15, 0.12, 1)) / 10000) * 10000;
  };

  st.properties
    .filter(p => p.lifecycle === 'operating')
    .forEach(p => {
      for (let i = 0; i <= 30; i++) {
        const d = addDays(today, -i);
        st.pos[d] = st.pos[d] || {};
        if (!st.pos[d][p.id]) {
          st.pos[d][p.id] = {
            gross: posNow(p.code, d),
            syncedAt: i === 0 ? Date.now() : Date.parse(d + 'T23:30:00')
          };
        }
      }
    });

  st.seq = seq;
  return st;
}

function parseYmd(s: string): Date {
  const a = s.split('-').map(Number);
  return new Date(a[0], a[1] - 1, a[2]);
}
