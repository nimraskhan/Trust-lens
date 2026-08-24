import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Brain,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  ExternalLink,
  Shield,
  MousePointerClick,
  Sparkles,
  HelpCircle,
  Smartphone,
  Mail,
  MessageSquare,
  Globe,
  AlertOctagon,
  PhoneCall,
  Wallet,
  ArrowRight,
  Eye,
  Lock,
  Layers,
  History,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningModules';
import { LearningModule, ScanResult } from '../types';

interface LearnViewProps {
  onStartScan: () => void;
  scans?: ScanResult[];
  onSelectScan?: (scan: ScanResult) => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  onStartScan,
  scans = [],
  onSelectScan,
}) => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
  const [selectedPastScanId, setSelectedPastScanId] = useState<string | null>(null);

  // Active highlighted flag key
  const [activeFlagKey, setActiveFlagKey] = useState<string>('urgency');

  // URL inspection hover/click state
  const [isInspectingUrl, setIsInspectingUrl] = useState(false);

  // Quiz state for practice challenge
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Determine active item (either curated module or a past scan)
  const isViewingPastScan = !!selectedPastScanId;
  const activePastScan = scans.find((s) => s.id === selectedPastScanId);

  const activeModule: LearningModule =
    LEARNING_MODULES[currentModuleIndex] || LEARNING_MODULES[0];

  // Active flag details
  const activeFlag = isViewingPastScan && activePastScan
    ? {
        id: 'scan-trigger',
        key: activeFlagKey,
        title:
          activePastScan.deceptiveTriggers.find((t) => t.phrase.toLowerCase().includes(activeFlagKey.toLowerCase()))?.tactic ||
          activePastScan.warningSignals[0]?.title ||
          'Identified Deceptive Signal',
        desc:
          activePastScan.deceptiveTriggers.find((t) => t.phrase.toLowerCase().includes(activeFlagKey.toLowerCase()))?.explanation ||
          activePastScan.warningSignals[0]?.description ||
          'Flagged linguistic pattern matching known social engineering triggers.',
        defense:
          activePastScan.warningSignals[0]?.defenseTip ||
          'Always verify unprompted requests through an independent, verified contact channel.',
        icon: 'brain',
        color: 'bg-red-500',
        iconColor: 'text-red-500',
        prevalence: '88%',
        tag: 'Live Scan Signal',
      }
    : activeModule.flags[activeFlagKey] ||
      Object.values(activeModule.flags)[0] || {
        id: 'default',
        key: 'default',
        title: 'Warning Indicator',
        desc: 'Hover or click any highlighted word in the message to deconstruct the attacker tactic.',
        defense: 'Always independently verify messages.',
        icon: 'brain',
        color: 'bg-red-500',
        iconColor: 'text-red-500',
        prevalence: '85%',
        tag: 'Threat Signal',
      };

  const handleSelectModule = (idx: number) => {
    setSelectedPastScanId(null);
    setCurrentModuleIndex(idx);
    const firstKey = Object.keys(LEARNING_MODULES[idx].flags)[0];
    setActiveFlagKey(firstKey || 'urgency');
    setIsInspectingUrl(false);
  };

  const handleNextModule = () => {
    if (isViewingPastScan) {
      setSelectedPastScanId(null);
      return;
    }
    if (currentModuleIndex < LEARNING_MODULES.length - 1) {
      handleSelectModule(currentModuleIndex + 1);
    }
  };

  const handlePrevModule = () => {
    if (isViewingPastScan) {
      setSelectedPastScanId(null);
      return;
    }
    if (currentModuleIndex > 0) {
      handleSelectModule(currentModuleIndex - 1);
    }
  };

  // Helper for rendering channel icon
  const getChannelBadge = (type: string) => {
    switch (type) {
      case 'sms':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <Smartphone className="w-3.5 h-3.5" /> SMS / Smishing
          </span>
        );
      case 'email':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            <Mail className="w-3.5 h-3.5" /> Email Phishing
          </span>
        );
      case 'slack':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
            <MessageSquare className="w-3.5 h-3.5" /> Workplace Chat (Slack/Teams)
          </span>
        );
      case 'web3':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Wallet className="w-3.5 h-3.5" /> Web3 Crypto Drainer
          </span>
        );
      case 'browser_popup':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertOctagon className="w-3.5 h-3.5" /> Browser Scareware
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-50 text-gray-700 border border-gray-200">
            <Globe className="w-3.5 h-3.5" /> Digital Threat
          </span>
        );
    }
  };

  return (
    <div className="flex flex-col w-full max-w-[1280px] mx-auto px-4 md:px-10 py-10">
      {/* Header & Academy Status Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#c5c6cd]">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-xs font-bold text-[#4b41e1] uppercase tracking-widest bg-[#e2dfff]/40 border border-[#c3c0ff]/60 px-3 py-1 rounded-full">
              TrustLens Academy
            </span>
            {isViewingPastScan ? (
              <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <History className="w-3 h-3" /> Live Scan Deconstruction Mode
              </span>
            ) : (
              <span className="text-xs text-[#44474d]">
                Interactive Threat Deconstruction & Real Sample Breakdown
              </span>
            )}
          </div>
          <h1 className="text-3xl font-bold text-[#111c2d] tracking-tight mt-1">
            {isViewingPastScan && activePastScan
              ? activePastScan.title
              : activeModule.title}
          </h1>
          <p className="text-sm text-[#44474d] max-w-2xl mt-1 leading-relaxed">
            {isViewingPastScan && activePastScan
              ? `Deconstructing your real analyzed scan from ${activePastScan.analyzedAt}. Click or hover any flagged segment to see its security impact.`
              : activeModule.subtitle}
          </p>
        </div>

        {/* Module Steps Navigation */}
        <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#c5c6cd]">
          <div className="flex flex-col text-right">
            <span className="text-xs font-bold text-[#111c2d]">
              {isViewingPastScan
                ? 'Custom Scan'
                : `Module ${currentModuleIndex + 1} of ${LEARNING_MODULES.length}`}
            </span>
            <div className="flex items-center gap-1.5 mt-1.5">
              {LEARNING_MODULES.map((mod, idx) => (
                <button
                  key={mod.id}
                  onClick={() => handleSelectModule(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    !isViewingPastScan && idx === currentModuleIndex
                      ? 'w-6 bg-[#000000]'
                      : 'w-2 bg-[#d8e3fb] hover:bg-[#b9c7e4]'
                  }`}
                  title={`Module ${idx + 1}: ${mod.title}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 border-l border-[#c5c6cd] pl-3">
            <button
              onClick={handlePrevModule}
              disabled={!isViewingPastScan && currentModuleIndex === 0}
              className={`p-2 rounded-lg transition-colors ${
                !isViewingPastScan && currentModuleIndex === 0
                  ? 'text-[#c5c6cd] cursor-not-allowed'
                  : 'text-[#111c2d] hover:bg-[#e7eeff] cursor-pointer'
              }`}
              title="Previous Module"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextModule}
              disabled={!isViewingPastScan && currentModuleIndex === LEARNING_MODULES.length - 1}
              className={`p-2 rounded-lg transition-colors ${
                !isViewingPastScan && currentModuleIndex === LEARNING_MODULES.length - 1
                  ? 'text-[#c5c6cd] cursor-not-allowed'
                  : 'text-[#111c2d] hover:bg-[#e7eeff] cursor-pointer'
              }`}
              title="Next Module"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Module / Threat Type Selection Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        <span className="text-xs font-bold text-[#44474d] uppercase tracking-wider shrink-0 mr-2 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Threat Catalog:
        </span>
        {LEARNING_MODULES.map((mod, idx) => {
          const isSelected = !isViewingPastScan && idx === currentModuleIndex;
          return (
            <button
              key={mod.id}
              onClick={() => handleSelectModule(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border ${
                isSelected
                  ? 'bg-[#000000] text-white border-transparent shadow-xs'
                  : 'bg-white text-[#111c2d] border-[#c5c6cd] hover:border-[#4b41e1] hover:bg-[#f0f3ff]'
              }`}
            >
              <span>Module {mod.moduleNumber}:</span>
              <span>{mod.title.split('(')[0]}</span>
            </button>
          );
        })}

        {/* Past Scans available for deconstruction */}
        {scans.length > 0 && (
          <div className="flex items-center gap-2 pl-3 border-l border-[#c5c6cd]">
            <span className="text-xs text-[#44474d] font-bold uppercase tracking-wider shrink-0">
              Scans:
            </span>
            {scans.slice(0, 3).map((scan) => {
              const isSelected = selectedPastScanId === scan.id;
              return (
                <button
                  key={scan.id}
                  onClick={() => {
                    setSelectedPastScanId(scan.id);
                    if (scan.deceptiveTriggers.length > 0) {
                      setActiveFlagKey(scan.deceptiveTriggers[0].phrase);
                    } else if (scan.warningSignals.length > 0) {
                      setActiveFlagKey(scan.warningSignals[0].id);
                    }
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#4b41e1] text-white border-transparent shadow-xs'
                      : 'bg-white text-[#111c2d] border-[#c5c6cd] hover:border-[#4b41e1] hover:bg-[#f0f3ff]'
                  }`}
                  title={scan.originalContent}
                >
                  <History className="w-3.5 h-3.5" />
                  <span className="max-w-[140px] truncate">{scan.title}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Interactive Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Suspicious Message / Artifact Viewer (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-md border border-[#c5c6cd] overflow-hidden flex flex-col">
          {/* Header Bar: Sender Info & Red Flag Count */}
          <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#c5c6cd] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#dee8ff] flex items-center justify-center font-bold text-sm text-[#000000]">
                {isViewingPastScan && activePastScan
                  ? activePastScan.type === 'screenshot'
                    ? '📸'
                    : activePastScan.type === 'link'
                    ? '🔗'
                    : '💬'
                  : activeModule.channelType === 'sms'
                  ? '📱'
                  : activeModule.channelType === 'web3'
                  ? '⚡'
                  : activeModule.channelType === 'slack'
                  ? '💼'
                  : activeModule.channelType === 'browser_popup'
                  ? '🛡️'
                  : '✉️'}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#111c2d]">
                    {isViewingPastScan && activePastScan
                      ? activePastScan.title
                      : activeModule.senderName}
                  </span>
                  {getChannelBadge(
                    isViewingPastScan && activePastScan
                      ? activePastScan.type
                      : activeModule.channelType
                  )}
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-mono text-[#44474d]">
                    {isViewingPastScan && activePastScan
                      ? `Type: ${activePastScan.type.toUpperCase()}`
                      : activeModule.senderAddress}
                  </span>
                  {!isViewingPastScan && activeModule.flags['sender'] && (
                    <button
                      onClick={() => setActiveFlagKey('sender')}
                      className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase transition-all cursor-pointer ${
                        activeFlagKey === 'sender'
                          ? 'bg-red-600 text-white shadow-xs'
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      Homoglyph 1≠l
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-[#EF4444] bg-[#ffdad6]/60 px-3.5 py-1.5 rounded-full border border-red-200">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>
                {isViewingPastScan && activePastScan
                  ? `${activePastScan.warningSignals.length} Threats Detected`
                  : `${activeModule.flagsFoundCount} Red Flags Detected`}
              </span>
            </div>
          </div>

          {/* Sender Warning Banner if applicable */}
          {!isViewingPastScan && activeModule.senderWarning && (
            <div className="bg-[#fff1f0] border-b border-red-200 px-6 py-2.5 flex items-center justify-between text-xs text-red-700">
              <div className="flex items-center gap-2">
                <AlertOctagon className="w-4 h-4 text-red-600 shrink-0" />
                <span>
                  <strong>Sender Alert:</strong> {activeModule.senderWarning}
                </span>
              </div>
              <button
                onClick={() => {
                  const key = activeModule.flags['sender']
                    ? 'sender'
                    : Object.keys(activeModule.flags)[0];
                  if (key) setActiveFlagKey(key);
                }}
                className="text-[11px] font-bold underline hover:text-red-900 cursor-pointer"
              >
                Inspect
              </button>
            </div>
          )}

          {/* ACTUAL MESSAGE / PAYLOAD RENDERER */}
          <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
            {/* If user is inspecting a past scan */}
            {isViewingPastScan && activePastScan ? (
              <div className="space-y-6">
                {activePastScan.screenshotUrl && (
                  <div className="rounded-2xl overflow-hidden border border-[#c5c6cd] bg-gray-900 p-2 relative">
                    <img
                      src={activePastScan.screenshotUrl}
                      alt="Scanned Screenshot"
                      className="max-h-64 w-full object-contain rounded-xl"
                    />
                    <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-md flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-blue-400" /> Attached Scan Screenshot
                    </div>
                  </div>
                )}

                <div className="bg-[#f9f9ff] p-6 rounded-2xl border border-[#c5c6cd]">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#44474d] block mb-2">
                    Scanned Message Payload:
                  </span>
                  <div className="text-base text-[#111c2d] leading-relaxed whitespace-pre-wrap font-sans">
                    {/* Render text with highlighted deceptive triggers if any */}
                    {activePastScan.deceptiveTriggers.length > 0 ? (
                      <div>
                        {activePastScan.originalContent}
                      </div>
                    ) : (
                      activePastScan.originalContent
                    )}
                  </div>
                </div>

                {/* Triggers extracted from scan */}
                {activePastScan.deceptiveTriggers.length > 0 && (
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] block mb-2">
                      Deceptive Phrases Found in this Content:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activePastScan.deceptiveTriggers.map((t, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveFlagKey(t.phrase)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                            activeFlagKey === t.phrase
                              ? 'bg-red-600 text-white shadow-md'
                              : 'bg-red-50 text-red-700 border border-red-200 hover:bg-red-100'
                          }`}
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>"{t.phrase}"</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              /* Render Curated Module based on actual channelType */
              <div className="space-y-6">
                {/* 1. SMS Channel Rendering */}
                {activeModule.channelType === 'sms' && (
                  <div className="max-w-md mx-auto w-full bg-[#f1f5f9] rounded-3xl p-5 border border-slate-200 shadow-inner">
                    <div className="text-center mb-3">
                      <span className="text-[11px] font-mono text-slate-500 bg-white/80 px-2.5 py-0.5 rounded-full border border-slate-200">
                        Today 10:42 AM • SMS
                      </span>
                    </div>

                    <div className="bg-white rounded-2xl rounded-tl-xs p-4 shadow-xs border border-slate-200 text-sm text-[#111c2d] space-y-3 leading-relaxed">
                      {activeModule.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>
                          {p.elements?.map((el, elIdx) => {
                            if (el.isHotspot && el.highlightKey) {
                              const isSelected = activeFlagKey === el.highlightKey;
                              return (
                                <button
                                  key={elIdx}
                                  onClick={() => setActiveFlagKey(el.highlightKey!)}
                                  onMouseEnter={() => setActiveFlagKey(el.highlightKey!)}
                                  className={`font-bold px-2 py-0.5 mx-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-red-600 text-white shadow-md scale-105'
                                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                                  }`}
                                >
                                  <span>{el.text}</span>
                                  {el.emoji && <span className="text-[11px]">{el.emoji}</span>}
                                </button>
                              );
                            }
                            return <span key={elIdx}>{el.text}</span>;
                          })}
                        </p>
                      ))}

                      {/* SMS Link Card */}
                      <div className="mt-3 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => setActiveFlagKey('link')}
                          onMouseEnter={() => setActiveFlagKey('link')}
                          className={`w-full p-3 rounded-xl text-left transition-all cursor-pointer border ${
                            activeFlagKey === 'link'
                              ? 'bg-red-50 border-red-400 shadow-xs'
                              : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#111c2d] flex items-center gap-1.5">
                              <ExternalLink className="w-3.5 h-3.5 text-[#4b41e1]" />
                              {activeModule.actionButtonText}
                            </span>
                            <span className="text-[10px] font-mono text-red-600 bg-red-100 px-2 py-0.5 rounded-full font-bold">
                              Suspicious Link
                            </span>
                          </div>
                          <p className="text-[11px] font-mono text-red-600/90 truncate mt-1">
                            {activeModule.actionButtonUrl}
                          </p>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Email Channel Rendering */}
                {activeModule.channelType === 'email' && (
                  <div className="bg-[#fcfcff] rounded-2xl p-6 border border-[#c5c6cd] space-y-4">
                    <div className="border-b border-[#c5c6cd] pb-3 text-xs text-[#44474d] space-y-1.5">
                      <div className="flex justify-between">
                        <span><strong>Subject:</strong> Urgent: Verification Required Regarding Unusual Account Activity</span>
                        <span className="font-mono text-[11px]">Today, 09:14 AM</span>
                      </div>
                      <div className="flex justify-between">
                        <span><strong>To:</strong> user@domain.com</span>
                        <span className="text-red-600 font-semibold flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Unencrypted HTTP Form
                        </span>
                      </div>
                    </div>

                    <div className="text-base text-[#111c2d] space-y-4 leading-relaxed font-sans">
                      {activeModule.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>
                          {p.elements?.map((el, elIdx) => {
                            if (el.isHotspot && el.highlightKey) {
                              const isSelected = activeFlagKey === el.highlightKey;
                              return (
                                <button
                                  key={elIdx}
                                  onClick={() => setActiveFlagKey(el.highlightKey!)}
                                  onMouseEnter={() => setActiveFlagKey(el.highlightKey!)}
                                  className={`font-black px-2 py-0.5 mx-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                                    isSelected
                                      ? el.highlightKey === 'urgency'
                                        ? 'bg-red-600 text-white shadow-md scale-105'
                                        : 'bg-amber-600 text-white shadow-md scale-105'
                                      : el.highlightKey === 'urgency'
                                      ? 'bg-red-100 text-red-700 hover:bg-red-200'
                                      : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                                  }`}
                                >
                                  <span>{el.text}</span>
                                  {el.emoji && <span className="text-[11px]">{el.emoji}</span>}
                                </button>
                              );
                            }
                            return <span key={elIdx}>{el.text}</span>;
                          })}
                        </p>
                      ))}

                      {/* Fake Action Button */}
                      <div className="py-2">
                        <button
                          onClick={() => setActiveFlagKey('link')}
                          onMouseEnter={() => setActiveFlagKey('link')}
                          className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                            activeFlagKey === 'link'
                              ? 'bg-red-600 text-white border-transparent shadow-lg scale-[1.02]'
                              : 'bg-[#000000] text-white hover:bg-[#000000]/85 border-transparent'
                          }`}
                        >
                          <span>{activeModule.actionButtonText}</span>
                          <ExternalLink className="w-4 h-4" />
                        </button>
                        <span className="block text-[11px] font-mono text-red-600 mt-1.5 opacity-90">
                          Destination URL: {activeModule.actionButtonUrl}
                        </span>
                      </div>

                      <div className="pt-4 border-t border-[#c5c6cd] text-xs text-[#44474d] space-y-1">
                        <p className="font-semibold text-[#111c2d]">
                          {activeModule.footerSignoff}
                        </p>
                        <p className="font-mono text-[10px]">
                          Reference ID: {activeModule.referenceId}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Workplace Chat / Slack Channel Rendering */}
                {activeModule.channelType === 'slack' && (
                  <div className="bg-[#f8f9fc] rounded-2xl p-6 border border-[#c5c6cd] space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b border-[#c5c6cd]">
                      <div className="w-10 h-10 rounded-xl bg-purple-700 text-white font-bold flex items-center justify-center text-sm">
                        SJ
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#111c2d]">Sarah Jenkins</span>
                          <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded font-bold">
                            HR Director (External App)
                          </span>
                        </div>
                        <span className="text-xs text-[#44474d]">Shared to #announcements-general • 11:05 AM</span>
                      </div>
                    </div>

                    <div className="text-base text-[#111c2d] space-y-4 leading-relaxed font-sans">
                      {activeModule.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>
                          {p.elements?.map((el, elIdx) => {
                            if (el.isHotspot && el.highlightKey) {
                              const isSelected = activeFlagKey === el.highlightKey;
                              return (
                                <button
                                  key={elIdx}
                                  onClick={() => setActiveFlagKey(el.highlightKey!)}
                                  onMouseEnter={() => setActiveFlagKey(el.highlightKey!)}
                                  className={`font-black px-2 py-0.5 mx-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-red-600 text-white shadow-md scale-105'
                                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                                  }`}
                                >
                                  <span>{el.text}</span>
                                  {el.emoji && <span className="text-[11px]">{el.emoji}</span>}
                                </button>
                              );
                            }
                            return <span key={elIdx}>{el.text}</span>;
                          })}
                        </p>
                      ))}

                      {/* Action link */}
                      <div className="py-2">
                        <button
                          onClick={() => setActiveFlagKey('shorturl')}
                          onMouseEnter={() => setActiveFlagKey('shorturl')}
                          className={`w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                            activeFlagKey === 'shorturl'
                              ? 'bg-amber-600 text-white border-transparent shadow-md'
                              : 'bg-white text-[#111c2d] border-[#c5c6cd] hover:border-purple-600'
                          }`}
                        >
                          <MessageSquare className="w-4 h-4 text-purple-600" />
                          <span>{activeModule.actionButtonText}</span>
                        </button>
                        <span className="block text-[11px] font-mono text-red-600 mt-1.5 opacity-90">
                          Shortened Bit.ly Payload: {activeModule.actionButtonUrl}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Web3 / Crypto Channel Rendering */}
                {activeModule.channelType === 'web3' && (
                  <div className="bg-[#0f172a] text-slate-100 rounded-3xl p-6 border border-slate-800 space-y-5 shadow-2xl">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-mono font-bold text-xs border border-indigo-500/30">
                          Ξ
                        </div>
                        <span className="text-sm font-bold text-white">Quantum DeFi Vault v3</span>
                      </div>
                      <span className="text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                        Epoch 142 Active
                      </span>
                    </div>

                    <div className="space-y-4 text-sm sm:text-base leading-relaxed">
                      {activeModule.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>
                          {p.elements?.map((el, elIdx) => {
                            if (el.isHotspot && el.highlightKey) {
                              const isSelected = activeFlagKey === el.highlightKey;
                              return (
                                <button
                                  key={elIdx}
                                  onClick={() => setActiveFlagKey(el.highlightKey!)}
                                  onMouseEnter={() => setActiveFlagKey(el.highlightKey!)}
                                  className={`font-black px-2 py-0.5 mx-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-amber-500 text-black shadow-lg scale-105'
                                      : 'bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40'
                                  }`}
                                >
                                  <span>{el.text}</span>
                                  {el.emoji && <span className="text-[11px]">{el.emoji}</span>}
                                </button>
                              );
                            }
                            return <span key={elIdx}>{el.text}</span>;
                          })}
                        </p>
                      ))}

                      {/* Connect Wallet Button */}
                      <div className="pt-2">
                        <button
                          onClick={() => setActiveFlagKey('drainer')}
                          onMouseEnter={() => setActiveFlagKey('drainer')}
                          className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 ${
                            activeFlagKey === 'drainer'
                              ? 'bg-red-600 text-white shadow-xl scale-[1.02]'
                              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:brightness-110'
                          }`}
                        >
                          <Wallet className="w-4 h-4" />
                          <span>{activeModule.actionButtonText}</span>
                        </button>
                        <span className="block text-[11px] font-mono text-red-400 mt-2 text-center">
                          Warning: Requests SetApprovalForAll / Permit2 Token Sweep
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Browser Popup / Scareware Rendering */}
                {activeModule.channelType === 'browser_popup' && (
                  <div className="bg-[#1e1e24] text-white rounded-3xl p-6 border-2 border-red-600 shadow-2xl space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-red-500/40">
                      <div className="flex items-center gap-2 text-red-500">
                        <AlertOctagon className="w-5 h-5 animate-pulse" />
                        <span className="text-sm font-bold tracking-wide uppercase">
                          Microsoft Defender SmartScreen Alert
                        </span>
                      </div>
                      <span className="font-mono text-xs text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-800">
                        CODE: 0x80070002
                      </span>
                    </div>

                    <div className="text-sm sm:text-base space-y-4 leading-relaxed font-sans">
                      {activeModule.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>
                          {p.elements?.map((el, elIdx) => {
                            if (el.isHotspot && el.highlightKey) {
                              const isSelected = activeFlagKey === el.highlightKey;
                              return (
                                <button
                                  key={elIdx}
                                  onClick={() => setActiveFlagKey(el.highlightKey!)}
                                  onMouseEnter={() => setActiveFlagKey(el.highlightKey!)}
                                  className={`font-black px-2 py-0.5 mx-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                                    isSelected
                                      ? 'bg-red-600 text-white shadow-lg scale-105'
                                      : 'bg-red-900/60 text-red-300 hover:bg-red-800/80 border border-red-500'
                                  }`}
                                >
                                  <span>{el.text}</span>
                                  {el.emoji && <span className="text-[11px]">{el.emoji}</span>}
                                </button>
                              );
                            }
                            return <span key={elIdx}>{el.text}</span>;
                          })}
                        </p>
                      ))}

                      {/* Fake Helpline Button */}
                      <div className="pt-2">
                        <button
                          onClick={() => setActiveFlagKey('tollfree')}
                          onMouseEnter={() => setActiveFlagKey('tollfree')}
                          className={`w-full py-4 px-6 rounded-2xl font-bold text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 ${
                            activeFlagKey === 'tollfree'
                              ? 'bg-red-600 text-white shadow-xl scale-[1.02]'
                              : 'bg-red-700 hover:bg-red-600 text-white'
                          }`}
                        >
                          <PhoneCall className="w-5 h-5 animate-bounce" />
                          <span>{activeModule.actionButtonText}</span>
                        </button>
                        <span className="block text-[11px] font-mono text-red-300 mt-2 text-center">
                          Target: Fraudulent offshore call center attempting remote AnyDesk takeover
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Destination URL Live Sandbox Inspector Box */}
            <div className="mt-6 pt-4 border-t border-[#c5c6cd] bg-[#f9f9ff] -mx-6 -mb-6 p-4 sm:p-5 rounded-b-3xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-[#4b41e1]" />
                  Link & Destination Inspection Sandbox
                </span>
                <span className="text-[11px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                  UNTRUSTED DESTINATION
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-3 rounded-xl border border-[#c5c6cd]">
                  <span className="text-[#44474d] block font-semibold mb-1">
                    Label Displayed in Text:
                  </span>
                  <span className="text-[#111c2d] font-bold">
                    {isViewingPastScan && activePastScan
                      ? activePastScan.title
                      : activeModule.actionButtonText || 'Click here'}
                  </span>
                </div>
                <div className="bg-red-50 p-3 rounded-xl border border-red-200">
                  <span className="text-red-700 block font-semibold mb-1">
                    Real URL Destination:
                  </span>
                  <span className="text-red-900 font-mono font-bold break-all">
                    {isViewingPastScan && activePastScan
                      ? 'N/A (Scanned content)'
                      : activeModule.actionButtonUrl || 'http://insecure-phish.net'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Hint Ribbon */}
          <div className="bg-[#f0f3ff] px-6 py-3 border-t border-[#c5c6cd] flex items-center justify-between text-xs text-[#44474d]">
            <span className="flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 text-[#4b41e1]" />
              Click or hover any highlighted word or button to deconstruct its attack vector
            </span>
            <span className="font-semibold text-[#111c2d]">
              {isViewingPastScan && activePastScan
                ? `${activePastScan.deceptiveTriggers.length} Triggers`
                : `${Object.keys(activeModule.flags).length} triggers available`}
            </span>
          </div>
        </div>

        {/* Right Column: Dynamic Analysis & Defense Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Active Flag Deconstruction Panel */}
          <div className="bg-white p-8 rounded-3xl shadow-md border border-[#c5c6cd] flex-grow flex flex-col justify-between relative overflow-hidden transition-all duration-300">
            <div>
              {/* Flag Pill Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#ffdad6] text-[#EF4444] flex items-center justify-center shadow-xs">
                  <Brain className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ffdad6] text-[#EF4444] border border-red-200">
                  {activeFlag.tag || 'High Risk'}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-[#111c2d] mb-3 tracking-tight">
                {activeFlag.title}
              </h3>
              <p className="text-sm text-[#44474d] leading-relaxed mb-6">
                {activeFlag.desc}
              </p>

              {/* Defense Strategy Box */}
              <div className="bg-[#f0f3ff] p-5 rounded-2xl border border-[#c5c6cd] mb-6">
                <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-[#4b41e1]">
                  <Lightbulb className="w-4 h-4" />
                  <span>Defense Strategy</span>
                </div>
                <p className="text-xs sm:text-sm text-[#111c2d] leading-relaxed">
                  {activeFlag.defense}
                </p>
              </div>

              {/* Prevalence Statistic */}
              <div className="flex items-center justify-between p-4 bg-[#f9f9ff] rounded-xl border border-[#c5c6cd]">
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#44474d]">
                    Campaign Prevalence
                  </span>
                  <span className="text-xs text-[#111c2d]">
                    Observed across active scam campaigns
                  </span>
                </div>
                <span className="text-xl font-black text-[#EF4444]">
                  {activeFlag.prevalence || '85%'}
                </span>
              </div>
            </div>

            {/* Quick Trigger Selector for current active item */}
            <div className="mt-8 pt-6 border-t border-[#c5c6cd]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] block mb-3">
                Inspect Other Indicators in this Sample:
              </span>
              <div className="flex flex-wrap gap-2">
                {!isViewingPastScan &&
                  Object.entries(activeModule.flags).map(([key, flag]) => (
                    <button
                      key={key}
                      onClick={() => setActiveFlagKey(key)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        activeFlagKey === key
                          ? 'bg-[#000000] text-white shadow-xs'
                          : 'bg-[#f0f3ff] hover:bg-[#dee8ff] text-[#111c2d]'
                      }`}
                    >
                      {flag.title}
                    </button>
                  ))}

                {isViewingPastScan &&
                  activePastScan?.deceptiveTriggers.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveFlagKey(t.phrase)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        activeFlagKey === t.phrase
                          ? 'bg-[#000000] text-white shadow-xs'
                          : 'bg-[#f0f3ff] hover:bg-[#dee8ff] text-[#111c2d]'
                      }`}
                    >
                      {t.tactic}
                    </button>
                  ))}
              </div>
            </div>
          </div>

          {/* Module Navigation Footer Card */}
          <div className="bg-[#111c2d] text-white p-6 rounded-3xl shadow-md flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[#93c5fd]">
                READY TO TEST LIVE DATA?
              </span>
              <span className="text-sm font-semibold">
                Scan suspicious content from your own inbox
              </span>
            </div>
            <button
              onClick={onStartScan}
              className="bg-white text-[#000000] px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#e7eeff] transition-all cursor-pointer shrink-0"
            >
              Start Live Scan
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Red Flag Quiz Challenge */}
      <section className="bg-white p-8 sm:p-10 rounded-3xl shadow-sm border border-[#c5c6cd]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#dee8ff] flex items-center justify-center text-[#4b41e1]">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#111c2d]">
              Spot the Red Flag — Interactive Knowledge Check
            </h2>
            <p className="text-xs sm:text-sm text-[#44474d]">
              Which of the following elements is the strongest indicator of a fraudulent message?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[
            {
              id: 0,
              text: 'A personalized greeting with your verified full name and account ending digits',
              isCorrect: false,
              explanation: 'Legitimate institutions routinely include verified account digits and real customer names.',
            },
            {
              id: 1,
              text: 'Urgent demand to verify credentials within 2 hours to prevent permanent account suspension',
              isCorrect: true,
              explanation: 'Correct! Manufactured time pressure paired with catastrophic consequences is classic social engineering.',
            },
            {
              id: 2,
              text: 'An email sent from an official domain like "@paypal.com" with SPF and DKIM authentication pass',
              isCorrect: false,
              explanation: 'Cryptographically signed emails from authentic root domains are standard authentication indicators.',
            },
            {
              id: 3,
              text: 'A routine monthly statement notification without urgent action links',
              isCorrect: false,
              explanation: 'Routine statements without urgent links are standard service communications.',
            },
          ].map((option) => (
            <button
              key={option.id}
              onClick={() => {
                setQuizAnswer(option.id);
                setQuizSubmitted(true);
              }}
              className={`p-5 rounded-2xl text-left border text-sm font-medium transition-all cursor-pointer ${
                quizSubmitted && option.isCorrect
                  ? 'bg-[#ecfdf5] border-[#10B981] text-[#065f46]'
                  : quizSubmitted && quizAnswer === option.id && !option.isCorrect
                  ? 'bg-[#fef2f2] border-[#EF4444] text-[#991b1b]'
                  : quizAnswer === option.id
                  ? 'border-[#000000] bg-[#f0f3ff]'
                  : 'border-[#c5c6cd] hover:border-[#4b41e1] bg-[#f9f9ff]'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5">
                  {quizSubmitted && option.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  ) : quizSubmitted && quizAnswer === option.id && !option.isCorrect ? (
                    <AlertTriangle className="w-5 h-5 text-[#EF4444]" />
                  ) : (
                    <span className="w-5 h-5 rounded-full border border-[#c5c6cd] flex items-center justify-center text-xs">
                      {String.fromCharCode(65 + option.id)}
                    </span>
                  )}
                </div>
                <div>
                  <p>{option.text}</p>
                  {quizSubmitted && quizAnswer === option.id && (
                    <p className="mt-2 text-xs opacity-90 font-normal">
                      {option.explanation}
                    </p>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {quizSubmitted && (
          <div className="flex items-center justify-between pt-4 border-t border-[#c5c6cd]">
            <span className="text-xs font-semibold text-[#44474d]">
              {quizAnswer === 1 ? '🎉 Great job! You nailed the key indicator.' : 'Review the feedback above and keep practicing!'}
            </span>
            <button
              onClick={() => {
                setQuizAnswer(null);
                setQuizSubmitted(false);
              }}
              className="text-xs font-bold text-[#4b41e1] hover:underline cursor-pointer"
            >
              Reset Quiz
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
