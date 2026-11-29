# Sổ Thu Chi Homestay (React + Vite)

Ứng dụng quản lý thu chi, dòng tiền vận hành (OPEX) và vốn đầu tư xây dựng/cải tạo (CAPEX) chuyên biệt cho chuỗi homestay, được chuyển đổi hoàn chỉnh từ bản prototype HTML sang kiến trúc **React 19 + TypeScript + Vite**.

---

## 🚀 Hướng dẫn khởi chạy

### 1. Cài đặt thư viện (nếu chưa cài)
```bash
npm install
```

### 2. Chạy môi trường phát triển (Dev)
```bash
npm run dev
```
Truy cập trình duyệt tại địa chỉ hiển thị trên terminal (mặc định: `http://localhost:5175`).

### 3. Đóng gói cho môi trường Production
```bash
npm run build
npm run preview
```

---

## 🌟 Các tính năng chính

1. **Phân biệt rạch ròi Vận hành (OPEX) & Đầu tư xây dựng (CAPEX)**:
   - Theo dõi thu chi kinh doanh hàng ngày riêng biệt với các dự án xây mới, cải tạo, hạ tầng chung.
   - Quản lý hạn mức ngân sách từng hạng mục thi công (Work Packages), cảnh báo khi vượt ngân sách (>= 90% và > 100%).

2. **Ghi chép siêu nhanh bằng Giọng nói tiếng Việt**:
   - Tích hợp SpeechRecognition và bộ phân tích ngữ nghĩa tiếng Việt độc quyền (hỗ trợ các câu nói tự nhiên: *"50T gọi thợ nhà số 3"*, *"ứng 50 triệu cho thầu điện nhà 5"*, *"tiền điện homestay Hoa Sen 1 triệu 2"*).
   - Tự động nhận diện homestay, loại chi phí (OPEX vs CAPEX), phân loại hạng mục, nhận diện nhà thầu.
   - Giải quyết trường hợp mơ hồ đơn vị `"T"` (nghìn hay triệu) với nút chọn tức thì.
   - Tích hợp sẵn bộ test 34 câu lệnh mẫu với báo cáo tỷ lệ chính xác thời gian thực.

3. **Nhập ảnh hóa đơn & Xử lý hàng loạt**:
   - Hỗ trợ chọn ảnh từ thư viện thiết bị, chụp trực tiếp bằng camera hoặc nạp 6 hóa đơn mẫu giả lập.
   - Tự động lọc ảnh không phải hóa đơn (ảnh phong cảnh), trích xuất số tiền, ngày và nhà cung cấp.
   - Kiểm tra và cảnh báo giao dịch trùng lặp, hỗ trợ gộp ảnh vào giao dịch đã có.

4. **Hộp thư chờ duyệt (Inbox)**:
   - Tất cả giao dịch từ giọng nói và ảnh hóa đơn được đưa vào Inbox kèm thẻ cảnh báo mức độ tin cậy trước khi vào sổ chính thức.
   - Cảnh báo các khoản chi vượt ngân sách dự án.

5. **Sổ thu chi (Ledger) linh hoạt**:
   - Lọc theo từng homestay, theo khoảng thời gian (Hôm nay, 7 ngày, 30 ngày, Tất cả), theo loại giao dịch (Thu, Chi vận hành, Đầu tư).
   - Tìm kiếm theo từ khóa ghi chú, hạng mục, tên homestay.
   - Gom nhóm theo ngày với số dư lũy kế từng ngày.

6. **Tích hợp doanh thu POS tự động**:
   - Giả lập đồng bộ doanh thu POS hàng ngày cho từng homestay đang vận hành.
   - Cơ chế xử lý khi mất kết nối / lỗi POS (có thể bật/tắt trong Cài đặt).

7. **Chia chi phí cho nhiều Homestay**:
   - Hỗ trợ chia đều hoặc chia theo tỷ lệ % khi mua sắm vật tư chung hoặc thuê thợ làm cho nhiều nhà.

8. **Giao diện & Tiện ích**:
   - Đọc số tiền thành chữ tiếng Việt tự động (*1.200.000đ -> "Một triệu hai trăm nghìn đồng"*).
   - Hỗ trợ Dark Mode / Light Mode theo thiết bị hoặc tùy chọn thủ công.
   - Lưu trữ dữ liệu an toàn trong LocalStorage trình duyệt, có nút khôi phục dữ liệu mẫu ban đầu.

---

## 📁 Cấu trúc thư mục

```
sothuchi/
├── index.html                 # Template HTML chính, nhúng font Be Vietnam Pro
├── vite.config.ts             # Cấu hình Vite & React plugin
├── tsconfig.json              # Cấu hình TypeScript
├── package.json               # Danh sách dependencies & scripts
├── src/
│   ├── main.tsx               # Entry point
│   ├── App.tsx                # Layout chính & quản lý phím tắt
│   ├── index.css              # Hệ thống CSS variables, typography, animations
│   ├── types/
│   │   └── index.ts           # Type definitions (Property, Project, Transaction, Draft, ...)
│   ├── data/
│   │   ├── constants.ts       # Danh mục chi phí, nhà thầu, mẫu hạng mục thi công
│   │   └── seed.ts            # Dữ liệu khởi tạo mẫu (10 homestay + hạ tầng chung)
│   ├── utils/
│   │   ├── format.ts          # Định dạng tiền tệ VND, đọc số thành chữ, xử lý ngày tháng
│   │   ├── voiceParser.ts     # Bộ phân tích giọng nói tiếng Việt chuyên biệt
│   │   ├── tests.ts           # Bộ 34 test cases kiểm tra độ chính xác của parser
│   │   └── sampleImages.ts    # Tạo ảnh hóa đơn mẫu trên Canvas
│   ├── context/
│   │   └── LedgerContext.tsx  # Quản lý State toàn cục, tính toán tài chính & lưu LocalStorage
│   └── components/
│       ├── layout/            # TopBar, BottomNav, Toast
│       ├── home/              # Màn hình Tổng quan, Biểu đồ cột SVG, Vận hành, Vốn đầu tư
│       ├── inbox/             # Màn hình Duyệt giao dịch chờ
│       ├── ledger/            # Màn hình Sổ thu chi
│       ├── build/             # Màn hình Theo dõi dự án xây dựng
│       └── overlays/          # Thẻ xác nhận, Giọng nói, Nhập ảnh, Sửa ngân sách, Cài đặt...
```
