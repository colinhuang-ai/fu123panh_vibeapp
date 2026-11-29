import React from 'react';
import { useLedger } from '../../context/LedgerContext';

export const ImageViewerModal: React.FC<{ id: string }> = ({ id }) => {
  const { images, closeOverlay } = useLedger();
  const imgSrc = images[id];

  return (
    <div
      className="sheetwrap"
      onClick={e => {
        if (e.target === e.currentTarget) closeOverlay();
      }}
    >
      <div className="sheet" style={{ textAlign: 'center' }}>
        {imgSrc ? (
          <img
            alt="Ảnh hóa đơn"
            src={imgSrc}
            style={{ maxWidth: '100%', maxHeight: '70vh', borderRadius: 12 }}
          />
        ) : (
          <div className="empty">Không có ảnh</div>
        )}
      </div>
    </div>
  );
};
