import React from 'react';

interface FooterProps {
  onOpenSecurity: () => void;
  onOpenPrivacy: () => void;
  onOpenSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenSecurity,
  onOpenPrivacy,
  onOpenSupport,
}) => {
  return (
    <footer className="w-full bg-[#e7eeff] dark:bg-[#0b101b] py-12 border-t border-[#c5c6cd] dark:border-[#1e293b] transition-colors duration-200">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2 text-center md:text-left items-center md:items-start">
          <div className="flex items-center gap-2">
            <img
              alt="TrustLens Brand Logo"
              className="h-6 w-auto opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAUSx4lb0PQg2GO4PN2tNB_3IS50hvTyec4rjWZZQJMOVEpKCv4y8J0q5bWXpekXbxO6qCgMojxEYDiSRja5QFrBsO0zCjjwezGU8-QFRbcaLjmUsq5gucnORPEdiEudUsrJXzLioPvX2epHs2ZAKIEmbwZcHFGGJ78BrrQ6_pOshMYwXH_STldiSeETgILftY0qDn8itUztuozAAxacSQoNrD1FzNLLdiLY6DN70_0C6dGA9OR4QT"
            />
            <span className="text-xs font-semibold text-[#44474d] dark:text-slate-300 uppercase tracking-widest">
              TrustLens
            </span>
          </div>
          <p className="text-sm text-[#44474d] dark:text-slate-400 opacity-70">
            Proactive Protection & AI Intelligence.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 items-center justify-center">
          <button
            onClick={onOpenSecurity}
            className="text-xs font-semibold text-[#44474d] dark:text-slate-400 hover:text-[#000000] dark:hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
          >
            Security
          </button>
          <button
            onClick={onOpenPrivacy}
            className="text-xs font-semibold text-[#44474d] dark:text-slate-400 hover:text-[#000000] dark:hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            onClick={onOpenSupport}
            className="text-xs font-semibold text-[#44474d] dark:text-slate-400 hover:text-[#000000] dark:hover:text-white uppercase tracking-wider transition-colors cursor-pointer"
          >
            Contact Support
          </button>
        </div>
      </div>
    </footer>
  );
};

