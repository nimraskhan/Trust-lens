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
    <footer className="w-full bg-[#e7eeff] py-12 border-t border-[#c5c6cd]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-10 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <img
              alt="TrustLens Brand Logo"
              className="h-6 w-auto opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAUSx4lb0PQg2GO4PN2tNB_3IS50hvTyec4rjWZZQJMOVEpKCv4y8J0q5bWXpekXbxO6qCgMojxEYDiSRja5QFrBsO0zCjjwezGU8-QFRbcaLjmUsq5gucnORPEdiEudUsrJXzLioPvX2epHs2ZAKIEmbwZcHFGGJ78BrrQ6_pOshMYwXH_STldiSeETgILftY0qDn8itUztuozAAxacSQoNrD1FzNLLdiLY6DN70_0C6dGA9OR4QT"
            />
            <span className="text-xs font-semibold text-[#44474d] uppercase tracking-widest">
              TrustLens
            </span>
          </div>
          <p className="text-sm text-[#44474d] opacity-70">
            Proactive Protection & AI Intelligence.
          </p>
        </div>

        <div className="flex flex-wrap gap-8 items-center">
          <button
            onClick={onOpenSecurity}
            className="text-xs font-semibold text-[#44474d] hover:text-[#000000] uppercase tracking-wider transition-colors"
          >
            Security
          </button>
          <button
            onClick={onOpenPrivacy}
            className="text-xs font-semibold text-[#44474d] hover:text-[#000000] uppercase tracking-wider transition-colors"
          >
            Privacy Policy
          </button>
          <button
            onClick={onOpenSupport}
            className="text-xs font-semibold text-[#44474d] hover:text-[#000000] uppercase tracking-wider transition-colors"
          >
            Contact Support
          </button>
        </div>
      </div>
    </footer>
  );
};
