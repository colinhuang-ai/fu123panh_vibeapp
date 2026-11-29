import React, { useMemo } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { vnd, dateLabel } from '../../utils/format';
import { Mic, Receipt, Pen, RefreshCw, Trash2 } from 'lucide-react';
import { Transaction } from '../../types';

export const InboxScreen: React.FC = () => {
  const {
    state,
    catName,
    propName,
    findDup,
    editTransaction,
    deleteTransaction,
    markFlagSeen,
    openOverlay
  } = useLedger();

  const drafts = useMemo(() => {
    return state.tx.filter(t => t.status === 'draft').sort((a, b) => b.createdAt - a.createdAt);
  }, [state.tx]);

  const flagged = useMemo(() => {
    return state.tx.filter(t => t.status === 'confirmed' && (t.flags || []).some(f => !f.reviewed));
  }, [state.tx]);

  const srcIcon = (s: string) => {
    switch (s) {
      case 'voice':
        return <Mic size={18} />;
      case 'receipt':
        return <Receipt size={18} />;
      case 'manual':
        return <Pen size={18} />;
      case 'pos':
        return <RefreshCw size={18} />;
      default:
        return <Pen size={18} />;
    }
  };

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

  const reasons = (t: Transaction) => {
    const r: [string, string][] = [];
    if (!t.propertyId && !(t.allocations && t.allocations.length)) {
      r.push(['err', 'Chưa chọn homestay']);
    }
    if ((t.type === 'income' || t.costType === 'opex') ? !t.categoryId : !t.wpId) {
      r.push(['err', 'Chưa chọn hạng mục']);
    }
    if (t.amb) {
      r.push(['warn', 'Cần xác nhận đơn vị tiền']);
    }
    if (t.confidence != null && t.confidence < 0.7) {
      r.push(['warn', 'Độ tin cậy thấp']);
    }
    const dup = findDup({
      ...t,
      split: { on: false, mode: 'even', sel: {}, pct: {} }
    });
    if (dup) {
      r.push(['warn', 'Nghi trùng với khoản đã nhập']);
    }
    return r;
  };

  if (!drafts.length && !flagged.length) {
    return (
      <div className="empty" style={{ marginTop: 40 }}>
        <b>Không có gì cần xác nhận</b>
        Giao dịch từ giọng nói và ảnh hóa đơn sẽ chờ bạn ở đây trước khi vào sổ.
      </div>
    );
  }

  return (
    <div>
      {drafts.length > 0 ? (
        <>
          <div className="sect">Chờ xác nhận ({drafts.length})</div>
          <div className="panel" style={{ padding: '2px 14px' }}>
            {drafts.map(t => {
              const r = reasons(t);
              return (
                <div key={t.id} className="row" style={{ alignItems: 'flex-start' }}>
                  <div className="src">{srcIcon(t.source)}</div>
                  <button
                    className="grow"
                    style={{ textAlign: 'left' }}
                    onClick={() => editTransaction(t.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <div className="t">{t.note || catName(t)}</div>
                      <div className="amt num">{t.amount ? vnd(t.amount) : '—'}</div>
                    </div>
                    <div className="s">
                      {srcLabel(t.source)}, {dateLabel(t.date)}
                      {t.propertyId ? `, ${propName(t.propertyId)}` : ''}
                    </div>
                    <div style={{ marginTop: 6 }}>
                      {r.map((x, i) => (
                        <span key={i} className={`tag ${x[0]}`}>
                          {x[1]}
                        </span>
                      ))}
                    </div>
                  </button>
                  <button
                    className="iconbtn"
                    onClick={() => deleteTransaction(t.id)}
                    aria-label="Xóa nháp"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        </>
      ) : null}

      {flagged.length > 0 ? (
        <>
          <div className="sect">Cần xem ({flagged.length})</div>
          <div className="panel" style={{ padding: '2px 14px' }}>
            {flagged.map(t =>
              (t.flags || [])
                .filter(f => !f.reviewed)
                .map((f, fi) => {
                  const wp = state.wps.find(w => w.id === f.wpId);
                  const pr = wp && state.projects.find(p => p.id === wp.projectId);
                  return (
                    <div key={`${t.id}-${fi}`} className="row">
                      <span className="tag err">Vượt ngân sách</span>
                      <div className="grow">
                        <div className="t">{wp ? wp.name : ''}</div>
                        <div className="s">
                          {pr ? propName(pr.propertyId) : ''}, đạt {f.pct}% sau khoản {vnd(t.amount)}
                        </div>
                      </div>
                      {pr ? (
                        <button
                          className="btn sm"
                          onClick={() => openOverlay({ k: 'project', id: pr.id })}
                        >
                          Xem
                        </button>
                      ) : null}
                      <button
                        className="btn sm"
                        onClick={() => markFlagSeen(t.id, f.wpId)}
                      >
                        Đã xem
                      </button>
                    </div>
                  );
                })
            )}
          </div>
        </>
      ) : null}
    </div>
  );
};
