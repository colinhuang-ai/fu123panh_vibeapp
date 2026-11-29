# Tài Liệu Đặc Tả Kỹ Thuật & Nghiệp Vụ (Product & Technical Specifications)
## Ứng dụng: Sổ Thu Chi Homestay (Homestay Ledger)

---

## 1. Tổng Quan Sản Phẩm (Product Overview)

**Sổ Thu Chi Homestay** là ứng dụng quản lý tài chính nội bộ dạng Mobile-First dành cho chủ đầu tư (Owner) và quản lý vận hành chuỗi nhiều căn homestay (10 căn homestay + hạng mục hạ tầng chung) đang ở các giai đoạn vòng đời khác nhau (**Đang vận hành**, **Đang xây dựng**, **Lên kế hoạch**).

### 1.1. Bài toán cốt lõi
1. **Phân tách rạch ròi 2 dòng tiền**:
   - **OPEX (Chi phí & Thu nhập vận hành)**: Doanh thu phòng từ POS, tiền cọc, phụ thu, chi phí điện, nước, giặt ủi, vệ sinh, vật tư tiêu hao, lương nhân sự, hoa hồng OTA...
   - **CAPEX (Vốn đầu tư xây dựng & cải tạo)**: Quản lý ngân sách dự án xây mới, cải tạo homestay đang chạy, hoặc xây dựng hạ tầng dùng chung theo từng gói thầu / hạng mục thi công (*Work Package*) và nhà thầu (*Contractor*).
2. **Ghi chép siêu tốc tại hiện trường (Low-friction Capture)**:
   - Ghi bằng **Giọng nói tiếng Việt tự nhiên** (ví dụ: *"50T gọi thợ nhà số 3"*, *"ứng 50 triệu cho thầu điện nhà 5"*).
   - **Quét ảnh hóa đơn hàng loạt** cuối ngày (tự động nhận diện hóa đơn, loại bỏ ảnh phong cảnh, trích xuất số tiền & nhà cung cấp).
3. **Cơ chế Kiểm soát & Xác nhận an toàn (Human-in-the-loop)**:
   - Mọi dữ liệu thu thập tự động (Voice / OCR) đều đi qua **Thẻ xác nhận** hoặc nằm chờ ở **Hộp thư chờ duyệt (Inbox)** khi thiếu thông tin, độ tin cậy thấp hoặc mơ hồ đơn vị tiền tệ.
   - Cảnh báo thông minh khi chi phí bất thường, nghi ngờ trùng lặp giao dịch, hoặc vượt ngân sách hạng mục thi công.

---

## 2. Mô Hình Dữ Liệu (Domain & Data Model)

### 2.1. Homestay / Tài sản (`Property`)
Đại diện cho một căn homestay hoặc khu vực hạ tầng chung.

| Trường | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `id` | `string` | Mã định danh (`H01`..`H10`, `CHUNG`) |
| `code` | `string` | Mã hiển thị ngắn (`H01`..`H10`, `CHUNG`) |
| `name` | `string` | Tên homestay (VD: *Hoa Sen*, *Trúc Xanh*, *Hạ tầng chung*) |
| `lifecycle` | `'operating' \| 'building' \| 'planning'` | Giai đoạn: Đang vận hành, Đang xây, Lên kế hoạch |
| `shared` | `boolean` | `true` nếu là tài sản/hạ tầng dùng chung toàn khu (`CHUNG`) |

### 2.2. Dự án xây dựng (`Project`)
Mỗi homestay tại một thời điểm có tối đa 01 dự án đang hoạt động (`status = 'active'`).

| Trường | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `id` | `string` | Mã dự án (`PR01`, `PR05`..`PR10`, `PRC`) |
| `propertyId` | `string` | Liên kết tới `Property.id` |
| `name` | `string` | Tên dự án (VD: *Xây mới Đồi Chè*, *Cải tạo khu bếp & sân*) |
| `type` | `'new_build' \| 'renovation' \| 'shared'` | Loại dự án: Xây mới, Cải tạo, Hạ tầng chung |
| `budget` | `number` | Tổng ngân sách dự kiến (VND) |
| `status` | `'active'` | Trạng thái dự án |

### 2.3. Hạng mục thi công (`WorkPackage` - WP)
Chia nhỏ ngân sách của một `Project` theo nhóm công việc và hạng mục cụ thể.

| Trường | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `id` | `string` | Mã hạng mục (`{projectId}-{index}`) |
| `projectId` | `string` | Liên kết tới `Project.id` |
| `group` | `string` | Nhóm hạng mục (VD: *Phần thô*, *Điện nước*, *Hoàn thiện*) |
| `name` | `string` | Tên hạng mục (VD: *San lấp & móng*, *Vật tư phần thô*, *Điện*) |
| `budget` | `number` | Ngân sách phân bổ cho hạng mục (VND) |
| `sort` | `number` | Thứ tự hiển thị |

#### Mẫu phân bổ ngân sách mặc định (Templates):
- **Xây mới (`TPL_NEW`)**: San lấp & móng (10%), Vật tư phần thô (22%), Nhân công phần thô (12%), Điện (7%), Cấp thoát nước (6%), Sơn & bả (5%), Ốp lát (6%), Cửa & lan can (6%), Nội thất (12%), Thiết bị & điện lạnh (6%), Cảnh quan sân vườn (4%), Chi phí chung & khác (4%).
- **Cải tạo (`TPL_REN`)**: Vật tư phần thô (30%), Nhân công phần thô (20%), Sơn & bả (10%), Ốp lát (12%), Thiết bị & điện lạnh (16%), Chi phí chung & khác (12%).
- **Hạ tầng chung (`TPL_SHARED`)**: Đường nội bộ (35%), Điện & nước chung (25%), Cổng & hàng rào (15%), Cảnh quan sân vườn (15%), Chi phí chung & khác (10%).

### 2.4. Danh mục Thu / Chi vận hành (`Category`)
Dùng cho giao dịch `income` và chi phí `opex`:
- **Chi vận hành (`expense`)**:
  - `dien` (Điện), `nuoc` (Nước), `net` (Internet & TV), `giat` (Giặt ủi & khăn ga), `vesinh` (Vệ sinh), `sua` (Sửa chữa & thợ), `vattu` (Vật tư & đồ dùng), `luong` (Lương & nhân sự), `hoahong` (Hoa hồng OTA), `mkt` (Marketing), `tiep` (Ăn uống & tiếp khách), `phi` (Thuế & phí), `khac` (Chi khác).
- **Khoản thu ngoài POS (`income`)**:
  - `i_phong` (Tiền phòng ngoài POS), `i_coc` (Tiền cọc), `i_phu` (Phụ thu & dịch vụ), `i_khac` (Thu khác).

### 2.5. Nhà thầu (`Contractor`)
Danh sách các nhà thầu/đội thợ gắn với giao dịch CAPEX:
- `c1`: Thầu Hùng (điện) — Mặc định cho hạng mục *Điện*
- `c2`: Anh Tâm (xây thô) — Mặc định cho hạng mục *Nhân công phần thô*
- `c3`: Cô Lan (nội thất) — Mặc định cho hạng mục *Nội thất*
- `c4`: Cty Cây Xanh — Mặc định cho hạng mục *Cảnh quan sân vườn*
- `c5`: Thợ Bình (nước) — Mặc định cho hạng mục *Cấp thoát nước*
- `c6`: Thợ Hải (sơn) — Mặc định cho hạng mục *Sơn & bả*

### 2.6. Giao dịch (`Transaction`)
Thực thể trung tâm lưu trữ mọi khoản thu/chi.

| Trường | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| `id` | `string` | Mã giao dịch tự tăng (`t1000`, `t1001`...) |
| `propertyId` | `string \| null` | Homestay chính (có thể `null` khi ở trạng thái `draft`) |
| `type` | `'income' \| 'expense'` | Loại: Thu hoặc Chi |
| `costType` | `'opex' \| 'capex'` | Dòng chi phí: Vận hành (`opex`) hoặc Đầu tư xây dựng (`capex`). Nếu `type === 'income'` thì luôn là `'opex'` |
| `amount` | `number` | Tổng số tiền (VND, nguyên dương) |
| `categoryId` | `string \| null` | Mã danh mục (bắt buộc nếu là `income` hoặc `opex`) |
| `projectId` | `string \| null` | Mã dự án (tự động suy ra từ `propertyId` nếu là `capex`) |
| `wpId` | `string \| null` | Mã hạng mục thi công (bắt buộc nếu là `capex`) |
| `contractorId` | `string \| null` | Mã nhà thầu (tùy chọn cho `capex`) |
| `date` | `string` | Ngày giao dịch định dạng `YYYY-MM-DD` |
| `note` | `string` | Diễn giải / ghi chú |
| `source` | `'voice' \| 'receipt' \| 'manual' \| 'pos'` | Nguồn tạo giao dịch |
| `status` | `'draft' \| 'confirmed'` | `draft` (chờ ở Inbox) hoặc `confirmed` (đã vào sổ chính thức) |
| `confidence` | `number` | Độ tin cậy tổng hợp (`0..1`) |
| `conf` | `object` | Độ tin cậy chi tiết từng trường `{ amount, property, category, costType }` |
| `amb` | `{ base: number } \| null` | Cờ đánh dấu số tiền có đơn vị `"T"` mơ hồ (cần người dùng chọn nghìn hay triệu) |
| `receiptId` | `string \| null` | Liên kết tới thông tin hóa đơn OCR (`Receipt`) và ảnh gốc |
| `voiceText` | `string` | Nguyên văn câu lệnh giọng nói |
| `allocations` | `Array<{ propertyId, share }> \| null` | Danh sách phân bổ số tiền khi chia cho nhiều homestay |
| `splitMode` | `'even' \| 'pct' \| null` | Chế độ chia: Chia đều (`even`) hoặc Theo tỷ lệ % (`pct`) |
| `flags` | `Array<{ type: 'over_budget', wpId, pct, reviewed }>` | Cảnh báo hậu kiểm (ví dụ: vượt ngân sách sau khi lưu) |
| `dupOf` | `string \| null` | Mã giao dịch bị nghi trùng lặp |
| `createdAt` | `number` | Timestamp tạo giao dịch (ms) |

### 2.7. Hóa đơn OCR (`Receipt`) & Lịch sử kiểm toán (`AuditRecord`)
- **`Receipt`**: `{ id, vendor, total, date, items: Array<[ten_hang, so_luong, thanh_tien]>, conf }`. Ảnh base64 lưu tách biệt ở `IMG` (`localStorage` key `hs-ledger-img-v1`) để tránh nghẽn bộ nhớ.
- **`AuditRecord`**: `{ id, txId, at, action, detail }` lưu tối đa 400 bản ghi gần nhất về mọi thao tác: *Tạo và xác nhận*, *Lưu vào Inbox*, *Đọc từ ảnh*, *Xác nhận*, *Sửa* (ghi rõ trường thay đổi trước/sau), *Ghép ảnh hóa đơn*, *Xóa*, *Sửa ngân sách*.

---

## 3. Nghiệp Vụ & Quy Tắc Tính Toán (Business Rules)

### 3.1. Quy tắc Phân bổ & Chia sẻ chi phí (Multi-property Split)
- Cho phép 1 khoản chi (`expense`) chia cho từ **2 homestay trở lên**.
- **2 chế độ chia**:
  1. **Chia đều (`even`)**: Mỗi homestay nhận `Math.floor(amount / N)`. Phần dư làm tròn (`amount - sum(shares)`) được cộng vào homestay đầu tiên trong danh sách để bảo toàn tuyệt đối tổng tiền.
  2. **Theo tỷ lệ (`pct`)**: Tổng phần trăm các homestay được chọn phải đạt `100%` (sai số cho phép `±0.05%`). Số tiền từng nhà là `Math.round(amount * pct / 100)`, phần chênh lệch làm tròn cộng vào homestay đầu tiên.
- **Quy tắc ánh xạ hạng mục CAPEX khi chia nhiều nhà (`capexLines`)**:
  - Khi một khoản chi CAPEX được chia cho nhiều homestay, hệ thống tìm dự án `active` của từng homestay nhận phân bổ.
  - Tự động khớp vào hạng mục thi công (`WorkPackage`) có **cùng tên** với hạng mục gốc đã chọn; nếu dự án của nhà đó không có hạng mục trùng tên thì gom vào hạng mục `"Chi phí chung & khác"`.

### 3.2. Tích hợp Doanh thu POS (`PosAdapter`)
- Chỉ áp dụng cho các homestay có `lifecycle === 'operating'`.
- Doanh thu POS được lưu theo cấu trúc `pos[YYYY-MM-DD][propertyId] = { gross, syncedAt }`.
- Đối với ngày hiện tại (`today`), doanh thu tăng dần theo khung giờ thực tế trong ngày từ 06:00 đến 21:00.
- **Xử lý lỗi kết nối (Graceful Degradation)**:
  - Khi gọi đồng bộ POS thất bại (timeout / lỗi mạng), ứng dụng giữ nguyên số liệu cũ đã lưu, đánh dấu `posMeta.err = true`, hiển thị thời điểm cập nhật thành công gần nhất và banner cảnh báo đỏ trên màn hình Tổng quan.

### 3.3. Đọc số tiền thành chữ tiếng Việt (`vnWords`)
- Mọi ô nhập tiền (giao dịch, ngân sách) đều hiển thị dòng chữ đọc số tiền theo chuẩn tiếng Việt tự nhiên ngay bên dưới (được tô sáng kiểu bút dạ quang `.mark`).
- Xử lý đúng các quy tắc ngữ âm tiếng Việt: `mười`, `mươi`, `mốt` (sau hàng chục > 1), `lăm` (sau hàng chục >= 1), `lẻ` (khi hàng chục bằng 0 nhưng có hàng trăm/nghìn phía trước).

### 3.4. Quy tắc Kiểm tra Hợp lệ (`validate`) & Cảnh báo (`warnings`)

#### Điều kiện bắt buộc để Xác nhận vào sổ (`validate`):
*(Lưu nháp vào Inbox không bị chặn bởi các điều kiện này)*
1. Số tiền phải `> 0`.
2. Đã giải quyết xong đơn vị mơ hồ `"T"` (`amb === null`).
3. Nếu bật chia nhiều homestay: Phải chọn ít nhất 2 homestay và tổng tỷ lệ % (nếu chia theo %) phải bằng `100%`. Nếu không bật chia: Phải chọn 1 homestay.
4. Nếu là Thu hoặc Chi vận hành (`opex`): Phải chọn Danh mục (`categoryId`).
5. Nếu là Đầu tư xây dựng (`capex`): Tất cả homestay liên quan phải có dự án xây dựng đang hoạt động (`activeProject`) và phải chọn Hạng mục thi công (`wpId`).
6. Phải có ngày giao dịch hợp lệ.

#### Hệ thống Cảnh báo thông minh (`warnings` - không chặn lưu):
1. **Chi OPEX lớn bất thường**: `costType === 'opex'` và `amount > 20.000.000đ` → Gợi ý kiểm tra xem có phải khoản đầu tư xây dựng (CAPEX) không.
2. **Chi CAPEX nhỏ bất thường**: `costType === 'capex'` và `amount < 200.000đ` → Gợi ý kiểm tra lại đơn vị tiền.
3. **Bất thường so với trung vị lịch sử (Outlier Detection)**:
   - Với các danh mục OPEX đã có từ `>= 3` giao dịch được xác nhận, tính giá trị trung vị (`median`).
   - Cảnh báo nếu số tiền mới `>= 5 lần` trung vị hoặc `<= 1/10` trung vị.
4. **Lệch giai đoạn vòng đời**: Homestay đang ở trạng thái *Đang xây* hoặc *Lên kế hoạch* nhưng lại ghi nhận chi phí *Vận hành (OPEX)* → Hiển thị thông báo nhắc nhở (`info`).
5. **Cảnh báo Ngân sách hạng mục CAPEX**:
   - Tính tổng chi lũy kế của hạng mục sau khi cộng giao dịch hiện tại (`after / budget`):
   - Từ `90%` đến `100%`: Cảnh báo vàng (`warn`) sắp hết ngân sách.
   - Trên `100%`: Cảnh báo đỏ (`err`) vượt ngân sách kèm số tiền vượt cụ thể. Khi người dùng vẫn xác nhận lưu, hệ thống tự động gắn cờ `over_budget` vào giao dịch để đẩy thông báo sang tab **Inbox (Cần xem)** cho Owner.
6. **Phát hiện giao dịch trùng lặp (`findDup`)**:
   - Tự động đối chiếu với các giao dịch đã có: cùng loại (`type`), cùng ngày (`date`), cùng homestay (hoặc chưa gán homestay), và chênh lệch số tiền trong biên độ `<= 1%`.
   - Nếu giao dịch mới đến từ **Ảnh hóa đơn (`receipt`)**, hiển thị nút **"Ghép ảnh vào khoản đã có"** để đính kèm ảnh hóa đơn vào giao dịch cũ và hủy bản nháp trùng.

---

## 4. Đặc Tả Bộ Phân Tích Giọng Nói Tiếng Việt (`parseVoice`)

Bộ NLP rule-based xử lý câu lệnh tiếng Việt không dấu hoặc có dấu, trích xuất ra đối tượng giao dịch có cấu trúc:

### 4.1. Tiền xử lý & Chuẩn hóa (`norm`)
- Chuyển chữ thường, đổi `đ -> d`, tách dấu tổ hợp Unicode NFD, giữ lại chữ cái, chữ số và các dấu phân cách số (`.`, `,`, `/`).

### 4.2. Nhận diện Ngày tháng
- Từ khóa tương đối: `"hôm nay"` (`0`), `"hôm qua"` (`-1 ngày`), `"hôm kia"` (`-2 ngày`).
- Từ khóa tuyệt đối: `"ngày DD"` hoặc `"ngày DD/MM"` (nếu ngày suy ra lớn hơn ngày hiện tại thì tự động lùi về tháng/năm trước).
- Sau khi trích xuất, cắt cụm từ chỉ ngày ra khỏi chuỗi token để không gây nhiễu cho bước đọc số tiền.

### 4.3. Nhận diện Homestay
1. **Theo số thứ tự**: Bắt các từ khóa `nhà`, `homestay`, `căn`, `villa` đi kèm `(số)` + chữ số (`1..10`) hoặc chữ số tiếng Việt (`một..mười`) → Ánh xạ tới mã `H01..H10`. (Lưu ý: Phân biệt với trường hợp từ theo sau là đơn vị tiền như *"nhà 6 4 triệu"* hoặc *"nhà 9 năm mươi triệu"*).
2. **Theo tên riêng**: So khớp chuỗi token với tên homestay (*Hoa Sen*, *Trúc Xanh*, *Mây Núi*, *Suối Reo*, *Đồi Chè*, *Nắng Sớm*, *Gió Biển*, *Cánh Đồng*, *Lá Cọ*, *Sương Mai*).
3. **Theo khu vực chung**: Các cụm từ `"khu chung"`, `"hạ tầng"`, `"cả khu"` → Ánh xạ tới `CHUNG`.

### 4.4. Phân loại Thu / Chi & OPEX / CAPEX
- **Thu (`income`)**: Nếu chứa các từ khóa trong `INCOME_KW` (*khách trả, khách cọc, nhận cọc, tiền cọc, đặt cọc, thu tiền, thu thêm, phụ thu, tiền phòng*).
- **Chấm điểm OPEX vs CAPEX**:
  - `capexScore`: Cộng trọng số từ bảng từ khóa xây dựng `CAPEX_KW` (*thầu: 3, công trình: 3, xi măng: 3, thép: 3, bê tông: 3, nghiệm thu: 3, thi công: 3, móng: 3, xây: 2, gạch: 2, tạm ứng: 2, ứng trước: 2, ứng: 1*) + cộng `1 điểm` nếu khớp từ khóa hạng mục thi công (`WP_KW`).
  - `opexScore`: Khớp từ khóa trong `CATS`. Từ khóa mạnh có tiền tố `!` (VD: `!tiền điện`, `!giặt ủi`, `!gọi thợ`, `!lương`, `!hoa hồng`) đạt `3 điểm`; từ khóa thường đạt `1 điểm`.
  - **Quyết định**:
    - Nếu là khoản Thu → `opex`.
    - Nếu homestay được chọn không có dự án xây dựng active → `opex`.
    - So sánh `capexScore` và `opexScore`, bên nào điểm cao hơn sẽ quyết định `costType` (độ tin cậy `0.9`).
    - Nếu bằng điểm nhau: Dựa vào vòng đời của homestay (`lifecycle !== 'operating'` và có dự án → `capex`, ngược lại → `opex`, độ tin cậy `0.6`).

### 4.5. Nhận diện Hạng mục & Nhà thầu
- Chọn danh mục (`Category`) hoặc hạng mục thi công (`WorkPackage`) có từ khóa khớp dài nhất (`bestCat`, `bestWpName`).
- Nếu homestay chưa được chỉ định trong câu nói nhưng nhận diện được tên hạng mục thi công, lưu vào `hint.wpName` để tự động gán `wpId` ngay khi người dùng chọn homestay trên giao diện.
- Tự động gán `contractorId` theo từ khóa tên thợ/nhà thầu trong câu hoặc suy diễn mặc định từ hạng mục thi công (`WP_CONTRACTOR`).

### 4.6. Nhận diện Số tiền & Xử lý đơn vị mơ hồ (`findAmounts`, `pickAmount`)
- Hỗ trợ cả **số viết bằng chữ số** (`1.250.000`, `800k`, `50T`, `30 củ`) và **số viết bằng chữ tiếng Việt** (`một triệu rưỡi`, `hai trăm rưỡi`, `năm mươi triệu`).
- Hỗ trợ cấu trúc ghép phần lẻ phức tạp: `"1 triệu 2"` (`1.200.000`), `"6 triệu 5"` (`6.500.000`), `"2 triệu rưỡi"` (`2.500.000`), `"3 triệu 8"` (`3.800.000`).
- Loại trừ các số đi kèm đơn vị đo lường/số lượng (`cái, bao, người, tháng, ngày, lần, chiếc, bộ, cây, đêm, phòng, m2, kg, mét...`), ví dụ: *"thanh toán đợt 2 thầu xây nhà 7 hai trăm triệu"* → bỏ qua số `2`, lấy `200.000.000`.
- **Xử lý đơn vị mơ hồ (`ambiguous`)**:
  - Khi người dùng nói `"50T"`, `"300T"` hoặc nói số không kèm đơn vị như `"hai trăm rưỡi"`:
  - Hệ thống tạm nhân với hệ số gợi ý trong Cài đặt (`tOpex = 1.000` cho chi vận hành, `tCapex = 1.000.000` cho chi đầu tư xây dựng) và bật cờ `amb = { base }`.
  - Khi mở Thẻ xác nhận, hệ thống hiển thị hộp thoại bắt buộc người dùng chạm chọn 1 trong 2 mức (`nghìn` hoặc `triệu`) trước khi cho phép xác nhận lưu.

---

## 5. Thiết Kế Giao Diện & Luồng Màn Hình (UI/UX Specifications)

### 5.1. Bố cục Khung ứng dụng (App Shell)
- Khung hiển thị chuẩn thiết bị di động (`max-width: 460px`), căn giữa màn hình trên máy tính với viền bo tròn `30px` và đổ bóng.
- **Top Bar**: Hiển thị tiêu đề tab hiện tại, dòng phụ đề (`"10 homestay, Thứ ... DD/MM"`), và nút **Cài đặt** (biểu tượng bánh răng).
- **Bottom Navigation (5 vị trí)**:
  1. **Tổng quan (`home`)**
  2. **Inbox (`inbox`)** — Có badge đỏ đếm số lượng giao dịch nháp + cảnh báo vượt ngân sách chưa xem.
  3. **Nút FAB trung tâm (`+`)** — Nút nổi màu vàng (`--hi: #f6c915`) mở Bottom Sheet thêm giao dịch mới.
  4. **Sổ (`ledger`)**
  5. **Xây dựng (`build`)**

### 5.2. Màn hình 1: Tổng quan (`HomeScreen`)
Có thanh chuyển đổi (Segmented Control) giữa 2 chế độ xem:

#### A. Tab con: Vận hành (`ops`)
- **Bộ lọc thời gian**: `Hôm nay` | `7 ngày` | `30 ngày`.
- **3 Thẻ KPI**:
  - **Thu** (tổng doanh thu POS + thu ngoài POS trong kỳ, màu xanh `--income`).
  - **Chi vận hành** (tổng chi OPEX đã xác nhận trong kỳ, màu đỏ `--expense`).
  - **Lãi** (`Thu - Chi vận hành`, đổi màu xanh/đỏ theo giá trị dương/âm).
- **Panel Doanh thu POS hôm nay**:
  - Hiển thị tổng tiền POS trong ngày, thời gian cập nhật gần nhất (`HH:MM`), nút làm mới (`Refresh`) có hiệu ứng xoay (spinner).
  - Nếu lỗi kết nối POS: Hiển thị banner cảnh báo đỏ *"POS không phản hồi. Đang giữ số cũ, thử cập nhật lại sau"*.
- **Biểu đồ cột đôi 14 ngày gần nhất (`BarChart`)**:
  - Vẽ bằng SVG thuần, so sánh trực quan cột Thu (xanh) và Chi vận hành (đỏ) của từng ngày trong 14 ngày qua.
- **Danh sách Từng homestay**:
  - Sắp xếp theo thứ tự ưu tiên vòng đời (`Vận hành` → `Đang xây` → `Lên kế hoạch`) và hiệu quả lãi/lỗ.
  - Chấm tròn màu chỉ thị trạng thái (`operating`: xanh lá, `building`: vàng, `planning`: xám).
  - Bấm vào một homestay sẽ chuyển ngay sang tab **Sổ thu chi** đã lọc sẵn theo homestay đó trong 30 ngày.

#### B. Tab con: Vốn đầu tư (`capex`)
- **3 Thẻ KPI toàn chuỗi**: Tổng `Ngân sách` | Tổng `Đã chi` | Tổng `Còn lại`.
- **Thanh tiến độ tổng hợp**: Phần trăm giải ngân của toàn bộ các dự án đang hoạt động.
- **Biểu đồ cột đơn 8 tuần**: Tổng chi đầu tư xây dựng theo từng tuần trong 8 tuần gần nhất.
- **Danh sách Cần chú ý (từ 90% ngân sách)**: Liệt kê tối đa 6 hạng mục thi công có tỷ lệ tiêu dùng ngân sách `>= 90%`, sắp xếp giảm dần theo tỷ lệ %. Bấm vào sẽ mở chi tiết Dự án tương ứng.

### 5.3. Màn hình 2: Cần xác nhận (`InboxScreen`)
Chia làm 2 khu vực:
1. **Chờ xác nhận (`drafts`)**:
   - Hiển thị các giao dịch có `status === 'draft'`, sắp xếp mới nhất lên đầu.
   - Mỗi dòng gồm: Icon nguồn (`Giọng nói`, `Ảnh hóa đơn`, `Nhập tay`), ghi chú/hạng mục, số tiền, ngày, homestay và các **Thẻ lý do (Tags)**:
     - `Chưa chọn homestay` (đỏ)
     - `Chưa chọn hạng mục` (đỏ)
     - `Cần xác nhận đơn vị tiền` (vàng)
     - `Độ tin cậy thấp` (vàng, khi `confidence < 0.7`)
     - `Nghi trùng với khoản đã nhập` (vàng)
   - Nút thùng rác để xóa nhanh bản nháp; bấm vào dòng để mở **Thẻ xác nhận (`EditorOverlay`)**.
2. **Cần xem (`flagged`)**:
   - Hiển thị các cảnh báo `over_budget` chưa được đánh dấu đã xem (`reviewed === false`).
   - Có nút **"Xem"** (mở chi tiết dự án) và nút **"Đã xem"** (ẩn cảnh báo khỏi Inbox).

### 5.4. Màn hình 3: Sổ thu chi (`LedgerScreen`)
- **Bộ lọc đa chiều**:
  - Dropdown chọn Homestay (`Tất cả homestay` hoặc từng căn).
  - Dropdown chọn Khoảng thời gian (`Hôm nay`, `7 ngày`, `30 ngày`, `Tất cả`).
  - Segmented Control chọn loại dòng tiền: `Tất cả` | `Thu` | `Chi vận hành` | `Đầu tư`.
  - Ô tìm kiếm từ khóa (`input[type=search]`): Lọc tức thời (không phân biệt hoa thường, có/không dấu) theo ghi chú, tên danh mục/hạng mục, tên homestay và nội dung giọng nói.
- **Danh sách giao dịch gom nhóm theo ngày**:
  - Kết hợp cả giao dịch thường (`tx`) và doanh thu tổng hợp từ `POS` (khi xem `Tất cả` hoặc `Thu`).
  - Tiêu đề mỗi ngày hiển thị nhãn ngày (*Hôm nay*, *Hôm qua*, *T2 15/11*...) và tổng dòng tiền ròng (`+Thu - Chi`) của các giao dịch đã xác nhận trong ngày đó.
  - Giới hạn hiển thị tối đa 150 dòng đầu tiên để đảm bảo hiệu năng mượt mà.
  - Bấm vào giao dịch thường sẽ mở màn hình **Chi tiết giao dịch (`DetailOverlay`)**.

### 5.5. Màn hình 4: Xây dựng (`BuildScreen`)
- Chia dự án thành 3 nhóm theo tính chất:
  1. **Đang xây** (Các dự án xây mới/hạ tầng của homestay đang ở giai đoạn `building`).
  2. **Lên kế hoạch** (Các dự án của homestay đang ở giai đoạn `planning`).
  3. **Cải tạo homestay đang vận hành** (Các dự án có `type === 'renovation'`).
- Mỗi thẻ dự án hiển thị: Tên dự án, tên homestay, loại dự án, số lượng hạng mục vượt/gần hết ngân sách, phần trăm tiến độ giải ngân, thanh progress bar đổi màu (bình thường / vàng `>=90%` / đỏ `>100%`), số tiền đã chi và tổng ngân sách.
- Bấm vào một dự án sẽ mở màn hình **Chi tiết dự án (`ProjectOverlay`)**.

---

## 6. Đặc Tả Các Màn Hình Phủ & Bottom Sheets (Overlays)

Hệ thống quản lý Overlay theo cấu trúc ngăn xếp (`Stack`), cho phép mở chồng nhiều lớp (ví dụ: *Dự án* → *Chi tiết giao dịch* → *Xác nhận xóa*) và nhấn phím `Esc` hoặc nút `Back` để quay lui từng lớp.

### 6.1. Bottom Sheet Thêm giao dịch (`CaptureSheet`)
Mở ra khi bấm nút `+` ở thanh điều hướng dưới:
1. **Nói để ghi** (Nổi bật với nền vàng `--hi`): Mở `VoiceOverlay`.
2. **Nhập ảnh hôm nay**: Mở `PhotosOverlay`.
3. **Chụp hóa đơn**: Kích hoạt camera thiết bị (`<input type="file" accept="image/*" capture="environment">`) và chuyển thẳng vào `PhotosOverlay`.
4. **Nhập tay**: Mở `EditorOverlay` với biểu mẫu trống.

### 6.2. Màn hình Ghi bằng giọng nói (`VoiceOverlay`)
- Nút Micro lớn ở trung tâm kèm hiệu ứng sóng âm (`wave`) chuyển động khi đang thu âm.
- Tích hợp Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) với ngôn ngữ `vi-VN` và `interimResults = true`. Nếu trình duyệt không hỗ trợ hoặc bị chặn quyền micro, hiển thị thông báo hướng dẫn người dùng gõ câu lệnh hoặc chọn câu mẫu.
- Ô nhập văn bản trực tiếp + nút **"Phân tích"** (hoặc nhấn `Enter`).
- Danh sách 6 **Câu mẫu** (Chips) đại diện cho các tình huống thực tế (có chữ `T` mơ hồ, có cả OPEX, CAPEX, ngày hôm qua...) để bấm thử nghiệm ngay với 1 chạm.

### 6.3. Màn hình Xác nhận / Sửa giao dịch (`EditorOverlay`)
- **Trích dẫn nguồn**: Hiển thị câu nói gốc (nếu từ `voice`) hoặc ảnh thu nhỏ hóa đơn + tên cửa hàng + danh sách mặt hàng (nếu từ `receipt`).
- **Ô Số tiền lớn**: Tự động định dạng dấu chấm phân cách hàng nghìn khi nhập và đọc thành chữ tiếng Việt thời gian thực.
- **Banner giải quyết đơn vị `"T"`**: Khi `amb != null`, hiển thị 2 nút bấm lớn tương ứng `base * 1.000đ` và `base * 1.000.000đ`.
- **Chuyển đổi Loại giao dịch**: `Chi` / `Thu` và `Chi vận hành` / `Đầu tư xây dựng`.
- **Chọn Homestay**: Hiển thị danh sách dạng Chips cuộn ngang. Nếu đang chọn `Đầu tư xây dựng`, chỉ hiển thị những homestay có dự án đang hoạt động. Các trường thiếu hoặc độ tin cậy `< 0.7` được gắn nhãn đỏ *"chưa chọn"* hoặc *"kiểm tra lại"*.
- **Chọn Hạng mục**:
  - Với `OPEX / Thu`: Hiển thị Chips toàn bộ danh mục tương ứng.
  - Với `CAPEX`: Hiển thị Dropdown `<select>` phân nhóm `<optgroup>` theo nhóm hạng mục thi công của dự án, kèm Dropdown chọn **Nhà thầu**.
- **Ngày & Ghi chú**: Ô chọn ngày và ô nhập ghi chú.
- **Khối Chia cho nhiều homestay**: Công tắc bật/tắt, chọn `Chia đều` hoặc `Theo tỷ lệ`, danh sách checkbox từng homestay kèm số tiền phân bổ tính tự động.
- **Khu vực Cảnh báo & Lỗi**: Hiển thị toàn bộ cảnh báo trùng lặp (kèm nút *Ghép ảnh vào khoản đã có*), cảnh báo vượt ngân sách, chi bất thường và danh sách các thông tin còn thiếu.
- **Thanh công cụ dưới cùng (`ovfoot`)**:
  - Khi tạo mới hoặc duyệt nháp: Nút **"Để vào Inbox"** (lưu dạng `draft`) và nút **"Xác nhận và lưu"** (lưu dạng `confirmed`, chỉ bật khi không còn lỗi `validate`).
  - Khi sửa giao dịch đã xác nhận: Nút **Thùng rác** (xóa) và nút **"Lưu thay đổi"**.

### 6.4. Màn hình Nhập ảnh hôm nay (`PhotosOverlay`)
- **Trạng thái ban đầu**: Cho phép bấm **"Dùng 6 ảnh mẫu hôm nay"** (sinh tự động bằng HTML5 Canvas gồm 5 hóa đơn bán hàng có cả ảnh mờ và 1 ảnh phong cảnh) hoặc **"Chọn ảnh từ thiết bị"** (tối đa 12 ảnh, tự động thu nhỏ kích thước qua Canvas để tối ưu dung lượng).
- **Lưới chọn ảnh (3 cột)**: Hiển thị ảnh kèm dấu tích chọn.
- **Luồng xử lý bất đồng bộ (`processPhotos`)**:
  - Duyệt tuần tự từng ảnh được chọn (mô phỏng độ trễ đọc OCR `620ms`/ảnh).
  - Hiển thị trạng thái trực tiếp trên từng ảnh: `Đang đọc…` → `Đã đọc xong` hoặc `Không phải hóa đơn` (tự động bỏ qua ảnh phong cảnh).
  - Sau khi hoàn tất, đẩy toàn bộ hóa đơn đọc được vào **Inbox** dưới dạng `draft`, ghi nhận lịch sử Audit và tự động chuyển người dùng tới tab **Inbox**.

### 6.5. Màn hình Chi tiết giao dịch (`DetailOverlay`)
- Hiển thị số tiền lớn kèm dấu `+/-` và dòng chữ đọc số tiền.
- Bảng thông tin đầy đủ: Homestay, Loại, Hạng mục, Nhà thầu, Ngày, Ghi chú, Nguồn, Câu đã nói.
- Bảng chi tiết số tiền chia cho từng homestay (nếu có `allocations`).
- Ảnh hóa đơn gốc (bấm vào để phóng to trong `ImageViewerModal`) và độ tin cậy OCR.
- **Lịch sử thay đổi (Audit Trail)**: Liệt kê toàn bộ lịch sử tạo, xác nhận, chỉnh sửa của giao dịch đó kèm thời gian chi tiết.
- Footer có nút **Xóa** (mở hộp thoại xác nhận `ConfirmDeleteSheet`) và nút **Sửa**.

### 6.6. Màn hình Chi tiết dự án (`ProjectOverlay`) & Sửa ngân sách (`BudgetSheet`)
- Tổng quan dự án: Đã chi, Ngân sách, Số tiền còn lại (hoặc vượt), thanh tiến độ tổng.
- Danh sách các nhóm hạng mục và từng hạng mục thi công (`WorkPackage`).
- **Accordion mở rộng từng hạng mục**:
  - Khi bấm vào một hạng mục, xổ xuống danh sách tất cả các giao dịch CAPEX đã chi cho hạng mục đó (bấm vào từng giao dịch để xem chi tiết).
  - Nút **"+ Chi mới"**: Mở ngay màn hình tạo giao dịch CAPEX đã điền sẵn Homestay và Hạng mục thi công này.
  - Nút **"Sửa ngân sách"**: Mở Bottom Sheet `BudgetSheet` cho phép cập nhật lại ngân sách hạng mục (có đọc số tiền bằng chữ và ghi vào lịch sử Audit).

### 6.7. Màn hình Cài đặt (`SettingsOverlay`) & Kiểm tra Parser (`TestsOverlay`)
- **Quy ước chữ `"T"` khi nói số tiền**: Cho phép cấu hình giá trị gợi ý mặc định của chữ `"T"` riêng cho **Chi vận hành** (mặc định: *T là nghìn*) và **Đầu tư xây dựng** (mặc định: *T là triệu*).
- **Giao diện (Theme)**: Chuyển đổi giữa `Theo thiết bị (auto)`, `Sáng (light)`, `Tối (dark)`.
- **Giả lập POS lỗi**: Công tắc bật/tắt trạng thái lỗi mạng khi đồng bộ POS để kiểm thử giao diện xử lý lỗi.
- **Giai đoạn của từng homestay**: Cho phép thay đổi trực tiếp vòng đời (`Vận hành`, `Đang xây`, `Lên kế hoạch`) của từng căn homestay.
- **Bộ kiểm tra Parser giọng nói (`TestsOverlay`)**:
  - Chạy tự động **35 câu lệnh tiếng Việt thực tế** (`TESTS`) trên tập dữ liệu mẫu chuẩn.
  - Thống kê tỷ lệ chính xác (`%`) theo 7 tiêu chí: *Số tiền*, *Vận hành / đầu tư*, *Homestay*, *Hạng mục*, *Đơn vị mơ hồ*, *Ngày*, *Thu / chi*.
  - Hiển thị danh sách chi tiết từng câu test cùng kết quả `Đúng` / `Sai`.
- **Khôi phục dữ liệu mẫu**: Xóa dữ liệu `localStorage` và khởi tạo lại toàn bộ trạng thái ban đầu (`buildSeed`).

---

## 7. Yêu Cầu Phi Chức Năng & Kiến Trúc Kỹ Thuật (Non-Functional & Technical Requirements)

1. **Thiết kế & Trải nghiệm (Design System)**:
   - Font chữ: `Be Vietnam Pro` hỗ trợ hiển thị tiếng Việt rõ nét, số liệu tài chính sử dụng `font-variant-numeric: tabular-nums` để thẳng hàng tuyệt đối.
   - Bảng màu độ tương phản cao, phân biệt rõ màu Thu (`#12795a` / `#4fd1a1`), màu Chi (`#c42b3a` / `#ff8a94`), màu điểm nhấn (`#f6c915`), hỗ trợ đầy đủ **Light Mode** và **Dark Mode**.
   - Tôn trọng cài đặt trợ năng `prefers-reduced-motion` của hệ điều hành.
2. **Lưu trữ & Khả năng hoạt động Offline (Persistence)**:
   - Toàn bộ trạng thái ứng dụng được lưu tự động vào `localStorage` (`hs-ledger-v1` cho dữ liệu giao dịch và `hs-ledger-img-v1` cho dữ liệu ảnh).
   - Dữ liệu mẫu (`buildSeed`) sử dụng bộ sinh số giả ngẫu nhiên tất định (`mulberry32` PRNG với seed cố định `20260915`) đảm bảo dữ liệu mẫu luôn nhất quán giữa các lần khởi tạo nhưng vẫn tự động trượt theo ngày hiện tại (`todayStr()`).
3. **Ngăn xếp Công nghệ (Tech Stack hiện tại)**:
   - **Frontend Framework**: React 19 + TypeScript.
   - **Build Tool**: Vite 6.
   - **Icons**: `lucide-react`.
   - **State Management**: React Context API (`LedgerContext`) kết hợp Custom Hooks và `localStorage` sync.
