import React from 'react';
import { useLedger } from '../../context/LedgerContext';

export const ConfirmDeleteSheet: React.FC<{ id: string }> = ({ id }) => {
  const { closeOverlay, deleteTransaction } = useLedger();

  return (
    <div
      className="sheetwrap"
      onClick={e => {
        if (e.target === e.currentTarget) closeOverlay();
      }}
    >
      <div className="sheet" role="dialog">
        <h2>Xóa giao dịch này?</h2>
        <p className="muted sm">
          Thao tác được ghi vào lịch sử thay đổi. Giao dịch sẽ biến mất khỏi sổ và các báo cáo.
        </p>
        <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
          <button className="btn" onClick={closeOverlay} style={{ flex: 1 }}>
            Giữ lại
          </button>
          <button
            className="btn danger"
            onClick={() => deleteTransaction(id)}
            style={{ flex: 1 }}
          >
            Xóa
          </button>
        </div>
      </div>
    </div>
  );
};
