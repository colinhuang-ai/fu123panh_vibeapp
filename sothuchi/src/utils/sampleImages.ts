import { todayStr, dmy, nf } from './format';

export interface SampleReceiptSpec {
  id: string;
  kind: 'receipt' | 'scene';
  vendor: string;
  items: [string, string, string][];
  total: number;
  date: string;
  conf: number;
  blur?: boolean;
  real?: boolean;
  hint: { costType?: 'opex' | 'capex'; wpName?: string; catId?: string } | null;
}

export function sampleSpecs(): SampleReceiptSpec[] {
  const t = todayStr();
  return [
    {
      id: 'S1',
      kind: 'receipt',
      vendor: 'Cửa hàng VLXD Thành Đạt',
      items: [
        ['Xi măng PC40', '20 bao', '3.400.000'],
        ['Thép phi 10', '12 cây', '9.050.000']
      ],
      total: 12450000,
      date: t,
      conf: 0.94,
      hint: { costType: 'capex', wpName: 'Vật tư phần thô' }
    },
    {
      id: 'S2',
      kind: 'receipt',
      vendor: 'Điện máy Phú Cường',
      items: [['Điều hòa 2 chiều 9000BTU', '1 cái', '8.900.000']],
      total: 8900000,
      date: t,
      conf: 0.91,
      hint: { costType: 'capex', wpName: 'Thiết bị & điện lạnh' }
    },
    {
      id: 'S3',
      kind: 'receipt',
      vendor: 'Tạp hóa Bà Sáu',
      items: [
        ['Dầu gội', '12', '180.000'],
        ['Giấy vệ sinh', '2 lố', '110.000'],
        ['Nước rửa chén', '5', '95.000']
      ],
      total: 385000,
      date: t,
      conf: 0.88,
      hint: { costType: 'opex', catId: 'vattu' }
    },
    {
      id: 'S4',
      kind: 'receipt',
      vendor: 'Thợ Tâm - phiếu công',
      items: [['Công sửa vòi nước', '1', '50.000']],
      total: 50000,
      date: t,
      conf: 0.9,
      hint: { costType: 'opex', catId: 'sua' }
    },
    {
      id: 'S5',
      kind: 'receipt',
      blur: true,
      vendor: 'Quán ăn (ảnh mờ)',
      items: [['…', '', '…']],
      total: 260000,
      date: t,
      conf: 0.42,
      hint: { costType: 'opex', catId: 'tiep' }
    },
    {
      id: 'S6',
      kind: 'scene',
      vendor: 'Ảnh phong cảnh',
      items: [],
      total: 0,
      date: t,
      conf: 0.99,
      hint: null
    }
  ];
}

export function makeImg(spec: SampleReceiptSpec): string {
  try {
    const c = document.createElement('canvas');
    c.width = 300;
    c.height = 420;
    const x = c.getContext('2d');
    if (!x) return '';
    if (spec.kind === 'scene') {
      const g = x.createLinearGradient(0, 0, 0, 420);
      g.addColorStop(0, '#8ec5ff');
      g.addColorStop(1, '#e8f4ff');
      x.fillStyle = g;
      x.fillRect(0, 0, 300, 420);
      x.fillStyle = '#ffd54a';
      x.beginPath();
      x.arc(220, 90, 36, 0, 7);
      x.fill();
      x.fillStyle = '#3d8b5f';
      x.beginPath();
      x.moveTo(0, 330);
      x.quadraticCurveTo(110, 220, 210, 320);
      x.quadraticCurveTo(260, 290, 300, 330);
      x.lineTo(300, 420);
      x.lineTo(0, 420);
      x.fill();
      x.fillStyle = '#2b6a47';
      x.beginPath();
      x.moveTo(0, 380);
      x.quadraticCurveTo(150, 300, 300, 390);
      x.lineTo(300, 420);
      x.lineTo(0, 420);
      x.fill();
      return c.toDataURL('image/jpeg', 0.6);
    }
    x.fillStyle = '#fbfaf5';
    x.fillRect(0, 0, 300, 420);
    if (spec.blur && 'filter' in x) x.filter = 'blur(2.4px)';
    x.fillStyle = '#222';
    x.textAlign = 'center';
    x.font = 'bold 15px monospace';
    x.fillText(spec.vendor.slice(0, 28), 150, 36);
    x.font = '11px monospace';
    x.fillText('HÓA ĐƠN BÁN HÀNG', 150, 56);
    x.fillText(dmy(spec.date), 150, 72);
    x.textAlign = 'left';
    let y = 106;
    x.fillText('------------------------------------', 16, y - 12);
    spec.items.forEach(it => {
      x.fillText(String(it[0]).slice(0, 20), 16, y);
      x.fillText(it[1], 16, y + 14);
      x.textAlign = 'right';
      x.fillText(it[2], 284, y + 14);
      x.textAlign = 'left';
      y += 40;
    });
    x.fillText('------------------------------------', 16, y);
    x.font = 'bold 15px monospace';
    x.fillText('TỔNG', 16, y + 28);
    x.textAlign = 'right';
    x.fillText(nf.format(spec.total), 284, y + 28);
    x.textAlign = 'center';
    x.font = '11px monospace';
    x.fillText('Cảm ơn quý khách', 150, 396);
    return c.toDataURL('image/jpeg', 0.65);
  } catch (e) {
    return '';
  }
}
