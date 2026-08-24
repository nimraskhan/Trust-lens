import React, { useState, useEffect } from 'react';
import { Search, X, ShieldAlert, BookOpen, History, ArrowRight } from 'lucide-react';
import { ScanResult } from '../types';
import { LEARNING_MODULES } from '../data/learningModules';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  scans: ScanResult[];
  onSelectScan: (scan: ScanResult) => void;
  onSelectModule: (moduleIndex: number) => void;
  onNavigateToScan: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  scans,
  onSelectScan,
  onSelectModule,
  onNavigateToScan,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // Toggle or open
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchingScans = q
    ? scans.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.originalContent.toLowerCase().includes(q) ||
          s.verdict.toLowerCase().includes(q)
      )
    : [];

  const matchingModules = q
    ? LEARNING_MODULES.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.subtitle.toLowerCase().includes(q) ||
          Object.values(m.flags).some((f) =>
            f.title.toLowerCase().includes(q) || f.desc.toLowerCase().includes(q)
          )
      )
    : LEARNING_MODULES.slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
      <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-2xl w-full shadow-2xl border border-[#c5c6cd] dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-[#c5c6cd] dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#44474d] dark:text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search scans, threats, tactics, or learning guides..."
            className="flex-grow text-base text-[#111c2d] dark:text-white placeholder:text-[#44474d]/60 dark:placeholder:text-slate-500 focus:outline-none bg-transparent"
          />
          <button
            onClick={onClose}
            className="p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white rounded-md hover:bg-[#f0f3ff] dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-6">
          {/* Quick Actions */}
          {!q && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 px-2 block mb-2">
                Quick Shortcuts
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onClose();
                    onNavigateToScan();
                  }}
                  className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] hover:bg-[#dee8ff] dark:hover:bg-slate-800 rounded-xl text-left text-xs font-semibold text-[#111c2d] dark:text-slate-200 flex items-center justify-between transition-colors border border-transparent dark:border-slate-800 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8]" /> New Live
                    Scan
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#44474d] dark:text-slate-400" />
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onSelectModule(1);
                  }}
                  className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] hover:bg-[#dee8ff] dark:hover:bg-slate-800 rounded-xl text-left text-xs font-semibold text-[#111c2d] dark:text-slate-200 flex items-center justify-between transition-colors border border-transparent dark:border-slate-800 cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8]" /> Deconstruct
                    PayPal Phish
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#44474d] dark:text-slate-400" />
                </button>
              </div>
            </div>
          )}

          {/* Past Scan Results */}
          {matchingScans.length > 0 && (
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 px-2 block mb-2">
                Past Scans ({matchingScans.length})
              </span>
              <div className="space-y-1.5">
                {matchingScans.map((scan) => (
                  <button
                    key={scan.id}
                    onClick={() => {
                      onClose();
                      onSelectScan(scan);
                    }}
                    className="w-full p-3 hover:bg-[#f0f3ff] dark:hover:bg-slate-800/60 rounded-xl text-left flex items-center justify-between transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <History className="w-4 h-4 text-[#44474d] dark:text-slate-400" />
                      <div>
                        <p className="text-xs font-bold text-[#111c2d] dark:text-white">
                          {scan.title}
                        </p>
                        <p className="text-[11px] text-[#44474d] dark:text-slate-400 truncate max-w-md">
                          {scan.originalContent}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold text-[#4b41e1] dark:text-[#818cf8] group-hover:underline">
                      View
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Learning Guides */}
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 px-2 block mb-2">
              Learning Modules
            </span>
            <div className="space-y-1.5">
              {matchingModules.map((module, idx) => (
                <button
                  key={module.id}
                  onClick={() => {
                    onClose();
                    onSelectModule(idx);
                  }}
                  className="w-full p-3 hover:bg-[#f0f3ff] dark:hover:bg-slate-800/60 rounded-xl text-left flex items-center justify-between transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8]" />
                    <div>
                      <p className="text-xs font-bold text-[#111c2d] dark:text-white">
                        Module {module.moduleNumber}: {module.title}
                      </p>
                      <p className="text-[11px] text-[#44474d] dark:text-slate-400 truncate max-w-md">
                        {module.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#4b41e1] dark:text-[#818cf8] group-hover:underline">
                    Study
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] border-t border-[#c5c6cd] dark:border-slate-800 flex items-center justify-between text-[11px] text-[#44474d] dark:text-slate-400">
          <span>Tip: Press ESC to close</span>
          <span>TrustLens Global Threat Search</span>
        </div>
      </div>
    </div>
  );
};
