import React from 'react';
import { Accessibility, Eye, Headphones, Moon, Sparkles, Volume2 } from 'lucide-react';
import type { AccessibilitySettings } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { GlassCard } from '@/components/ui/GlassPrimitives';
import { speakText } from '@/services/voiceEngine';

export const AccessibilityPage: React.FC = () => {
  const { activeProfile, updateAccessibility, language, t, pushToast } = useApp();
  const acc = activeProfile.accessibility;

  const toggle = async (key: keyof AccessibilitySettings, label: string) => {
    const nextVal = !acc[key];
    await updateAccessibility({ [key]: nextVal } as Partial<AccessibilitySettings>);
    pushToast(`${label}: ${nextVal ? 'On' : 'Off'}`, 'info');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-royal-500 text-white flex items-center justify-center">
            <Accessibility className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">{t.nav.accessibility}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Customize text size, contrast, narration speed, motion, and navigation comfort.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            speakText(
              'Accessibility settings. You can increase text size, turn on high contrast, dark mode, or adjust speaking speed.',
              language
            )
          }
          aria-label="Read accessibility settings aloud"
          className="min-h-[48px] px-4 rounded-2xl glass-subtle inline-flex items-center gap-2 font-bold text-sm"
        >
          <Volume2 className="w-4 h-4 text-royal-500" />
          {t.tutor.readAloud}
        </button>
      </div>

      {/* Text Size */}
      <GlassCard variant="solid" className="p-5 space-y-3">
        <h2 className="font-display text-lg font-extrabold">Text Size</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: 'normal' as const, label: 'Normal', sample: 'text-sm' },
            { id: 'large' as const, label: 'Large', sample: 'text-base' },
            { id: 'extra_large' as const, label: 'Extra Large', sample: 'text-lg' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => void updateAccessibility({ fontSize: opt.id })}
              className={`min-h-[60px] rounded-2xl border-2 font-bold ${opt.sample} ${
                acc.fontSize === opt.id
                  ? 'border-royal-500 bg-royal-500/12 text-royal-700 dark:text-electric-400'
                  : 'border-slate-200 dark:border-navy-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Narration Speed */}
      <GlassCard variant="solid" className="p-5 space-y-3">
        <h2 className="font-display text-lg font-extrabold">Narration Speed</h2>
        <div className="grid grid-cols-4 gap-2.5">
          {([0.75, 1, 1.25, 1.5] as const).map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => {
                void updateAccessibility({ narrationSpeed: sp });
                speakText(`Speed ${sp}`, language, { rate: sp });
              }}
              className={`min-h-[48px] rounded-2xl border-2 font-bold text-sm ${
                acc.narrationSpeed === sp
                  ? 'border-royal-500 bg-royal-500 text-white'
                  : 'border-slate-200 dark:border-navy-600'
              }`}
            >
              {sp}x
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Toggle Switches */}
      <GlassCard variant="solid" className="divide-y divide-slate-200/70 dark:divide-navy-700">
        {[
          {
            key: 'highContrast' as const,
            title: 'High Contrast Mode',
            desc: 'Sharp borders and maximum readability without transparent blur.',
            icon: Eye,
          },
          {
            key: 'darkMode' as const,
            title: 'Dark Mode',
            desc: 'Midnight navy theme comfortable in low light.',
            icon: Moon,
          },
          {
            key: 'reducedMotion' as const,
            title: 'Reduced Animations',
            desc: 'Minimizes motion, pulsing rings, and transitions.',
            icon: Sparkles,
          },
          {
            key: 'showTranscript' as const,
            title: 'Show Audio Transcripts',
            desc: 'Display written lesson text alongside spoken narration.',
            icon: Headphones,
          },
          {
            key: 'screenReaderLabels' as const,
            title: 'Screen-Reader Friendly Labels',
            desc: 'Enhances spoken hints and descriptive control labels.',
            icon: Accessibility,
          },
          {
            key: 'simpleMode' as const,
            title: 'Simple Navigation Mode',
            desc: 'Keeps sidebar focused strictly on core learner shortcuts.',
            icon: Sparkles,
          },
        ].map(({ key, title, desc, icon: Icon }) => {
          const active = Boolean(acc[key]);
          return (
            <div key={key} className="p-5 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-royal-500/12 text-royal-600 dark:text-electric-400 shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-base">{title}</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{desc}</div>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={active}
                aria-label={title}
                onClick={() => void toggle(key, title)}
                className={`w-14 h-8 rounded-full p-1 transition-colors shrink-0 ${
                  active ? 'bg-royal-500' : 'bg-slate-300 dark:bg-navy-600'
                }`}
              >
                <span
                  className={`block w-6 h-6 rounded-full bg-white shadow transition-transform ${
                    active ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </GlassCard>
    </div>
  );
};
