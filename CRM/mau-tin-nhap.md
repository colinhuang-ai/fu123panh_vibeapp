# 3 mẫu tin chăm sóc khách hàng (Đã chốt duyệt)

> **Trạng thái:** ĐÃ CHỐT DUYỆT — Đã đồng bộ lên tab `Mẫu tin nhắn` của Google Sheets và tích hợp vào `Code.gs`.
> **Điều kiện bắt buộc:** Chỉ tạo nháp cho khách có cột `Nhận bản tin` là `"Có"`. Hệ thống chỉ tạo nháp; chủ tiệm tự duyệt và bấm gửi.

## (a) Hỏi thăm sau khi mua (`AFTER_PURCHASE`)
- **Điều kiện áp dụng:** `Nhận bản tin` = `"Có"` và khách mới mua hàng gần đây.
- **Tiêu đề Email:** Tiệm gà rán nhỏ hỏi thăm bữa ăn của `{Tên}`
- **Nội dung (32 từ):**
  > Chào {Tên}, cảm ơn bạn đã ủng hộ tiệm. Phần {Món hay gọi} vừa rồi dùng có ổn không bạn? Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.

## (b) Chúc mừng sinh nhật (`BIRTHDAY`)
- **Điều kiện áp dụng:** `Nhận bản tin` = `"Có"` và khách đã cung cấp `Ngày sinh` trùng dịp sinh nhật.
- **Tiêu đề Email:** Tiệm gà rán nhỏ chúc mừng sinh nhật `{Tên}`
- **Nội dung (33 từ):**
  > Chào {Tên}, tiệm chúc mừng sinh nhật bạn. Chúc bạn tuổi mới thật vui bên món {Món hay gọi} quen thuộc. Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.

## (c) Khách lâu không quay lại (`WINBACK`)
- **Điều kiện áp dụng:** `Nhận bản tin` = `"Có"` và khách lâu chưa mua lại (mặc định từ 30 ngày trở lên).
- **Tiêu đề Email:** Tiệm gà rán nhỏ gửi lời hỏi thăm `{Tên}`
- **Nội dung (33 từ):**
  > Chào {Tên}, dạo này bạn khỏe không? Lâu rồi tiệm chưa có dịp làm {Món hay gọi} nóng giòn gửi bạn. Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.
