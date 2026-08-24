import React from 'react';
import { Search, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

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
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="fixed top-0 w-full z-50 bg-[#f9f9ff]/90 dark:bg-[#0b101b]/90 backdrop-blur-xl border-b border-[#c5c6cd] dark:border-[#1e293b] transition-colors duration-200">
      <div className="h-16 max-w-[1280px] mx-auto px-4 md:px-10 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left focus:outline-none group cursor-pointer"
        >
          <img
            alt="TrustLens Brand Logo"
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAUSx4lb0PQg2GO4PN2tNB_3IS50hvTyec4rjWZZQJMOVEpKCv4y8J0q5bWXpekXbxO6qCgMojxEYDiSRja5QFrBsO0zCjjwezGU8-QFRbcaLjmUsq5gucnORPEdiEudUsrJXzLioPvX2epHs2ZAKIEmbwZcHFGGJ78BrrQ6_pOshMYwXH_STldiSeETgILftY0qDn8itUztuozAAxacSQoNrD1FzNLLdiLY6DN70_0C6dGA9OR4QT"
          />
          <span className="text-xl font-semibold text-[#000000] dark:text-white tracking-tight">
            TrustLens
          </span>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onNavigate('home')}
            className={`text-base font-medium transition-colors cursor-pointer ${
              currentTab === 'home'
                ? 'text-[#000000] dark:text-white font-semibold border-b-2 border-[#000000] dark:border-white pb-0.5'
                : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => onNavigate('scan')}
            className={`text-base font-medium transition-colors cursor-pointer ${
              currentTab === 'scan'
                ? 'text-[#000000] dark:text-white font-semibold border-b-2 border-[#000000] dark:border-white pb-0.5'
                : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
            }`}
          >
            Scan
          </button>
          <button
            onClick={() => onNavigate('learn')}
            className={`text-base font-medium transition-colors cursor-pointer ${
              currentTab === 'learn'
                ? 'text-[#000000] dark:text-white font-semibold border-b-2 border-[#000000] dark:border-white pb-0.5'
                : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
            }`}
          >
            Learn
          </button>
          <button
            onClick={() => onNavigate('history')}
            className={`text-base font-medium transition-colors cursor-pointer ${
              currentTab === 'history'
                ? 'text-[#000000] dark:text-white font-semibold border-b-2 border-[#000000] dark:border-white pb-0.5'
                : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
            }`}
          >
            Scan History
          </button>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 text-[#44474d] dark:text-slate-300 hover:text-[#111c2d] dark:hover:text-white rounded-full hover:bg-[#e7eeff] dark:hover:bg-slate-800 transition-all cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>

          <button
            onClick={onOpenSearch}
            className="p-2 text-[#44474d] dark:text-slate-300 hover:text-[#111c2d] dark:hover:text-white rounded-full hover:bg-[#e7eeff] dark:hover:bg-slate-800 transition-colors cursor-pointer"
            title="Search scans and guides (Cmd+K)"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={onOpenProfile}
            className="focus:outline-none ring-2 ring-transparent hover:ring-[#4b41e1] rounded-full transition-all cursor-pointer"
            title="Account & AI Status"
            aria-label="User Profile"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-[#c5c6cd] dark:border-slate-700"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBESB52bBGmqBNozlGPPQcdS1v7n01m3lSWHf2Bhcmbs4w3PzFWJVVAiZ7tFE4rOh3ixnKeP804CxzzdULP0faM1wiXhAQrXNUOfwaMKUipc0DmTL7FVjR18ePn6Eu3OgfJyuillLoXSBsef8IE_BPkxTkEwR3QLrS2b4l-SAnmbbTpaWMVdzg9MawaEX57i5jccgAdLZI2w1aLtBSvSuAUnSlXqj-s-W4joT7jnt3xjffWVPPz-GNh"
            />
          </button>
        </div>
      </div>
    </header>
  );
};

