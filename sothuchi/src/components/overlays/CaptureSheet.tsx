import React, { useRef } from 'react';
import { useLedger } from '../../context/LedgerContext';
import { Mic, Image, Camera, Pen } from 'lucide-react';

export const CaptureSheet: React.FC = () => {
  const { closeOverlay, openOverlay, startDraft } = useLedger();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCamera = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length) {
      closeOverlay();
      openOverlay({ k: 'photos' });
    }
  };

  return (
    <div
      className="sheetwrap"
      onClick={e => {
        if (e.target === e.currentTarget) closeOverlay();
      }}
    >
      <div className="sheet" role="dialog">
        <h2>Thêm giao dịch</h2>

        <button
          className="opt hl"
          onClick={() => {
            closeOverlay();
            openOverlay({ k: 'voice' });
          }}
        >
          <span className="ico">
            <Mic size={24} />
          </span>
          <div>
            <b>Nói để ghi</b>
            <span>Ví dụ: “50T gọi thợ nhà số 3”</span>
          </div>
        </button>

        <button
          className="opt"
          onClick={() => {
            closeOverlay();
            openOverlay({ k: 'photos' });
          }}
        >
          <span className="ico">
            <Image size={24} />
          </span>
          <div>
            <b>Nhập ảnh hôm nay</b>
            <span>Lấy các hóa đơn đã chụp trong ngày</span>
          </div>
        </button>

        <button className="opt" onClick={handleCamera}>
          <span className="ico">
            <Camera size={24} />
          </span>
          <div>
            <b>Chụp hóa đơn</b>
            <span>Chụp một hóa đơn rồi tự đọc số liệu</span>
          </div>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <button
          className="opt"
          onClick={() => {
            closeOverlay();
            startDraft({ source: 'manual', fresh: true });
          }}
        >
          <span className="ico">
            <Pen size={24} />
          </span>
          <div>
            <b>Nhập tay</b>
            <span>Khoản thu hoặc chi bất kỳ</span>
          </div>
        </button>
      </div>
    </div>
  );
};
