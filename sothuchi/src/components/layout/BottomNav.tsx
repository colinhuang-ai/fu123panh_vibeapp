import React from 'react';
import { useLedger } from '../../context/LedgerContext';
import { Home, Inbox, Plus, BookOpen, Hammer } from 'lucide-react';
import { MainTab } from '../../types';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, inboxCount, openOverlay } = useLedger();

  const tabItem = (id: MainTab, label: string, icon: React.ReactNode, badge?: number) => (
    <button
      className={`tab ${activeTab === id ? 'on' : ''}`}
      onClick={() => setActiveTab(id)}
      aria-label={label}
      key={id}
    >
      {icon}
      <span>{label}</span>
      {badge ? <span className="badge">{badge}</span> : null}
    </button>
  );

  return (
    <nav className="nav" id="nav" aria-label="Điều hướng chính">
      {tabItem('home', 'Tổng quan', <Home size={22} />)}
      {tabItem('inbox', 'Inbox', <Inbox size={22} />, inboxCount || undefined)}
      <button
        className="fab"
        onClick={() => openOverlay({ k: 'capture' })}
        aria-label="Thêm giao dịch"
      >
        <Plus size={30} />
      </button>
      {tabItem('ledger', 'Sổ', <BookOpen size={22} />)}
      {tabItem('build', 'Xây dựng', <Hammer size={22} />)}
    </nav>
  );
};
