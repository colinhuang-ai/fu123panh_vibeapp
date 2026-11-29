import React, { useState } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { nf, vnWords } from '../../utils/format';

export const BudgetSheet: React.FC<{ id: string }> = ({ id }) => {
  const { state, closeOverlay, saveWorkPackageBudget, showToast } = useLedger();
  const wp = state.wps.find(x => x.id === id);

  const [budgetVal, setBudgetVal] = useState(() => (wp ? wp.budget : 0));

  if (!wp) return null;

  const handleSave = () => {
    if (budgetVal <= 0) {
      showToast('Nhập ngân sách lớn hơn 0');
      return;
    }
    saveWorkPackageBudget(wp.id, budgetVal);
    closeOverlay();
  };

  return (
    <div
      className="sheetwrap"
      onClick={e => {
        if (e.target === e.currentTarget) closeOverlay();
      }}
    >
      <div className="sheet" role="dialog">
        <h2>Ngân sách “{wp.name}”</h2>
        <label className="lbl" htmlFor="bud">
          Ngân sách (VND)
        </label>
        <input
          id="bud"
          type="text"
          inputMode="numeric"
          value={budgetVal ? nf.format(budgetVal) : ''}
          onChange={e => {
            const v = parseInt(e.target.value.replace(/\D/g, '') || '0', 10);
            setBudgetVal(v);
          }}
          autoComplete="off"
        />
        <div className="words" style={{ margin: '6px 0 14px' }}>
          <span className="mark">{vnWords(budgetVal)}</span>
        </div>
        <button className="btn primary block" onClick={handleSave}>
          Lưu ngân sách
        </button>
      </div>
    </div>
  );
};
