import React from 'react';
import {
  Image as ImageIcon,
  MessageSquare,
  Link2,
  ArrowRight,
  ChevronRight,
  Shield,
  Lock,
  Eye,
  AlertTriangle,
  Info,
  CheckCircle2,
  ScanLine,
  User,
} from 'lucide-react';
import { ScanResult, ScanType } from '../types';

interface HomeViewProps {
  onStartScan: (tab?: ScanType) => void;
  onNavigateToLearn: () => void;
  onNavigateToHistory: () => void;
  onSelectScan: (scan: ScanResult) => void;
  recentScans: ScanResult[];
}

export const HomeView: React.FC<HomeViewProps> = ({
  onStartScan,
  onNavigateToLearn,
  onNavigateToHistory,
  onSelectScan,
  recentScans,
}) => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-[#FFFFFF] flex flex-col items-center justify-center pt-16 pb-36 px-4 md:px-10 overflow-hidden">
        {/* Abstract Ambient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 flex justify-center items-center">
          <div className="absolute w-[600px] h-[600px] bg-[#d6e3ff] rounded-full blur-[110px] opacity-30 -top-20 -left-20" />
          <div className="absolute w-[500px] h-[500px] bg-[#e2dfff] rounded-full blur-[110px] opacity-30 top-40 -right-20" />
          <svg
            className="w-full h-full max-w-[1000px] absolute opacity-25"
            fill="none"
            viewBox="0 0 1000 800"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              className="text-[#b9c7e4]"
              cx="500"
              cy="400"
              r="300"
              stroke="currentColor"
              strokeDasharray="4 12"
              strokeWidth="1"
            />
            <circle
              className="text-[#c3c0ff]"
              cx="500"
              cy="400"
              r="450"
              stroke="currentColor"
              strokeDasharray="2 16"
              strokeWidth="1"
            />
          </svg>
        </div>

        <div className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="flex flex-col items-start text-left gap-6 lg:pr-12">
            <span className="text-xs font-semibold text-[#4b41e1] uppercase tracking-widest bg-[#e2dfff]/40 border border-[#c3c0ff]/60 px-4 py-1.5 rounded-full shadow-xs">
              Proactive Security
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-bold text-[#111c2d] leading-[1.15] tracking-tight">
              Before you trust it,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#000000] via-[#3323cc] to-[#4b41e1]">
                check it.
              </span>
            </h1>

            <p className="text-lg text-[#44474d] max-w-xl leading-relaxed opacity-90">
              Understand suspicious messages, screenshots and links before you
              act. TrustLens uses AI intelligence to protect you from fraud and
              manipulation.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onStartScan('message')}
                className="bg-[#000000] text-white px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#000000]/85 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                Try a Scan
              </button>
              <button
                onClick={onNavigateToLearn}
                className="bg-[#FFFFFF] text-[#000000] border border-[#c5c6cd] px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#e7eeff] transition-all cursor-pointer"
              >
                Learn More
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 text-sm text-[#44474d]">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] border-2 border-white flex items-center justify-center text-xs shadow-xs">
                  <Shield className="w-3.5 h-3.5 text-[#4b41e1]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] border-2 border-white flex items-center justify-center text-xs shadow-xs">
                  <Lock className="w-3.5 h-3.5 text-[#4b41e1]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] border-2 border-white flex items-center justify-center text-xs shadow-xs">
                  <Eye className="w-3.5 h-3.5 text-[#4b41e1]" />
                </div>
              </div>
              <span className="font-medium text-xs sm:text-sm">
                Trusted by thousands daily
              </span>
            </div>
          </div>

          {/* Interactive Glassmorphic Live Simulation Visual */}
          <div className="relative w-full h-[450px] flex items-center justify-center lg:justify-end">
            {/* Floating Scan Box */}
            <div className="relative w-[340px] md:w-[420px] bg-white/90 backdrop-blur-xl border border-[#c5c6cd]/60 rounded-2xl shadow-2xl p-6 animate-float z-20">
              {/* Scan Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#c5c6cd]/30">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-pulse" />
                  <span className="text-[11px] font-bold text-[#44474d] uppercase tracking-wider">
                    Analysis in Progress
                  </span>
                </div>
                <ScanLine className="w-4 h-4 text-[#000000]" />
              </div>

              {/* Simulated Message Content */}
              <div className="space-y-3 relative overflow-hidden rounded-lg p-4 bg-[#f9f9ff] border border-[#c5c6cd]/30">
                {/* Laser Scanning Beam */}
                <div className="absolute left-0 right-0 h-0.5 bg-[#4b41e1] shadow-[0_0_10px_rgba(75,65,225,0.9)] z-30 animate-scan pointer-events-none" />

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#e7eeff] flex items-center justify-center text-[#44474d]">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#111c2d]">
                      Unknown Sender
                    </span>
                    <span className="text-[10px] text-[#44474d]">
                      +1 (555) 019-2834
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#111c2d] leading-relaxed relative">
                  URGENT: Your USPS package could not be delivered due to an
                  unpaid customs fee of{' '}
                  <span className="animate-highlight font-semibold px-1 rounded inline-block text-[#EF4444]">
                    $2.99
                  </span>
                  .
                  <br />
                  <br />
                  Please resolve immediately to avoid return to sender:{' '}
                  <span className="animate-highlight text-[#4b41e1] font-semibold px-1 rounded inline-block truncate w-full">
                    usps-tracking-portal-online.com/fee
                  </span>
                </p>
              </div>

              {/* AI Insights Floating Callout */}
              <div className="absolute -right-4 -bottom-6 bg-white/95 backdrop-blur-md border border-[#ffdad6] p-3.5 rounded-xl shadow-xl w-[230px] animate-float-delayed z-30">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#ffdad6] text-[#EF4444] flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#EF4444] uppercase mb-0.5 tracking-wider">
                      Phishing Detected
                    </p>
                    <p className="text-[10px] text-[#44474d] leading-tight">
                      Link routes to a known fraudulent domain attempting
                      credential theft.
                    </p>
                  </div>
                </div>
              </div>

              {/* Safe Element Overlay (floating back) */}
              <div
                className="absolute -left-6 top-10 bg-white/95 backdrop-blur-md border border-[#c5c6cd]/80 p-2.5 rounded-xl shadow-lg flex items-center gap-2 animate-float z-10"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="w-5 h-5 rounded-full bg-[#e7eeff] flex items-center justify-center">
                  <Link2 className="w-3 h-3 text-[#44474d]" />
                </div>
                <span className="text-[11px] font-semibold text-[#111c2d]">
                  URL Analysis
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Actions Cards (Overlapping Hero) */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-10 w-full -mt-20 relative z-20 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Scan Screenshot */}
          <button
            onClick={() => onStartScan('screenshot')}
            className="group flex flex-col bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent hover:border-[#b9c7e4]/60 cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#d6e3ff] transition-colors shadow-xs">
              <ImageIcon className="w-6 h-6 text-[#111c2d]" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] mb-2">
              Scan a Screenshot
            </h3>
            <p className="text-sm text-[#44474d] mb-6 flex-grow leading-relaxed">
              Upload images of texts, emails, or websites for AI analysis.
            </p>
            <div className="mt-auto flex items-center text-[#000000] text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] transition-colors">
              Upload Image{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 2: Paste Message */}
          <button
            onClick={() => onStartScan('message')}
            className="group flex flex-col bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent hover:border-[#c3c0ff]/60 cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#e2dfff] transition-colors shadow-xs">
              <MessageSquare className="w-6 h-6 text-[#111c2d]" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] mb-2">
              Paste a Message
            </h3>
            <p className="text-sm text-[#44474d] mb-6 flex-grow leading-relaxed">
              Analyze raw text from SMS, social media, or emails.
            </p>
            <div className="mt-auto flex items-center text-[#000000] text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] transition-colors">
              Analyze Text{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 3: Check Link */}
          <button
            onClick={() => onStartScan('link')}
            className="group flex flex-col bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent hover:border-[#e0e3e5] cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#e0e3e5] transition-colors shadow-xs">
              <Link2 className="w-6 h-6 text-[#111c2d]" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] mb-2">
              Check a Link
            </h3>
            <p className="text-sm text-[#44474d] mb-6 flex-grow leading-relaxed">
              Verify URLs for phishing, malware, or deceptive routing.
            </p>
            <div className="mt-auto flex items-center text-[#000000] text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] transition-colors">
              Verify URL{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>

      {/* Recent Scans Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-10 w-full pb-28">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#111c2d] tracking-tight">
            Recent Scans
          </h2>
          <button
            onClick={onNavigateToHistory}
            className="text-xs font-bold text-[#000000] hover:text-[#4b41e1] transition-colors uppercase tracking-widest flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {recentScans.slice(0, 4).map((scan) => (
            <div
              key={scan.id}
              onClick={() => onSelectScan(scan)}
              className="flex items-center justify-between bg-white p-5 md:p-6 rounded-xl shadow-xs hover:shadow-md transition-all group cursor-pointer border border-[#c5c6cd]/40 hover:border-[#4b41e1]/40"
            >
              <div className="flex items-center gap-5 w-full md:w-auto min-w-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#ffdad6] text-[#EF4444]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fef3c7] text-[#F59E0B]'
                      : 'bg-[#ecfdf5] text-[#10B981]'
                  }`}
                >
                  {scan.riskLevel === 'high_risk' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : scan.riskLevel === 'caution' ? (
                    <Info className="w-5 h-5" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5" />
                  )}
                </div>

                <div className="min-w-0 pr-4">
                  <p className="text-base md:text-lg font-semibold text-[#111c2d] truncate">
                    {scan.title}
                  </p>
                  <p className="text-xs md:text-sm text-[#44474d] truncate max-w-xl">
                    "{scan.originalContent.slice(0, 75)}
                    {scan.originalContent.length > 75 ? '...' : ''}"
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-6 shrink-0">
                <span className="text-xs text-[#44474d]">
                  {new Date(scan.analyzedAt).toLocaleDateString() ===
                  new Date().toLocaleDateString()
                    ? 'Today'
                    : new Date(scan.analyzedAt).toLocaleDateString()}
                </span>

                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full shadow-2xs flex items-center gap-1 ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#fef2f2] text-[#EF4444]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fffbeb] text-[#F59E0B]'
                      : 'bg-[#ecfdf5] text-[#10B981]'
                  }`}
                >
                  {scan.riskLevel === 'high_risk'
                    ? 'High Risk'
                    : scan.riskLevel === 'caution'
                    ? 'Caution'
                    : 'Safe'}
                </span>

                <ChevronRight className="w-5 h-5 text-[#44474d] group-hover:text-[#000000] transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
