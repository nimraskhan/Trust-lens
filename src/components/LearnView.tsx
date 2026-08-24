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
} from 'lucide-react';
import { LEARNING_MODULES } from '../data/learningModules';

interface LearnViewProps {
  onStartScan: () => void;
}

export const LearnView: React.FC<LearnViewProps> = ({ onStartScan }) => {
  const [currentModuleIndex, setCurrentModuleIndex] = useState(1); // Default to Module 2 as in Image 5
  const activeModule = LEARNING_MODULES[currentModuleIndex] || LEARNING_MODULES[0];

  // Active highlighted flag key
  const [activeFlagKey, setActiveFlagKey] = useState<string>('urgency');

  // Quiz state for practice challenge
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeFlag =
    activeModule.flags[activeFlagKey] ||
    Object.values(activeModule.flags)[0] || {
      id: 'default',
      key: 'default',
      title: 'Warning Indicator',
      desc: 'Hover or click any highlighted word on the left to deconstruct the attacker tactic.',
      defense: 'Always independently verify messages.',
      icon: 'brain',
      color: 'bg-red-500',
      iconColor: 'text-red-500',
      prevalence: '85%',
      tag: 'Phishing Signal',
    };

  const handleNextModule = () => {
    if (currentModuleIndex < LEARNING_MODULES.length - 1) {
      const nextIdx = currentModuleIndex + 1;
      setCurrentModuleIndex(nextIdx);
      const firstKey = Object.keys(LEARNING_MODULES[nextIdx].flags)[0];
      setActiveFlagKey(firstKey || 'urgency');
    }
  };

  const handlePrevModule = () => {
    if (currentModuleIndex > 0) {
      const prevIdx = currentModuleIndex - 1;
      setCurrentModuleIndex(prevIdx);
      const firstKey = Object.keys(LEARNING_MODULES[prevIdx].flags)[0];
      setActiveFlagKey(firstKey || 'urgency');
    }
  };

  return (
    <div className="flex flex-col w-full max-w-[1280px] mx-auto px-4 md:px-10 py-10">
      {/* Header & Progress Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#c5c6cd]">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold text-[#4b41e1] uppercase tracking-widest bg-[#e2dfff]/40 border border-[#c3c0ff]/60 px-3 py-1 rounded-full">
              TrustLens Academy
            </span>
            <span className="text-xs text-[#44474d]">
              Interactive Threat Deconstruction
            </span>
          </div>
          <h1 className="text-3xl font-bold text-[#111c2d] tracking-tight">
            {activeModule.title}
          </h1>
          <p className="text-sm text-[#44474d] max-w-2xl mt-1 leading-relaxed">
            {activeModule.subtitle}
          </p>
        </div>

        {/* Module Steps Navigation */}
        <div className="flex items-center gap-4 bg-white px-5 py-3 rounded-2xl shadow-xs border border-[#c5c6cd]">
          <div className="flex flex-col text-right">
            <span className="text-xs font-bold text-[#111c2d]">
              Module {currentModuleIndex + 1} of {LEARNING_MODULES.length}
            </span>
            <div className="flex items-center gap-1.5 mt-1.5">
              {LEARNING_MODULES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setCurrentModuleIndex(idx);
                    const firstKey = Object.keys(LEARNING_MODULES[idx].flags)[0];
                    setActiveFlagKey(firstKey || 'urgency');
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === currentModuleIndex
                      ? 'w-6 bg-[#000000]'
                      : 'w-2 bg-[#d8e3fb] hover:bg-[#b9c7e4]'
                  }`}
                  title={`Go to Module ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1 border-l border-[#c5c6cd] pl-3">
            <button
              onClick={handlePrevModule}
              disabled={currentModuleIndex === 0}
              className={`p-2 rounded-lg transition-colors ${
                currentModuleIndex === 0
                  ? 'text-[#c5c6cd] cursor-not-allowed'
                  : 'text-[#111c2d] hover:bg-[#e7eeff] cursor-pointer'
              }`}
              title="Previous Module"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNextModule}
              disabled={currentModuleIndex === LEARNING_MODULES.length - 1}
              className={`p-2 rounded-lg transition-colors ${
                currentModuleIndex === LEARNING_MODULES.length - 1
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

      {/* Main Interactive Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Left Column: Suspicious Message Viewer (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-md border border-[#c5c6cd] overflow-hidden flex flex-col">
          {/* Header Bar: Sender Info & Red Flag Count */}
          <div className="bg-[#f0f3ff] px-6 py-4 border-b border-[#c5c6cd] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#dee8ff] flex items-center justify-center font-bold text-xs text-[#000000]">
                {activeModule.senderName.slice(0, 2).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#111c2d]">
                  {activeModule.senderName}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-mono text-[#44474d]">
                    {activeModule.senderAddress}
                  </span>
                  {activeModule.flags['sender'] && (
                    <button
                      onClick={() => setActiveFlagKey('sender')}
                      className={`text-[10px] px-1.5 py-0.2 rounded font-bold uppercase cursor-pointer ${
                        activeFlagKey === 'sender'
                          ? 'bg-red-600 text-white'
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      Homoglyph 1≠l
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-[#EF4444] bg-[#ffdad6]/60 px-3 py-1.5 rounded-full">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{activeModule.flagsFoundCount} Red Flags Detected</span>
            </div>
          </div>

          {/* Message Body with Interactive Hotspot Highlights */}
          <div className="p-8 sm:p-10 flex-grow font-sans text-base sm:text-lg leading-relaxed text-[#111c2d] space-y-6">
            <p className="font-medium text-[#44474d]">Dear Customer,</p>

            <p className="leading-relaxed">
              We have detected unusual activity on your account. To prevent
              immediate suspension, you must act{' '}
              <button
                onClick={() => setActiveFlagKey('urgency')}
                onMouseEnter={() => setActiveFlagKey('urgency')}
                className={`font-black px-2 py-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                  activeFlagKey === 'urgency'
                    ? 'bg-[#EF4444] text-white shadow-md scale-105'
                    : 'bg-[#ffdad6] text-[#EF4444] hover:bg-[#EF4444]/20'
                }`}
              >
                <span>IMMEDIATELY</span>
                <span className="text-[10px] opacity-75">⚠️</span>
              </button>
              .
            </p>

            <p className="leading-relaxed">
              Please{' '}
              <button
                onClick={() =>
                  setActiveFlagKey(activeModule.flags['action'] ? 'action' : 'microfee')
                }
                onMouseEnter={() =>
                  setActiveFlagKey(activeModule.flags['action'] ? 'action' : 'microfee')
                }
                className={`font-black px-2 py-0.5 rounded transition-all cursor-pointer inline-flex items-center gap-1 ${
                  activeFlagKey === 'action' || activeFlagKey === 'microfee'
                    ? 'bg-[#F59E0B] text-white shadow-md scale-105'
                    : 'bg-[#fef3c7] text-[#D97706] hover:bg-[#F59E0B]/20'
                }`}
              >
                <span>VERIFY YOUR IDENTITY</span>
                <span className="text-[10px] opacity-75">🔍</span>
              </button>{' '}
              by clicking the secure link below:
            </p>

            {/* Fake Action Button Payload Link */}
            <div className="py-2">
              <button
                onClick={() => setActiveFlagKey('link')}
                onMouseEnter={() => setActiveFlagKey('link')}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer flex items-center justify-center gap-2 border ${
                  activeFlagKey === 'link'
                    ? 'bg-[#EF4444] text-white border-transparent shadow-lg scale-[1.02]'
                    : 'bg-[#000000] text-white hover:bg-[#000000]/85 border-transparent'
                }`}
              >
                <span>{activeModule.actionButtonText || 'Secure Verification'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
              <span className="block text-[11px] font-mono text-[#EF4444] mt-1.5 opacity-80">
                Destination URL: {activeModule.actionButtonUrl || 'http://secure-update-paypa1.net/auth'}
              </span>
            </div>

            <p className="text-sm text-[#44474d] italic">
              Failure to do so within 24 hours will result in a permanent lock on
              your funds.
            </p>

            <div className="pt-6 border-t border-[#c5c6cd] text-xs text-[#44474d] space-y-1">
              <p>Thank you for choosing our services.</p>
              <p className="font-semibold text-[#111c2d]">
                {activeModule.footerSignoff || 'Security Team'}
              </p>
              <p className="font-mono text-[10px]">
                Reference ID: {activeModule.referenceId || '#892-AB-991'}
              </p>
            </div>
          </div>

          {/* Interactive Hint Ribbon */}
          <div className="bg-[#f0f3ff] px-6 py-3 border-t border-[#c5c6cd] flex items-center justify-between text-xs text-[#44474d]">
            <span className="flex items-center gap-1.5">
              <MousePointerClick className="w-3.5 h-3.5 text-[#4b41e1]" />
              Click or hover any highlighted trigger to reveal its anatomy
            </span>
            <span className="font-semibold text-[#111c2d]">
              {Object.keys(activeModule.flags).length} triggers available
            </span>
          </div>
        </div>

        {/* Right Column: Dynamic Analysis Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Active Flag Deconstruction Panel */}
          <div className="bg-white p-8 rounded-3xl shadow-md border border-[#c5c6cd] flex-grow flex flex-col justify-between relative overflow-hidden transition-all duration-300">
            <div>
              {/* Flag Pill Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#ffdad6] text-[#EF4444] flex items-center justify-center shadow-xs">
                  <Brain className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#ffdad6] text-[#EF4444]">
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
                    Observed across active scam kits
                  </span>
                </div>
                <span className="text-xl font-black text-[#EF4444]">
                  {activeFlag.prevalence || '85%'}
                </span>
              </div>
            </div>

            {/* Quick Trigger Selector */}
            <div className="mt-8 pt-6 border-t border-[#c5c6cd]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] block mb-3">
                Inspect Other Module Indicators:
              </span>
              <div className="flex flex-wrap gap-2">
                {Object.entries(activeModule.flags).map(([key, flag]) => (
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
              </div>
            </div>
          </div>

          {/* Module Navigation Footer Card */}
          <div className="bg-[#111c2d] text-white p-6 rounded-3xl shadow-md flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[#93c5fd]">
                READY TO TEST YOUR KNOWLEDGE?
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
              Spot the Phishing Red Flag — Quick Check
            </h2>
            <p className="text-xs sm:text-sm text-[#44474d]">
              Which of the following elements is the strongest indicator of a fraudulent email?
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {[
            {
              id: 0,
              text: 'A personalized greeting with your verified full name and account ending digits',
              isCorrect: false,
              explanation: 'Legitimate institutions routinely include verified account digits and real names.',
            },
            {
              id: 1,
              text: 'Urgent demand to verify credentials within 2 hours to prevent permanent account suspension',
              isCorrect: true,
              explanation: 'Correct! Manufactured time pressure paired with catastrophic consequences is classic social engineering.',
            },
            {
              id: 2,
              text: 'An email sent from an official domain like "@paypal.com" with SPF and DKIM pass',
              isCorrect: false,
              explanation: 'Cryptographically signed emails from root domains are standard authentication indicators.',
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
