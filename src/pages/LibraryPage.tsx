import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  Play,
  Search,
  Trash2,
  Volume2,
} from 'lucide-react';
import type { DifficultyLevel } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { CategoryIllustration } from '@/components/illustrations/CategoryIllustrations';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { speakText } from '@/services/voiceEngine';

export const LibraryPage: React.FC = () => {
  const {
    t,
    language,
    categories,
    lessons,
    progressList,
    downloadedLessons,
    downloadLesson,
    removeDownload,
    isOnline,
  } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get('category') || 'all';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [difficulty, setDifficulty] = useState<'all' | DifficultyLevel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadedOnly, setDownloadedOnly] = useState(false);

  const downloadedIds = useMemo(
    () => new Set(downloadedLessons.map((d) => d.lessonId)),
    [downloadedLessons]
  );

  // When offline, merge any downloaded lessons that might be cached in IndexedDB
  const availableLessons = useMemo(() => {
    const map = new Map(lessons.map((l) => [l.lessonId, l]));
    downloadedLessons.forEach((d) => {
      if (!map.has(d.lessonId)) map.set(d.lessonId, d.lesson);
    });
    return Array.from(map.values());
  }, [lessons, downloadedLessons]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return availableLessons.filter((lesson) => {
      if (selectedCategory !== 'all' && lesson.categoryId !== selectedCategory) return false;
      if (difficulty !== 'all' && lesson.difficulty !== difficulty) return false;
      if (downloadedOnly && !downloadedIds.has(lesson.lessonId)) return false;
      if (q) {
        const hay = [
          lesson.localizedTitles.en,
          lesson.localizedTitles.hi,
          lesson.localizedTitles.mr,
          lesson.localizedDescriptions[language],
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [availableLessons, selectedCategory, difficulty, downloadedOnly, downloadedIds, searchQuery, language]);

  const handleCategorySelect = (catId: string) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const activeCategoryObj = categories.find((c) => c.categoryId === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold">{t.library.title}</h1>
          {!isOnline && (
            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
              Offline mode active — only lessons marked "{t.library.downloaded}" are guaranteed cached locally.
            </p>
          )}
        </div>
        {activeCategoryObj && (
          <AccessibleButton
            variant="accent"
            onClick={() => navigate(`/quiz/quiz-${activeCategoryObj.categoryId}`)}
          >
            <ClipboardCheck className="w-4 h-4" />
            {t.library.takeQuiz}: {activeCategoryObj.localizedTitles[language]}
          </AccessibleButton>
        )}
      </div>

      {/* Filters Bar */}
      <GlassCard variant="medium" className="p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <label htmlFor="library-search" className="sr-only">
              {t.library.searchPlaceholder}
            </label>
            <input
              id="library-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.library.searchPlaceholder}
              className="w-full min-h-[48px] pl-11 pr-4 rounded-2xl bg-white dark:bg-navy-900 border border-royal-500/20 text-sm sm:text-base"
            />
          </div>

          <select
            aria-label="Filter by difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as 'all' | DifficultyLevel)}
            className="min-h-[48px] px-4 rounded-2xl bg-white dark:bg-navy-900 border border-royal-500/20 text-sm font-semibold"
          >
            <option value="all">{t.library.allLevels}</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="practical">Practical</option>
          </select>

          <button
            type="button"
            onClick={() => setDownloadedOnly((v) => !v)}
            className={`min-h-[48px] px-4 rounded-2xl text-sm font-bold border transition-colors ${
              downloadedOnly
                ? 'bg-emerald-500 text-white border-emerald-500'
                : 'bg-white dark:bg-navy-900 border-royal-500/20'
            }`}
          >
            {t.library.downloadedOnly} ({downloadedLessons.length})
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => handleCategorySelect('all')}
            className={`min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
              selectedCategory === 'all'
                ? 'bg-royal-500 text-white'
                : 'bg-white/75 dark:bg-navy-800 hover:bg-royal-500/15'
            }`}
          >
            {t.library.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.categoryId}
              type="button"
              onClick={() => handleCategorySelect(cat.categoryId)}
              className={`min-h-[42px] px-4 rounded-full text-xs sm:text-sm font-bold transition-colors ${
                selectedCategory === cat.categoryId
                  ? 'bg-royal-500 text-white'
                  : 'bg-white/75 dark:bg-navy-800 hover:bg-royal-500/15'
              }`}
            >
              {cat.localizedTitles[language]}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Lessons Grid */}
      {filteredLessons.length === 0 ? (
        <GlassCard variant="solid" className="p-10 text-center space-y-3">
          <p className="text-lg font-bold">No lessons matched your filter.</p>
          <AccessibleButton
            variant="secondary"
            onClick={() => {
              setSelectedCategory('all');
              setDifficulty('all');
              setSearchQuery('');
              setDownloadedOnly(false);
            }}
          >
            Show All Lessons
          </AccessibleButton>
        </GlassCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredLessons.map((lesson) => {
            const prog = progressList.find((p) => p.lessonId === lesson.lessonId);
            const isDownloaded = downloadedIds.has(lesson.lessonId);
            const isCompleted = Boolean(prog?.completed);
            const pct = prog?.completionPercentage ?? 0;

            return (
              <GlassCard
                key={lesson.lessonId}
                variant="solid"
                className="p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <CategoryIllustration categoryId={lesson.categoryId} className="w-12 h-12 shrink-0" />
                    <div className="flex items-center gap-1.5">
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t.library.completedBadge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            `${lesson.localizedTitles[language]}. ${lesson.localizedDescriptions[language]}`,
                            language
                          )
                        }
                        aria-label={`Listen to description of ${lesson.localizedTitles[language]}`}
                        className="min-h-[42px] min-w-[42px] rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center hover:bg-royal-500 hover:text-white"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-extrabold leading-snug">
                      {lesson.localizedTitles[language]}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                      {lesson.localizedDescriptions[language]}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-300">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {lesson.durationMinutes} {t.library.minutes}
                    </span>
                    <span>•</span>
                    <span className="capitalize">{lesson.difficulty}</span>
                    {isDownloaded && (
                      <>
                        <span>•</span>
                        <span className="text-emerald-600 dark:text-emerald-400">
                          {t.library.downloaded}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  {pct > 0 && (
                    <div className="h-2 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-royal-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <AccessibleButton
                      variant="primary"
                      className="flex-1"
                      onClick={() => navigate(`/lesson/${lesson.lessonId}`)}
                    >
                      <Play className="w-4 h-4" />
                      {isCompleted
                        ? t.library.replayLesson
                        : pct > 0
                          ? t.library.resumeLesson
                          : t.library.startLesson}
                    </AccessibleButton>

                    {isDownloaded ? (
                      <button
                        type="button"
                        onClick={() => void removeDownload(lesson.lessonId)}
                        aria-label={`${t.library.removeDownload} ${lesson.localizedTitles[language]}`}
                        className="min-h-[48px] min-w-[48px] rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center hover:bg-rose-500/15 hover:text-rose-600"
                        title={t.library.removeDownload}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => void downloadLesson(lesson)}
                        aria-label={`${t.library.downloadOffline} ${lesson.localizedTitles[language]}`}
                        className="min-h-[48px] min-w-[48px] rounded-xl bg-slate-100 dark:bg-navy-700 flex items-center justify-center hover:bg-royal-500 hover:text-white"
                        title={`${t.library.downloadOffline} (${lesson.downloadableSizeKb} KB)`}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
};
