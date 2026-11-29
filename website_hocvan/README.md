# Website Trung Tâm Bồi Dưỡng Ngữ Văn THCS (WordPress)

Dự án chuyển đổi giao diện từ bản thiết kế **Văn Học Scholarly Editorial** (`prototype/code.html` & `prototype/DESIGN.md`) sang **Custom WordPress Theme** hoàn chỉnh (`trungtam-nguvan`), tích hợp quản trị nội dung động (Custom Post Types, Meta Boxes, Customizer, AJAX Form) và môi trường chạy Docker Compose.

---

## 1. Cấu trúc thư mục

```text
website_hocvan/
├── docker-compose.yml                        # Cấu hình chạy WordPress + MySQL 8.0 tại máy local
├── trungtam-nguvan.zip                       # File đóng gói Theme sẵn sàng upload lên bất kỳ WordPress nào
├── prototype/                                # Bản mẫu thiết kế HTML/Tailwind & Design System gốc
└── wp-content/
    └── themes/
        └── trungtam-nguvan/                  # Mã nguồn Custom WordPress Theme
            ├── style.css                     # Thông tin Theme & CSS chuẩn Scholarly Editorial
            ├── screenshot.png                # Ảnh đại diện Theme trong WP Admin
            ├── functions.php                 # Đăng ký CPT, Meta Boxes, Customizer, AJAX & Auto-Seeder
            ├── header.php                    # Header cố định (backdrop-blur) + Menu điều hướng
            ├── footer.php                    # Chân trang & Thông tin liên hệ động
            ├── front-page.php                # Giao diện Trang chủ (Hero, Khóa học, Phương pháp, Thành tích, Giáo viên, Form)
            ├── single-khoa_hoc.php           # Giao diện Trang chi tiết khóa học (Lộ trình chuyên đề, Chuẩn đầu ra, FAQ, Form giữ chỗ)
            ├── index.php                     # Giao diện danh sách bài viết / chuyên mục
            └── single.php                    # Giao diện chi tiết bài viết / trang đơn
```

---

## 2. Cách chạy Website trên máy Local bằng Docker

1. Mở **Docker Desktop** trên máy tính.
2. Mở Terminal (PowerShell) tại thư mục `website_hocvan` và chạy lệnh:
   ```powershell
   docker compose up -d
   ```
3. Truy cập trình duyệt tại địa chỉ:
   - **Trang chủ / Cài đặt nhanh WordPress**: http://localhost:8088
   - **Trang quản trị WP Admin**: http://localhost:8088/wp-admin
4. Vào **Giao diện (Appearance) → Giao diện (Themes)** và bấm **Kích hoạt (Activate)** theme **Trung Tâm Ngữ Văn - Scholarly Editorial**.

> **Lưu ý:** Ngay khi kích hoạt Theme, hệ thống **Auto-Seeder** trong `functions.php` sẽ tự động khởi tạo toàn bộ dữ liệu mẫu từ bản Prototype (4 Khóa học Lớp 6–9, 4 Phương pháp độc quyền, 3 Gương mặt Giải Văn Thành phố, 3 Giáo viên) vào hệ thống WordPress để website hiển thị đúng 100% thiết kế ngay lập tức.

---

## 3. Cách cài đặt lên Hosting / WordPress có sẵn

Nếu bạn đã có sẵn một trang WordPress trên hosting:
1. Đăng nhập vào **WP Admin → Giao diện (Appearance) → Giao diện (Themes) → Thêm mới (Add New Theme) → Tải giao diện lên (Upload Theme)**.
2. Chọn file đóng gói `trungtam-nguvan.zip` trong thư mục `website_hocvan/`.
3. Nhấn **Cài đặt ngay (Install Now)** và **Kích hoạt (Activate)**.

---

## 4. Hướng dẫn quản trị nội dung trong WP Admin

Theme cung cấp đầy đủ các mục quản trị riêng biệt trên thanh menu trái của WP Admin:

- **Khóa học 6–9 (`khoa_hoc`)**: Quản lý các thẻ khóa học (Nhãn khối lớp, đánh dấu khóa học trọng điểm màu cam đất, tên Material Icon, danh sách điểm nổi bật và lịch học/sĩ số).
- **Phương pháp học (`phuong_phap`)**: Quản lý các phương pháp giảng dạy độc quyền (Tên phương pháp, mô tả, Material Icon, màu sắc chủ đạo).
- **Bảng vàng Thành tích (`thanh_tich`)**: Quản lý các gương mặt học sinh đạt giải (Ảnh học sinh, danh hiệu Giải Nhất/Nhì/Ba, lớp & trường THCS, cảm nhận học sinh và thành tích đỗ chuyên).
- **Đội ngũ Giáo viên (`giao_vien`)**: Quản lý thông tin thầy cô (Ảnh chân dung, học vị & số năm kinh nghiệm, chức danh chuyên môn và trích dẫn tâm huyết).
- **Đăng ký tư vấn (`dang_ky_tu_van`)**: Lưu trữ toàn bộ phiếu đăng ký gửi từ Form tư vấn ở cuối trang chủ qua AJAX (Họ tên phụ huynh/học sinh, Số điện thoại, Khối lớp 6–9, Nội dung cần tư vấn và Trạng thái xử lý: *Mới nhận / Đã liên hệ / Đã xếp lớp*).
- **Giao diện → Tùy biến (Customizer)**:
  - **1. Trang chủ - Phần Mở Đầu (Hero)**: Sửa tiêu đề chính, mô tả, trích dẫn văn học, ảnh Hero và thống kê `98%` / `10+ Năm Kinh Nghiệm`.
  - **2. Thông tin Liên hệ & Chân trang**: Sửa tên thương hiệu, logo, địa chỉ, số Hotline/Zalo, Email, giờ làm việc, ảnh bản đồ và dòng bản quyền.
