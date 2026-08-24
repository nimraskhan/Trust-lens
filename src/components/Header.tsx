import React from 'react';
import { Search } from 'lucide-react';

interface HeaderProps {
  currentTab: 'home' | 'scan' | 'learn' | 'history';
  onNavigate: (tab: 'home' | 'scan' | 'learn' | 'history') => void;
  onOpenSearch: () => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  onOpenSearch,
  onOpenProfile,
}) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/90 backdrop-blur-xl border-b border-[#c5c6cd]">
      <div className="h-16 max-w-[1280px] mx-auto px-4 md:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left focus:outline-none group"
        >
          <img
            alt="TrustLens Brand Logo"
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAUSx4lb0PQg2GO4PN2tNB_3IS50hvTyec4rjWZZQJMOVEpKCv4y8J0q5bWXpekXbxO6qCgMojxEYDiSRja5QFrBsO0zCjjwezGU8-QFRbcaLjmUsq5gucnORPEdiEudUsrJXzLioPvX2epHs2ZAKIEmbwZcHFGGJ78BrrQ6_pOshMYwXH_STldiSeETgILftY0qDn8itUztuozAAxacSQoNrD1FzNLLdiLY6DN70_0C6dGA9OR4QT"
          />
          <span className="text-xl font-semibold text-[#000000] tracking-tight">
            TrustLens
          </span>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onNavigate('home')}
            className={`text-base font-medium transition-colors ${
              currentTab === 'home'
                ? 'text-[#000000] font-semibold border-b-2 border-[#000000] pb-0.5'
                : 'text-[#44474d] hover:text-[#111c2d]'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('scan')}
            className={`text-base font-medium transition-colors ${
              currentTab === 'scan'
                ? 'text-[#000000] font-semibold border-b-2 border-[#000000] pb-0.5'
                : 'text-[#44474d] hover:text-[#111c2d]'
            }`}
          >
            Scan
          </button>
          <button
            onClick={() => onNavigate('learn')}
            className={`text-base font-medium transition-colors ${
              currentTab === 'learn'
                ? 'text-[#000000] font-semibold border-b-2 border-[#000000] pb-0.5'
                : 'text-[#44474d] hover:text-[#111c2d]'
            }`}
          >
            Learn
          </button>
          <button
            onClick={() => onNavigate('history')}
            className={`text-base font-medium transition-colors ${
              currentTab === 'history'
                ? 'text-[#000000] font-semibold border-b-2 border-[#000000] pb-0.5'
                : 'text-[#44474d] hover:text-[#111c2d]'
            }`}
          >
            Scan History
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#44474d] hover:text-[#111c2d] rounded-full hover:bg-[#e7eeff] transition-colors"
            title="Search scans and guides (Cmd+K)"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenProfile}
            className="focus:outline-none ring-2 ring-transparent hover:ring-[#4b41e1] rounded-full transition-all"
            title="Account & AI Status"
            aria-label="User Profile"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-[#c5c6cd]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBESB52bBGmqBNozlGPPQcdS1v7n01m3lSWHf2Bhcmbs4w3PzFWJVVAiZ7tFE4rOh3ixnKeP804CxzzdULP0faM1wiXhAQrXNUOfwaMKUipc0DmTL7FVjR18ePn6Eu3OgfJyuillLoXSBsef8IE_BPkxTkEwR3QLrS2b4l-SAnmbbTpaWMVdzg9MawaEX57i5jccgAdLZI2w1aLtBSvSuAUnSlXqj-s-W4joT7jnt3xjffWVPPz-GNh"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
