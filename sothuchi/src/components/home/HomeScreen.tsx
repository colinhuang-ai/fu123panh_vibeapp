import React from 'react';
import { useLedger } from '../../context/LedgerContext';
import { HomeOps } from './HomeOps';
import { HomeCapex } from './HomeCapex';
import { X } from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const { state, homeTab, setHomeTab, dismissBanner } = useLedger();

  return (
    <div>
      {state.settings.banner ? (
        <div className="banner">
          <div style={{ flex: 1 }}>
            <b>Bản prototype.</b> Dữ liệu là dữ liệu mẫu, lưu trong trình duyệt. Thử nút <b>+</b> để
            ghi chi bằng giọng nói, nhập ảnh hôm nay, hoặc xem dự án xây dựng.
          </div>
          <button onClick={dismissBanner} aria-label="Ẩn">
            <X size={18} />
          </button>
        </div>
      ) : null}

      <div className="seg" style={{ margin: '8px 0 4px' }}>
        <button
          className={homeTab === 'ops' ? 'on' : ''}
          onClick={() => setHomeTab('ops')}
        >
          Vận hành
        </button>
        <button
          className={homeTab === 'capex' ? 'on' : ''}
          onClick={() => setHomeTab('capex')}
        >
          Vốn đầu tư
        </button>
      </div>

      {homeTab === 'ops' ? <HomeOps /> : <HomeCapex />}
    </div>
  );
};
