import React from 'react';
import { useLedger } from '../../context/LedgerContext';
import { vnd, vnWords, dmy, hhmm, ymd } from '../../utils/format';
import { CONTRACTORS } from '../../data/constants';
import { ChevronLeft, Trash2 } from 'lucide-react';

export const DetailOverlay: React.FC<{ id: string }> = ({ id }) => {
  const {
    state,
    images,
    propName,
    catName,
    closeOverlay,
    openOverlay,
    editTransaction
  } = useLedger();

  const t = state.tx.find(x => x.id === id);
  if (!t) return null;

  const inc = t.type === 'income';
  const rc = t.receiptId ? state.receipts[t.receiptId] : null;
  const hist = state.audit.filter(a => a.txId === t.id);

  const srcLabel = (s: string) => {
    switch (s) {
      case 'voice':
        return 'Giọng nói';
      case 'receipt':
        return 'Ảnh hóa đơn';
      case 'manual':
        return 'Nhập tay';
      case 'pos':
        return 'POS';
      default:
        return s;
    }
  };

  const contractor = t.contractorId
    ? CONTRACTORS.find(c => c.id === t.contractorId)?.name
    : '';

  return (
    <div className="ov">
      <div className="ovhead">
        <button className="iconbtn" onClick={closeOverlay} aria-label="Quay lại">
          <ChevronLeft size={22} />
        </button>
        <h2>Chi tiết giao dịch</h2>
      </div>

      <div className="scroll">
        <div className="amtbox">
          <div
            className={`num ${inc ? 'in' : 'out'}`}
            style={{ fontSize: 32, fontWeight: 700 }}
          >
            {inc ? '+' : '−'}
            {vnd(t.amount)}
          </div>
          <div className="words">
            <span className="mark">{vnWords(t.amount)}</span>
          </div>
        </div>

        <table className="t" style={{ marginTop: 12 }}>
          <tbody>
            <tr>
              <td className="muted" style={{ width: '38%' }}>
                Homestay
              </td>
              <td>{propName(t.propertyId)}</td>
            </tr>
            <tr>
              <td className="muted">Loại</td>
              <td>
                {inc
                  ? 'Thu'
                  : t.costType === 'capex'
                  ? 'Đầu tư xây dựng'
                  : 'Chi vận hành'}
              </td>
            </tr>
            <tr>
              <td className="muted">Hạng mục</td>
              <td>{catName(t)}</td>
            </tr>
            {contractor ? (
              <tr>
                <td className="muted">Nhà thầu</td>
                <td>{contractor}</td>
              </tr>
            ) : null}
            <tr>
              <td className="muted">Ngày</td>
              <td>{dmy(t.date)}</td>
            </tr>
            <tr>
              <td className="muted">Ghi chú</td>
              <td>{t.note || '—'}</td>
            </tr>
            <tr>
              <td className="muted">Nguồn</td>
              <td>{srcLabel(t.source)}</td>
            </tr>
            {t.voiceText ? (
              <tr>
                <td className="muted">Câu đã nói</td>
                <td>“{t.voiceText}”</td>
              </tr>
            ) : null}
          </tbody>
        </table>

        {t.allocations && t.allocations.length ? (
          <>
            <div className="sect">Chia theo homestay</div>
            <div className="panel" style={{ padding: '2px 14px' }}>
              {t.allocations.map((a, i) => (
                <div key={i} className="row">
                  <div className="grow">{propName(a.propertyId)}</div>
                  <b className="num">{vnd(a.share)}</b>
                </div>
              ))}
            </div>
          </>
        ) : null}

        {t.receiptId ? (
          <>
            <div className="sect">Ảnh gốc</div>
            {images[t.receiptId] ? (
              <button
                onClick={() => openOverlay({ k: 'image', id: t.receiptId! })}
                style={{ textAlign: 'left' }}
              >
                <img
                  alt="Ảnh hóa đơn"
                  src={images[t.receiptId]}
                  style={{ width: 120, borderRadius: 12, border: '1px solid var(--line)' }}
                />
              </button>
            ) : (
              <div className="muted sm">Không có ảnh trong dữ liệu mẫu.</div>
            )}
            {rc ? (
              <div className="xs muted" style={{ marginTop: 6 }}>
                {rc.vendor}, độ tin cậy đọc {Math.round(rc.conf * 100)}%
              </div>
            ) : null}
          </>
        ) : null}

        <div className="sect">Lịch sử thay đổi</div>
        {hist.length ? (
          hist.map(a => (
            <div key={a.id} className="auditrow">
              <b>{a.action}</b> lúc {hhmm(a.at)} {dmy(ymd(new Date(a.at)))}
              <div className="muted">{a.detail}</div>
            </div>
          ))
        ) : (
          <div className="muted sm">Chưa có thay đổi nào được ghi lại.</div>
        )}
      </div>

      <div className="ovfoot">
        <button
          className="btn danger"
          onClick={() => openOverlay({ k: 'confirmDel', id: t.id })}
          aria-label="Xóa"
        >
          <Trash2 size={18} />
        </button>
        <button
          className="btn primary"
          onClick={() => {
            closeOverlay();
            editTransaction(t.id);
          }}
        >
          Sửa
        </button>
      </div>
    </div>
  );
};
