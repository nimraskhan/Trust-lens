import React, { useState } from 'react';
import {
  History,
  Trash2,
  Download,
  Search,
  AlertTriangle,
  Info,
  CheckCircle2,
  ChevronRight,
  MessageSquare,
  Link2,
  Image as ImageIcon,
  Plus,
} from 'lucide-react';
import { ScanResult, RiskLevel } from '../types';

interface HistoryViewProps {
  scans: ScanResult[];
  onSelectScan: (scan: ScanResult) => void;
  onClearHistory: () => void;
  onDeleteScan: (id: string) => void;
  onStartNewScan: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  scans,
  onSelectScan,
  onClearHistory,
  onDeleteScan,
  onStartNewScan,
}) => {
  const [filterRisk, setFilterRisk] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredScans = scans.filter((scan) => {
    if (filterRisk !== 'all' && scan.riskLevel !== filterRisk) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        scan.title.toLowerCase().includes(q) ||
        scan.originalContent.toLowerCase().includes(q) ||
        scan.verdict.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleExportJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(scans, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `trustlens_scans_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="flex flex-col w-full max-w-[1280px] mx-auto px-4 md:px-10 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#c5c6cd]">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[#dee8ff] flex items-center justify-center text-[#111c2d]">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-[#111c2d] tracking-tight">
              Scan History
            </h1>
            <p className="text-sm text-[#44474d] mt-0.5">
              Review and audit all threat analyses performed in your session
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportJson}
            disabled={scans.length === 0}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#44474d] hover:text-[#111c2d] bg-white px-4 py-2.5 rounded-xl border border-[#c5c6cd] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-4 h-4" /> Export Report
          </button>
          <button
            onClick={onClearHistory}
            disabled={scans.length === 0}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#EF4444] hover:bg-[#ffdad6]/40 bg-white px-4 py-2.5 rounded-xl border border-[#c5c6cd] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
          <button
            onClick={onStartNewScan}
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-[#000000] hover:bg-[#000000]/85 px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" /> New Scan
          </button>
        </div>
      </div>

      {/* Filters & Search Toolbar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        {/* Risk Level Segmented Filter */}
        <div className="flex items-center bg-[#f0f3ff] p-1 rounded-xl w-full sm:w-auto">
          {['all', 'high_risk', 'caution', 'safe'].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                filterRisk === risk
                  ? 'bg-white text-[#111c2d] shadow-2xs'
                  : 'text-[#44474d] hover:text-[#111c2d]'
              }`}
            >
              {risk === 'all'
                ? `All (${scans.length})`
                : risk === 'high_risk'
                ? `High Risk (${scans.filter((s) => s.riskLevel === 'high_risk').length})`
                : risk === 'caution'
                ? `Caution (${scans.filter((s) => s.riskLevel === 'caution').length})`
                : `Safe (${scans.filter((s) => s.riskLevel === 'safe').length})`}
            </button>
          ))}
        </div>

        {/* Search Field */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[#44474d] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search past scans..."
            className="w-full bg-white pl-10 pr-4 py-2 text-xs text-[#111c2d] rounded-xl border border-[#c5c6cd] focus:outline-none focus:border-[#4b41e1]"
          />
        </div>
      </div>

      {/* Scans List */}
      {filteredScans.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-[#c5c6cd] my-8">
          <div className="w-16 h-16 rounded-full bg-[#f0f3ff] flex items-center justify-center mx-auto mb-4 text-[#44474d]">
            <History className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-[#111c2d] mb-1">
            No scan records found
          </h3>
          <p className="text-xs text-[#44474d] max-w-sm mx-auto mb-6">
            {searchQuery || filterRisk !== 'all'
              ? 'Try clearing your active search filter or category.'
              : 'Scan suspicious messages, links, or screenshots to inspect threats.'}
          </p>
          <button
            onClick={onStartNewScan}
            className="bg-[#000000] text-white px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 transition-colors cursor-pointer"
          >
            Start a Scan
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredScans.map((scan) => (
            <div
              key={scan.id}
              className="bg-white p-5 md:p-6 rounded-2xl border border-[#c5c6cd] hover:border-[#4b41e1] shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
            >
              <div
                onClick={() => onSelectScan(scan)}
                className="flex items-center gap-4 flex-grow min-w-0 cursor-pointer"
              >
                {/* Risk Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#ffdad6] text-[#EF4444]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fef3c7] text-[#F59E0B]'
                      : 'bg-[#ecfdf5] text-[#10B981]'
                  }`}
                >
                  {scan.riskLevel === 'high_risk' ? (
                    <AlertTriangle className="w-6 h-6" />
                  ) : scan.riskLevel === 'caution' ? (
                    <Info className="w-6 h-6" />
                  ) : (
                    <CheckCircle2 className="w-6 h-6" />
                  )}
                </div>

                {/* Scan Info */}
                <div className="min-w-0 flex-grow pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base font-bold text-[#111c2d] truncate">
                      {scan.title}
                    </span>
                    <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 bg-[#f0f3ff] text-[#44474d] rounded">
                      {scan.type}
                    </span>
                  </div>

                  <p className="text-xs text-[#44474d] truncate max-w-2xl font-mono">
                    "{scan.originalContent.slice(0, 100)}
                    {scan.originalContent.length > 100 ? '...' : ''}"
                  </p>
                </div>
              </div>

              {/* Right Side Metadata & Actions */}
              <div className="flex items-center justify-between md:justify-end gap-5 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-[#c5c6cd]">
                <div className="flex flex-col text-left md:text-right">
                  <span className="text-xs font-bold text-[#111c2d]">
                    Score: {scan.riskScore}/100
                  </span>
                  <span className="text-[10px] text-[#44474d]">
                    {new Date(scan.analyzedAt).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                <span
                  className={`px-3 py-1 text-xs font-bold rounded-full border ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#fef2f2] text-[#EF4444] border-[#fecaca]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fffbeb] text-[#F59E0B] border-[#fde68a]'
                      : 'bg-[#ecfdf5] text-[#10B981] border-[#a7f3d0]'
                  }`}
                >
                  {scan.verdict}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onDeleteScan(scan.id)}
                    className="p-2 text-[#44474d] hover:text-[#EF4444] rounded-lg hover:bg-[#ffdad6]/30 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onSelectScan(scan)}
                    className="p-2 text-[#44474d] hover:text-[#111c2d] rounded-lg hover:bg-[#f0f3ff] transition-colors"
                    title="View report"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
