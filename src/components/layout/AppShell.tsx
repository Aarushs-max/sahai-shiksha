import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Accessibility,
  Award,
  BarChart3,
  BookOpen,
  Bot,
  Home,
  Moon,
  ShieldCheck,
  Sun,
  UserCircle2,
} from 'lucide-react';
import type { LanguageCode } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { SahaiLogoMark } from '@/components/illustrations/CategoryIllustrations';
import { ConnectivityPill } from '@/components/ui/GlassPrimitives';

const LANGUAGE_LABELS: Array<{ code: LanguageCode; label: string }> = [
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
  { code: 'en', label: 'EN' },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    t,
    language,
    setLanguage,
    activeProfile,
    updateAccessibility,
    streakDays,
  } = useApp();
  const navigate = useNavigate();

  const navItems = [
    { to: '/', label: t.nav.home, icon: Home },
    { to: '/learn', label: t.nav.learn, icon: BookOpen },
    { to: '/tutor', label: t.nav.tutor, icon: Bot },
    { to: '/progress', label: t.nav.progress, icon: BarChart3 },
    { to: '/profile', label: t.nav.profile, icon: UserCircle2 },
  ];

  const secondaryItems = [
    { to: '/accessibility', label: t.nav.accessibility, icon: Accessibility },
    { to: '/verify', label: t.nav.verify, icon: Award },
    { to: '/admin', label: t.nav.admin, icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen sahai-ambient-bg flex flex-col lg:flex-row">
      {/* Desktop Sidebar Navigation (lg+) */}
      <aside
        className="hidden lg:flex lg:flex-col lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen p-4"
        aria-label="Primary Sidebar Navigation"
      >
        <div className="glass-medium rounded-3xl h-full flex flex-col justify-between p-5">
          <div className="space-y-6">
            {/* Brand */}
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex items-center gap-3 text-left w-full rounded-2xl p-1.5 hover:bg-royal-500/10 transition-colors"
            >
              <SahaiLogoMark className="w-11 h-11 shrink-0" />
              <div>
                <div className="font-display font-extrabold text-lg leading-tight">
                  {t.brandName}
                </div>
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-300">
                  {t.institution}
                </div>
              </div>
            </button>

            {/* Primary Nav */}
            <nav className="space-y-1.5" aria-label="Main routes">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 min-h-[48px] rounded-2xl font-semibold text-sm transition-all ${
                      isActive
                        ? 'bg-royal-500 text-white shadow-md shadow-royal-500/25'
                        : 'hover:bg-royal-500/10 text-navy-800 dark:text-slate-100'
                    }`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>

            {/* Secondary Nav */}
            {!activeProfile.accessibility.simpleMode && (
              <div className="pt-4 border-t border-slate-200/70 dark:border-white/10 space-y-1.5">
                {secondaryItems.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 min-h-[44px] rounded-2xl font-medium text-sm transition-all ${
                        isActive
                          ? 'bg-navy-800 text-white dark:bg-electric-400 dark:text-navy-950'
                          : 'hover:bg-royal-500/10 text-slate-600 dark:text-slate-300'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{label}</span>
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          {/* Active Profile Card at Sidebar Footer */}
          <div className="glass-subtle rounded-2xl p-3.5 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex items-center gap-2.5 text-left min-w-0 flex-1"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold shrink-0"
                style={{ backgroundColor: activeProfile.avatarColor }}
              >
                {activeProfile.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="font-bold text-sm truncate">{activeProfile.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-300">
                  {streakDays} {t.dashboard.days} • {activeProfile.isGuest ? 'Guest' : 'Synced'}
                </div>
              </div>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar (Mobile + Desktop) */}
        <header className="sticky top-0 z-30 px-3 sm:px-6 pt-3">
          <div className="glass-medium rounded-2xl sm:rounded-3xl px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2">
            {/* Mobile Brand + Greeting */}
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="lg:hidden shrink-0"
                aria-label={t.nav.home}
              >
                <SahaiLogoMark className="w-9 h-9" />
              </button>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold truncate">
                  {t.dashboard.greeting}, {activeProfile.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-300 hidden sm:block truncate">
                  {t.supportingTagline}
                </p>
              </div>
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <ConnectivityPill />

              {/* Language Switcher */}
              <div
                className="inline-flex rounded-xl bg-slate-200/70 dark:bg-navy-900/70 p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                {LANGUAGE_LABELS.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => void setLanguage(item.code)}
                    className={`min-h-[38px] px-2 sm:px-2.5 rounded-lg text-xs font-bold transition-colors ${
                      language === item.code
                        ? 'bg-royal-500 text-white shadow-sm'
                        : 'text-navy-800 dark:text-slate-200 hover:bg-white/60 dark:hover:bg-navy-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Dark Mode Toggle */}
              <button
                type="button"
                onClick={() =>
                  void updateAccessibility({ darkMode: !activeProfile.accessibility.darkMode })
                }
                aria-label={
                  activeProfile.accessibility.darkMode ? 'Switch to light mode' : 'Switch to dark mode'
                }
                className="min-h-[42px] min-w-[42px] rounded-xl glass-subtle flex items-center justify-center hover:bg-royal-500/15"
              >
                {activeProfile.accessibility.darkMode ? (
                  <Sun className="w-4 h-4 text-saffron-400" />
                ) : (
                  <Moon className="w-4 h-4 text-navy-800" />
                )}
              </button>

              {/* Accessibility quick link on mobile */}
              <button
                type="button"
                onClick={() => navigate('/accessibility')}
                aria-label={t.nav.accessibility}
                className="lg:hidden min-h-[42px] min-w-[42px] rounded-xl glass-subtle flex items-center justify-center"
              >
                <Accessibility className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-3 sm:px-6 py-5 pb-28 lg:pb-10 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation (< lg) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 px-2 pt-1 pb-safe"
      >
        <div className="glass-elevated rounded-2xl px-1 py-1.5 grid grid-cols-4 gap-1 shadow-glass-lg">
          {[
            { to: '/', label: t.nav.home, icon: Home },
            { to: '/learn', label: t.nav.learn, icon: BookOpen },
            { to: '/progress', label: t.nav.progress, icon: BarChart3 },
            { to: '/profile', label: t.nav.profile, icon: UserCircle2 },
          ].map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center min-h-[52px] rounded-xl text-[11px] font-bold transition-colors ${
                  isActive
                    ? 'bg-royal-500 text-white shadow-sm'
                    : 'text-navy-800 dark:text-slate-200 hover:bg-royal-500/10'
                }`
              }
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="truncate max-w-[72px]">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
};
