import React, { useEffect } from 'react';
import { LedgerProvider, useLedger } from './context/LedgerContext';
import { TopBar } from './components/layout/TopBar';
import { BottomNav } from './components/layout/BottomNav';
import { Toast } from './components/layout/Toast';
import { HomeScreen } from './components/home/HomeScreen';
import { InboxScreen } from './components/inbox/InboxScreen';
import { LedgerScreen } from './components/ledger/LedgerScreen';
import { BuildScreen } from './components/build/BuildScreen';
import { OverlayManager } from './components/overlays/OverlayManager';

const MainLayout: React.FC = () => {
  const { activeTab, overlays, closeOverlay } = useLedger();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && overlays.length > 0) {
        closeOverlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [overlays, closeOverlay]);

  return (
    <div id="app">
      <TopBar />
      <div className="scroll" id="screen" data-tab={activeTab}>
        {activeTab === 'home' ? <HomeScreen /> : null}
        {activeTab === 'inbox' ? <InboxScreen /> : null}
        {activeTab === 'ledger' ? <LedgerScreen /> : null}
        {activeTab === 'build' ? <BuildScreen /> : null}
      </div>
      <BottomNav />
      <OverlayManager />
      <Toast />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LedgerProvider>
      <MainLayout />
    </LedgerProvider>
  );
};

export default App;
