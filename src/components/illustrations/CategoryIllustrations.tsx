import React from 'react';

export const SahaiLogoMark: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="sahaiGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10182B" />
        <stop offset="55%" stopColor="#326BFF" />
        <stop offset="100%" stopColor="#69B7FF" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" rx="18" fill="url(#sahaiGrad)" />
    <circle cx="32" cy="26" r="13" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
    <rect x="27" y="17" width="10" height="16" rx="5" fill="#FFFFFF" />
    <path d="M22 27c0 5.5 4.5 10 10 10s10-4.5 10-10" stroke="#FFB547" strokeWidth="2.8" strokeLinecap="round" />
    <path d="M32 37v7M26 44h12" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M16 51c5-3 10.5-3 16 0 5.5-3 11-3 16 0" stroke="#FFB547" strokeWidth="2.4" strokeLinecap="round" />
  </svg>
);

export const OnboardingHeroIllustration: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-xs',
}) => (
  <svg viewBox="0 0 320 220" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="heroCard" x1="20" y1="20" x2="300" y2="200" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#326BFF" stopOpacity="0.18" />
        <stop offset="100%" stopColor="#69B7FF" stopOpacity="0.28" />
      </linearGradient>
    </defs>
    <rect x="24" y="20" width="272" height="180" rx="28" fill="url(#heroCard)" stroke="#69B7FF" strokeOpacity="0.45" />
    {/* Phone frame */}
    <rect x="112" y="36" width="96" height="148" rx="20" fill="#10182B" stroke="#69B7FF" strokeWidth="2" />
    <rect x="122" y="52" width="76" height="114" rx="12" fill="#192440" />
    {/* Voice Orb inside phone */}
    <circle cx="160" cy="100" r="24" fill="#326BFF" fillOpacity="0.35" />
    <circle cx="160" cy="100" r="16" fill="#326BFF" />
    <rect x="155" y="90" width="10" height="15" rx="5" fill="#FFFFFF" />
    <path d="M149 102c0 6 5 11 11 11s11-5 11-11" stroke="#FFB547" strokeWidth="2.5" strokeLinecap="round" />
    {/* Sound waves */}
    <path d="M72 88c-10 12-10 32 0 44" stroke="#326BFF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M56 76c-16 20-16 48 0 68" stroke="#69B7FF" strokeWidth="3" strokeLinecap="round" />
    <path d="M248 88c10 12 10 32 0 44" stroke="#326BFF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M264 76c16 20 16 48 0 68" stroke="#69B7FF" strokeWidth="3" strokeLinecap="round" />
    {/* Language badges */}
    <rect x="34" y="34" width="62" height="28" rx="14" fill="#FFB547" />
    <text x="65" y="53" textAnchor="middle" fill="#10182B" fontSize="13" fontWeight="700">
      हिंदी
    </text>
    <rect x="224" y="34" width="62" height="28" rx="14" fill="#FFFFFF" />
    <text x="255" y="53" textAnchor="middle" fill="#10182B" fontSize="13" fontWeight="700">
      मराठी
    </text>
    <rect x="218" y="156" width="68" height="28" rx="14" fill="#326BFF" />
    <text x="252" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
      English
    </text>
  </svg>
);

export const CategoryIllustration: React.FC<{
  categoryId: string;
  className?: string;
}> = ({ categoryId, className = 'w-14 h-14' }) => {
  switch (categoryId) {
    case 'digital-literacy':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="12" width="48" height="34" rx="8" fill="#326BFF" fillOpacity="0.16" stroke="#326BFF" strokeWidth="2.5" />
          <path d="M22 52h20M32 46v6" stroke="#326BFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="30" cy="28" r="7" stroke="#10182B" strokeWidth="2.5" fill="#69B7FF" fillOpacity="0.35" />
          <path d="M35 33l6 6" stroke="#FFB547" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'safe-payments':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path
            d="M32 8L12 16v14c0 13.5 8.5 23.5 20 27 11.5-3.5 20-13.5 20-27V16L32 8z"
            fill="#10B981"
            fillOpacity="0.18"
            stroke="#10B981"
            strokeWidth="2.5"
          />
          <path d="M23 32l6 6 12-13" stroke="#10B981" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="18" r="6" fill="#FFB547" />
        </svg>
      );
    case 'basic-english':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="12" width="28" height="24" rx="7" fill="#FFB547" fillOpacity="0.25" stroke="#E59724" strokeWidth="2.5" />
          <text x="24" y="29" textAnchor="middle" fill="#10182B" fontSize="14" fontWeight="800">
            Aa
          </text>
          <rect x="26" y="28" width="28" height="24" rx="7" fill="#326BFF" fillOpacity="0.18" stroke="#326BFF" strokeWidth="2.5" />
          <text x="40" y="45" textAnchor="middle" fill="#326BFF" fontSize="13" fontWeight="800">
            अ
          </text>
        </svg>
      );
    case 'government-schemes':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 24L32 11l22 13H10z" fill="#8B5CF6" fillOpacity="0.22" stroke="#8B5CF6" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 26v20M26 26v20M38 26v20M48 26v20" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
          <rect x="10" y="46" width="44" height="6" rx="3" fill="#FFB547" />
        </svg>
      );
    case 'vocational-skills':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="20" width="44" height="30" rx="8" fill="#0EA5E9" fillOpacity="0.18" stroke="#0EA5E9" strokeWidth="2.5" />
          <path d="M24 20v-4a4 4 0 014-4h8a4 4 0 014 4v4" stroke="#0EA5E9" strokeWidth="2.5" />
          <path d="M10 33h44" stroke="#0EA5E9" strokeWidth="2" />
          <circle cx="32" cy="33" r="4" fill="#FFB547" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="18" y="8" width="28" height="48" rx="7" fill="#F97316" fillOpacity="0.16" stroke="#F97316" strokeWidth="2.5" />
          <rect x="23" y="15" width="18" height="30" rx="3" fill="#FFFFFF" stroke="#F97316" strokeOpacity="0.4" />
          <circle cx="32" cy="50" r="2.5" fill="#F97316" />
          <path d="M27 29l4 4 7-8" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

export const QuizVisualBadge: React.FC<{ visualKey?: string }> = ({ visualKey }) => {
  if (!visualKey) return null;

  if (visualKey === 'mic-icon') {
    return (
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-royal-500/15 border border-royal-500/30 mb-3">
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="18" y="8" width="12" height="20" rx="6" fill="#326BFF" />
          <path d="M13 24c0 6.1 4.9 11 11 11s11-4.9 11-11" stroke="#FFB547" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 35v6M18 41h12" stroke="#326BFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'padlock-icon') {
    return (
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 mb-3">
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="11" y="21" width="26" height="19" rx="5" fill="#10B981" />
          <path d="M17 21v-5a7 7 0 0114 0v5" stroke="#10182B" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="30" r="3" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (visualKey === 'qr-icon') {
    return (
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-navy-800/10 dark:bg-white/10 border border-royal-500/30 mb-3">
        <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" stroke="#326BFF" strokeWidth="3" />
          <rect x="27" y="8" width="13" height="13" rx="2" stroke="#326BFF" strokeWidth="3" />
          <rect x="8" y="27" width="13" height="13" rx="2" stroke="#326BFF" strokeWidth="3" />
          <rect x="12" y="12" width="5" height="5" fill="#10182B" />
          <rect x="31" y="12" width="5" height="5" fill="#10182B" />
          <rect x="12" y="31" width="5" height="5" fill="#10182B" />
          <rect x="27" y="27" width="6" height="6" fill="#FFB547" />
          <rect x="35" y="35" width="5" height="5" fill="#326BFF" />
        </svg>
      </div>
    );
  }

  return null;
};
