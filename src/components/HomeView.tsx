import React, { useState } from 'react';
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
  Lightbulb,
  Sparkles,
  Copy,
  Check,
  Shuffle,
  ShieldCheck,
  Globe,
  Timer,
  QrCode,
  CreditCard,
  Building,
} from 'lucide-react';
import { ScanResult, ScanType, SecurityTip } from '../types';
import { SECURITY_TIPS } from '../data/threats';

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
  // Derive initial tip of the day using date algorithm (day of year)
  const getDayOfYearIndex = () => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dayOfYear % SECURITY_TIPS.length;
  };

  const [currentTipIndex, setCurrentTipIndex] = useState(getDayOfYearIndex);
  const [hasCopied, setHasCopied] = useState(false);

  const currentTip: SecurityTip = SECURITY_TIPS[currentTipIndex] || SECURITY_TIPS[0];

  const handleNextTip = () => {
    setCurrentTipIndex((prev) => (prev + 1) % SECURITY_TIPS.length);
  };

  const handleCopyTip = () => {
    const textToCopy = `🛡️ Security Tip: ${currentTip.title}\n\n${currentTip.tip}\n\nActionable Defense: ${currentTip.actionableStep}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    });
  };

  // Helper to render appropriate category icon
  const renderTipIcon = (iconName?: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#4b41e1]" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-[#4b41e1]" />;
      case 'Timer':
        return <Timer className="w-5 h-5 text-[#4b41e1]" />;
      case 'QrCode':
        return <QrCode className="w-5 h-5 text-[#4b41e1]" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5 text-[#4b41e1]" />;
      case 'Building':
        return <Building className="w-5 h-5 text-[#4b41e1]" />;
      case 'Lock':
        return <Lock className="w-5 h-5 text-[#4b41e1]" />;
      default:
        return <Lightbulb className="w-5 h-5 text-[#4b41e1]" />;
    }
  };
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full bg-[#FFFFFF] dark:bg-[#0c1220] flex flex-col items-center justify-center pt-16 pb-36 px-4 md:px-10 overflow-hidden transition-colors duration-200">
        {/* Abstract Ambient Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40 dark:opacity-20 flex justify-center items-center">
          <div className="absolute w-[600px] h-[600px] bg-[#d6e3ff] dark:bg-[#1e293b] rounded-full blur-[110px] opacity-30 -top-20 -left-20" />
          <div className="absolute w-[500px] h-[500px] bg-[#e2dfff] dark:bg-[#312e81] rounded-full blur-[110px] opacity-30 top-40 -right-20" />
          <svg
            className="w-full h-full max-w-[1000px] absolute opacity-25 dark:opacity-10"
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
            <span className="text-xs font-semibold text-[#4b41e1] dark:text-[#a5b4fc] uppercase tracking-widest bg-[#e2dfff]/40 dark:bg-[#312e81]/40 border border-[#c3c0ff]/60 dark:border-[#4338ca]/60 px-4 py-1.5 rounded-full shadow-xs">
              Proactive Security
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-bold text-[#111c2d] dark:text-white leading-[1.15] tracking-tight">
              Before you trust it,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#000000] via-[#3323cc] to-[#4b41e1] dark:from-white dark:via-[#818cf8] dark:to-[#a5b4fc]">
                check it.
              </span>
            </h1>

            <p className="text-lg text-[#44474d] dark:text-slate-300 max-w-xl leading-relaxed opacity-90">
              Understand suspicious messages, screenshots and links before you
              act. TrustLens uses AI intelligence to protect you from fraud and
              manipulation.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onStartScan('message')}
                className="bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
              >
                Try a Scan
              </button>
              <button
                onClick={onNavigateToLearn}
                className="bg-[#FFFFFF] dark:bg-slate-800 text-[#000000] dark:text-white border border-[#c5c6cd] dark:border-slate-700 px-7 py-3.5 rounded-lg text-xs font-semibold uppercase tracking-wider hover:bg-[#e7eeff] dark:hover:bg-slate-700 transition-all cursor-pointer"
              >
                Learn More
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 text-sm text-[#44474d] dark:text-slate-400">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] dark:bg-slate-800 border-2 border-white dark:border-[#0c1220] flex items-center justify-center text-xs shadow-xs">
                  <Shield className="w-3.5 h-3.5 text-[#4b41e1] dark:text-[#818cf8]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] dark:bg-slate-800 border-2 border-white dark:border-[#0c1220] flex items-center justify-center text-xs shadow-xs">
                  <Lock className="w-3.5 h-3.5 text-[#4b41e1] dark:text-[#818cf8]" />
                </div>
                <div className="w-8 h-8 rounded-full bg-[#dee8ff] dark:bg-slate-800 border-2 border-white dark:border-[#0c1220] flex items-center justify-center text-xs shadow-xs">
                  <Eye className="w-3.5 h-3.5 text-[#4b41e1] dark:text-[#818cf8]" />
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
            <div className="relative w-[340px] md:w-[420px] bg-white/90 dark:bg-[#151c2c]/90 backdrop-blur-xl border border-[#c5c6cd]/60 dark:border-slate-700/60 rounded-2xl shadow-2xl p-6 animate-float z-20">
              {/* Scan Header */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#c5c6cd]/30 dark:border-slate-700/50">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-pulse" />
                  <span className="text-[11px] font-bold text-[#44474d] dark:text-slate-400 uppercase tracking-wider">
                    Analysis in Progress
                  </span>
                </div>
                <ScanLine className="w-4 h-4 text-[#000000] dark:text-white" />
              </div>

              {/* Simulated Message Content */}
              <div className="space-y-3 relative overflow-hidden rounded-lg p-4 bg-[#f9f9ff] dark:bg-[#0c1220] border border-[#c5c6cd]/30 dark:border-slate-700/40">
                {/* Laser Scanning Beam */}
                <div className="absolute left-0 right-0 h-0.5 bg-[#4b41e1] dark:bg-[#818cf8] shadow-[0_0_10px_rgba(75,65,225,0.9)] z-30 animate-scan pointer-events-none" />

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#e7eeff] dark:bg-slate-800 flex items-center justify-center text-[#44474d] dark:text-slate-300">
                    <User className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-semibold text-[#111c2d] dark:text-white">
                      Unknown Sender
                    </span>
                    <span className="text-[10px] text-[#44474d] dark:text-slate-400">
                      +1 (555) 019-2834
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#111c2d] dark:text-slate-200 leading-relaxed relative">
                  URGENT: Your USPS package could not be delivered due to an
                  unpaid customs fee of{' '}
                  <span className="animate-highlight font-semibold px-1 rounded inline-block text-[#EF4444]">
                    $2.99
                  </span>
                  .
                  <br />
                  <br />
                  Please resolve immediately to avoid return to sender:{' '}
                  <span className="animate-highlight text-[#4b41e1] dark:text-[#818cf8] font-semibold px-1 rounded inline-block truncate w-full">
                    usps-tracking-portal-online.com/fee
                  </span>
                </p>
              </div>

              {/* AI Insights Floating Callout */}
              <div className="absolute -right-4 -bottom-6 bg-white/95 dark:bg-[#1a2336]/95 backdrop-blur-md border border-[#ffdad6] dark:border-red-900/50 p-3.5 rounded-xl shadow-xl w-[230px] animate-float-delayed z-30">
                <div className="flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-[#ffdad6] dark:bg-red-950/70 text-[#EF4444] flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#EF4444] uppercase mb-0.5 tracking-wider">
                      Phishing Detected
                    </p>
                    <p className="text-[10px] text-[#44474d] dark:text-slate-300 leading-tight">
                      Link routes to a known fraudulent domain attempting
                      credential theft.
                    </p>
                  </div>
                </div>
              </div>

              {/* Safe Element Overlay (floating back) */}
              <div
                className="absolute -left-6 top-10 bg-white/95 dark:bg-[#1a2336]/95 backdrop-blur-md border border-[#c5c6cd]/80 dark:border-slate-700 p-2.5 rounded-xl shadow-lg flex items-center gap-2 animate-float z-10"
                style={{ animationDelay: '1.5s' }}
              >
                <div className="w-5 h-5 rounded-full bg-[#e7eeff] dark:bg-slate-800 flex items-center justify-center">
                  <Link2 className="w-3 h-3 text-[#44474d] dark:text-slate-300" />
                </div>
                <span className="text-[11px] font-semibold text-[#111c2d] dark:text-slate-100">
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
            className="group flex flex-col bg-white dark:bg-[#111928] p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent dark:border-slate-800 hover:border-[#b9c7e4]/60 dark:hover:border-slate-700 cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#d6e3ff] dark:group-hover:bg-slate-700 transition-colors shadow-xs">
              <ImageIcon className="w-6 h-6 text-[#111c2d] dark:text-slate-200" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] dark:text-white mb-2">
              Scan a Screenshot
            </h3>
            <p className="text-sm text-[#44474d] dark:text-slate-400 mb-6 flex-grow leading-relaxed">
              Upload images of texts, emails, or websites for AI analysis.
            </p>
            <div className="mt-auto flex items-center text-[#000000] dark:text-white text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] dark:group-hover:text-[#818cf8] transition-colors">
              Upload Image{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 2: Paste Message */}
          <button
            onClick={() => onStartScan('message')}
            className="group flex flex-col bg-white dark:bg-[#111928] p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent dark:border-slate-800 hover:border-[#c3c0ff]/60 dark:hover:border-slate-700 cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#e2dfff] dark:group-hover:bg-slate-700 transition-colors shadow-xs">
              <MessageSquare className="w-6 h-6 text-[#111c2d] dark:text-slate-200" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] dark:text-white mb-2">
              Paste a Message
            </h3>
            <p className="text-sm text-[#44474d] dark:text-slate-400 mb-6 flex-grow leading-relaxed">
              Analyze raw text from SMS, social media, or emails.
            </p>
            <div className="mt-auto flex items-center text-[#000000] dark:text-white text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] dark:group-hover:text-[#818cf8] transition-colors">
              Analyze Text{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>

          {/* Card 3: Check Link */}
          <button
            onClick={() => onStartScan('link')}
            className="group flex flex-col bg-white dark:bg-[#111928] p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 text-left border border-transparent dark:border-slate-800 hover:border-[#e0e3e5] dark:hover:border-slate-700 cursor-pointer"
          >
            <div className="w-14 h-14 bg-[#e7eeff] dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#e0e3e5] dark:group-hover:bg-slate-700 transition-colors shadow-xs">
              <Link2 className="w-6 h-6 text-[#111c2d] dark:text-slate-200" />
            </div>
            <h3 className="text-xl font-semibold text-[#111c2d] dark:text-white mb-2">
              Check a Link
            </h3>
            <p className="text-sm text-[#44474d] dark:text-slate-400 mb-6 flex-grow leading-relaxed">
              Verify URLs for phishing, malware, or deceptive routing.
            </p>
            <div className="mt-auto flex items-center text-[#000000] dark:text-white text-xs font-bold uppercase tracking-wider group-hover:text-[#4b41e1] dark:group-hover:text-[#818cf8] transition-colors">
              Verify URL{' '}
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>

      {/* Security Tip of the Day Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-10 w-full pb-14">
        <div className="bg-white dark:bg-[#111928] rounded-3xl p-6 md:p-8 border border-[#c5c6cd] dark:border-slate-800 shadow-xs relative overflow-hidden transition-colors">
          {/* Subtle top accent highlight */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4b41e1] via-[#818cf8] to-[#c3c0ff]" />

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-5 border-b border-[#c5c6cd]/50 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#dee8ff] dark:bg-slate-800 flex items-center justify-center shadow-2xs">
                {renderTipIcon(currentTip.iconName)}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#4b41e1] dark:text-[#818cf8] bg-[#e2dfff]/40 dark:bg-indigo-950/50 border border-[#c3c0ff]/60 dark:border-indigo-800/60 px-2.5 py-0.5 rounded-full">
                    Security Tip of the Day
                  </span>
                  <span className="text-xs text-[#44474d] dark:text-slate-400 font-medium">
                    {new Date().toLocaleDateString(undefined, {
                      weekday: 'long',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-[#111c2d] dark:text-white mt-1">
                  {currentTip.title}
                </h3>
              </div>
            </div>

            {/* Tip Controls (Shuffle & Copy) */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyTip}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#44474d] dark:text-slate-300 hover:text-[#111c2d] dark:hover:text-white bg-[#f0f3ff] dark:bg-slate-800 hover:bg-[#dee8ff] dark:hover:bg-slate-700 transition-colors border border-[#c5c6cd]/60 dark:border-slate-700 cursor-pointer"
                title="Copy tip to clipboard"
              >
                {hasCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#10B981]" />
                    <span className="text-[#10B981] font-bold">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Tip</span>
                  </>
                )}
              </button>

              <button
                onClick={handleNextTip}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#111c2d] dark:text-white bg-[#f0f3ff] dark:bg-slate-800 hover:bg-[#dee8ff] dark:hover:bg-slate-700 hover:text-[#4b41e1] dark:hover:text-[#818cf8] transition-colors border border-[#c5c6cd]/60 dark:border-slate-700 cursor-pointer"
                title="Fetch next cybersecurity tip"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Next Tip ({currentTipIndex + 1}/{SECURITY_TIPS.length})</span>
              </button>
            </div>
          </div>

          {/* Tip Body & Action Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md">
                  Category: {currentTip.category}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/80 px-2.5 py-0.5 rounded-md">
                  {currentTip.tag}
                </span>
              </div>
              <p className="text-sm md:text-base text-[#111c2d] dark:text-slate-200 leading-relaxed">
                {currentTip.tip}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#f9f9ff] dark:bg-[#0c1220] p-4 sm:p-5 rounded-2xl border border-[#c5c6cd] dark:border-slate-800">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-[#4b41e1] dark:text-[#818cf8]">
                <Shield className="w-4 h-4" />
                <span>Actionable Defense Step</span>
              </div>
              <p className="text-xs sm:text-sm text-[#44474d] dark:text-slate-300 leading-relaxed">
                {currentTip.actionableStep}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Scans Section */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-10 w-full pb-28">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-[#111c2d] dark:text-white tracking-tight">
            Recent Scans
          </h2>
          <button
            onClick={onNavigateToHistory}
            className="text-xs font-bold text-[#000000] dark:text-slate-200 hover:text-[#4b41e1] dark:hover:text-[#818cf8] transition-colors uppercase tracking-widest flex items-center gap-1 cursor-pointer"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-col gap-4">
          {recentScans.slice(0, 4).map((scan) => (
            <div
              key={scan.id}
              onClick={() => onSelectScan(scan)}
              className="flex items-center justify-between bg-white dark:bg-[#111928] p-5 md:p-6 rounded-xl shadow-xs hover:shadow-md transition-all group cursor-pointer border border-[#c5c6cd]/40 dark:border-slate-800 hover:border-[#4b41e1]/40 dark:hover:border-slate-700"
            >
              <div className="flex items-center gap-5 w-full md:w-auto min-w-0">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#ffdad6] dark:bg-red-950/60 text-[#EF4444]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fef3c7] dark:bg-amber-950/60 text-[#F59E0B]'
                      : 'bg-[#ecfdf5] dark:bg-emerald-950/60 text-[#10B981]'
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
                  <p className="text-base md:text-lg font-semibold text-[#111c2d] dark:text-white truncate">
                    {scan.title}
                  </p>
                  <p className="text-xs md:text-sm text-[#44474d] dark:text-slate-400 truncate max-w-xl">
                    "{scan.originalContent.slice(0, 75)}
                    {scan.originalContent.length > 75 ? '...' : ''}"
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-6 shrink-0">
                <span className="text-xs text-[#44474d] dark:text-slate-400">
                  {new Date(scan.analyzedAt).toLocaleDateString() ===
                  new Date().toLocaleDateString()
                    ? 'Today'
                    : new Date(scan.analyzedAt).toLocaleDateString()}
                </span>

                <span
                  className={`px-3 py-1 text-xs font-semibold rounded-full shadow-2xs flex items-center gap-1 ${
                    scan.riskLevel === 'high_risk'
                      ? 'bg-[#fef2f2] dark:bg-red-950/40 text-[#EF4444]'
                      : scan.riskLevel === 'caution'
                      ? 'bg-[#fffbeb] dark:bg-amber-950/40 text-[#F59E0B]'
                      : 'bg-[#ecfdf5] dark:bg-emerald-950/40 text-[#10B981]'
                  }`}
                >
                  {scan.riskLevel === 'high_risk'
                    ? 'High Risk'
                    : scan.riskLevel === 'caution'
                    ? 'Caution'
                    : 'Safe'}
                </span>

                <ChevronRight className="w-5 h-5 text-[#44474d] dark:text-slate-400 group-hover:text-[#000000] dark:group-hover:text-white transition-colors" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
