import { Contractor } from '../types';

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  kw: string[];
}

export const CATS: Category[] = [
  { id: 'dien', name: 'Điện', type: 'expense', kw: ['!tien dien', '!hoa don dien', 'evn', 'dien luc'] },
  { id: 'nuoc', name: 'Nước', type: 'expense', kw: ['!tien nuoc', '!hoa don nuoc', 'nuoc sach'] },
  { id: 'net', name: 'Internet & TV', type: 'expense', kw: ['!internet', '!wifi', 'truyen hinh', 'cap quang'] },
  { id: 'giat', name: 'Giặt ủi & khăn ga', type: 'expense', kw: ['!giat ui', '!giat', '!khan ga'] },
  { id: 'vesinh', name: 'Vệ sinh', type: 'expense', kw: ['!ve sinh', '!don phong', '!don dep', 'thu rac', 'don nha'] },
  { id: 'sua', name: 'Sửa chữa & thợ', type: 'expense', kw: ['!goi tho', '!sua chua', 'sua', 'bao tri', 'bao duong', 'chong tham', 'thay', 'tho'] },
  { id: 'vattu', name: 'Vật tư & đồ dùng', type: 'expense', kw: ['giay ve sinh', 'dau goi', 'xa phong', 'do dung', 'bong den', 'vat tu', 'mua'] },
  { id: 'luong', name: 'Lương & nhân sự', type: 'expense', kw: ['!luong', '!nhan vien', 'thuong', 'phu cap'] },
  { id: 'hoahong', name: 'Hoa hồng OTA', type: 'expense', kw: ['!hoa hong', '!booking', '!airbnb', '!agoda', '!traveloka'] },
  { id: 'mkt', name: 'Marketing', type: 'expense', kw: ['!quang cao', 'ads', 'chup anh', 'content', 'facebook', 'tiktok'] },
  { id: 'tiep', name: 'Ăn uống & tiếp khách', type: 'expense', kw: ['!an sang', '!an trua', '!an toi', '!tiep khach', '!an uong', 'ca phe', 'cafe', 'trai cay'] },
  { id: 'phi', name: 'Thuế & phí', type: 'expense', kw: ['!thue', '!bao hiem', 'le phi', 'phi quan ly'] },
  { id: 'khac', name: 'Chi khác', type: 'expense', kw: [] },
  { id: 'i_phong', name: 'Tiền phòng ngoài POS', type: 'income', kw: ['tien phong', 'thanh toan phong'] },
  { id: 'i_coc', name: 'Tiền cọc', type: 'income', kw: ['tien coc', 'dat coc', 'nhan coc', 'khach coc'] },
  { id: 'i_phu', name: 'Phụ thu & dịch vụ', type: 'income', kw: ['phu thu', 'dich vu'] },
  { id: 'i_khac', name: 'Thu khác', type: 'income', kw: [] }
];

export const INCOME_KW = ['khach tra', 'khach coc', 'nhan coc', 'tien coc', 'dat coc', 'thu tien', 'thu them', 'phu thu', 'tien phong'];

export const TPL_NEW: [string, string, number][] = [
  ['Móng & san lấp', 'San lấp & móng', 10],
  ['Phần thô', 'Vật tư phần thô', 22],
  ['Phần thô', 'Nhân công phần thô', 12],
  ['Điện nước', 'Điện', 7],
  ['Điện nước', 'Cấp thoát nước', 6],
  ['Hoàn thiện', 'Sơn & bả', 5],
  ['Hoàn thiện', 'Ốp lát', 6],
  ['Hoàn thiện', 'Cửa & lan can', 6],
  ['Nội thất & thiết bị', 'Nội thất', 12],
  ['Nội thất & thiết bị', 'Thiết bị & điện lạnh', 6],
  ['Cảnh quan', 'Cảnh quan sân vườn', 4],
  ['Khác', 'Chi phí chung & khác', 4]
];

export const TPL_REN: [string, string, number][] = [
  ['Phần thô', 'Vật tư phần thô', 30],
  ['Phần thô', 'Nhân công phần thô', 20],
  ['Hoàn thiện', 'Sơn & bả', 10],
  ['Hoàn thiện', 'Ốp lát', 12],
  ['Nội thất & thiết bị', 'Thiết bị & điện lạnh', 16],
  ['Khác', 'Chi phí chung & khác', 12]
];

export const TPL_SHARED: [string, string, number][] = [
  ['Hạ tầng', 'Đường nội bộ', 35],
  ['Hạ tầng', 'Điện & nước chung', 25],
  ['Hạ tầng', 'Cổng & hàng rào', 15],
  ['Cảnh quan', 'Cảnh quan sân vườn', 15],
  ['Khác', 'Chi phí chung & khác', 10]
];

export const WP_KW: Record<string, string[]> = {
  'San lấp & móng': ['san lap', 'mong', 'ep coc', 'coc khoan'],
  'Vật tư phần thô': ['xi mang', 'thep', 'gach', 'cat da', 'be tong', 'vlxd', 'vat lieu', 'vat tu'],
  'Nhân công phần thô': ['thau tho', 'thau xay', 'tho xay', 'nhan cong', 'cong nhat', 'tien cong', 'tho ho', 'tho'],
  'Điện': ['thau dien', 'tho dien', 'day dien', 'dien'],
  'Cấp thoát nước': ['ong nuoc', 'thau nuoc', 'tho nuoc', 'cap thoat nuoc', 'be phot', 'bon nuoc'],
  'Sơn & bả': ['son', 'ba matit', 'ba tuong', 'tho son', 'thau son'],
  'Ốp lát': ['op lat', 'gach men', 'lat nen', 'gach op'],
  'Cửa & lan can': ['cua', 'lan can', 'khung nhom', 'kinh'],
  'Nội thất': ['noi that', 'giuong', 'ban ghe', 'nem', 'rem', 'sofa', 'tu quan ao', 'tu bep'],
  'Thiết bị & điện lạnh': ['dieu hoa', 'may nuoc nong', 'tivi', 'tu lanh', 'may giat', 'thiet bi', 'may lanh'],
  'Cảnh quan sân vườn': ['canh quan', 'san vuon', 'cay xanh', 'cay'],
  'Đường nội bộ': ['duong noi bo', 'duong'],
  'Điện & nước chung': ['dien chung', 'nuoc chung', 'tru dien', 'tram bien ap'],
  'Cổng & hàng rào': ['cong chinh', 'hang rao', 'cong rao'],
  'Chi phí chung & khác': ['thiet ke', 'giay phep', 'tu van', 'chi phi chung']
};

export const CAPEX_KW: Record<string, number> = {
  thau: 3,
  'cong trinh': 3,
  'xi mang': 3,
  thep: 3,
  'be tong': 3,
  'nghiem thu': 3,
  'thi cong': 3,
  mong: 3,
  xay: 2,
  gach: 2,
  'tam ung': 2,
  'ung truoc': 2,
  ung: 1
};

export const CONTRACTORS: Contractor[] = [
  { id: 'c1', name: 'Thầu Hùng (điện)', keys: ['thau dien', 'hung'] },
  { id: 'c2', name: 'Anh Tâm (xây thô)', keys: ['anh tam', 'thau xay', 'thau tho'] },
  { id: 'c3', name: 'Cô Lan (nội thất)', keys: ['co lan', 'noi that'] },
  { id: 'c4', name: 'Cty Cây Xanh', keys: ['cay xanh', 'canh quan'] },
  { id: 'c5', name: 'Thợ Bình (nước)', keys: ['tho binh', 'thau nuoc', 'tho nuoc'] },
  { id: 'c6', name: 'Thợ Hải (sơn)', keys: ['tho son', 'thau son'] }
];

export const WP_CONTRACTOR: Record<string, string> = {
  Điện: 'c1',
  'Nhân công phần thô': 'c2',
  'Nội thất': 'c3',
  'Cảnh quan sân vườn': 'c4',
  'Cấp thoát nước': 'c5',
  'Sơn & bả': 'c6'
};

export const LIFE: Record<string, string> = {
  operating: 'Vận hành',
  building: 'Đang xây',
  planning: 'Lên kế hoạch'
};

export const PROJ_TYPE: Record<string, string> = {
  new_build: 'Xây mới',
  renovation: 'Cải tạo',
  shared: 'Hạ tầng chung'
};

export const STORAGE_KEY = 'hs-ledger-v1';
export const IMG_STORAGE_KEY = 'hs-ledger-img-v1';
