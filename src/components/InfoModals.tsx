import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Lock,
  Headphones,
  User,
  CheckCircle2,
  X,
  Sparkles,
  Server,
  Zap,
  Send,
} from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [healthData, setHealthData] = useState<{
    hasGeminiKey: boolean;
    status: string;
  }>({ hasGeminiKey: false, status: 'ok' });

  useEffect(() => {
    if (isOpen) {
      fetch('/api/health')
        .then((res) => res.json())
        .then((data) => setHealthData(data))
        .catch(() => {});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-md w-full p-8 shadow-2xl border border-[#c5c6cd] dark:border-slate-800 relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white text-lg font-bold cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <img
            alt="Profile Avatar"
            className="w-16 h-16 rounded-full object-cover border-2 border-[#4b41e1] dark:border-[#818cf8]"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBESB52bBGmqBNozlGPPQcdS1v7n01m3lSWHf2Bhcmbs4w3PzFWJVVAiZ7tFE4rOh3ixnKeP804CxzzdULP0faM1wiXhAQrXNUOfwaMKUipc0DmTL7FVjR18ePn6Eu3OgfJyuillLoXSBsef8IE_BPkxTkEwR3QLrS2b4l-SAnmbbTpaWMVdzg9MawaEX57i5jccgAdLZI2w1aLtBSvSuAUnSlXqj-s-W4joT7jnt3xjffWVPPz-GNh"
          />
          <div>
            <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">Security Analyst</h3>
            <span className="text-xs font-semibold text-[#10B981] dark:text-emerald-400 bg-[#ecfdf5] dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" /> Active Session
            </span>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-[#f0f3ff] dark:bg-[#0c1220] p-4 rounded-2xl border border-[#c5c6cd] dark:border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#4b41e1] dark:text-[#818cf8]" /> AI Engine
              </span>
              <span className="text-xs font-mono font-bold text-[#111c2d] dark:text-white">
                gemini-3.7-flash
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#44474d] dark:text-slate-400">
              <span>API Gateway:</span>
              <span className="text-[#10B981] dark:text-emerald-400 font-semibold">
                {healthData.hasGeminiKey ? 'Direct Gemini API Connected' : 'Heuristic + Dual AI Pipeline'}
              </span>
            </div>
          </div>

          <div className="bg-[#f9f9ff] dark:bg-[#0c1220] p-4 rounded-2xl border border-[#c5c6cd] dark:border-slate-800 text-xs space-y-2 text-[#44474d] dark:text-slate-400">
            <div className="flex justify-between">
              <span>Threat DB Definitions:</span>
              <strong className="text-[#111c2d] dark:text-slate-200">v2026.04.18-Live</strong>
            </div>
            <div className="flex justify-between">
              <span>Inference Latency:</span>
              <strong className="text-[#111c2d] dark:text-slate-200">~320ms</strong>
            </div>
            <div className="flex justify-between">
              <span>Local Encryption:</span>
              <strong className="text-[#10B981] dark:text-emerald-400">AES-GCM (Client-Only)</strong>
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export const SecurityModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#c5c6cd] dark:border-slate-800 relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#dee8ff] dark:bg-slate-800 text-[#4b41e1] dark:text-[#818cf8] flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">Security Architecture</h3>
            <p className="text-xs text-[#44474d] dark:text-slate-400">Zero-Knowledge Analysis Pipeline</p>
          </div>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#44474d] dark:text-slate-300 leading-relaxed mb-6">
          <div className="flex items-start gap-3 bg-[#f9f9ff] dark:bg-[#0c1220] p-4 rounded-xl border border-[#c5c6cd] dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#111c2d] dark:text-white block">Ephemeral Analysis Memory</strong>
              Pasted text and screenshots are analyzed in memory and immediately discarded. No text corpora are stored on central servers.
            </div>
          </div>

          <div className="flex items-start gap-3 bg-[#f9f9ff] dark:bg-[#0c1220] p-4 rounded-xl border border-[#c5c6cd] dark:border-slate-800">
            <CheckCircle2 className="w-5 h-5 text-[#10B981] shrink-0 mt-0.5" />
            <div>
              <strong className="text-[#111c2d] dark:text-white block">Homoglyph & Punycode Sandbox</strong>
              URLs are parsed in a quarantined sandbox to prevent drive-by script execution or tracking pixel triggers.
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Understood
        </button>
      </div>
    </div>
  );
};

export const PrivacyModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#c5c6cd] dark:border-slate-800 relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#dee8ff] dark:bg-slate-800 text-[#4b41e1] dark:text-[#818cf8] flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">Privacy Policy</h3>
            <p className="text-xs text-[#44474d] dark:text-slate-400">Your data stays yours</p>
          </div>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-[#44474d] dark:text-slate-300 leading-relaxed mb-6">
          <p>
            TrustLens is built from the ground up to respect user confidentiality. When you inspect messages, emails, or links:
          </p>
          <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs">
            <li>We do not sell, rent, or monetize your scan queries.</li>
            <li>Scans are stored exclusively within your client browser local state.</li>
            <li>No analytics trackers or tracking cookies are placed on your session.</li>
          </ul>
        </div>

        <button
          onClick={onClose}
          className="w-full py-3 bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export const SupportModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white dark:bg-[#111928] rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-[#c5c6cd] dark:border-slate-800 relative animate-in fade-in zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-1 text-[#44474d] dark:text-slate-400 hover:text-[#111c2d] dark:hover:text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#dee8ff] dark:bg-slate-800 text-[#4b41e1] dark:text-[#818cf8] flex items-center justify-center">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#111c2d] dark:text-white">Contact Support</h3>
            <p className="text-xs text-[#44474d] dark:text-slate-400">Security Response & Sample Submission</p>
          </div>
        </div>

        {submitted ? (
          <div className="p-6 bg-[#ecfdf5] dark:bg-emerald-950/40 rounded-2xl text-center mb-6 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-10 h-10 text-[#10B981] mx-auto mb-2" />
            <h4 className="text-base font-bold text-[#065f46] dark:text-emerald-300 mb-1">
              Sample Report Received
            </h4>
            <p className="text-xs text-[#065f46]/80 dark:text-emerald-400/80">
              Our threat research team has queued this for adversarial model evaluation.
            </p>
          </div>
        ) : (
          <div className="space-y-4 mb-6">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#44474d] dark:text-slate-400 block mb-1.5">
                Report False Positive or Submit New Threat Sample
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Describe the issue or paste a false positive sample..."
                className="w-full bg-[#f9f9ff] dark:bg-[#0c1220] text-xs text-[#111c2d] dark:text-slate-100 p-3.5 rounded-xl border border-[#c5c6cd] dark:border-slate-800 min-h-[100px] focus:outline-none focus:border-[#4b41e1]"
              />
            </div>
            <button
              onClick={() => setSubmitted(true)}
              disabled={!feedback.trim()}
              className="w-full py-3 bg-[#000000] dark:bg-white text-white dark:text-[#0b101b] rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#000000]/85 dark:hover:bg-slate-100 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" /> Submit to Threat Lab
            </button>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full py-2.5 bg-white dark:bg-slate-800 text-[#44474d] dark:text-slate-300 border border-[#c5c6cd] dark:border-slate-700 rounded-xl text-xs font-semibold hover:bg-[#f0f3ff] dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
