import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  DownloadCloud,
  Flame,
  Play,
  Search,
  Sparkles,
  Star,
  Target,
  Video,
  Volume2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { CategoryIllustration } from '@/components/illustrations/CategoryIllustrations';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { SahaiVoiceOrb } from '@/components/voice/SahaiVoiceOrb';
import { AGE_GROUP_OPTIONS, getAgeRecommendations } from '@/services/ageRecommendations';
import { speakText } from '@/services/voiceEngine';

export const DashboardPage: React.FC = () => {
  const {
    t,
    language,
    activeProfile,
    categories,
    lessons,
    progressList,
    downloadedLessons,
    streakDays,
    todayMinutes,
    totalStars,
    updateActiveProfile,
  } = useApp();
  const navigate = useNavigate();
  const [topicQuery, setTopicQuery] = useState('');

  const completedIds = new Set(progressList.filter((p) => p.completed).map((p) => p.lessonId));

  const ageRecommendations = useMemo(
    () => getAgeRecommendations(activeProfile.ageGroup, lessons, language),
    [activeProfile.ageGroup, lessons, language]
  );

  const activeAgeGroupObj =
    AGE_GROUP_OPTIONS.find((g) => g.id === (activeProfile.ageGroup || 'adult')) ||
    AGE_GROUP_OPTIONS[2];

  const topicSearchResults = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    if (!q) return [];
    return lessons
      .filter((l) => {
        const hay = `${l.localizedTitles.en} ${l.localizedTitles.hi} ${l.localizedTitles.mr} ${l.localizedDescriptions[language]}`.toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 4);
  }, [topicQuery, lessons, language]);

  const continueLessons = lessons.filter((l) =>
    progressList.some((p) => p.lessonId === l.lessonId && !p.completed && p.completionPercentage > 0)
  );
  const recentlyCompleted = lessons.filter((l) => completedIds.has(l.lessonId)).slice(0, 3);
  const recommendedLessons = lessons.filter((l) => !completedIds.has(l.lessonId)).slice(0, 3);

  const dailyGoalPct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, activeProfile.dailyGoalMinutes)) * 100)
  );

  return (
    <div className="space-y-6">
      {/* Desktop: Main + Right Panel Grid | Mobile: Stacked */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Main Column */}
        <div className="xl:col-span-8 space-y-6">
          {/* Voice Assistant Hero Card */}
          <GlassCard
            variant="elevated"
            className="p-5 sm:p-8 relative overflow-hidden border border-royal-500/20"
          >
            <div className="text-center space-y-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-500/12 text-royal-700 dark:text-electric-400 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                {t.brandName}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                {t.dashboard.heroPrompt}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
                {t.dashboard.speakOrTap}
              </p>
            </div>

            <SahaiVoiceOrb />
          </GlassCard>

          {/* Topic Search & Related Topics */}
          <GlassCard variant="medium" className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label htmlFor="home-topic-search" className="font-display font-extrabold text-base">
                {language === 'hi'
                  ? 'विषय खोजें या संबंधित विषय चुनें'
                  : language === 'mr'
                    ? 'विषय शोधा किंवा संबंधित विषय निवडा'
                    : 'Search Any Topic or Explore Related Topics'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {['UPI', 'QR Code', 'OTP', 'English', 'myScheme', 'WhatsApp'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setTopicQuery(chip)}
                    className="min-h-[34px] px-3 rounded-full text-xs font-bold bg-white/80 dark:bg-navy-800 border border-royal-500/20 hover:bg-royal-500 hover:text-white transition-colors"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="home-topic-search"
                type="text"
                value={topicQuery}
                onChange={(e) => setTopicQuery(e.target.value)}
                placeholder={t.library.searchPlaceholder}
                className="w-full min-h-[48px] pl-11 pr-4 rounded-2xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm sm:text-base"
              />
            </div>

            {topicSearchResults.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {topicSearchResults.map((lesson) => (
                  <button
                    key={lesson.lessonId}
                    type="button"
                    onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
                    className="p-3 rounded-2xl bg-white dark:bg-navy-800 border border-royal-500/20 text-left flex items-center justify-between gap-2 hover:border-royal-500"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-sm truncate">
                        {lesson.localizedTitles[language]}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-300 flex items-center gap-2">
                        <span>
                          {lesson.durationMinutes} {t.library.minutes}
                        </span>
                        {lesson.video && (
                          <span className="inline-flex items-center gap-1 text-royal-600 dark:text-electric-400 font-bold">
                            <Video className="w-3 h-3" /> Video
                          </span>
                        )}
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-royal-500 shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Suggested for Your Age */}
          <section aria-labelledby="age-recs-heading" className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 id="age-recs-heading" className="font-display text-xl sm:text-2xl font-extrabold">
                  {language === 'hi'
                    ? 'आपकी उम्र के अनुसार सुझाव'
                    : language === 'mr'
                      ? 'तुमच्या वयानुसार सुचवलेले धडे'
                      : 'Suggested for Your Age'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {activeAgeGroupObj.label[language]} ({activeAgeGroupObj.ageRange}) —{' '}
                  {activeAgeGroupObj.description[language]}
                </p>
              </div>
              <select
                aria-label="Change age group"
                value={activeProfile.ageGroup || 'adult'}
                onChange={(e) =>
                  void updateActiveProfile({
                    ageGroup: e.target.value as typeof activeAgeGroupObj.id,
                  })
                }
                className="min-h-[42px] px-3 rounded-xl bg-white dark:bg-navy-800 border border-royal-500/25 text-xs font-bold self-start"
              >
                {AGE_GROUP_OPTIONS.map((grp) => (
                  <option key={grp.id} value={grp.id}>
                    {grp.label[language]} ({grp.ageRange})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ageRecommendations.map(({ lesson, reason }) => (
                <GlassCard key={lesson.lessonId} variant="solid" className="p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-saffron-500/20 text-navy-900 dark:text-saffron-400">
                        {activeAgeGroupObj.ageRange}
                      </span>
                      {lesson.video && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-royal-500/12 text-royal-600 dark:text-electric-400">
                          <Video className="w-3 h-3" /> Video
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-extrabold text-base leading-snug">
                      {lesson.localizedTitles[language]}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{reason}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <AccessibleButton
                      variant="primary"
                      className="flex-1"
                      onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
                    >
                      <Play className="w-4 h-4" />
                      {t.library.startLesson}
                    </AccessibleButton>
                    <button
                      type="button"
                      onClick={() => speakText(`${lesson.localizedTitles[language]}. ${reason}`, language)}
                      aria-label={`Listen to ${lesson.localizedTitles[language]}`}
                      className="min-h-[48px] min-w-[48px] rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center hover:bg-royal-500 hover:text-white"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </section>

          {/* 6 Learning Categories */}
          <section aria-labelledby="categories-heading" className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 id="categories-heading" className="font-display text-xl sm:text-2xl font-extrabold">
                {t.dashboard.categoriesTitle}
              </h2>
              <button
                type="button"
                onClick={() => navigate('/learn')}
                className="text-sm font-bold text-royal-600 dark:text-electric-400 hover:underline min-h-[40px] px-2"
              >
                {t.library.allCategories} →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((cat) => {
                const catLessons = lessons.filter((l) => l.categoryId === cat.categoryId);
                const catDone = catLessons.filter((l) => completedIds.has(l.lessonId)).length;
                const pct = catLessons.length ? Math.round((catDone / catLessons.length) * 100) : 0;

                return (
                  <GlassCard
                    key={cat.categoryId}
                    variant="solid"
                    className="p-4 sm:p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-glass-lg"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <CategoryIllustration categoryId={cat.categoryId} className="w-14 h-14 shrink-0" />
                        <button
                          type="button"
                          onClick={() =>
                            speakText(
                              `${cat.localizedTitles[language]}. ${cat.localizedDescriptions[language]}`,
                              language
                            )
                          }
                          aria-label={`Listen to ${cat.localizedTitles[language]}`}
                          className="min-h-[44px] min-w-[44px] rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center hover:bg-royal-500 hover:text-white transition-colors"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div>
                        <h3 className="font-display text-lg font-extrabold leading-snug">
                          {cat.localizedTitles[language]}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                          {cat.localizedDescriptions[language]}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                          <span>
                            {catLessons.length} {t.dashboard.lessonsCount}
                          </span>
                          <span>{pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${pct}%`, backgroundColor: cat.accentColor }}
                          />
                        </div>
                      </div>

                      <AccessibleButton
                        variant="secondary"
                        className="w-full"
                        onClick={() => navigate(`/learn?category=${cat.categoryId}`)}
                      >
                        <span>{t.dashboard.openCategory}</span>
                        <ArrowRight className="w-4 h-4" />
                      </AccessibleButton>
                    </div>
                  </GlassCard>
                );
              })}
            </div>
          </section>

          {/* Continue Learning */}
          {continueLessons.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-extrabold">{t.dashboard.continueLearning}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {continueLessons.map((lesson) => {
                  const prog = progressList.find((p) => p.lessonId === lesson.lessonId);
                  return (
                    <GlassCard key={lesson.lessonId} variant="solid" className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="font-bold text-base truncate">{lesson.localizedTitles[language]}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-300">
                          {prog?.completionPercentage ?? 0}% complete
                        </p>
                      </div>
                      <AccessibleButton
                        variant="primary"
                        onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
                      >
                        <Play className="w-4 h-4" />
                        {t.library.resumeLesson}
                      </AccessibleButton>
                    </GlassCard>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Right Side Panel (Desktop) / Below (Mobile) */}
        <aside className="xl:col-span-4 space-y-5">
          {/* Streak & Daily Goal */}
          <GlassCard variant="medium" className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="glass-subtle rounded-2xl p-3">
                <Flame className="w-5 h-5 text-saffron-500 mx-auto mb-1" />
                <div className="text-xl font-extrabold">{streakDays}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-300">{t.dashboard.days}</div>
              </div>
              <div className="glass-subtle rounded-2xl p-3">
                <Star className="w-5 h-5 text-royal-500 mx-auto mb-1" />
                <div className="text-xl font-extrabold">{totalStars}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-300">Stars</div>
              </div>
              <div className="glass-subtle rounded-2xl p-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                <div className="text-xl font-extrabold">{completedIds.size}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-300">Done</div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-royal-500" />
                  {t.dashboard.dailyGoal}
                </span>
                <span>
                  {todayMinutes}/{activeProfile.dailyGoalMinutes} {t.dashboard.minutesToday}
                </span>
              </div>
              <div className="h-3 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-royal-500 to-saffron-500 transition-all"
                  style={{ width: `${dailyGoalPct}%` }}
                />
              </div>
            </div>

            <AccessibleButton
              variant="accent"
              className="w-full"
              onClick={() => navigate('/tutor')}
            >
              <Bot className="w-5 h-5" />
              {t.nav.tutor}
            </AccessibleButton>
          </GlassCard>

          {/* Recommended Lessons */}
          <GlassCard variant="solid" className="p-5 space-y-3">
            <h2 className="font-display text-lg font-extrabold">{t.dashboard.recommended}</h2>
            <div className="space-y-2.5">
              {recommendedLessons.map((lesson) => (
                <button
                  key={lesson.lessonId}
                  type="button"
                  onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
                  className="w-full text-left p-3.5 rounded-2xl bg-surface-light dark:bg-navy-900/70 hover:bg-royal-500/10 border border-slate-200/70 dark:border-navy-700 flex items-center justify-between gap-3 min-h-[56px]"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm truncate">{lesson.localizedTitles[language]}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-300">
                      {lesson.durationMinutes} {t.library.minutes} • {lesson.difficulty}
                    </div>
                  </div>
                  <Play className="w-4 h-4 text-royal-500 shrink-0" />
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Downloaded for Offline */}
          <GlassCard variant="solid" className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold inline-flex items-center gap-2">
                <DownloadCloud className="w-5 h-5 text-emerald-500" />
                {t.dashboard.downloadedLessons}
              </h2>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                {downloadedLessons.length}
              </span>
            </div>
            {downloadedLessons.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Save any lesson from the Learning Library to listen offline anytime.
              </p>
            ) : (
              <div className="space-y-2">
                {downloadedLessons.slice(0, 3).map((pack) => (
                  <button
                    key={pack.lessonId}
                    type="button"
                    onClick={() => navigate(`/lesson/${pack.lessonId}`)}
                    className="w-full text-left px-3 py-2.5 rounded-xl bg-emerald-500/10 text-sm font-semibold flex items-center justify-between"
                  >
                    <span className="truncate">{pack.lesson.localizedTitles[language]}</span>
                    <span className="text-xs opacity-75">{pack.sizeKb} KB</span>
                  </button>
                ))}
              </div>
            )}
          </GlassCard>

          {/* Recently Completed */}
          {recentlyCompleted.length > 0 && (
            <GlassCard variant="solid" className="p-5 space-y-2.5">
              <h2 className="font-display text-lg font-extrabold">{t.dashboard.recentlyCompleted}</h2>
              {recentlyCompleted.map((lesson) => (
                <div
                  key={lesson.lessonId}
                  className="flex items-center justify-between gap-2 text-sm py-1.5 border-b last:border-0 border-slate-100 dark:border-navy-700"
                >
                  <span className="truncate font-medium">{lesson.localizedTitles[language]}</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                </div>
              ))}
            </GlassCard>
          )}
        </aside>
      </div>
    </div>
  );
};
