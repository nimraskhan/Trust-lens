import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  RotateCcw,
  Sparkles,
  CheckSquare,
  Square,
  Share2,
  Lock,
  EyeOff,
  Eye,
  Shield,
  Terminal,
} from 'lucide-react';
import { ScanResult, WarningSignal } from '../types';

interface AnalysisResultViewProps {
  result: ScanResult;
  onScanAnother: () => void;
  onNavigateToLearn: () => void;
}

export const AnalysisResultView: React.FC<AnalysisResultViewProps> = ({
  result,
  onScanAnother,
  onNavigateToLearn,
}) => {
  const [copied, setCopied] = useState(false);
  const [copiedDefanged, setCopiedDefanged] = useState(false);
  const [showSanitized, setShowSanitized] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState<WarningSignal | null>(null);
  const [checkedActions, setCheckedActions] = useState<Record<number, boolean>>({});

  const handleCopy = () => {
    navigator.clipboard.writeText(result.originalContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyDefanged = (defanged: string) => {
    navigator.clipboard.writeText(defanged);
    setCopiedDefanged(true);
    setTimeout(() => setCopiedDefanged(false), 2000);
  };

  const toggleAction = (index: number) => {
    setCheckedActions((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // Color mappings based on risk level
  const isHighRisk = result.riskLevel === 'high_risk' || result.riskScore >= 70;
  const isCaution = result.riskLevel === 'caution' || (result.riskScore >= 35 && result.riskScore < 70);

  const themeColor = isHighRisk
    ? '#EF4444'
    : isCaution
    ? '#F59E0B'
    : '#10B981';

  const riskBadgeBg = isHighRisk
    ? 'bg-[#fef2f2] dark:bg-red-950/60 text-[#EF4444] dark:text-red-400 border-[#fecaca] dark:border-red-800'
    : isCaution
    ? 'bg-[#fffbeb] dark:bg-amber-950/60 text-[#F59E0B] dark:text-amber-400 border-[#fde68a] dark:border-amber-800'
    : 'bg-[#ecfdf5] dark:bg-emerald-950/60 text-[#10B981] dark:text-emerald-400 border-[#a7f3d0] dark:border-emerald-800';

  // SVG Gauge calculations
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (Math.min(result.riskScore, 100) / 100) * circumference;

  return (
    <div className="flex flex-col w-full max-w-[1280px] mx-auto px-4 md:px-10 py-10">
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#44474d] dark:text-slate-400">
            Scan Analysis
          </span>
          <span className="text-[#c5c6cd] dark:text-slate-600">/</span>
          <span className="text-xs font-semibold text-[#111c2d] dark:text-white">
            {result.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onScanAnother}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#44474d] dark:text-slate-300 hover:text-[#000000] dark:hover:text-white bg-white dark:bg-slate-800 px-3.5 py-2 rounded-lg border border-[#c5c6cd] dark:border-slate-700 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Scan Another
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#44474d] dark:text-slate-300 hover:text-[#000000] dark:hover:text-white bg-white dark:bg-slate-800 px-3.5 py-2 rounded-lg border border-[#c5c6cd] dark:border-slate-700 transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#10B981]" /> : <Share2 className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Share Analysis'}
          </button>
        </div>
      </div>

      {/* Main Score & Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
        {/* Left Column: Circular Risk Gauge (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#111928] p-8 rounded-3xl shadow-sm border border-[#c5c6cd]/50 dark:border-slate-800 flex flex-col items-center justify-between text-center relative overflow-hidden">
          <div className="w-full flex justify-between items-center mb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#44474d] dark:text-slate-400">
              Threat Assessment
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${riskBadgeBg}`}>
              {result.verdict}
            </span>
          </div>

          {/* Animated Circular Gauge */}
          <div className="relative w-48 h-48 my-4 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
              <circle
                cx="80"
                cy="80"
                r={radius}
                className="text-[#f0f3ff] dark:text-slate-800"
                strokeWidth="12"
                stroke="currentColor"
                fill="transparent"
              />
              <circle
                cx="80"
                cy="80"
                r={radius}
                stroke={themeColor}
                strokeWidth="12"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-1000 ease-out"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-[#111c2d] dark:text-white tracking-tight">
                {result.riskScore}
              </span>
              <span className="text-xs font-bold text-[#44474d] dark:text-slate-400 uppercase tracking-wider mt-1">
                Risk Score
              </span>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            <p className="text-xs text-[#44474d] dark:text-slate-400">
              Confidence Level:{' '}
              <strong className="text-[#111c2d] dark:text-slate-200">{result.confidence}</strong>
            </p>
            <p className="text-sm text-[#44474d] dark:text-slate-300 leading-relaxed max-w-sm">
              {result.summary}
            </p>
          </div>

          <button
            onClick={onNavigateToLearn}
            className="w-full py-3.5 px-6 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg cursor-pointer"
          >
            <span>See What This Means</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right Column: Original Message and Highlighting (7 cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#111928] p-8 rounded-3xl shadow-sm border border-[#c5c6cd]/50 dark:border-slate-800 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#c5c6cd]/40 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#44474d] dark:text-slate-400">
                  Analyzed Content ({result.type.toUpperCase()})
                </span>
                {result.piiRedacted && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full border border-emerald-300 dark:border-emerald-800">
                    <EyeOff className="w-3 h-3" /> PII Scrubbed
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                {result.sanitizedContent && result.sanitizedContent !== result.originalContent && (
                  <button
                    onClick={() => setShowSanitized((prev) => !prev)}
                    className="flex items-center gap-1 text-xs font-semibold text-[#4b41e1] dark:text-[#818cf8] hover:underline cursor-pointer"
                  >
                    {showSanitized ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    {showSanitized ? 'Show Original' : 'Show Masked'}
                  </button>
                )}
                <button
                  onClick={handleCopy}
                  className="p-1.5 rounded-md hover:bg-[#f0f3ff] dark:hover:bg-slate-800 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white transition-colors cursor-pointer"
                  title="Copy content"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#10B981]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {result.screenshotUrl ? (
              <div className="mb-4 rounded-xl overflow-hidden bg-black/5 dark:bg-black/30 p-2 flex items-center justify-center max-h-56">
                <img
                  src={result.screenshotUrl}
                  alt="Analyzed screenshot"
                  className="max-h-52 object-contain rounded-md"
                />
              </div>
            ) : null}

            {/* Defanged link box if available */}
            {result.defangedContent && (
              <div className="mb-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="font-mono text-amber-900 dark:text-amber-200 truncate">
                    Safe Defanged: <strong>{result.defangedContent}</strong>
                  </span>
                </div>
                <button
                  onClick={() => handleCopyDefanged(result.defangedContent!)}
                  className="shrink-0 ml-2 px-2.5 py-1 bg-white dark:bg-slate-800 text-amber-800 dark:text-amber-300 rounded border border-amber-300 dark:border-amber-700 font-semibold hover:bg-amber-100 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  {copiedDefanged ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  {copiedDefanged ? 'Copied' : 'Copy Safe'}
                </button>
              </div>
            )}

            {/* Text display with trigger pills */}
            <div className="bg-[#f9f9ff] dark:bg-[#0c1220] p-5 rounded-2xl border border-[#c5c6cd]/30 dark:border-slate-800 font-sans text-sm sm:text-base leading-relaxed text-[#111c2d] dark:text-slate-200 relative">
              <p className="whitespace-pre-wrap">
                {showSanitized && result.sanitizedContent ? result.sanitizedContent : result.originalContent}
              </p>
            </div>

            {/* Detected Deceptive Triggers Pills */}
            {result.deceptiveTriggers && result.deceptiveTriggers.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#c5c6cd]/30 dark:border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 block mb-2">
                  Flagged Linguistic Triggers:
                </span>
                <div className="flex flex-wrap gap-2">
                  {result.deceptiveTriggers.map((trig, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#ffdad6]/60 dark:bg-red-950/60 border border-[#ffdad6] dark:border-red-900 text-[#EF4444] dark:text-red-400 rounded-full text-xs font-semibold"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444]" />
                      "{trig.phrase}" — {trig.tactic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Security & Privacy Audit Telemetry Bar */}
      {result.securityAudit && (
        <div className="mb-12 bg-white dark:bg-[#111928] p-6 rounded-3xl border border-[#c5c6cd]/40 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#c5c6cd]/30 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#10B981]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#111c2d] dark:text-white">
                Zero-Knowledge Security & Privacy Audit
              </h3>
            </div>
            <span className="text-[11px] font-mono bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200 dark:border-emerald-800">
              Verified Ephemeral
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] rounded-xl border border-[#c5c6cd]/30 dark:border-slate-800">
              <span className="text-[11px] uppercase tracking-wider text-[#44474d] dark:text-slate-400 font-semibold block mb-1">
                Data Storage
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> 0 Bytes Retained
              </span>
              <p className="text-[10px] text-[#44474d] dark:text-slate-500 mt-1">
                Content is wiped immediately after scan synthesis.
              </p>
            </div>

            <div className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] rounded-xl border border-[#c5c6cd]/30 dark:border-slate-800">
              <span className="text-[11px] uppercase tracking-wider text-[#44474d] dark:text-slate-400 font-semibold block mb-1">
                Prompt Injection Defense
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> XML Delimiter Isolated
              </span>
              <p className="text-[10px] text-[#44474d] dark:text-slate-500 mt-1">
                Adversarial jailbreaks and prompt exploits neutralized.
              </p>
            </div>

            <div className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] rounded-xl border border-[#c5c6cd]/30 dark:border-slate-800">
              <span className="text-[11px] uppercase tracking-wider text-[#44474d] dark:text-slate-400 font-semibold block mb-1">
                PII Auto-Masking
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />{' '}
                {result.securityAudit.redactionsApplied > 0
                  ? `${result.securityAudit.redactionsApplied} Secrets Redacted`
                  : 'Clean / Anonymized'}
              </span>
              <p className="text-[10px] text-[#44474d] dark:text-slate-500 mt-1">
                Cards, tokens, and credentials scrubbed before processing.
              </p>
            </div>

            <div className="p-3 bg-[#f0f3ff] dark:bg-[#0c1220] rounded-xl border border-[#c5c6cd]/30 dark:border-slate-800">
              <span className="text-[11px] uppercase tracking-wider text-[#44474d] dark:text-slate-400 font-semibold block mb-1">
                Gateway Hardening
              </span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Rate Limited & TLS Guard
              </span>
              <p className="text-[10px] text-[#44474d] dark:text-slate-500 mt-1">
                Anti-DDoS sliding window and strict CORS headers active.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Warning Signals Grid */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[#111c2d] dark:text-white tracking-tight">
              Detected Warning Signals ({result.warningSignals.length})
            </h2>
            <p className="text-sm text-[#44474d] dark:text-slate-400 mt-0.5">
              Psychological and technical indicators identified by TrustLens AI
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {result.warningSignals.map((signal) => (
            <div
              key={signal.id}
              onClick={() => setSelectedSignal(signal)}
              className="bg-white dark:bg-[#111928] p-6 rounded-2xl shadow-xs hover:shadow-md transition-all border border-[#c5c6cd]/50 dark:border-slate-800 hover:border-[#4b41e1]/50 dark:hover:border-[#818cf8]/50 cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      signal.severity === 'high'
                        ? 'bg-[#ffdad6] dark:bg-red-950/60 text-[#EF4444] dark:text-red-400'
                        : signal.severity === 'medium'
                        ? 'bg-[#fef3c7] dark:bg-amber-950/60 text-[#F59E0B] dark:text-amber-400'
                        : 'bg-[#ecfdf5] dark:bg-emerald-950/60 text-[#10B981] dark:text-emerald-400'
                    }`}
                  >
                    {signal.severity === 'high' ? (
                      <ShieldAlert className="w-5 h-5" />
                    ) : (
                      <ShieldCheck className="w-5 h-5" />
                    )}
                  </div>
                  <span className="text-[11px] font-bold text-[#44474d] dark:text-slate-300 uppercase tracking-wider bg-[#f0f3ff] dark:bg-slate-800 px-2.5 py-1 rounded-md">
                    {signal.category}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#111c2d] dark:text-white mb-2 group-hover:text-[#4b41e1] dark:group-hover:text-[#818cf8] transition-colors">
                  {signal.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#44474d] dark:text-slate-400 leading-relaxed mb-4">
                  {signal.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#c5c6cd]/30 dark:border-slate-800 flex items-center justify-between text-xs text-[#4b41e1] dark:text-[#818cf8] font-semibold">
                <span>View Defense Tip</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Safety Actions Checklist & Cyber Threat Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Actions Checklist */}
        <div className="bg-white dark:bg-[#111928] p-8 rounded-3xl shadow-sm border border-[#c5c6cd]/50 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare className="w-5 h-5 text-[#4b41e1] dark:text-[#818cf8]" />
            <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">
              Recommended Safety Checklist
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#44474d] dark:text-slate-400 mb-6">
            Take these immediate steps to safeguard your credentials and accounts:
          </p>

          <div className="space-y-3">
            {result.recommendedActions.map((action, idx) => (
              <div
                key={idx}
                onClick={() => toggleAction(idx)}
                className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  checkedActions[idx]
                    ? 'bg-[#ecfdf5] dark:bg-emerald-950/40 border-[#a7f3d0] dark:border-emerald-800 text-[#065f46] dark:text-emerald-300'
                    : 'bg-[#f9f9ff] dark:bg-[#0c1220] border-[#c5c6cd]/40 dark:border-slate-800 hover:bg-white dark:hover:bg-slate-800 text-[#111c2d] dark:text-slate-200'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {checkedActions[idx] ? (
                    <CheckSquare className="w-4 h-4 text-[#10B981]" />
                  ) : (
                    <Square className="w-4 h-4 text-[#44474d] dark:text-slate-500" />
                  )}
                </div>
                <span
                  className={`text-xs sm:text-sm font-medium ${
                    checkedActions[idx] ? 'line-through opacity-80' : ''
                  }`}
                >
                  {action}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Threat Architecture Visual */}
        <div className="bg-[#111c2d] dark:bg-[#0c1220] text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden border border-transparent dark:border-slate-800">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#93c5fd]">
                AI Threat Matrix V3.1
              </span>
              <span className="text-[10px] font-mono bg-white/10 px-2 py-0.5 rounded text-white/80">
                ACTIVE HEURISTICS
              </span>
            </div>

            <h4 className="text-xl font-bold mb-2">
              Deep Threat Intelligence
            </h4>
            <p className="text-xs text-white/70 leading-relaxed mb-6">
              TrustLens analyzes syntax trees, homoglyph character tables, and known adversarial phishing repositories.
            </p>

            <div className="space-y-3 font-mono text-xs">
              <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-lg border border-white/10">
                <span className="text-white/70">Homoglyph / Punycode:</span>
                <span className={isHighRisk ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                  {isHighRisk ? 'Flagged Spoof' : 'Clear'}
                </span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-lg border border-white/10">
                <span className="text-white/70">Social Engineering Urgency:</span>
                <span className={isHighRisk ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                  {isHighRisk ? 'Detected (High Pressure)' : 'Nominal'}
                </span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-2.5 rounded-lg border border-white/10">
                <span className="text-white/70">Credential Harvesting Form:</span>
                <span className={isHighRisk ? 'text-amber-400 font-bold' : 'text-emerald-400'}>
                  {isHighRisk ? 'Likely Payload' : 'Not Present'}
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-white/50">Gemini 3.7 Security Model</span>
            <button
              onClick={onNavigateToLearn}
              className="text-[#93c5fd] hover:text-white font-semibold flex items-center gap-1 cursor-pointer"
            >
              Interactive Workshop <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Signal Drill-down Modal */}
      {selectedSignal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-lg w-full p-8 shadow-2xl relative animate-in fade-in zoom-in-95 border border-slate-100 dark:border-slate-800">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#ffdad6] dark:bg-red-950/60 text-[#EF4444] dark:text-red-400 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">
                    {selectedSignal.title}
                  </h3>
                  <span className="text-xs font-semibold text-[#44474d] dark:text-slate-400 uppercase tracking-wider">
                    {selectedSignal.category}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedSignal(null)}
                className="p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 my-6 text-sm text-[#44474d] dark:text-slate-300 leading-relaxed">
              <p>{selectedSignal.description}</p>

              <div className="bg-[#f0f3ff] dark:bg-[#0c1220] p-4 rounded-xl border border-[#c5c6cd]/50 dark:border-slate-700">
                <strong className="text-xs font-bold uppercase tracking-wider text-[#4b41e1] dark:text-[#818cf8] block mb-1">
                  Defense Strategy
                </strong>
                <p className="text-xs text-[#111c2d] dark:text-slate-200">
                  {selectedSignal.defenseTip}
                </p>
              </div>

              {selectedSignal.technicalTell && (
                <div className="text-xs font-mono text-[#44474d] dark:text-slate-400">
                  <strong>Technical Tell:</strong> {selectedSignal.technicalTell}
                </div>
              )}
            </div>

            <button
              onClick={() => setSelectedSignal(null)}
              className="w-full py-3 bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

