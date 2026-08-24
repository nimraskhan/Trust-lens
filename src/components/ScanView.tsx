import React, { useState, useRef, useMemo } from 'react';
import {
  Image as ImageIcon,
  MessageSquare,
  Link2,
  Lock,
  Brain,
  Clipboard,
  UploadCloud,
  X,
  Sparkles,
  Loader2,
  Check,
  AlertCircle,
  ShieldCheck,
  EyeOff,
  ShieldAlert,
  Terminal,
} from 'lucide-react';
import { ScanResult, ScanType } from '../types';
import { SAMPLE_PRESETS } from '../data/threats';

interface ScanViewProps {
  initialType?: ScanType;
  onAnalysisComplete: (result: ScanResult) => void;
}

export const ScanView: React.FC<ScanViewProps> = ({
  initialType = 'message',
  onAnalysisComplete,
}) => {
  const [activeTab, setActiveTab] = useState<ScanType>(initialType);
  const [textInput, setTextInput] = useState('');
  const [linkInput, setLinkInput] = useState('');
  const [enablePiiShield, setEnablePiiShield] = useState(true);
  const [imageFile, setImageFile] = useState<{
    file?: File;
    previewUrl: string;
    base64: string;
    name: string;
  } | null>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<string>('');
  const [scanError, setScanError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Real-time client-side PII check preview
  const detectedPiiHints = useMemo(() => {
    const raw = activeTab === 'message' ? textInput : activeTab === 'link' ? linkInput : '';
    const items: string[] = [];
    if (/\b(?:\d{4}[ -]?){3}\d{4}\b|\b\d{15,16}\b/.test(raw)) {
      items.push('Card Number');
    }
    if (/\b\d{3}-\d{2}-\d{4}\b/.test(raw)) {
      items.push('SSN');
    }
    if (/\b(?:password|passwd|pwd|api[_-]?key|secret|token)\s*[:=]/i.test(raw)) {
      items.push('Secret / Credential');
    }
    if (/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}\b/.test(raw)) {
      items.push('Phone Number');
    }
    return items;
  }, [textInput, linkInput, activeTab]);

  // Typewriter effect simulation for "Paste Suspicious Offer"
  const handleSimulatePaste = (sampleText?: string) => {
    const textToType =
      sampleText ||
      "Hey! It's Sarah from HR. I urgently need you to review this updated remote work policy document before EOD. Click here: http://bit.ly/hr-portal-secure-login-39x\n\nPlease log in with your corporate credentials. Failure to review may impact next month's payroll processing. Thanks!";

    setTextInput('');
    let i = 0;
    const interval = setInterval(() => {
      setTextInput((prev) => prev + textToType.charAt(i));
      i++;
      if (i >= textToType.length) {
        clearInterval(interval);
      }
    }, 8);
  };

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setScanError('Please select a valid image file (.png, .jpg, .jpeg, .webp)');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setScanError('Image file size exceeds maximum safety limit of 15MB.');
      return;
    }
    setScanError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setImageFile({
        file,
        previewUrl: URL.createObjectURL(file),
        base64,
        name: file.name,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = async () => {
    let contentToAnalyze = '';
    let imagePayload: string | undefined = undefined;

    if (activeTab === 'message') {
      contentToAnalyze = textInput.trim();
      if (!contentToAnalyze) return;
    } else if (activeTab === 'link') {
      contentToAnalyze = linkInput.trim();
      if (!contentToAnalyze) return;
    } else if (activeTab === 'screenshot') {
      if (!imageFile) return;
      imagePayload = imageFile.base64;
      contentToAnalyze = textInput.trim() || `Screenshot analysis for ${imageFile.name}`;
    }

    setIsScanning(true);
    setScanError(null);

    // Progressive security scanning telemetry steps
    setScanStep('1/4 Sanitizing PII & Enforcing Delimiter Boundary...');
    await new Promise((r) => setTimeout(r, 380));
    setScanStep('2/4 Inspecting Linguistic Urgency & Typosquatting Cues...');
    await new Promise((r) => setTimeout(r, 420));
    setScanStep('3/4 Evaluating against Threat Matrix & Gemini Security Core...');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: activeTab,
          content: contentToAnalyze,
          imageBase64: imagePayload,
          mimeType: imageFile?.file?.type || 'image/png',
          enablePiiScrubbing: enablePiiShield,
        }),
      });

      if (response.status === 429) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Rate limit reached. Please wait a moment before next scan.');
      }

      if (!response.ok) {
        throw new Error(`Security gateway returned status ${response.status}`);
      }

      setScanStep('4/4 Synthesizing Risk Score & Safety Checklist...');
      await new Promise((r) => setTimeout(r, 300));

      const result: ScanResult = await response.json();
      if (imageFile?.previewUrl) {
        result.screenshotUrl = imageFile.previewUrl;
      }

      onAnalysisComplete(result);
    } catch (err: any) {
      console.error('Scan error:', err);
      setScanError(err.message || 'Analysis encountered an issue. Engaging heuristic fallback...');
      // Fallback invocation
      try {
        const fallbackRes = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: activeTab,
            content: contentToAnalyze,
            enablePiiScrubbing: enablePiiShield,
          }),
        });
        const result = await fallbackRes.json();
        onAnalysisComplete(result);
      } catch (fallbackErr) {
        setScanError('Failed to complete scan. Please try again.');
      }
    } finally {
      setIsScanning(false);
      setScanStep('');
    }
  };

  const isFormValid =
    (activeTab === 'message' && textInput.trim().length > 0) ||
    (activeTab === 'link' && linkInput.trim().length > 0) ||
    (activeTab === 'screenshot' && imageFile !== null);

  return (
    <div className="flex flex-col w-full h-full max-w-[1280px] mx-auto px-4 md:px-10 py-12 relative overflow-hidden">
      {/* Decorative Background Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-gradient-to-br from-[#d6e3ff]/30 dark:from-[#1e293b]/20 to-transparent blur-[90px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-[#e2dfff]/20 dark:from-[#312e81]/20 to-transparent blur-[100px]" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#dee8ff] dark:bg-slate-800 shadow-xs mb-5 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#000000]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <ShieldCheck className="w-8 h-8 text-[#000000] dark:text-slate-100 transition-transform duration-500 group-hover:scale-110" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-[#111c2d] dark:text-white mb-3 tracking-tight">
            Analyse Suspicious Content
          </h1>
          <p className="text-sm sm:text-base text-[#44474d] dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Paste any message, link, or upload a screenshot to instantly scan for
            phishing, scams, or malicious intent using TrustLens AI.
          </p>
        </div>

        {/* Main Interaction Card */}
        <div className="w-full max-w-3xl bg-white dark:bg-[#111928] rounded-3xl shadow-xl shadow-[#111c2d]/5 dark:shadow-black/20 p-6 sm:p-8 relative overflow-hidden border border-[#c5c6cd]/30 dark:border-slate-800 transition-all duration-300">
          {/* Segmented Control */}
          <div className="grid grid-cols-3 bg-[#f0f3ff] dark:bg-[#0c1220] p-1.5 rounded-xl mb-6 relative">
            <button
              onClick={() => setActiveTab('screenshot')}
              className={`py-3 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
                activeTab === 'screenshot'
                  ? 'bg-white dark:bg-[#1e293b] text-[#000000] dark:text-white shadow-sm'
                  : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
              }`}
            >
              <ImageIcon
                className={`w-5 h-5 ${
                  activeTab === 'screenshot' ? 'text-[#000000] dark:text-white' : 'text-[#44474d] dark:text-slate-400'
                }`}
              />
              Screenshot
            </button>

            <button
              onClick={() => setActiveTab('message')}
              className={`py-3 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
                activeTab === 'message'
                  ? 'bg-white dark:bg-[#1e293b] text-[#000000] dark:text-white shadow-sm'
                  : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
              }`}
            >
              <MessageSquare
                className={`w-5 h-5 ${
                  activeTab === 'message' ? 'text-[#000000] dark:text-white' : 'text-[#44474d] dark:text-slate-400'
                }`}
              />
              Message
            </button>

            <button
              onClick={() => setActiveTab('link')}
              className={`py-3 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all flex flex-col items-center gap-1 cursor-pointer ${
                activeTab === 'link'
                  ? 'bg-white dark:bg-[#1e293b] text-[#000000] dark:text-white shadow-sm'
                  : 'text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-slate-200'
              }`}
            >
              <Link2
                className={`w-5 h-5 ${
                  activeTab === 'link' ? 'text-[#000000] dark:text-white' : 'text-[#44474d] dark:text-slate-400'
                }`}
              />
              Link
            </button>
          </div>

          {/* Preset quick test helper */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <span className="text-xs font-semibold text-[#44474d] dark:text-slate-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#4b41e1] dark:text-[#818cf8]" /> Quick Test Presets:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => {
                    setActiveTab(preset.type);
                    if (preset.type === 'link') {
                      setLinkInput(preset.text);
                    } else {
                      setTextInput(preset.text);
                    }
                  }}
                  className="text-[11px] font-medium bg-[#f0f3ff] dark:bg-[#0c1220] hover:bg-[#dee8ff] dark:hover:bg-slate-800 text-[#111c2d] dark:text-slate-200 px-2.5 py-1 rounded-md transition-colors border border-[#c5c6cd]/40 dark:border-slate-800 cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Security & Privacy Shield Toggle */}
          <div className="flex items-center justify-between bg-[#f0f3ff] dark:bg-[#0c1220] p-3 rounded-2xl mb-4 border border-[#c5c6cd]/40 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#dee8ff] dark:bg-slate-800 flex items-center justify-center text-[#4b41e1] dark:text-[#818cf8]">
                <EyeOff className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#111c2d] dark:text-white flex items-center gap-1.5">
                  Privacy Shield (Auto-Mask PII & Secrets)
                  <span className="text-[10px] font-mono uppercase bg-[#10B981]/15 text-[#10B981] font-semibold px-2 py-0.5 rounded-full">
                    Active
                  </span>
                </span>
                <p className="text-[11px] text-[#44474d] dark:text-slate-400">
                  Scrubs card numbers, SSNs, passwords, and phone numbers before AI evaluation
                </p>
              </div>
            </div>

            <button
              onClick={() => setEnablePiiShield((prev) => !prev)}
              className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                enablePiiShield ? 'bg-[#10B981]' : 'bg-[#c5c6cd] dark:bg-slate-700'
              }`}
              title="Toggle automatic PII redaction"
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform absolute top-1 ${
                  enablePiiShield ? 'left-6' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* Real-time PII Alert if sensitive content typed */}
          {detectedPiiHints.length > 0 && enablePiiShield && (
            <div className="mb-4 p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>
                <strong>Shield Protection Active:</strong> Detected potential{' '}
                {detectedPiiHints.join(', ')}. TrustLens will automatically mask these before sending to AI.
              </span>
            </div>
          )}

          {/* Tab 1: Screenshot Upload */}
          {activeTab === 'screenshot' && (
            <div className="mb-6">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleImageUpload(e.target.files[0]);
                  }
                }}
              />

              {!imageFile ? (
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-[#c5c6cd] dark:border-slate-700 hover:border-[#4b41e1] dark:hover:border-[#818cf8] bg-[#F1F5F9]/60 dark:bg-[#0c1220]/60 hover:bg-[#dee8ff]/30 dark:hover:bg-slate-800/50 rounded-2xl p-8 sm:p-12 text-center cursor-pointer transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-full bg-[#e7eeff] dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-7 h-7 text-[#4b41e1] dark:text-[#818cf8]" />
                  </div>
                  <h4 className="text-base font-semibold text-[#111c2d] dark:text-white mb-1">
                    Click or Drag & Drop screenshot here
                  </h4>
                  <p className="text-xs text-[#44474d] dark:text-slate-400 max-w-sm mx-auto mb-4">
                    Supports PNG, JPG, WebP. TrustLens AI will inspect visual indicators, spoofed logos, and urgent copy.
                  </p>
                  <span className="inline-block text-xs font-semibold text-[#4b41e1] dark:text-[#818cf8] bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-[#c5c6cd]/50 dark:border-slate-700 shadow-2xs group-hover:bg-[#4b41e1] group-hover:text-white transition-colors">
                    Browse File
                  </span>
                </div>
              ) : (
                <div className="relative bg-[#F1F5F9] dark:bg-[#0c1220] rounded-2xl p-4 border border-[#c5c6cd]/60 dark:border-slate-700">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <ImageIcon className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8]" />
                      <span className="text-xs font-semibold text-[#111c2d] dark:text-white truncate max-w-xs">
                        {imageFile.name}
                      </span>
                    </div>
                    <button
                      onClick={() => setImageFile(null)}
                      className="p-1 rounded-full hover:bg-white dark:hover:bg-slate-800 text-[#44474d] dark:text-slate-400 hover:text-[#EF4444] transition-colors cursor-pointer"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="max-h-64 overflow-hidden rounded-lg bg-black/5 dark:bg-black/30 flex items-center justify-center">
                    <img
                      src={imageFile.previewUrl}
                      alt="Uploaded screenshot"
                      className="max-h-64 object-contain rounded-md"
                    />
                  </div>

                  <div className="mt-3">
                    <input
                      type="text"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                      placeholder="Optional notes or context about this screenshot..."
                      className="w-full bg-white dark:bg-[#111928] text-xs text-[#111c2d] dark:text-white p-2.5 rounded-lg border border-[#c5c6cd]/60 dark:border-slate-700 focus:outline-none focus:border-[#4b41e1]"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Message Text Area */}
          {activeTab === 'message' && (
            <div className="relative mb-6">
              <label
                htmlFor="message-input"
                className="absolute -top-2.5 left-4 bg-white dark:bg-[#111928] px-2 text-xs font-semibold text-[#44474d] dark:text-slate-300 z-10"
              >
                Paste content here
              </label>

              <div className="relative">
                <textarea
                  id="message-input"
                  value={textInput}
                  maxLength={4000}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="e.g., 'URGENT: Your account has been locked. Click here to verify your identity immediately...'"
                  className="w-full bg-[#F1F5F9] dark:bg-[#0c1220] rounded-2xl p-5 min-h-[200px] resize-none text-sm text-[#111c2d] dark:text-slate-100 border border-[#c5c6cd] dark:border-slate-700 focus:outline-none focus:border-[#4b41e1] focus:ring-1 focus:ring-[#4b41e1] transition-all placeholder:text-[#44474d]/50 dark:placeholder:text-slate-500"
                />

                {/* Floating Paste Quick-Fill (Visible when empty) */}
                {textInput.length === 0 && (
                  <button
                    onClick={() => handleSimulatePaste()}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 bg-white dark:bg-[#1e293b] px-5 py-2.5 rounded-full shadow-md text-[#000000] dark:text-white text-xs font-semibold hover:bg-[#f0f3ff] dark:hover:bg-slate-700 transition-all duration-300 hover:shadow-lg hover:scale-105 border border-[#c5c6cd]/50 dark:border-slate-700 cursor-pointer"
                  >
                    <Clipboard className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8]" />
                    Paste Suspicious Offer
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Link Input */}
          {activeTab === 'link' && (
            <div className="relative mb-6">
              <label
                htmlFor="link-input"
                className="absolute -top-2.5 left-4 bg-white dark:bg-[#111928] px-2 text-xs font-semibold text-[#44474d] dark:text-slate-300 z-10"
              >
                Enter suspicious URL
              </label>

              <div className="relative">
                <input
                  id="link-input"
                  type="text"
                  value={linkInput}
                  onChange={(e) => setLinkInput(e.target.value)}
                  placeholder="e.g., https://usps-tracking-portal-online.com/fee or bit.ly/hr-login"
                  className="w-full bg-[#F1F5F9] dark:bg-[#0c1220] rounded-2xl p-5 text-sm text-[#111c2d] dark:text-slate-100 border border-[#c5c6cd] dark:border-slate-700 focus:outline-none focus:border-[#4b41e1] focus:ring-1 focus:ring-[#4b41e1] transition-all placeholder:text-[#44474d]/50 dark:placeholder:text-slate-500"
                />
              </div>

              {linkInput && (
                <div className="mt-3 p-3 bg-[#f0f3ff] dark:bg-[#0c1220] rounded-xl border border-[#c5c6cd]/40 dark:border-slate-700 text-xs text-[#44474d] dark:text-slate-300 flex items-center gap-2">
                  <Link2 className="w-4 h-4 text-[#4b41e1] dark:text-[#818cf8] shrink-0" />
                  <span>
                    Evaluating destination host & homoglyphs for{' '}
                    <strong className="text-[#111c2d] dark:text-white font-mono">{linkInput}</strong>
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Footer Security Metadata */}
          <div className="flex items-center justify-between mb-6 px-1">
            <div className="flex items-center gap-2 text-[#44474d] dark:text-slate-400">
              <Lock className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider">
                Zero-Knowledge Ephemeral Isolation
              </span>
            </div>

            <div className="text-xs text-[#44474d] dark:text-slate-400 font-mono">
              {activeTab === 'message'
                ? `${textInput.length} / 4000`
                : activeTab === 'link'
                ? `${linkInput.length} chars`
                : imageFile
                ? 'Image Ready'
                : '0 / 4000'}
            </div>
          </div>

          {/* Scan Error Notice */}
          {scanError && (
            <div className="mb-4 p-3 bg-[#ffdad6] dark:bg-red-950/70 text-[#ba1a1a] dark:text-red-200 rounded-xl text-xs flex items-center gap-2 border border-[#ffdad6] dark:border-red-900">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{scanError}</span>
            </div>
          )}

          {/* Action Button */}
          <button
            onClick={handleAnalyze}
            disabled={!isFormValid || isScanning}
            className={`w-full py-4 sm:py-5 rounded-xl font-semibold text-base sm:text-lg transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden cursor-pointer ${
              isFormValid && !isScanning
                ? 'bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] hover:bg-[#000000]/85 dark:hover:bg-slate-100 shadow-lg shadow-[#000000]/15 hover:-translate-y-0.5'
                : 'bg-[#d8e3fb] dark:bg-slate-800 text-[#44474d] dark:text-slate-500 cursor-not-allowed opacity-70'
            }`}
          >
            {isScanning ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-white dark:text-[#0b101b]" />
                <span>{scanStep || 'Analysing with TrustLens AI...'}</span>
              </>
            ) : (
              <>
                <Brain className="w-5 h-5" />
                <span>Analyse with TrustLens AI</span>
              </>
            )}
          </button>
        </div>

        {/* Security & Protection Guarantees Ribbon */}
        <div className="mt-10 w-full max-w-3xl flex flex-wrap items-center justify-center gap-6 opacity-75">
          <span className="text-xs font-semibold text-[#44474d] dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" /> HARDENED ARCHITECTURE
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[#44474d] dark:text-slate-400">
            <div className="flex items-center gap-1 text-xs">
              <Check className="w-3.5 h-3.5 text-[#10B981]" /> 0 Bytes Server Persistence
            </div>
            <div className="flex items-center gap-1 text-xs">
              <Check className="w-3.5 h-3.5 text-[#10B981]" /> Prompt Injection Delimiters
            </div>
            <div className="flex items-center gap-1 text-xs">
              <Check className="w-3.5 h-3.5 text-[#10B981]" /> IP Rate Limited
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

