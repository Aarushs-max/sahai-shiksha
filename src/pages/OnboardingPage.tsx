import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Ear,
  Eye,
  Hand,
  Headphones,
  Sparkles,
  Volume2,
  WifiOff,
} from 'lucide-react';
import type { AccessibilitySettings, AgeGroup, LanguageCode, LearningPreference } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { UI_TRANSLATIONS } from '@/i18n/translations';
import { AGE_GROUP_OPTIONS, inferAgeGroupFromNumber } from '@/services/ageRecommendations';
import {
  OnboardingHeroIllustration,
  SahaiLogoMark,
} from '@/components/illustrations/CategoryIllustrations';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { speakText } from '@/services/voiceEngine';

export const OnboardingPage: React.FC = () => {
  const { activeProfile, completeOnboarding, pushToast } = useApp();

  const [showSplash, setShowSplash] = useState(true);
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [language, setLanguage] = useState<LanguageCode>(activeProfile.preferredLanguage);
  const [preference, setPreference] = useState<LearningPreference>(activeProfile.learningPreference);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(
    activeProfile.accessibility
  );
  const [name, setName] = useState(activeProfile.name === 'Learner' ? '' : activeProfile.name);
  const [ageInput, setAgeInput] = useState<string>(activeProfile.age ? String(activeProfile.age) : '');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>(activeProfile.ageGroup || 'adult');
  const [saving, setSaving] = useState(false);

  const t = UI_TRANSLATIONS[language];

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-royal-700 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md w-full space-y-6 animate-float">
          <div className="flex justify-center">
            <SahaiLogoMark className="w-24 h-24 shadow-glow" />
          </div>
          <div className="space-y-2">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
              SahAI Shiksha
            </h1>
            <p className="text-electric-400 font-semibold text-sm">{t.institution}</p>
            <p className="text-slate-200 text-base leading-relaxed">{t.tagline}</p>
          </div>
          <div className="flex justify-center pt-2">
            <div className="w-40 h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-saffron-500 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const handleFinish = async () => {
    setSaving(true);
    try {
      const parsedAge = Number(ageInput);
      await completeOnboarding({
        name: name.trim() || 'Guest Learner',
        age: Number.isFinite(parsedAge) && parsedAge > 0 && parsedAge < 120 ? parsedAge : undefined,
        ageGroup,
        language,
        learningPreference: preference,
        accessibility,
      });
      pushToast(`${t.onboarding.welcomeTitle}!`, 'success');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen sahai-ambient-bg flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl space-y-4">
        {/* Progress Dots & Audio Read-Aloud */}
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2.5">
            <SahaiLogoMark className="w-9 h-9" />
            <span className="font-display font-extrabold text-lg">{t.brandName}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(t.onboarding.welcomeTitle + '. ' + t.onboarding.heroHeadline, language)}
              aria-label="Listen to welcome instructions"
              className="min-h-[44px] px-3 rounded-xl glass-subtle inline-flex items-center gap-1.5 text-xs font-semibold"
            >
              <Volume2 className="w-4 h-4 text-royal-500" />
              <span className="hidden sm:inline">{t.tutor.readAloud}</span>
            </button>
            <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 5`}>
              {[1, 2, 3, 4, 5].map((s) => (
                <span
                  key={s}
                  className={`h-2 rounded-full transition-all ${
                    s === step ? 'w-7 bg-royal-500' : s < step ? 'w-2.5 bg-saffron-500' : 'w-2.5 bg-slate-300 dark:bg-navy-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <GlassCard variant="elevated" className="p-5 sm:p-8 space-y-6">
          {/* STEP 1: Welcome */}
          {step === 1 && (
            <div className="space-y-6 text-center">
              <div className="flex justify-center">
                <OnboardingHeroIllustration className="w-full max-w-[280px]" />
              </div>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-saffron-500/20 text-navy-900 dark:text-saffron-400 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t.institution}
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                  {t.onboarding.heroHeadline}
                </h1>
                <p className="text-slate-600 dark:text-slate-300 text-base max-w-lg mx-auto">
                  {t.onboarding.heroSub}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                {[
                  { icon: Volume2, text: t.onboarding.feature1 },
                  { icon: Headphones, text: t.onboarding.feature2 },
                  { icon: WifiOff, text: t.onboarding.feature3 },
                ].map(({ icon: Icon, text }) => (
                  <div
                    key={text}
                    className="glass-subtle rounded-2xl p-3.5 flex items-center gap-3"
                  >
                    <div className="p-2 rounded-xl bg-royal-500/15 text-royal-600 dark:text-electric-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-sm font-semibold">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Choose Language */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="text-center space-y-1">
                <h1 className="font-display text-2xl font-extrabold">{t.onboarding.chooseLanguage}</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  हिंदी • मराठी • English
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { code: 'hi' as LanguageCode, title: 'हिंदी', sub: 'Hindi — सरल हिंदी में सीखें' },
                  { code: 'mr' as LanguageCode, title: 'मराठी', sub: 'Marathi — सोप्या मराठीत शिका' },
                  { code: 'en' as LanguageCode, title: 'English', sub: 'Simple Indian English' },
                ].map((opt) => {
                  const selected = language === opt.code;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        setLanguage(opt.code);
                        speakText(opt.title, opt.code);
                      }}
                      className={`p-5 rounded-3xl text-left border-2 transition-all min-h-[120px] flex flex-col justify-between ${
                        selected
                          ? 'border-royal-500 bg-royal-500/12 shadow-glow'
                          : 'border-slate-200 dark:border-navy-600 bg-white/70 dark:bg-navy-800/70 hover:border-royal-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-extrabold">{opt.title}</span>
                        {selected && (
                          <span className="w-7 h-7 rounded-full bg-royal-500 text-white flex items-center justify-center">
                            <Check className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                      <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2">
                        {opt.sub}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Learning Preference */}
          {step === 3 && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-extrabold text-center">
                {t.onboarding.howToLearn}
              </h1>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'listen_speak' as LearningPreference, label: t.onboarding.listenSpeak, icon: Ear },
                  { id: 'tap_learn' as LearningPreference, label: t.onboarding.tapLearn, icon: Hand },
                  { id: 'both' as LearningPreference, label: t.onboarding.bothModes, icon: Sparkles },
                ].map(({ id, label, icon: Icon }) => {
                  const selected = preference === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPreference(id)}
                      className={`p-4 sm:p-5 rounded-2xl border-2 flex items-center justify-between gap-3 min-h-[68px] transition-all ${
                        selected
                          ? 'border-royal-500 bg-royal-500/12'
                          : 'border-slate-200 dark:border-navy-600 bg-white/75 dark:bg-navy-800/75'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="p-2.5 rounded-xl bg-royal-500/15 text-royal-600 dark:text-electric-400">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-base sm:text-lg">{label}</span>
                      </div>
                      {selected && <Check className="w-5 h-5 text-royal-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Accessibility Comfort */}
          {step === 4 && (
            <div className="space-y-5">
              <h1 className="font-display text-2xl font-extrabold text-center">
                {t.onboarding.makeComfortable}
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccessibility((a) => ({ ...a, fontSize: 'normal' }))}
                  className={`p-4 rounded-2xl border-2 text-left min-h-[76px] ${
                    accessibility.fontSize === 'normal'
                      ? 'border-royal-500 bg-royal-500/12'
                      : 'border-slate-200 dark:border-navy-600'
                  }`}
                >
                  <div className="font-bold">{t.onboarding.normalText}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">16px standard</div>
                </button>
                <button
                  type="button"
                  onClick={() => setAccessibility((a) => ({ ...a, fontSize: 'large' }))}
                  className={`p-4 rounded-2xl border-2 text-left min-h-[76px] ${
                    accessibility.fontSize === 'large'
                      ? 'border-royal-500 bg-royal-500/12'
                      : 'border-slate-200 dark:border-navy-600'
                  }`}
                >
                  <div className="font-bold text-lg">{t.onboarding.largeText}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Easier reading</div>
                </button>
                <button
                  type="button"
                  onClick={() => setAccessibility((a) => ({ ...a, highContrast: !a.highContrast }))}
                  className={`p-4 rounded-2xl border-2 text-left min-h-[76px] flex items-center justify-between ${
                    accessibility.highContrast
                      ? 'border-saffron-500 bg-saffron-500/15'
                      : 'border-slate-200 dark:border-navy-600'
                  }`}
                >
                  <div>
                    <div className="font-bold">{t.onboarding.highContrast}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Sharp borders</div>
                  </div>
                  <Eye className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAccessibility((a) => ({ ...a, screenReaderLabels: !a.screenReaderLabels }))
                  }
                  className={`p-4 rounded-2xl border-2 text-left min-h-[76px] flex items-center justify-between ${
                    accessibility.screenReaderLabels
                      ? 'border-royal-500 bg-royal-500/12'
                      : 'border-slate-200 dark:border-navy-600'
                  }`}
                >
                  <div>
                    <div className="font-bold">{t.onboarding.screenReader}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Enhanced ARIA</div>
                  </div>
                  <Headphones className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Create Profile */}
          {step === 5 && (
            <div className="space-y-5">
              <div className="text-center space-y-1">
                <h1 className="font-display text-2xl font-extrabold">{t.onboarding.createProfile}</h1>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {t.onboarding.welcomeSubtitle}
                </p>
              </div>

              <div className="space-y-3">
                <label htmlFor="onboarding-name" className="block text-sm font-bold">
                  {t.onboarding.namePlaceholder}
                </label>
                <input
                  id="onboarding-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.onboarding.namePlaceholder}
                  className="w-full min-h-[54px] px-4 rounded-2xl bg-white dark:bg-navy-900 border-2 border-royal-500/25 text-base font-medium"
                />
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="onboarding-age" className="text-sm font-bold">
                    {language === 'hi'
                      ? 'आपकी उम्र क्या है? (सही पाठ सुझाव के लिए)'
                      : language === 'mr'
                        ? 'तुमचे वय किती आहे? (योग्य धड्यांच्या शिफारशीसाठी)'
                        : 'What is your age? (For personalized lesson suggestions)'}
                  </label>
                  <input
                    id="onboarding-age"
                    type="number"
                    min={5}
                    max={110}
                    value={ageInput}
                    onChange={(e) => {
                      setAgeInput(e.target.value);
                      const num = Number(e.target.value);
                      if (Number.isFinite(num) && num >= 5 && num <= 110) {
                        setAgeGroup(inferAgeGroupFromNumber(num));
                      }
                    }}
                    placeholder="Age"
                    className="w-24 min-h-[44px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm font-bold text-center"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {AGE_GROUP_OPTIONS.map((grp) => (
                    <button
                      key={grp.id}
                      type="button"
                      onClick={() => setAgeGroup(grp.id)}
                      className={`p-3 rounded-2xl border-2 text-left transition-all ${
                        ageGroup === grp.id
                          ? 'border-royal-500 bg-royal-500/12'
                          : 'border-slate-200 dark:border-navy-600'
                      }`}
                    >
                      <div className="font-bold text-xs sm:text-sm">{grp.label[language]}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-300">
                        {grp.ageRange}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="glass-subtle rounded-2xl p-4 text-sm text-slate-600 dark:text-slate-300">
                No sign-up is required to start learning! You can connect Google or Email anytime from your Profile page.
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
            {step > 1 ? (
              <AccessibleButton
                variant="secondary"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5)}
              >
                <ArrowLeft className="w-4 h-4" />
                {t.onboarding.back}
              </AccessibleButton>
            ) : (
              <button
                type="button"
                onClick={() => void handleFinish()}
                className="min-h-[48px] px-4 text-sm font-semibold text-slate-600 dark:text-slate-300 underline"
              >
                {t.onboarding.continueGuest}
              </button>
            )}

            {step < 5 ? (
              <AccessibleButton
                variant="primary"
                size="lg"
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5)}
              >
                {t.onboarding.next}
                <ArrowRight className="w-4 h-4" />
              </AccessibleButton>
            ) : (
              <AccessibleButton
                variant="accent"
                size="lg"
                disabled={saving}
                onClick={() => void handleFinish()}
              >
                {t.onboarding.getStarted}
                <ArrowRight className="w-4 h-4" />
              </AccessibleButton>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
