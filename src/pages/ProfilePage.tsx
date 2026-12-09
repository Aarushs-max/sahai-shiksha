import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Accessibility,
  Check,
  Cloud,
  LogIn,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
} from 'lucide-react';
import type { LanguageCode, LearningPreference } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import {
  registerWithEmail,
  signInWithEmail,
  signInWithGooglePopup,
} from '@/services/firebaseClient';

export const ProfilePage: React.FC = () => {
  const {
    t,
    profiles,
    activeProfile,
    switchProfile,
    createFamilyProfile,
    deleteFamilyProfile,
    firebaseUser,
    firebaseConfigured,
    logoutAll,
    syncNow,
    pendingSyncCount,
    reopenOnboarding,
    requestConfirm,
    resetActiveProfileProgress,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  // Family profile creation state
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLang, setNewLang] = useState<LanguageCode>('hi');
  const [newPref, setNewPref] = useState<LearningPreference>('both');

  // Firebase Auth Email form
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const handleAddFamilyProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    await createFamilyProfile({
      name: newName,
      preferredLanguage: newLang,
      learningPreference: newPref,
    });
    setNewName('');
    setShowAddForm(false);
    pushToast('Family profile created and selected.', 'success');
  };

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    try {
      await signInWithGooglePopup();
      pushToast('Signed in with Google!', 'success');
    } catch (err) {
      pushToast(err instanceof Error ? err.message : 'Google sign-in failed.', 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthBusy(true);
    try {
      if (authMode === 'register') {
        await registerWithEmail(email, password, authName || activeProfile.name);
        pushToast('Account created & signed in!', 'success');
      } else {
        await signInWithEmail(email, password);
        pushToast('Signed in!', 'success');
      }
      setEmail('');
      setPassword('');
    } catch (err) {
      pushToast(err instanceof Error ? err.message : 'Authentication failed.', 'error');
    } finally {
      setAuthBusy(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">{t.nav.profile}</h1>
        <div className="flex flex-wrap gap-2">
          <AccessibleButton variant="secondary" onClick={() => navigate('/accessibility')}>
            <Accessibility className="w-4 h-4" />
            {t.nav.accessibility}
          </AccessibleButton>
          <AccessibleButton variant="secondary" onClick={() => navigate('/admin')}>
            <ShieldCheck className="w-4 h-4" />
            {t.nav.admin}
          </AccessibleButton>
        </div>
      </div>

      {/* Family Mode: Multiple Isolated Learner Profiles */}
      <GlassCard variant="elevated" className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-royal-500" />
            <div>
              <h2 className="font-display text-lg font-extrabold">Family Mode Profiles</h2>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Each family member has isolated progress, downloads, language, and achievements.
              </p>
            </div>
          </div>
          <AccessibleButton variant="primary" onClick={() => setShowAddForm((v) => !v)}>
            <Plus className="w-4 h-4" />
            Add Learner
          </AccessibleButton>
        </div>

        {showAddForm && (
          <form
            onSubmit={(e) => void handleAddFamilyProfile(e)}
            className="glass-subtle rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div className="sm:col-span-2">
              <label htmlFor="family-name" className="block text-xs font-bold mb-1">
                Name / Nickname
              </label>
              <input
                id="family-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g., Aaji,Maa, Rohan"
                className="w-full min-h-[48px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm"
              />
            </div>
            <div>
              <label htmlFor="family-lang" className="block text-xs font-bold mb-1">
                Language
              </label>
              <select
                id="family-lang"
                value={newLang}
                onChange={(e) => setNewLang(e.target.value as LanguageCode)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm"
              >
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
                <option value="en">English</option>
              </select>
            </div>
            <AccessibleButton type="submit" variant="accent">
              <UserPlus className="w-4 h-4" />
              Save
            </AccessibleButton>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {profiles.map((prof) => {
            const isActive = prof.profileId === activeProfile.profileId;
            return (
              <div
                key={prof.profileId}
                className={`rounded-2xl p-4 border-2 flex items-center justify-between gap-2 transition-all ${
                  isActive
                    ? 'border-royal-500 bg-royal-500/10'
                    : 'border-slate-200 dark:border-navy-600 bg-white/75 dark:bg-navy-800/75'
                }`}
              >
                <button
                  type="button"
                  onClick={() => switchProfile(prof.profileId)}
                  className="flex items-center gap-3 text-left flex-1 min-w-0"
                >
                  <div
                    className="w-11 h-11 rounded-2xl text-white font-extrabold flex items-center justify-center shrink-0"
                    style={{ backgroundColor: prof.avatarColor }}
                  >
                    {prof.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold truncate">{prof.name}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-300 uppercase">
                      {prof.preferredLanguage} • {prof.isGuest ? 'Guest' : 'Cloud'}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-1 shrink-0">
                  {isActive && (
                    <span className="w-7 h-7 rounded-full bg-royal-500 text-white flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                  {profiles.length > 1 && (
                    <button
                      type="button"
                      aria-label={`Delete profile ${prof.name}`}
                      onClick={() =>
                        requestConfirm({
                          title: `Delete ${prof.name}?`,
                          message: 'This removes the local learner profile from this device.',
                          confirmLabel: 'Delete Profile',
                          onConfirm: () => deleteFamilyProfile(prof.profileId),
                        })
                      }
                      className="p-2 rounded-xl hover:bg-rose-500/15 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Cloud Sync & Firebase Authentication */}
      <GlassCard variant="solid" className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Cloud className="w-5 h-5 text-royal-500" />
            <div>
              <h2 className="font-display text-lg font-extrabold">Cloud Sync & Account</h2>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                {firebaseUser
                  ? `Signed in as ${firebaseUser.displayName || firebaseUser.email}`
                  : 'Currently using Guest/Device Mode — optional sign-in syncs across devices.'}
              </p>
            </div>
          </div>

          <AccessibleButton variant="secondary" onClick={() => void syncNow()}>
            <RefreshCw className="w-4 h-4" />
            {t.status.syncNow} ({pendingSyncCount})
          </AccessibleButton>
        </div>

        {!firebaseConfigured && (
          <div className="rounded-2xl bg-amber-500/12 border border-amber-500/30 p-4 text-xs sm:text-sm">
            Firebase client keys (<code>VITE_FIREBASE_*</code>) are not configured in <code>.env</code>{' '}
            yet. Your progress is safely saved locally in IndexedDB and synced with the backend API.
          </div>
        )}

        {firebaseUser ? (
          <AccessibleButton variant="secondary" onClick={() => void logoutAll()}>
            <LogOut className="w-4 h-4" />
            Sign Out
          </AccessibleButton>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-3">
              <p className="text-sm font-semibold">Quick Sign-In</p>
              <AccessibleButton
                variant="primary"
                className="w-full"
                disabled={authBusy || !firebaseConfigured}
                onClick={() => void handleGoogleSignIn()}
              >
                <LogIn className="w-4 h-4" />
                Sign in with Google
              </AccessibleButton>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Guest learners can always access every lesson without creating an account.
              </p>
            </div>

            <form onSubmit={(e) => void handleEmailAuth(e)} className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">
                  {authMode === 'login' ? 'Email Sign-In' : 'Create Email Account'}
                </span>
                <button
                  type="button"
                  onClick={() => setAuthMode((m) => (m === 'login' ? 'register' : 'login'))}
                  className="text-xs font-bold text-royal-600 dark:text-electric-400 underline"
                >
                  {authMode === 'login' ? 'Need an account?' : 'Have an account?'}
                </button>
              </div>
              {authMode === 'register' && (
                <input
                  type="text"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full min-h-[44px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
              )}
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full min-h-[44px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
              />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (6+ chars)"
                className="w-full min-h-[44px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
              />
              <AccessibleButton
                type="submit"
                variant="secondary"
                className="w-full"
                disabled={authBusy || !firebaseConfigured}
              >
                {authMode === 'login' ? 'Sign In with Email' : 'Register'}
              </AccessibleButton>
            </form>
          </div>
        )}
      </GlassCard>

      {/* Utility Actions */}
      <div className="flex flex-wrap gap-3">
        <AccessibleButton variant="secondary" onClick={reopenOnboarding}>
          Re-run Welcome Setup
        </AccessibleButton>
        <AccessibleButton
          variant="danger"
          onClick={() =>
            requestConfirm({
              title: 'Clear Active Profile Progress?',
              message: `Reset completed lessons and quiz history for ${activeProfile.name}?`,
              confirmLabel: 'Reset Progress',
              onConfirm: resetActiveProfileProgress,
            })
          }
        >
          Reset Profile Progress
        </AccessibleButton>
      </div>
    </div>
  );
};
