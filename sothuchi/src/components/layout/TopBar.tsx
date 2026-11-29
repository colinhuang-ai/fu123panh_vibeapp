import React from 'react';
import { useLedger } from '../../context/LedgerContext';
import { Settings, Cloud, CloudOff, RefreshCw } from 'lucide-react';
import { DOW, pad } from '../../utils/format';

const TITLES: Record<string, string> = {
  home: 'Tổng quan',
  inbox: 'Cần xác nhận',
  ledger: 'Sổ thu chi',
  build: 'Xây dựng'
};

export const TopBar: React.FC = () => {
  const { activeTab, openOverlay, cloudStatus } = useLedger();
  const n = new Date();

  const renderCloudBadge = () => {
    if (cloudStatus === 'synced') {
      return (
        <button
          className="tag ok"
          onClick={() => openOverlay({ k: 'settings' })}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, margin: 0 }}
          title="Dữ liệu đã đồng bộ với Supabase"
        >
          <Cloud size={13} />
          <span>Supabase</span>
        </button>
      );
    }
    if (cloudStatus === 'syncing' || cloudStatus === 'connecting') {
      return (
        <button
          className="tag info"
          onClick={() => openOverlay({ k: 'settings' })}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, margin: 0 }}
          title="Đang đồng bộ với Supabase..."
        >
          <RefreshCw size={12} className="spin" style={{ border: 0 }} />
          <span>Đồng bộ…</span>
        </button>
      );
    }
    if (cloudStatus === 'missing_tables') {
      return (
        <button
          className="tag warn"
          onClick={() => openOverlay({ k: 'settings' })}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 4, margin: 0 }}
          title="Bấm để lấy mã SQL tạo bảng trên Supabase"
        >
          <CloudOff size={13} />
          <span>Tạo bảng SQL</span>
        </button>
      );
    }
    return (
      <button
        className="tag err"
        onClick={() => openOverlay({ k: 'settings' })}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 4, margin: 0 }}
        title="Lỗi kết nối Supabase - Bấm để kiểm tra"
      >
        <CloudOff size={13} />
        <span>Lỗi Cloud</span>
      </button>
    );
  };

  return (
    <div className="top" id="top">
      <div style={{ flex: 1, minWidth: 0 }}>
        <h1>{TITLES[activeTab]}</h1>
        <div className="sub">
          10 homestay, {DOW[n.getDay()]} {pad(n.getDate())}/{pad(n.getMonth() + 1)}
        </div>
      </div>
      {renderCloudBadge()}
      <button
        className="iconbtn"
        onClick={() => openOverlay({ k: 'settings' })}
        aria-label="Cài đặt"
      >
        <Settings size={22} />
      </button>
    </div>
  );
};
