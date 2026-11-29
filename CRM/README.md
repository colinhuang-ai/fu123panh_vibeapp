# Hệ thống Soạn tin nháp & Duyệt gửi Khách hàng (CRM Tiệm Gà Rán Nhỏ)

Hệ thống chạy **trực tiếp bên trong Google Sheets riêng của tiệm** bằng Google Apps Script, tuân thủ nghiêm ngặt 4 rào chắn trong [rules.md](file:///d:/Training/2026-11-1fu888panh_builder/CRM/rules.md) và [GEMINI.md](file:///d:/Training/2026-11-1fu888panh_builder/CRM/GEMINI.md).

- **Google Sheets của tiệm:** https://docs.google.com/spreadsheets/d/1SIiQ00-eleBbJyQ4L04CUTBU3noLBlfFP79jfU5rkbM/edit

---

## 1. Cấu trúc thư mục `CRM/`

| File | Vai trò |
| :--- | :--- |
| [GEMINI.md](file:///d:/Training/2026-11-1fu888panh_builder/CRM/GEMINI.md) | File bộ não của tiệm: giọng văn & 4 rào chắn dữ liệu, tin nhắn. |
| [rules.md](file:///d:/Training/2026-11-1fu888panh_builder/CRM/rules.md) | Quy định gốc về 4 rào chắn an toàn. |
| [mau-tin-nhap.md](file:///d:/Training/2026-11-1fu888panh_builder/CRM/mau-tin-nhap.md) | 3 mẫu tin dưới 40 từ đã chốt duyệt (`{Tên}`, `{Món hay gọi}`). |
| [Code.gs](file:///d:/Training/2026-11-1fu888panh_builder/CRM/Code.gs) | Mã xử lý Google Apps Script: đọc Sheet `Khách hàng`, lọc điều kiện, tạo nháp và kiểm duyệt 4 rào chắn. |
| [Sidebar.html](file:///d:/Training/2026-11-1fu888panh_builder/CRM/Sidebar.html) | Giao diện bảng điều khiển bên phải Google Sheets để chủ tiệm tạo nháp, duyệt và tự bấm gửi từng tin. |
| [appsscript.json](file:///d:/Training/2026-11-1fu888panh_builder/CRM/appsscript.json) | Cấu hình quyền tối thiểu (`@OnlyCurrentDoc` — chỉ truy cập duy nhất file Sheet hiện tại). |

---

## 2. Cơ chế thực thi 4 rào chắn bảo vệ

1. **Dữ liệu khách không rời khỏi Google Sheets của tiệm:**
   - Mã nguồn tại thư mục `CRM/` không lưu bất kỳ thông tin cá nhân nào của khách.
   - Script gắn cờ `@OnlyCurrentDoc`, xử lý trực tiếp trên 4 tab: `Khách hàng`, `Lịch sử mua hàng`, `Mẫu tin nhắn` và `Hàng đợi tin nháp` (2 tab mới đã được khởi tạo sẵn trên file Sheet).
2. **Tuyệt đối không tự động gửi — Chỉ tạo nháp, người duyệt bấm gửi:**
   - Không có trigger chạy ngầm tự gửi tin.
   - Nút **Tạo Bản Nháp** chỉ ghi vào tab `Hàng đợi tin nháp` với trạng thái `Nháp - Chờ duyệt`.
   - Chủ tiệm xem từng tin trên Sidebar và chủ động bấm **Duyệt & Gửi Email**, **Lưu Gmail Nháp**, hoặc **Copy & Đã gửi Zalo/SMS**.
3. **Chỉ soạn & gửi cho khách có `Nhận bản tin = "Có"`:**
   - Kiểm tra 2 lớp (lúc tạo nháp và kiểm tra lại trực tiếp trên tab `Khách hàng` ngay giây phút bấm gửi).
   - Mẫu **(b) Sinh nhật** tự động bỏ qua khách chưa cung cấp `Ngày sinh`.
   - Có nút **Khách nhắn "Ngừng"**: chuyển ngay cột `Nhận bản tin` sang `"Không"` và hủy mọi bản nháp đang chờ của khách đó.
4. **Kiểm duyệt nội dung cấm (`validateMessageGuardrails_`):**
   - Chặn nếu vượt từ `40` từ trở lên, viết IN HOA cả câu, dùng nhiều dấu chấm than (`!`), hoặc thiếu câu hướng dẫn từ chối nhận tin ở cuối.
   - Chặn tuyệt đối nếu phát hiện SĐT, Email, Facebook hoặc TikTok của khách hàng khác bị lẫn vào nội dung.
   - Chặn từ khóa hứa giảm giá, hoàn tiền, miễn phí, voucher khi chủ tiệm chưa tích xác nhận.
   - Chặn tuyệt đối từ ngữ đe dọa, gây áp lực hoặc đưa ra kết luận pháp lý.

---

## 3. Hướng dẫn cài vào Google Sheets (2 phút)

1. Mở file [Google Sheets CRM của tiệm](https://docs.google.com/spreadsheets/d/1SIiQ00-eleBbJyQ4L04CUTBU3noLBlfFP79jfU5rkbM/edit).
2. Trên thanh menu, chọn **Tiện ích mở rộng (Extensions)** -> **Apps Script**.
3. Trong tệp `Mã.gs` (`Code.gs`) mặc định:
   - Xóa đoạn mã trống có sẵn, sao chép toàn bộ nội dung file [Code.gs](file:///d:/Training/2026-11-1fu888panh_builder/CRM/Code.gs) dán vào.
4. Bấm dấu **`+`** cạnh mục **Tệp (Files)** -> chọn **HTML** -> đặt tên chính xác là `Sidebar` (Google tự thêm đuôi `.html`):
   - Xóa nội dung mặc định, sao chép toàn bộ nội dung file [Sidebar.html](file:///d:/Training/2026-11-1fu888panh_builder/CRM/Sidebar.html) dán vào.
5. Nhấn `Ctrl + S` để lưu dự án, sau đó tải lại (F5) tab Google Sheets.
6. Trên thanh công cụ Google Sheets sẽ xuất hiện menu **🍗 CRM Tiệm Gà Rán** -> bấm **📋 Mở Bảng Soạn Nháp & Duyệt Gửi** và cấp quyền lần đầu để sử dụng.
