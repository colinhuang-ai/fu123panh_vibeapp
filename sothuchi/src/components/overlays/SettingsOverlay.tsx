import React, { useState } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { LIFE } from '../../data/constants';
import { SUPABASE_URL, SUPABASE_SCHEMA_SQL } from '../../services/supabase';
import { ChevronLeft, Cloud, Copy, Check, RefreshCw, UploadCloud } from 'lucide-react';
import { Property } from '../../types';

export const SettingsOverlay: React.FC = () => {
  const {
    state,
    closeOverlay,
    updateSettings,
    updatePropertyLifecycle,
    resetToSeed,
    openOverlay,
    cloudStatus,
    cloudError,
    syncWithCloud,
    showToast
  } = useLedger();

  const [showSql, setShowSql] = useState(cloudStatus === 'missing_tables');
  const [copied, setCopied] = useState(false);

  const s = state.settings;

  const handleCopySql = async () => {
    try {
      await navigator.clipboard.writeText(SUPABASE_SCHEMA_SQL);
      setCopied(true);
      showToast('Đã sao chép mã SQL khởi tạo bảng');
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      showToast('Không thể sao chép tự động, hãy chọn và copy bên dưới');
    }
  };

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>Cài đặt</h2>
      </div>

      <div className="scroll">
        <div className="sect">Lưu trữ đám mây (Supabase)</div>
        <div className="panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Cloud size={18} />
              <b>Trạng thái kết nối</b>
            </div>
            <span
              className={`tag ${
                cloudStatus === 'synced'
                  ? 'ok'
                  : cloudStatus === 'missing_tables'
                  ? 'warn'
                  : cloudStatus === 'error'
                  ? 'err'
                  : 'info'
              }`}
              style={{ margin: 0 }}
            >
              {cloudStatus === 'synced'
                ? 'Đã đồng bộ'
                : cloudStatus === 'syncing' || cloudStatus === 'connecting'
                ? 'Đang đồng bộ…'
                : cloudStatus === 'missing_tables'
                ? 'Chưa tạo bảng SQL'
                : 'Lỗi kết nối'}
            </span>
          </div>

          <div className="xs muted" style={{ wordBreak: 'break-all', marginBottom: 10 }}>
            URL: {SUPABASE_URL}
          </div>

          {cloudError ? (
            <div className="banner warn" style={{ marginBottom: 10, flexDirection: 'column', alignItems: 'stretch' }}>
              <div>{cloudError}</div>
              {cloudError.toLowerCase().includes('permission denied') ? (
                <div style={{ marginTop: 8 }}>
                  <div className="xs" style={{ marginBottom: 6 }}>
                    Chạy lệnh cấp quyền dưới đây trong <b>Supabase SQL Editor</b> rồi bấm <b>Đẩy lên Cloud</b>:
                  </div>
                  <button
                    className="btn sm hi block"
                    onClick={async () => {
                      const grantSql = `GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;\nGRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated, service_role;\nGRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;\nALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO anon, authenticated, service_role;`;
                      await navigator.clipboard.writeText(grantSql);
                      showToast('Đã copy lệnh GRANT cấp quyền bảng');
                    }}
                  >
                    <Copy size={15} /> Copy lệnh sửa lỗi Permission Denied
                  </button>
                </div>
              ) : null}
            </div>
          ) : null}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
            <button
              className="btn sm"
              onClick={() => syncWithCloud(false)}
              disabled={cloudStatus === 'syncing'}
            >
              <RefreshCw size={15} /> Tải từ Cloud
            </button>
            <button
              className="btn sm primary"
              onClick={() => syncWithCloud(true)}
              disabled={cloudStatus === 'syncing'}
            >
              <UploadCloud size={15} /> Đẩy lên Cloud
            </button>
          </div>

          <button
            className="btn sm block"
            onClick={() => setShowSql(prev => !prev)}
          >
            {showSql ? 'Ẩn mã SQL khởi tạo bảng' : 'Xem mã SQL khởi tạo bảng Supabase'}
          </button>

          {showSql ? (
            <div style={{ marginTop: 10 }}>
              <div className="xs muted" style={{ marginBottom: 6 }}>
                1. Mở <b>Supabase Dashboard</b> → <b>SQL Editor</b> → <b>New Query</b>.<br />
                2. Sao chép đoạn SQL dưới đây, dán vào và bấm <b>Run</b>.<br />
                3. Quay lại đây bấm <b>Đẩy lên Cloud</b>.
              </div>
              <button
                className="btn sm hi block"
                onClick={handleCopySql}
                style={{ marginBottom: 6 }}
              >
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Đã sao chép SQL' : 'Sao chép toàn bộ mã SQL'}
              </button>
              <textarea
                readOnly
                value={SUPABASE_SCHEMA_SQL}
                rows={7}
                style={{
                  fontFamily: 'monospace',
                  fontSize: 11.5,
                  whiteSpace: 'pre',
                  background: 'var(--surface2)'
                }}
              />
            </div>
          ) : null}
        </div>

        <div className="sect">Quy ước “T” khi nói số tiền</div>
        <div className="panel">
          <div className="sm muted" style={{ marginBottom: 10 }}>
            “50T” có thể là 50 nghìn hoặc 50 triệu. App luôn hỏi lại, đây chỉ là giá trị gợi ý ban
            đầu.
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label className="lbl">Chi vận hành</label>
              <select
                value={s.tOpex}
                onChange={e => updateSettings({ tOpex: +e.target.value })}
              >
                <option value={1000}>T là nghìn</option>
                <option value={1000000}>T là triệu</option>
              </select>
            </div>
            <div>
              <label className="lbl">Đầu tư xây dựng</label>
              <select
                value={s.tCapex}
                onChange={e => updateSettings({ tCapex: +e.target.value })}
              >
                <option value={1000}>T là nghìn</option>
                <option value={1000000}>T là triệu</option>
              </select>
            </div>
          </div>
        </div>

        <div className="sect">Giao diện</div>
        <div className="panel">
          <select
            value={s.theme}
            onChange={e => updateSettings({ theme: e.target.value as any })}
          >
            <option value="auto">Theo thiết bị</option>
            <option value="light">Sáng</option>
            <option value="dark">Tối</option>
          </select>
        </div>

        <div className="sect">POS</div>
        <div className="panel">
          <div className="switch">
            <div>
              <b>Giả lập POS lỗi</b>
              <div className="xs muted">Để xem app xử lý khi POS không phản hồi</div>
            </div>
            <input
              type="checkbox"
              checked={s.posFail}
              onChange={e => updateSettings({ posFail: e.target.checked })}
              aria-label="Giả lập POS lỗi"
            />
          </div>
        </div>

        <div className="sect">Giai đoạn của từng homestay</div>
        <div className="panel" style={{ padding: '2px 14px' }}>
          {state.properties.map(p => (
            <div key={p.id} className="row" style={{ padding: '8px 0' }}>
              <div className="grow">{p.shared ? p.name : `${p.code} ${p.name}`}</div>
              <select
                value={p.lifecycle}
                onChange={e =>
                  updatePropertyLifecycle(p.id, e.target.value as Property['lifecycle'])
                }
                style={{ width: 150, minHeight: 38 }}
                aria-label={`Giai đoạn ${p.name}`}
              >
                {Object.keys(LIFE).map(k => (
                  <option key={k} value={k}>
                    {LIFE[k]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="sect">Kiểm tra</div>
        <div className="panel">
          <button className="btn block" onClick={() => openOverlay({ k: 'tests' })}>
            Chạy 35 câu test của parser giọng nói
          </button>
        </div>

        <div className="sect">Dữ liệu</div>
        <div className="panel">
          <button className="btn danger block" onClick={resetToSeed}>
            Xóa thay đổi, quay về dữ liệu mẫu
          </button>
        </div>
      </div>
    </div>
  );
};
