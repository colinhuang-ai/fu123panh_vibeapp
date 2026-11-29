# Hướng dẫn kết nối Form đặt hàng trên Landing Page vào Google Sheets

File Google Sheet của bạn:
👉 [https://docs.google.com/spreadsheets/d/15pomh7dAb7K8gXwGaI87RorO6moqzFoIFKGK9B0Ef4A/edit](https://docs.google.com/spreadsheets/d/15pomh7dAb7K8gXwGaI87RorO6moqzFoIFKGK9B0Ef4A/edit)

Để form trên trang `landing.html` có thể tự động ghi dữ liệu đơn hàng vào Google Sheet hoàn toàn miễn phí, nhanh chóng và bảo mật, bạn chỉ cần thực hiện theo các bước đơn giản sau:

---

## BƯỚC 1: Mở trình soạn thảo Google Apps Script trong Google Sheet

1. Mở file Google Sheet bằng trình duyệt: [Link Google Sheet](https://docs.google.com/spreadsheets/d/15pomh7dAb7K8gXwGaI87RorO6moqzFoIFKGK9B0Ef4A/edit).
2. Trên thanh menu trên cùng, bấm chọn **Tiện ích mở rộng** (Extensions) > **Apps Script**.
3. Một tab trình duyệt mới sẽ mở ra với giao diện soạn thảo mã của Google.

---

## BƯỚC 2: Dán mã xử lý (Backend Script)

1. Xóa toàn bộ nội dung mẫu đang có trong khung soạn thảo (đoạn `function myFunction() { ... }`).
2. Mở file [google_sheet_script.js](file:///d:/Training/2026-11-1fu888panh_builder/google_sheet_script.js), sao chép toàn bộ nội dung và dán vào khung soạn thảo Apps Script.
3. Bấm vào biểu tượng **Lưu** (hình chiếc đĩa mềm) hoặc bấm tổ hợp phím `Ctrl + S`.

*(Mã này đã được thiết kế sẵn: tự động tạo hàng tiêu đề đẹp mắt nếu sheet còn trống, định dạng cột ngày giờ, họ tên, số điện thoại không bị mất số 0 đầu, địa chỉ, số lượng, cấp độ cay, tổng tiền, ghi chú).*

---

## BƯỚC 3: Triển khai thành Web App (Deploy)

1. Ở góc trên cùng bên phải, bấm vào nút màu xanh **Triển khai** (Deploy) > chọn **Triển khai mới** (New deployment).
2. Ở cửa sổ vừa hiện ra, bấm vào biểu tượng bánh răng ⚙️ (bên cạnh chữ "Chọn loại" / "Select type") > chọn **Ứng dụng web** (Web app).
3. Điền các thiết lập như sau:
   - **Mô tả (Description)**: `Nhận đơn hàng Gà Rán 10K`
   - **Thực thi dưới dạng (Execute as)**: `Tôi (địa chỉ email của bạn)`
   - **Người có quyền truy cập (Who has access)**: **`Bất kỳ ai`** *(Anyone - Rất quan trọng: phải chọn mục này để khách trên landing page gửi được đơn mà không bị bắt đăng nhập Google)*.
4. Bấm nút **Triển khai** (Deploy).

---

## BƯỚC 4: Cấp quyền truy cập (Authorize Access - Chỉ làm lần đầu)

1. Google sẽ hiện hộp thoại yêu cầu cấp quyền truy cập bảng tính: bấm **Ủy quyền truy cập** (Authorize access).
2. Chọn tài khoản Google của bạn.
3. Nếu Google hiện cảnh báo *"Google chưa xác minh ứng dụng này"*:
   - Bấm vào chữ **Nâng cao** (Advanced) ở góc dưới.
   - Bấm vào dòng **Đi tới [Tên dự án] (không an toàn)** (Go to ... (unsafe)).
   - Bấm **Cho phép** (Allow).
4. Google sẽ cung cấp cho bạn một **URL ứng dụng web** (Web app URL), có dạng:
   ```
   https://script.google.com/macros/s/AKfycbx.../exec
   ```
5. Bấm nút **Sao chép** (Copy) đường link này.

---

## BƯỚC 5: Dán Web App URL vào file `landing.html`

1. Mở file [landing.html](file:///d:/Training/2026-11-1fu888panh_builder/landing.html).
2. Tìm đến dòng có biến `GOOGLE_SCRIPT_URL` (khoảng dòng 766):
   ```javascript
   const GOOGLE_SCRIPT_URL = "DÁN_URL_CỦA_BẠN_VÀO_ĐÂY";
   ```
3. Lưu file `landing.html`.

---

## BƯỚC 6: Kiểm tra hoạt động (Test thử)

1. Mở file `landing.html` trên trình duyệt.
2. Cuộn xuống phần form **Đặt hàng nhanh**, nhập thông tin thử nghiệm và bấm nút **"GỬI ĐƠN LIỀN TAY"**.
3. Mở tab Google Sheet kiểm tra: đơn hàng mới sẽ xuất hiện ngay lập tức với đầy đủ các cột thông tin!

