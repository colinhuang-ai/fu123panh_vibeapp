import { parseVoice } from './voiceParser';
import { buildSeed } from '../data/seed';
import { vnd, addDays, todayStr } from './format';

export interface TestCase {
  t: string;
  amount: number;
  cost?: 'opex' | 'capex';
  prop: string | null;
  cat?: string;
  amb?: boolean;
  date?: number;
  type?: 'income' | 'expense';
}

export const TESTS: TestCase[] = [
  { t: '50T gọi thợ nhà số 3', amount: 50000, cost: 'opex', prop: 'H03', cat: 'Sửa chữa & thợ', amb: true },
  { t: 'tiền điện homestay Hoa Sen 1 triệu 2', amount: 1200000, cost: 'opex', prop: 'H01', cat: 'Điện' },
  { t: 'mua vật tư 350 nghìn nhà 2', amount: 350000, cost: 'opex', prop: 'H02', cat: 'Vật tư & đồ dùng' },
  { t: 'ứng 50 triệu cho thầu điện nhà 5', amount: 50000000, cost: 'capex', prop: 'H05', cat: 'Điện' },
  { t: 'mua xi măng 12 triệu cho công trình Hoa Sen', amount: 12000000, cost: 'capex', prop: 'H01', cat: 'Vật tư phần thô' },
  { t: 'ứng 50T cho thầu điện nhà 6', amount: 50000000, cost: 'capex', prop: 'H06', cat: 'Điện', amb: true },
  { t: 'hai trăm rưỡi tiền nước nhà 4', amount: 250000, cost: 'opex', prop: 'H04', cat: 'Nước', amb: true },
  { t: 'giặt ủi khăn ga 800k nhà số 1', amount: 800000, cost: 'opex', prop: 'H01', cat: 'Giặt ủi & khăn ga' },
  { t: 'trả lương nhân viên 6 triệu 5 nhà 3', amount: 6500000, cost: 'opex', prop: 'H03', cat: 'Lương & nhân sự' },
  { t: 'vệ sinh phòng 300T homestay 2', amount: 300000, cost: 'opex', prop: 'H02', cat: 'Vệ sinh', amb: true },
  { t: 'thanh toán đợt 2 thầu xây nhà 7 hai trăm triệu', amount: 200000000, cost: 'capex', prop: 'H07', cat: 'Nhân công phần thô' },
  { t: 'mua sơn 3 triệu 8 nhà số 8', amount: 3800000, cost: 'capex', prop: 'H08', cat: 'Sơn & bả' },
  { t: 'tiền internet 250 nghìn nhà 4', amount: 250000, cost: 'opex', prop: 'H04', cat: 'Internet & TV' },
  { t: 'mua giường tủ 15 triệu cho nhà 8', amount: 15000000, cost: 'capex', prop: 'H08', cat: 'Nội thất' },
  { t: 'điều hòa 9 triệu nhà 7', amount: 9000000, cost: 'capex', prop: 'H07', cat: 'Thiết bị & điện lạnh' },
  { t: 'hoa hồng booking 1 triệu 8 nhà 1', amount: 1800000, cost: 'opex', prop: 'H01', cat: 'Hoa hồng OTA' },
  { t: 'hôm qua gọi thợ sửa vòi nước 150k nhà 2', amount: 150000, cost: 'opex', prop: 'H02', cat: 'Sửa chữa & thợ', date: -1 },
  { t: 'mua cây cảnh quan 4 triệu nhà 6', amount: 4000000, cost: 'capex', prop: 'H06', cat: 'Cảnh quan sân vườn' },
  { t: 'ăn sáng tiếp khách 450 nghìn nhà 3', amount: 450000, cost: 'opex', prop: 'H03', cat: 'Ăn uống & tiếp khách' },
  { t: 'sửa mái 2 triệu rưỡi nhà số 3', amount: 2500000, cost: 'opex', prop: 'H03', cat: 'Sửa chữa & thợ' },
  { t: 'khách trả tiền cọc 2 triệu nhà 4', amount: 2000000, type: 'income', prop: 'H04', cat: 'Tiền cọc' },
  { t: 'tiền điện 1.250.000 nhà 2', amount: 1250000, cost: 'opex', prop: 'H02', cat: 'Điện' },
  { t: 'chi 30 củ cho thầu thô nhà 7', amount: 30000000, cost: 'capex', prop: 'H07', cat: 'Nhân công phần thô' },
  { t: 'mua thép 45 triệu nhà 5', amount: 45000000, cost: 'capex', prop: 'H05', cat: 'Vật tư phần thô' },
  { t: 'một triệu rưỡi tiền nước nhà 1', amount: 1500000, cost: 'opex', prop: 'H01', cat: 'Nước' },
  { t: 'ba trăm nghìn mua giấy vệ sinh nhà 2', amount: 300000, cost: 'opex', prop: 'H02', cat: 'Vật tư & đồ dùng' },
  { t: 'ứng trước 20 triệu cho thợ ốp lát nhà 6', amount: 20000000, cost: 'capex', prop: 'H06', cat: 'Ốp lát' },
  { t: 'thiết kế nhà 9 năm mươi triệu', amount: 50000000, cost: 'capex', prop: 'H09', cat: 'Chi phí chung & khác' },
  { t: 'đổ đường nội bộ khu chung 80 triệu', amount: 80000000, cost: 'capex', prop: 'CHUNG', cat: 'Đường nội bộ' },
  { t: 'tiền wifi 200k', amount: 200000, cost: 'opex', prop: null, cat: 'Internet & TV' },
  { t: 'mua dầu gội xà phòng 520k nhà 4', amount: 520000, cost: 'opex', prop: 'H04', cat: 'Vật tư & đồ dùng' },
  { t: 'hôm kia trả tiền điện 2 triệu 1 nhà 3', amount: 2100000, cost: 'opex', prop: 'H03', cat: 'Điện', date: -2 },
  { t: 'gọi thợ 100T nhà số 5', amount: 100000, cost: 'opex', prop: 'H05', cat: 'Sửa chữa & thợ', amb: true },
  { t: 'nhân công nhật 1 triệu 2 nhà 8', amount: 1200000, cost: 'capex', prop: 'H08', cat: 'Nhân công phần thô' },
  { t: 'tiền điện nhà 6 4 triệu', amount: 4000000, cost: 'opex', prop: 'H06', cat: 'Điện' }
];

export interface TestRunResult {
  stats: Record<string, [number, number]>;
  rows: { t: string; fails: string[]; amount: number }[];
}

export function runTests(): TestRunResult {
  const st = buildSeed();
  const stats: Record<string, [number, number]> = {
    amount: [0, 0],
    cost: [0, 0],
    prop: [0, 0],
    cat: [0, 0],
    amb: [0, 0],
    date: [0, 0],
    type: [0, 0]
  };
  const rows: { t: string; fails: string[]; amount: number }[] = [];

  TESTS.forEach(c => {
    const r = parseVoice(c.t, st);
    const fails: string[] = [];
    const chk = (key: string, ok: boolean, label: string) => {
      stats[key][1]++;
      if (ok) stats[key][0]++;
      else fails.push(label);
    };

    chk('amount', r.amount === c.amount, 'tiền ' + vnd(r.amount) + ' (cần ' + vnd(c.amount) + ')');
    if (c.cost) chk('cost', r.costType === c.cost, 'loại ' + r.costType);
    chk('prop', (r.propertyId || null) === c.prop, 'homestay ' + (r.propertyId || 'trống'));
    if (c.cat) chk('cat', r.catName === c.cat, 'hạng mục ' + (r.catName || 'trống'));
    if (c.amb != null) chk('amb', !!r.amb === c.amb, 'đơn vị ' + (r.amb ? 'mơ hồ' : 'rõ'));
    if (c.date != null) chk('date', r.date === addDays(todayStr(), c.date), 'ngày ' + r.date);
    if (c.type) chk('type', r.type === c.type, 'loại thu/chi ' + r.type);

    rows.push({ t: c.t, fails, amount: r.amount });
  });

  return { stats, rows };
}
