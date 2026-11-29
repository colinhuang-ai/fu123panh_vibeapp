/**
 * GOOGLE APPS SCRIPT - TỰ ĐỘNG LƯU ĐƠN HÀNG TỪ LANDING PAGE VÀO GOOGLE SHEETS
 * Link file Google Sheet: https://docs.google.com/spreadsheets/d/15pomh7dAb7K8gXwGaI87RorO6moqzFoIFKGK9B0Ef4A/edit
 *
 * HƯỚNG DẪN CÀI ĐẶT:
 * 1. Mở file Google Sheet ở trên bằng trình duyệt của bạn.
 * 2. Trên thanh menu, chọn: Tiện ích mở rộng (Extensions) > Apps Script.
 * 3. Xóa toàn bộ mã mặc định (myFunction...) và DÁN toàn bộ đoạn mã này vào.
 * 4. Nhấn biểu tượng "Lưu" (hình đĩa mềm) hoặc bấm Ctrl + S.
 * 5. Nhấn nút "Triển khai" (Deploy) màu xanh ở góc trên bên phải > chọn "Triển khai mới" (New deployment).
 * 6. Bấm vào biểu tượng bánh răng bên cạnh "Chọn loại" > chọn "Ứng dụng web" (Web app):
 *    - Mô tả: "Lưu đơn hàng Gà Rán 10K"
 *    - Thực thi dưới dạng: "Tôi" (Me)
 *    - Người có quyền truy cập: "Bất kỳ ai" (Anyone) -> [RẤT QUAN TRỌNG ĐỂ FORM GỬI ĐƯỢC]
 * 7. Nhấn "Triển khai" (Deploy) > Chọn "Ủy quyền truy cập" (Authorize access) > Chọn tài khoản Google của bạn > Bấm "Nâng cao" (Advanced) > Bấm "Đi tới... (không an toàn)" > Chọn "Cho phép" (Allow).
 * 8. Sao chép "URL ứng dụng web" (kết thúc bằng /exec) và dán vào biến GOOGLE_SCRIPT_URL trong file landing.html.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Khóa tạm 30 giây để tránh xung đột khi nhiều người gửi đơn cùng lúc
  lock.tryLock(30000);

  try {
    // ID bảng tính Google Sheet của bạn
    var SHEET_ID = "15pomh7dAb7K8gXwGaI87RorO6moqzFoIFKGK9B0Ef4A";
    var ss = SpreadsheetApp.openById(SHEET_ID);
    var sheet = ss.getActiveSheet();

    // Tự động khởi tạo hàng tiêu đề nếu sheet còn trống
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Thời Gian Đặt",
        "Họ Và Tên",
        "Số Điện Thoại",
        "Địa Chỉ Giao Hàng",
        "Số Lượng (Miếng)",
        "Cấp Độ Cay",
        "Tạm Tính Tiền",
        "Ghi Chú / Món Chọn Thêm",
        "Trạng Thái Xử Lý"
      ];
      sheet.appendRow(headers);

      // Định dạng dòng tiêu đề: Chữ trắng, nền đỏ cam, in đậm
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#DC2626");
      headerRange.setFontColor("#FFFFFF");
      headerRange.setHorizontalAlignment("center");
      headerRange.setVerticalAlignment("middle");
      sheet.setRowHeight(1, 35);
      sheet.autoResizeColumns(1, headers.length);
    }

    // Đọc dữ liệu gửi từ Landing Page
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (parseErr) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    // Lấy thời gian hiện tại theo giờ Việt Nam
    var timestamp = data.timestamp || Utilities.formatDate(new Date(), "Asia/Ho_Chi_Minh", "dd/MM/yyyy HH:mm:ss");

    // Chuẩn bị hàng dữ liệu mới
    // Dấu nháy đơn ' trước số điện thoại giúp Google Sheets không bị mất số 0 đầu
    var formattedPhone = data.phone ? "'" + data.phone.toString() : "";

    var newRow = [
      timestamp,
      data.name || "",
      formattedPhone,
      data.address || "",
      Number(data.qty) || data.qty || 1,
      data.spicy || "Cay vừa",
      data.totalPrice || "",
      data.notes || "",
      "Đơn mới nhận"
    ];

    // Ghi vào dòng tiếp theo của bảng tính
    sheet.appendRow(newRow);

    // Canh giữa cho cột Thời gian, SĐT, Số lượng, Mức cay, Trạng thái
    var lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, 1).setHorizontalAlignment("center");
    sheet.getRange(lastRow, 3).setHorizontalAlignment("center");
    sheet.getRange(lastRow, 5).setHorizontalAlignment("center");
    sheet.getRange(lastRow, 6).setHorizontalAlignment("center");
    sheet.getRange(lastRow, 9).setHorizontalAlignment("center");

    return ContentService
      .createTextOutput(JSON.stringify({ result: "success", row: lastRow }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: "error", error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "active", message: "Google Apps Script Web App đang hoạt động tốt!" }))
    .setMimeType(ContentService.MimeType.JSON);
}

