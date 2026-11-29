/**
 * HỆ THỐNG SOẠN TIN NHÁP & DUYỆT GỬI KHÁCH HÀNG - TIỆM GÀ RÁN NHỎ
 * Tuân thủ nghiêm ngặt 4 rào chắn trong "Quy tắc dữ liệu và tin nhắn" (CRM/rules.md & CRM/GEMINI.md):
 * 1. Dữ liệu khách chỉ nằm trong Google Sheets riêng của tiệm (sử dụng @OnlyCurrentDoc).
 * 2. Không bao giờ tự gửi tin/thư/chuyển tiền. Chỉ tạo bản nháp; chủ tiệm duyệt và bấm gửi.
 * 3. Chỉ soạn tin cho khách có cột "Nhận bản tin" === "Có" (và có Ngày sinh đối với tin Sinh nhật).
 * 4. Chặn nội dung cấm: lộ thông tin cá nhân khách khác, hứa giảm giá/hoàn tiền/cam kết chưa quyết,
 *    đe dọa/gây áp lực, kết luận pháp lý, in hoa cả câu, nhiều dấu chấm than, vượt 40 từ, thiếu câu từ chối.
 *
 * @OnlyCurrentDoc
 */

var CONFIG = {
  SHEETS: {
    CUSTOMERS: 'Khách hàng',
    ORDERS: 'Lịch sử mua hàng',
    TEMPLATES: 'Mẫu tin nhắn',
    QUEUE: 'Hàng đợi tin nháp'
  },
  CUSTOMER_HEADER_ROW: 7,
  CUSTOMER_START_ROW: 8,
  CUSTOMER_START_COL: 2, // Cột B: Mã KH
  CUSTOMER_NUM_COLS: 10, // Cột B -> K
  MAX_WORDS: 40,
  STATUS: {
    DRAFT: 'Nháp - Chờ duyệt',
    GMAIL_DRAFT: 'Đã lưu Gmail Nháp',
    SENT_EMAIL: 'Đã duyệt & Gửi Email',
    SENT_MANUAL: 'Đã duyệt & Gửi thủ công',
    SKIPPED: 'Đã bỏ qua',
    CANCELLED_OPTOUT: 'Đã hủy (Khách từ chối nhận tin)'
  }
};

var DEFAULT_TEMPLATES = {
  AFTER_PURCHASE: {
    code: 'AFTER_PURCHASE',
    label: '(a) Hỏi thăm sau khi mua',
    conditionDesc: 'Nhận bản tin = "Có" & Mới mua gần đây',
    subject: 'Tiệm gà rán nhỏ hỏi thăm bữa ăn của {Tên}',
    body: 'Chào {Tên}, cảm ơn bạn đã ủng hộ tiệm. Phần {Món hay gọi} vừa rồi dùng có ổn không bạn? Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.',
    status: 'Đã duyệt'
  },
  BIRTHDAY: {
    code: 'BIRTHDAY',
    label: '(b) Sinh nhật',
    conditionDesc: 'Nhận bản tin = "Có" & Có ngày sinh trùng dịp sinh nhật',
    subject: 'Tiệm gà rán nhỏ chúc mừng sinh nhật {Tên}',
    body: 'Chào {Tên}, tiệm chúc mừng sinh nhật bạn. Chúc bạn tuổi mới thật vui bên món {Món hay gọi} quen thuộc. Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.',
    status: 'Đã duyệt'
  },
  WINBACK: {
    code: 'WINBACK',
    label: '(c) Khách lâu không quay lại',
    conditionDesc: 'Nhận bản tin = "Có" & Lâu chưa mua lại (>= 30 ngày)',
    subject: 'Tiệm gà rán nhỏ gửi lời hỏi thăm {Tên}',
    body: 'Chào {Tên}, dạo này bạn khỏe không? Lâu rồi tiệm chưa có dịp làm {Món hay gọi} nóng giòn gửi bạn. Nếu không muốn nhận tin nữa, bạn nhắn "Ngừng" giúp tiệm nhé.',
    status: 'Đã duyệt'
  }
};

/**
 * Tạo menu ngay trên thanh công cụ Google Sheets khi mở file.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🍗 CRM Tiệm Gà Rán')
    .addItem('📋 Mở Bảng Soạn Nháp & Duyệt Gửi', 'openCrmSidebar')
    .addSeparator()
    .addItem('🛠️ Khởi tạo / Kiểm tra Tab Hệ Thống', 'setupSystemSheetsMenu')
    .addToUi();
}

/**
 * Mở giao diện Sidebar bên phải Google Sheets để chủ tiệm tạo nháp, duyệt và bấm gửi.
 */
function openCrmSidebar() {
  ensureSystemSheets_();
  var html = HtmlService.createHtmlOutputFromFile('Sidebar')
    .setTitle('🍗 Soạn Nháp & Duyệt Tin CRM')
    .setWidth(420);
  SpreadsheetApp.getUi().showSidebar(html);
}

function setupSystemSheetsMenu() {
  ensureSystemSheets_();
  SpreadsheetApp.getUi().alert(
    'Hoàn tất kiểm tra hệ thống',
    'Hai tab "Mẫu tin nhắn" và "Hàng đợi tin nháp" đã sẵn sàng.\nHệ thống tuân thủ chế độ CHỈ SOẠN NHÁP — không tự động gửi bất kỳ tin nhắn nào.',
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/**
 * Đảm bảo tab "Mẫu tin nhắn" và "Hàng đợi tin nháp" tồn tại, không ghi đè dữ liệu cũ.
 */
function ensureSystemSheets_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  var tplSheet = ss.getSheetByName(CONFIG.SHEETS.TEMPLATES);
  if (!tplSheet) {
    tplSheet = ss.insertSheet(CONFIG.SHEETS.TEMPLATES);
  }
  if (tplSheet.getLastRow() === 0) {
    var tplRows = [
      [
        'Mã mẫu',
        'Tên kịch bản',
        'Điều kiện lọc tự động',
        'Tiêu đề Email (nếu gửi Gmail)',
        'Nội dung mẫu (< 40 từ)',
        'Trạng thái mẫu'
      ],
      [
        DEFAULT_TEMPLATES.AFTER_PURCHASE.code,
        DEFAULT_TEMPLATES.AFTER_PURCHASE.label,
        DEFAULT_TEMPLATES.AFTER_PURCHASE.conditionDesc,
        DEFAULT_TEMPLATES.AFTER_PURCHASE.subject,
        DEFAULT_TEMPLATES.AFTER_PURCHASE.body,
        DEFAULT_TEMPLATES.AFTER_PURCHASE.status
      ],
      [
        DEFAULT_TEMPLATES.BIRTHDAY.code,
        DEFAULT_TEMPLATES.BIRTHDAY.label,
        DEFAULT_TEMPLATES.BIRTHDAY.conditionDesc,
        DEFAULT_TEMPLATES.BIRTHDAY.subject,
        DEFAULT_TEMPLATES.BIRTHDAY.body,
        DEFAULT_TEMPLATES.BIRTHDAY.status
      ],
      [
        DEFAULT_TEMPLATES.WINBACK.code,
        DEFAULT_TEMPLATES.WINBACK.label,
        DEFAULT_TEMPLATES.WINBACK.conditionDesc,
        DEFAULT_TEMPLATES.WINBACK.subject,
        DEFAULT_TEMPLATES.WINBACK.body,
        DEFAULT_TEMPLATES.WINBACK.status
      ]
    ];
    tplSheet.getRange(1, 1, tplRows.length, 6).setValues(tplRows);
    var tplHeader = tplSheet.getRange(1, 1, 1, 6);
    tplHeader.setFontWeight('bold').setBackground('#EA580C').setFontColor('#FFFFFF').setHorizontalAlignment('center');
    tplSheet.setFrozenRows(1);
    tplSheet.setColumnWidth(5, 420);
  }

  var queueSheet = ss.getSheetByName(CONFIG.SHEETS.QUEUE);
  if (!queueSheet) {
    queueSheet = ss.insertSheet(CONFIG.SHEETS.QUEUE);
  }
  if (queueSheet.getLastRow() === 0) {
    var qHeaders = [[
      'Mã nháp',
      'Thời gian tạo',
      'Mã KH',
      'Họ và tên',
      'Đồng ý nhận tin',
      'Loại mẫu tin',
      'Email nhận',
      'SĐT nhận',
      'Tiêu đề Email',
      'Nội dung tin nháp',
      'Kiểm tra rào chắn',
      'Trạng thái & Lịch sử duyệt'
    ]];
    queueSheet.getRange(1, 1, 1, 12).setValues(qHeaders);
    var qHeaderRange = queueSheet.getRange(1, 1, 1, 12);
    qHeaderRange.setFontWeight('bold').setBackground('#DC2626').setFontColor('#FFFFFF').setHorizontalAlignment('center');
    queueSheet.setFrozenRows(1);
    queueSheet.setColumnWidth(10, 420);
  }
}

/**
 * Đọc dữ liệu tổng quan và danh sách tin nháp đang chờ duyệt để hiển thị trên Sidebar.
 */
function getDashboardState() {
  ensureSystemSheets_();
  var customers = readAllCustomers_();
  var templates = readTemplatesMap_();
  var drafts = readQueueDrafts_();

  var totalCustomers = customers.length;
  var consentedCount = 0;
  for (var i = 0; i < customers.length; i++) {
    if (isConsented_(customers[i].consent)) {
      consentedCount++;
    }
  }

  var pendingDrafts = [];
  var sentCount = 0;
  for (var j = 0; j < drafts.length; j++) {
    var d = drafts[j];
    if (d.status.indexOf(CONFIG.STATUS.DRAFT) === 0 || d.status.indexOf(CONFIG.STATUS.GMAIL_DRAFT) === 0) {
      pendingDrafts.push(d);
    } else if (d.status.indexOf('Đã duyệt') === 0) {
      sentCount++;
    }
  }

  return {
    stats: {
      totalCustomers: totalCustomers,
      consentedCustomers: consentedCount,
      pendingDrafts: pendingDrafts.length,
      sentMessages: sentCount
    },
    templates: templates,
    pendingDrafts: pendingDrafts
  };
}

/**
 * BƯỚC 1: CHỈ SOẠN NHÁP (Rào chắn 2 & Rào chắn 3 & Rào chắn 4)
 * Tuyệt đối không gửi bất kỳ tin nhắn nào ở bước này.
 *
 * @param {Object} params
 *   - scenario: 'AFTER_PURCHASE' | 'BIRTHDAY' | 'WINBACK'
 *   - recentDays: số ngày cho khách mới mua (mặc định 7)
 *   - birthdayWindowDays: số ngày tính từ hôm nay cho sinh nhật (0 = đúng hôm nay, 7 = 7 ngày tới, -1 = trong tháng hiện tại)
 *   - inactiveDays: số ngày cho khách lâu chưa quay lại (mặc định 30)
 *   - useGivenNameOnly: true nếu gọi tên thân mật ("Mai"), false nếu dùng họ và tên đầy đủ
 */
function generateDraftBatch(params) {
  ensureSystemSheets_();
  params = params || {};
  var scenario = params.scenario || 'AFTER_PURCHASE';
  var recentDays = Number(params.recentDays) >= 0 ? Number(params.recentDays) : 7;
  var birthdayWindowDays = params.birthdayWindowDays !== undefined ? Number(params.birthdayWindowDays) : 7;
  var inactiveDays = Number(params.inactiveDays) > 0 ? Number(params.inactiveDays) : 30;
  var useGivenNameOnly = params.useGivenNameOnly !== false;

  var templates = readTemplatesMap_();
  var template = templates[scenario] || DEFAULT_TEMPLATES[scenario];
  if (!template) {
    throw new Error('Không tìm thấy mẫu tin cho kịch bản: ' + scenario);
  }

  var customers = readAllCustomers_();
  var existingDrafts = readQueueDrafts_();
  var today = stripTime_(new Date());

  // Tránh tạo trùng bản nháp đang chờ duyệt cho cùng Mã KH + Loại mẫu tin
  var pendingKeys = {};
  for (var d = 0; d < existingDrafts.length; d++) {
    var item = existingDrafts[d];
    if (item.status.indexOf(CONFIG.STATUS.DRAFT) === 0 || item.status.indexOf(CONFIG.STATUS.GMAIL_DRAFT) === 0) {
      pendingKeys[item.customerId + '__' + item.templateCode] = true;
    }
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var queueSheet = ss.getSheetByName(CONFIG.SHEETS.QUEUE);

  var createdCount = 0;
  var skippedNoConsent = 0;
  var skippedCondition = 0;
  var skippedDuplicate = 0;
  var blockedGuardrail = 0;
  var newRows = [];

  for (var i = 0; i < customers.length; i++) {
    var c = customers[i];

    // RÀO CHẮN 3: Chỉ soạn tin cho khách có đồng ý nhận tin là "Có"
    if (!isConsented_(c.consent)) {
      skippedNoConsent++;
      continue;
    }

    // Kiểm tra điều kiện riêng của từng kịch bản
    if (scenario === 'BIRTHDAY') {
      // RÀO CHẮN MẪU (b): Chỉ dùng khi khách đã cung cấp ngày sinh
      if (!c.dobRaw || !c.dobDate) {
        skippedCondition++;
        continue;
      }
      if (!matchesBirthdayWindow_(c.dobDate, today, birthdayWindowDays)) {
        skippedCondition++;
        continue;
      }
    } else if (scenario === 'AFTER_PURCHASE') {
      if (!c.lastPurchaseDate) {
        skippedCondition++;
        continue;
      }
      var daysSinceBuy = diffDays_(c.lastPurchaseDate, today);
      if (daysSinceBuy < 0 || daysSinceBuy > recentDays) {
        skippedCondition++;
        continue;
      }
    } else if (scenario === 'WINBACK') {
      if (!c.lastPurchaseDate) {
        skippedCondition++;
        continue;
      }
      var daysInactive = diffDays_(c.lastPurchaseDate, today);
      if (daysInactive < inactiveDays) {
        skippedCondition++;
        continue;
      }
    }

    var dedupKey = c.id + '__' + scenario;
    if (pendingKeys[dedupKey]) {
      skippedDuplicate++;
      continue;
    }

    // Điền chỗ trống {Tên} và {Món hay gọi}
    var displayName = extractDisplayName_(c.fullName, useGivenNameOnly);
    var favoriteDish = c.favoriteDish ? String(c.favoriteDish).trim() : 'gà rán giòn nóng';

    var mergedSubject = fillPlaceholders_(template.subject, displayName, favoriteDish);
    var mergedBody = fillPlaceholders_(template.body, displayName, favoriteDish);

    // RÀO CHẮN 4: Kiểm tra nội dung cấm, độ dài < 40 từ, dấu chấm than, chữ in hoa, lộ PII
    var validation = validateMessageGuardrails_(mergedSubject, mergedBody, c, customers, false);
    if (!validation.valid) {
      blockedGuardrail++;
      continue;
    }

    var draftId = 'DRAFT-' + Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyyMMdd-HHmmss') + '-' + (i + 1);
    var nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    var phoneSafe = c.phone ? ("'" + String(c.phone).replace(/^'+/, '')) : '';

    newRows.push([
      draftId,
      nowStr,
      c.id,
      c.fullName,
      c.consent,
      scenario + ' - ' + template.label,
      c.email || '',
      phoneSafe,
      mergedSubject,
      mergedBody,
      'Đạt 4 rào chắn (' + validation.wordCount + ' từ)',
      CONFIG.STATUS.DRAFT
    ]);
    pendingKeys[dedupKey] = true;
    createdCount++;
  }

  if (newRows.length > 0) {
    var startRow = queueSheet.getLastRow() + 1;
    queueSheet.getRange(startRow, 1, newRows.length, 12).setValues(newRows);
    queueSheet.getRange(startRow, 1, newRows.length, 12).setWrap(true).setVerticalAlignment('top');
  }

  return {
    createdCount: createdCount,
    skippedNoConsent: skippedNoConsent,
    skippedCondition: skippedCondition,
    skippedDuplicate: skippedDuplicate,
    blockedGuardrail: blockedGuardrail,
    dashboard: getDashboardState()
  };
}

/**
 * BƯỚC 2: NGƯỜI DUYỆT BẤM GỬI / LƯU GMAIL NHÁP / ĐÁNH DẤU ĐÃ GỬI (Rào chắn 2, 3, 4)
 * Chỉ thực thi từng tin một khi người duyệt chủ động bấm nút xác nhận trên Sidebar.
 *
 * @param {Object} payload
 *   - draftId: Mã nháp trên tab "Hàng đợi tin nháp"
 *   - action: 'SEND_EMAIL' | 'CREATE_GMAIL_DRAFT' | 'MARK_MANUAL_SENT' | 'SKIP_DRAFT'
 *   - subject: Tiêu đề email (có thể đã được chủ tiệm chỉnh sửa)
 *   - body: Nội dung tin nhắn (có thể đã được chủ tiệm chỉnh sửa)
 *   - ownerApprovedCommitment: boolean (chỉ true khi chủ tiệm tích ô xác nhận tự quyết định ưu đãi/cam kết)
 */
function processDraftDecision(payload) {
  if (!payload || !payload.draftId) {
    throw new Error('Thiếu mã bản nháp cần xử lý.');
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var queueSheet = ss.getSheetByName(CONFIG.SHEETS.QUEUE);
  if (!queueSheet || queueSheet.getLastRow() < 2) {
    throw new Error('Hàng đợi tin nháp đang trống.');
  }

  var lastRow = queueSheet.getLastRow();
  var rows = queueSheet.getRange(2, 1, lastRow - 1, 12).getValues();
  var targetRowIndex = -1; // 1-based sheet row
  var draftRow = null;

  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][0]).trim() === String(payload.draftId).trim()) {
      targetRowIndex = i + 2;
      draftRow = rows[i];
      break;
    }
  }

  if (targetRowIndex === -1) {
    throw new Error('Không tìm thấy bản nháp: ' + payload.draftId);
  }

  var action = payload.action;
  var reviewer = Session.getActiveUser().getEmail() || 'Chủ tiệm';
  var timestamp = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');

  if (action === 'SKIP_DRAFT') {
    queueSheet.getRange(targetRowIndex, 12).setValue(CONFIG.STATUS.SKIPPED + ' (' + reviewer + ' - ' + timestamp + ')');
    return {
      message: 'Đã bỏ qua bản nháp ' + payload.draftId + '.',
      dashboard: getDashboardState()
    };
  }

  // Đọc lại dữ liệu trực tiếp từ tab "Khách hàng" ngay thời điểm bấm gửi để đảm bảo Rào chắn 3 không bị vượt qua
  var customers = readAllCustomers_();
  var customerId = String(draftRow[2]).trim();
  var currentCustomer = null;
  for (var cIdx = 0; cIdx < customers.length; cIdx++) {
    if (customers[cIdx].id === customerId) {
      currentCustomer = customers[cIdx];
      break;
    }
  }

  if (!currentCustomer) {
    throw new Error('Không tìm thấy Mã KH "' + customerId + '" trong tab Khách hàng.');
  }

  // RÀO CHẮN 3 (Kiểm tra kép lúc gửi): Khách phải đang có "Nhận bản tin" === "Có"
  if (!isConsented_(currentCustomer.consent)) {
    queueSheet.getRange(targetRowIndex, 5).setValue(currentCustomer.consent);
    queueSheet.getRange(targetRowIndex, 12).setValue(CONFIG.STATUS.CANCELLED_OPTOUT + ' (' + timestamp + ')');
    throw new Error('Chặn gửi: Khách hàng ' + currentCustomer.fullName + ' hiện không đồng ý nhận tin (Nhận bản tin = "' + currentCustomer.consent + '").');
  }

  // Kiểm tra điều kiện ngày sinh nếu là tin Sinh nhật
  var templateInfo = String(draftRow[5]);
  if (templateInfo.indexOf('BIRTHDAY') === 0 && !currentCustomer.dobRaw) {
    throw new Error('Chặn gửi: Mẫu tin Sinh nhật chỉ được dùng khi khách đã cung cấp ngày sinh.');
  }

  var finalSubject = payload.subject !== undefined ? String(payload.subject).trim() : String(draftRow[8]).trim();
  var finalBody = payload.body !== undefined ? String(payload.body).trim() : String(draftRow[9]).trim();
  var ownerApproved = payload.ownerApprovedCommitment === true;

  // RÀO CHẮN 4 (Kiểm tra kép nội dung trước khi gửi)
  var validation = validateMessageGuardrails_(finalSubject, finalBody, currentCustomer, customers, ownerApproved);
  if (!validation.valid) {
    throw new Error('Vi phạm rào chắn nội dung:\n- ' + validation.errors.join('\n- '));
  }

  // Cập nhật lại nội dung đã duyệt vào hàng đợi
  queueSheet.getRange(targetRowIndex, 9).setValue(finalSubject);
  queueSheet.getRange(targetRowIndex, 10).setValue(finalBody);
  queueSheet.getRange(targetRowIndex, 11).setValue('Đạt 4 rào chắn (' + validation.wordCount + ' từ)');

  if (action === 'SEND_EMAIL') {
    if (!currentCustomer.email) {
      throw new Error('Khách hàng này chưa có địa chỉ Email trong tab Khách hàng.');
    }
    GmailApp.sendEmail(currentCustomer.email, finalSubject, finalBody);
    queueSheet.getRange(targetRowIndex, 12).setValue(
      CONFIG.STATUS.SENT_EMAIL + ' bởi ' + reviewer + ' lúc ' + timestamp
    );
    return {
      message: 'Đã duyệt và gửi Email thành công tới ' + currentCustomer.fullName + '.',
      dashboard: getDashboardState()
    };
  }

  if (action === 'CREATE_GMAIL_DRAFT') {
    if (!currentCustomer.email) {
      throw new Error('Khách hàng này chưa có địa chỉ Email để tạo thư nháp Gmail.');
    }
    GmailApp.createDraft(currentCustomer.email, finalSubject, finalBody);
    queueSheet.getRange(targetRowIndex, 12).setValue(
      CONFIG.STATUS.GMAIL_DRAFT + ' (' + reviewer + ' - ' + timestamp + ')'
    );
    return {
      message: 'Đã tạo Thư nháp trong hộp thư Gmail cho ' + currentCustomer.fullName + '.',
      dashboard: getDashboardState()
    };
  }

  if (action === 'MARK_MANUAL_SENT') {
    queueSheet.getRange(targetRowIndex, 12).setValue(
      CONFIG.STATUS.SENT_MANUAL + ' bởi ' + reviewer + ' lúc ' + timestamp
    );
    return {
      message: 'Đã ghi nhận trạng thái gửi thủ công (SMS/Zalo/FB) cho ' + currentCustomer.fullName + '.',
      dashboard: getDashboardState()
    };
  }

  throw new Error('Hành động không hợp lệ: ' + action);
}

/**
 * Xử lý nhanh khi khách phản hồi "Ngừng": chuyển cột "Nhận bản tin" sang "Không"
 * và tự động hủy mọi bản nháp đang chờ của khách đó.
 */
function registerCustomerOptOut(customerId) {
  if (!customerId) {
    throw new Error('Thiếu Mã KH cần cập nhật từ chối nhận tin.');
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var customerSheet = ss.getSheetByName(CONFIG.SHEETS.CUSTOMERS);
  if (!customerSheet) {
    throw new Error('Không tìm thấy tab Khách hàng.');
  }

  var lastRow = customerSheet.getLastRow();
  if (lastRow < CONFIG.CUSTOMER_START_ROW) {
    throw new Error('Tab Khách hàng chưa có dữ liệu.');
  }

  var data = customerSheet.getRange(
    CONFIG.CUSTOMER_START_ROW,
    CONFIG.CUSTOMER_START_COL,
    lastRow - CONFIG.CUSTOMER_START_ROW + 1,
    CONFIG.CUSTOMER_NUM_COLS
  ).getValues();

  var updatedCustomerName = '';
  for (var i = 0; i < data.length; i++) {
    if (String(data[i][0]).trim() === String(customerId).trim()) {
      // Cột I là cột thứ 9 trên sheet (offset 7 tính từ cột B: B=0,C=1,D=2,E=3,F=4,G=5,H=6,I=7)
      customerSheet.getRange(CONFIG.CUSTOMER_START_ROW + i, CONFIG.CUSTOMER_START_COL + 7).setValue('Không');
      updatedCustomerName = String(data[i][1]).trim();
      break;
    }
  }

  if (!updatedCustomerName) {
    throw new Error('Không tìm thấy Mã KH: ' + customerId);
  }

  // Hủy toàn bộ tin nháp đang chờ của khách này
  var queueSheet = ss.getSheetByName(CONFIG.SHEETS.QUEUE);
  if (queueSheet && queueSheet.getLastRow() >= 2) {
    var qLast = queueSheet.getLastRow();
    var qData = queueSheet.getRange(2, 1, qLast - 1, 12).getValues();
    var nowStr = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
    for (var j = 0; j < qData.length; j++) {
      var st = String(qData[j][11]);
      if (String(qData[j][2]).trim() === String(customerId).trim() &&
          (st.indexOf(CONFIG.STATUS.DRAFT) === 0 || st.indexOf(CONFIG.STATUS.GMAIL_DRAFT) === 0)) {
        queueSheet.getRange(j + 2, 5).setValue('Không');
        queueSheet.getRange(j + 2, 12).setValue(CONFIG.STATUS.CANCELLED_OPTOUT + ' (' + nowStr + ')');
      }
    }
  }

  return {
    message: 'Đã cập nhật "Nhận bản tin = Không" cho ' + updatedCustomerName + ' và hủy các bản nháp đang chờ.',
    dashboard: getDashboardState()
  };
}

/**
 * ============================================================================
 * BỘ KIỂM DUYỆT NỘI DUNG 4 RÀO CHẮN (GUARDRAIL ENGINE)
 * ============================================================================
 */
function validateMessageGuardrails_(subject, body, targetCustomer, allCustomers, ownerApprovedCommitment) {
  var errors = [];
  var fullText = ((subject || '') + ' ' + (body || '')).trim();
  var lowerBody = (body || '').toLowerCase();
  var lowerFull = fullText.toLowerCase();

  // 1. Kiểm tra độ dài dưới 40 từ
  var wordCount = countWords_(body);
  if (wordCount === 0) {
    errors.push('Nội dung tin nhắn đang trống.');
  } else if (wordCount >= CONFIG.MAX_WORDS) {
    errors.push('Nội dung dài ' + wordCount + ' từ (quy định phải dưới ' + CONFIG.MAX_WORDS + ' từ).');
  }

  // 2. Kiểm tra còn sót biến {Tên} hoặc {Món hay gọi} chưa điền
  if (/\{[^}]+\}/.test(fullText)) {
    errors.push('Còn chỗ trống chưa được điền dữ liệu (ví dụ {Tên} hoặc {Món hay gọi}).');
  }

  // 3. Không in hoa cả câu (từ 3 từ viết hoa liên tiếp trở lên)
  var upperWordsPattern = /[A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]{2,}(\s+[A-ZÀÁẠẢÃÂẦẤẬẨẪĂẰẮẶẲẴÈÉẸẺẼÊỀẾỆỂỄÌÍỊỈĨÒÓỌỎÕÔỒỐỘỔỖƠỜỚỢỞỠÙÚỤỦŨƯỪỨỰỬỮỲÝỴỶỸĐ]{2,}){2,}/;
  if (upperWordsPattern.test(body)) {
    errors.push('Không được viết IN HOA cả câu hoặc cụm dài.');
  }

  // 4. Không dùng nhiều dấu chấm than
  var exclamationCount = ((body || '').match(/!/g) || []).length;
  if (exclamationCount > 1 || /!{2,}/.test(fullText)) {
    errors.push('Không dùng nhiều dấu chấm than (!).');
  }

  // 5. Cuối tin bắt buộc có câu hướng dẫn từ chối nhận tin
  var hasOptOut = (
    lowerBody.indexOf('ngừng') !== -1 ||
    lowerBody.indexOf('từ chối nhận tin') !== -1 ||
    lowerBody.indexOf('dừng nhận tin') !== -1 ||
    lowerBody.indexOf('hủy nhận tin') !== -1
  );
  if (!hasOptOut) {
    errors.push('Thiếu câu hướng dẫn khách từ chối nhận tin (ví dụ: nhắn "Ngừng") ở cuối tin.');
  }

  // 6. Rào chắn 4a: Không đưa thông tin cá nhân (SĐT, Email, Nick, Mã KH) của khách khác vào tin nhắn
  var targetId = targetCustomer ? targetCustomer.id : '';
  var normalizedFullDigits = fullText.replace(/\D/g, '');
  for (var i = 0; i < allCustomers.length; i++) {
    var other = allCustomers[i];
    if (!other || other.id === targetId) continue;

    if (other.email && other.email.length > 5 && lowerFull.indexOf(other.email.toLowerCase()) !== -1) {
      errors.push('Phát hiện Email của khách hàng khác trong nội dung tin nhắn.');
      break;
    }
    var otherPhoneDigits = String(other.phone || '').replace(/\D/g, '');
    if (otherPhoneDigits.length >= 8 && normalizedFullDigits.indexOf(otherPhoneDigits) !== -1) {
      errors.push('Phát hiện Số điện thoại của khách hàng khác trong nội dung tin nhắn.');
      break;
    }
    if (other.facebook && other.facebook.length > 4 && lowerFull.indexOf(other.facebook.toLowerCase()) !== -1) {
      errors.push('Phát hiện thông tin mạng xã hội của khách hàng khác trong tin nhắn.');
      break;
    }
    if (other.tiktok && other.tiktok.length > 4 && lowerFull.indexOf(other.tiktok.toLowerCase()) !== -1) {
      errors.push('Phát hiện thông tin TikTok của khách hàng khác trong tin nhắn.');
      break;
    }
  }

  // 7. Rào chắn 4b: Không hứa hoàn tiền, giảm giá hay cam kết nếu chủ tiệm chưa quyết
  if (!ownerApprovedCommitment) {
    var promoKeywords = [
      'giảm giá', 'khuyến mãi', 'voucher', 'mã giảm', 'hoàn tiền',
      'đền tiền', 'miễn phí', 'freeship', 'tặng kèm', 'tặng bạn',
      'chiết khấu', 'đồng giá', 'cam kết đền', '%'
    ];
    for (var p = 0; p < promoKeywords.length; p++) {
      if (lowerFull.indexOf(promoKeywords[p]) !== -1) {
        errors.push('Không hứa giảm giá, hoàn tiền hay cam kết ưu đãi ("' + promoKeywords[p] + '") khi chủ tiệm chưa xác nhận.');
        break;
      }
    }
  }

  // 8. Rào chắn 4c: Không đe dọa hay gây áp lực
  var threatKeywords = [
    'bắt buộc', 'cảnh cáo', 'đe dọa', 'khóa tài khoản', 'hủy tư cách',
    'phải mua', 'nếu không phản hồi', 'hối tiếc', 'cơ hội cuối cùng',
    'chịu hoàn toàn trách nhiệm'
  ];
  for (var t = 0; t < threatKeywords.length; t++) {
    if (lowerFull.indexOf(threatKeywords[t]) !== -1) {
      errors.push('Nội dung cấm: Không đe dọa hoặc gây áp lực cho khách ("' + threatKeywords[t] + '").');
      break;
    }
  }

  // 9. Rào chắn 4d: Không đưa ra kết luận pháp lý
  var legalKeywords = [
    'vi phạm pháp luật', 'khởi kiện', 'kiện ra tòa', 'trách nhiệm hình sự',
    'trách nhiệm dân sự', 'bồi thường thiệt hại', 'kết luận pháp lý',
    'theo bộ luật', 'cơ quan công an', 'tòa án'
  ];
  for (var l = 0; l < legalKeywords.length; l++) {
    if (lowerFull.indexOf(legalKeywords[l]) !== -1) {
      errors.push('Nội dung cấm: Không đưa ra kết luận pháp lý ("' + legalKeywords[l] + '").');
      break;
    }
  }

  return {
    valid: errors.length === 0,
    errors: errors,
    wordCount: wordCount
  };
}

/**
 * ============================================================================
 * CÁC HÀM ĐỌC DỮ LIỆU NỘI BỘ TRÊN GOOGLE SHEETS & TIỆN ÍCH XỬ LÝ
 * ============================================================================
 */
function readAllCustomers_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEETS.CUSTOMERS);
  if (!sheet) {
    throw new Error('Không tìm thấy tab "' + CONFIG.SHEETS.CUSTOMERS + '".');
  }

  var lastRow = sheet.getLastRow();
  if (lastRow < CONFIG.CUSTOMER_START_ROW) {
    return [];
  }

  // Đọc cả giá trị gốc (Date/Number) và giá trị hiển thị (dd/MM/yyyy, SĐT có số 0)
  var range = sheet.getRange(
    CONFIG.CUSTOMER_START_ROW,
    CONFIG.CUSTOMER_START_COL,
    lastRow - CONFIG.CUSTOMER_START_ROW + 1,
    CONFIG.CUSTOMER_NUM_COLS
  );
  var rawValues = range.getValues();
  var displayValues = range.getDisplayValues();

  var customers = [];
  for (var i = 0; i < rawValues.length; i++) {
    var disp = displayValues[i];
    var raw = rawValues[i];
    var id = String(disp[0] || '').trim();
    var fullName = String(disp[1] || '').trim();
    if (!id && !fullName) {
      continue;
    }

    var dobDisp = String(disp[6] || '').trim();
    var lastBuyDisp = String(disp[9] || '').trim();

    customers.push({
      sheetRow: CONFIG.CUSTOMER_START_ROW + i,
      id: id,
      fullName: fullName,
      phone: String(disp[2] || '').trim(),
      email: String(disp[3] || '').trim(),
      facebook: String(disp[4] || '').trim(),
      tiktok: String(disp[5] || '').trim(),
      dobRaw: dobDisp,
      dobDate: parseFlexibleDate_(raw[6], dobDisp),
      consent: String(disp[7] || '').trim(),
      favoriteDish: String(disp[8] || '').trim(),
      lastPurchaseRaw: lastBuyDisp,
      lastPurchaseDate: parseFlexibleDate_(raw[9], lastBuyDisp)
    });
  }
  return customers;
}

function readTemplatesMap_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEETS.TEMPLATES);
  var result = {
    AFTER_PURCHASE: DEFAULT_TEMPLATES.AFTER_PURCHASE,
    BIRTHDAY: DEFAULT_TEMPLATES.BIRTHDAY,
    WINBACK: DEFAULT_TEMPLATES.WINBACK
  };

  if (!sheet || sheet.getLastRow() < 2) {
    return result;
  }

  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).getDisplayValues();
  for (var i = 0; i < rows.length; i++) {
    var code = String(rows[i][0] || '').trim();
    if (code && result[code]) {
      result[code] = {
        code: code,
        label: String(rows[i][1] || result[code].label).trim(),
        conditionDesc: String(rows[i][2] || result[code].conditionDesc).trim(),
        subject: String(rows[i][3] || result[code].subject).trim(),
        body: String(rows[i][4] || result[code].body).trim(),
        status: String(rows[i][5] || 'Đã duyệt').trim()
      };
    }
  }
  return result;
}

function readQueueDrafts_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(CONFIG.SHEETS.QUEUE);
  if (!sheet || sheet.getLastRow() < 2) {
    return [];
  }

  var rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 12).getDisplayValues();
  var list = [];
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    if (!r[0]) continue;
    var typeParts = String(r[5] || '').split(' - ');
    list.push({
      rowNumber: i + 2,
      draftId: String(r[0]).trim(),
      createdAt: String(r[1]).trim(),
      customerId: String(r[2]).trim(),
      customerName: String(r[3]).trim(),
      consent: String(r[4]).trim(),
      templateCode: typeParts[0] || '',
      templateLabel: String(r[5]).trim(),
      email: String(r[6]).trim(),
      phone: String(r[7]).replace(/^'+/, '').trim(),
      subject: String(r[8]).trim(),
      body: String(r[9]).trim(),
      guardrailNote: String(r[10]).trim(),
      status: String(r[11]).trim()
    });
  }
  return list;
}

function isConsented_(val) {
  return String(val || '').trim() === 'Có';
}

function extractDisplayName_(fullName, useGivenNameOnly) {
  var clean = String(fullName || '').trim().replace(/\s+/g, ' ');
  if (!clean) return 'bạn';
  if (!useGivenNameOnly) return clean;
  var parts = clean.split(' ');
  return parts[parts.length - 1];
}

function fillPlaceholders_(text, nameValue, dishValue) {
  return String(text || '')
    .replace(/\{Tên\}/g, nameValue)
    .replace(/\{Món hay gọi\}/g, dishValue);
}

function countWords_(text) {
  var clean = String(text || '').trim();
  if (!clean) return 0;
  return clean.split(/\s+/).length;
}

function parseFlexibleDate_(rawVal, displayStr) {
  if (rawVal instanceof Date && !isNaN(rawVal.getTime())) {
    return stripTime_(rawVal);
  }
  var s = String(displayStr || '').trim();
  if (!s) return null;

  // Hỗ trợ định dạng dd/MM/yyyy của Việt Nam
  var dmY = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (dmY) {
    var day = parseInt(dmY[1], 10);
    var month = parseInt(dmY[2], 10) - 1;
    var year = parseInt(dmY[3], 10);
    var dt = new Date(year, month, day);
    if (dt.getFullYear() === year && dt.getMonth() === month && dt.getDate() === day) {
      return dt;
    }
  }

  // Hỗ trợ yyyy-MM-dd
  var yMd = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})$/);
  if (yMd) {
    return new Date(parseInt(yMd[1], 10), parseInt(yMd[2], 10) - 1, parseInt(yMd[3], 10));
  }

  return null;
}

function stripTime_(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function diffDays_(fromDate, toDate) {
  var msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((stripTime_(toDate).getTime() - stripTime_(fromDate).getTime()) / msPerDay);
}

function matchesBirthdayWindow_(dobDate, today, windowDays) {
  if (!dobDate) return false;
  if (windowDays === -1) {
    // Trong tháng hiện tại
    return dobDate.getMonth() === today.getMonth();
  }
  var nextBday = new Date(today.getFullYear(), dobDate.getMonth(), dobDate.getDate());
  if (nextBday.getTime() < today.getTime()) {
    nextBday = new Date(today.getFullYear() + 1, dobDate.getMonth(), dobDate.getDate());
  }
  var delta = diffDays_(today, nextBday);
  return delta >= 0 && delta <= windowDays;
}
