import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ScanView } from './components/ScanView';
import { AnalysisResultView } from './components/AnalysisResultView';
import { LearnView } from './components/LearnView';
import { HistoryView } from './components/HistoryView';
import { SearchModal } from './components/SearchModal';
import {
  ProfileModal,
  SecurityModal,
  PrivacyModal,
  SupportModal,
} from './components/InfoModals';
import { ScanResult, ScanType } from './types';
import { INITIAL_RECENT_SCANS } from './data/threats';
import { ThemeProvider } from './context/ThemeContext';

export function AppContent() {
  const [currentTab, setCurrentTab] = useState<
    'home' | 'scan' | 'learn' | 'history' | 'result'
  >('home');
  const [activeScanType, setActiveScanType] = useState<ScanType>('message');
  const [selectedResult, setSelectedResult] = useState<ScanResult | null>(null);

  // Scans history with localStorage persistence
  const [scans, setScans] = useState<ScanResult[]>(() => {
    try {
      const saved = localStorage.getItem('trustlens_scans');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load local scans:', e);
    }
    return INITIAL_RECENT_SCANS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('trustlens_scans', JSON.stringify(scans));
    } catch (e) {
      console.error('Failed to save local scans:', e);
    }
  }, [scans]);

  // Modal States
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // Navigation handlers
  const handleStartScan = (type: ScanType = 'message') => {
    setActiveScanType(type);
    setCurrentTab('scan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysisComplete = (result: ScanResult) => {
    setSelectedResult(result);
    setScans((prev) => [result, ...prev.filter((s) => s.id !== result.id)]);
    setCurrentTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPastScan = (scan: ScanResult) => {
    setSelectedResult(scan);
    setCurrentTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteScan = (id: string) => {
    setScans((prev) => prev.filter((s) => s.id !== id));
  };

  const handleClearHistory = () => {
    setScans([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9ff] dark:bg-[#070b14] text-[#111c2d] dark:text-slate-100 transition-colors duration-200">
      {/* Fixed Navigation Header */}
      <Header
        currentTab={
          currentTab === 'result' ? 'scan' : (currentTab as 'home' | 'scan' | 'learn' | 'history')
        }
        onNavigate={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-grow pt-16">
        {currentTab === 'home' && (
          <HomeView
            onStartScan={handleStartScan}
            onNavigateToLearn={() => {
              setCurrentTab('learn');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToHistory={() => {
              setCurrentTab('history');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectScan={handleSelectPastScan}
            recentScans={scans}
          />
        )}

        {currentTab === 'scan' && (
          <ScanView
            initialType={activeScanType}
            onAnalysisComplete={handleAnalysisComplete}
          />
        )}

        {currentTab === 'result' && selectedResult && (
          <AnalysisResultView
            result={selectedResult}
            onScanAnother={() => {
              setCurrentTab('scan');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToLearn={() => {
              setCurrentTab('learn');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {currentTab === 'learn' && (
          <LearnView
            onStartScan={() => handleStartScan('message')}
            scans={scans}
            onSelectScan={handleSelectPastScan}
          />
        )}

        {currentTab === 'history' && (
          <HistoryView
            scans={scans}
            onSelectScan={handleSelectPastScan}
            onClearHistory={handleClearHistory}
            onDeleteScan={handleDeleteScan}
            onStartNewScan={() => handleStartScan('message')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenSecurity={() => setIsSecurityOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
      />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        scans={scans}
        onSelectScan={handleSelectPastScan}
        onSelectModule={(_idx) => {
          setCurrentTab('learn');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateToScan={() => handleStartScan('message')}
      />

      {/* Profile & Security Modals */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
      <SecurityModal
        isOpen={isSecurityOpen}
        onClose={() => setIsSecurityOpen(false)}
      />
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

