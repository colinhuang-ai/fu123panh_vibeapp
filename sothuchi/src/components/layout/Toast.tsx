import React from 'react';
import { useLedger } from '../../context/LedgerContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useLedger();

  if (!toastMessage) return null;

  return (
    <div id="toast" className="toast" role="status">
      {toastMessage}
    </div>
  );
};
