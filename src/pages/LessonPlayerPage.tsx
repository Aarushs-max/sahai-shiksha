import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import type { LanguageCode } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { EducationalVideoCard } from '@/components/video/EducationalVideoCard';
import {
  hasVoiceForLanguage,
  isSpeechSynthesisSupported,
  NO_VOICE_MESSAGES,
  SPEECH_LANG_MAP,
  pickVoiceForLanguage,
  stopSpeaking,
} from '@/services/voiceEngine';

const SPEEDS: Array<0.75 | 1 | 1.25 | 1.5> = [0.75, 1, 1.25, 1.5];

function formatSeconds(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

export const LessonPlayerPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();
  const navigate = useNavigate();
  const {
    t,
    language,
    lessons,
    downloadedLessons,
    progressList,
    activeProfile,
    saveLessonProgress,
    downloadLesson,
    updateAccessibility,
    pushToast,
  } = useApp();

  const lesson = useMemo(() => {
    const found = lessons.find((l) => l.lessonId === lessonId);
    if (found) return found;
    return downloadedLessons.find((d) => d.lessonId === lessonId)?.lesson;
  }, [lessons, downloadedLessons, lessonId]);

  const savedProg = useMemo(
    () => progressList.find((p) => p.lessonId === lessonId),
    [progressList, lessonId]
  );

  const [narrationLang, setNarrationLang] = useState<LanguageCode>(language);
  const [sectionIdx, setSectionIdx] = useState<number>(savedProg?.lastSectionIndex ?? 0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [elapsedSec, setElapsedSec] = useState<number>(savedProg?.lastPositionSeconds ?? 0);
  const [volume, setVolume] = useState<number>(1);
  const [showTranscript, setShowTranscript] = useState<boolean>(
    activeProfile.accessibility.showTranscript
  );
  const [voiceWarning, setVoiceWarning] = useState<string | null>(null);

  const speed = activeProfile.accessibility.narrationSpeed;
  const speechAvailable = isSpeechSynthesisSupported();
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    stopSpeaking();
    setIsPlaying(false);
    setIsPaused(false);
    setVoiceWarning(null);
    setNarrationLang(language);
  }, [language]);

  useEffect(() => {
    return () => {
      stopSpeaking();
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  // Playback elapsed timer + periodic progress persistence
  useEffect(() => {
    if (!lesson) return;
    if (isPlaying && !isPaused) {
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => prev + 1);
      }, 1000);
    } else if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPlaying, isPaused, lesson]);

  if (!lesson) {
    return (
      <GlassCard variant="solid" className="p-8 text-center space-y-4">
        <h1 className="text-xl font-bold">Lesson not found</h1>
        <AccessibleButton variant="primary" onClick={() => navigate('/learn')}>
          {t.library.title}
        </AccessibleButton>
      </GlassCard>
    );
  }

  const currentSection = lesson.sections[Math.min(sectionIdx, lesson.sections.length - 1)];
  const totalEstimatedSec = lesson.sections.reduce((acc, s) => acc + s.estimatedSeconds, 0);
  const sectionStartOffset = lesson.sections
    .slice(0, sectionIdx)
    .reduce((acc, s) => acc + s.estimatedSeconds, 0);

  const overallElapsed = Math.min(totalEstimatedSec, sectionStartOffset + elapsedSec);
  const remainingSec = Math.max(0, totalEstimatedSec - overallElapsed);
  const progressPct = totalEstimatedSec
    ? Math.min(100, Math.round((overallElapsed / totalEstimatedSec) * 100))
    : 0;

  const isDownloaded = downloadedLessons.some((d) => d.lessonId === lesson.lessonId);

  const persistProgress = async (nextIdx: number, nextPos: number, completed = false) => {
    const pct = completed
      ? 100
      : Math.max(progressPct, Math.round(((nextIdx + 1) / lesson.sections.length) * 85));
    await saveLessonProgress({
      lessonId: lesson.lessonId,
      categoryId: lesson.categoryId,
      completionPercentage: pct,
      lastSectionIndex: nextIdx,
      lastPositionSeconds: nextPos,
      minutesDelta: 0.5,
      completed,
    });
  };

  const playSectionAudio = (idx: number, fromOffset = 0) => {
    const sec = lesson.sections[idx];
    if (!sec) return;
    setSectionIdx(idx);
    setElapsedSec(fromOffset);
    setVoiceWarning(null);

    if (!speechAvailable) {
      setIsPlaying(true);
      setIsPaused(false);
      setVoiceWarning('Speech synthesis is unavailable in this browser; follow the transcript below.');
      return;
    }

    const voicesLoaded = window.speechSynthesis.getVoices().length > 0;
    const voice = pickVoiceForLanguage(narrationLang);
    if (voicesLoaded && !hasVoiceForLanguage(narrationLang)) {
      setIsPlaying(false);
      setIsPaused(false);
      setShowTranscript(true);
      setVoiceWarning(NO_VOICE_MESSAGES[narrationLang]);
      return;
    }

    stopSpeaking();
    const text = `${sec.localizedHeading[narrationLang]}. ${sec.localizedNarration[narrationLang]}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[narrationLang];
    utterance.rate = speed;
    utterance.volume = volume;
    if (voice) utterance.voice = voice;

    utterance.onstart = () => {
      setIsPlaying(true);
      setIsPaused(false);
    };
    utterance.onend = () => {
      if (idx + 1 < lesson.sections.length) {
        void persistProgress(idx + 1, 0, false);
        playSectionAudio(idx + 1, 0);
      } else {
        setIsPlaying(false);
        setIsPaused(false);
        void persistProgress(idx, sec.estimatedSeconds, true);
        pushToast('Lesson completed!', 'success');
      }
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      setIsPaused(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleTogglePlayPause = () => {
    if (!isPlaying) {
      playSectionAudio(sectionIdx, elapsedSec);
      return;
    }
    if (isPaused) {
      if (speechAvailable) window.speechSynthesis.resume();
      setIsPaused(false);
    } else {
      if (speechAvailable) window.speechSynthesis.pause();
      setIsPaused(true);
      void persistProgress(sectionIdx, elapsedSec, false);
    }
  };

  const handleSeek = (deltaSec: number) => {
    const next = Math.max(0, Math.min(currentSection.estimatedSeconds, elapsedSec + deltaSec));
    setElapsedSec(next);
    if (isPlaying && !isPaused) {
      playSectionAudio(sectionIdx, next);
    }
  };

  const handleCompleteLesson = async () => {
    stopSpeaking();
    setIsPlaying(false);
    setIsPaused(false);
    await persistProgress(lesson.sections.length - 1, currentSection.estimatedSeconds, true);
    pushToast('Lesson marked complete!', 'success');
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AccessibleButton variant="secondary" onClick={() => navigate('/learn')}>
          <ArrowLeft className="w-4 h-4" />
          {t.onboarding.back}
        </AccessibleButton>

        <div className="flex flex-wrap items-center gap-2">
          <AccessibleButton
            variant="secondary"
            onClick={() =>
              void saveLessonProgress({
                lessonId: lesson.lessonId,
                categoryId: lesson.categoryId,
                completionPercentage: savedProg?.completionPercentage ?? 10,
                lastSectionIndex: sectionIdx,
                lastPositionSeconds: elapsedSec,
                bookmarked: !savedProg?.bookmarked,
              })
            }
          >
            <Bookmark className={`w-4 h-4 ${savedProg?.bookmarked ? 'fill-saffron-500 text-saffron-500' : ''}`} />
            {savedProg?.bookmarked ? t.player.bookmarked : t.player.bookmark}
          </AccessibleButton>

          {!isDownloaded && (
            <AccessibleButton variant="secondary" onClick={() => void downloadLesson(lesson)}>
              <Download className="w-4 h-4" />
              {t.library.downloadOffline}
            </AccessibleButton>
          )}
        </div>
      </div>

      {/* Main Audio Player Card */}
      <GlassCard variant="elevated" className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-wider text-royal-600 dark:text-electric-400">
              {t.player.sectionOf} {sectionIdx + 1} / {lesson.sections.length}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
              {lesson.localizedTitles[narrationLang]}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              {currentSection.localizedHeading[narrationLang]}
            </p>
          </div>

          {/* Narration Language Selector */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-navy-900 p-1 rounded-2xl self-start">
            {(['hi', 'mr', 'en'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setNarrationLang(code);
                  if (isPlaying) playSectionAudio(sectionIdx, 0);
                }}
                className={`min-h-[40px] px-3 rounded-xl text-xs font-bold transition-colors ${
                  narrationLang === code
                    ? 'bg-royal-500 text-white'
                    : 'hover:bg-white/70 dark:hover:bg-navy-700'
                }`}
              >
                {code === 'hi' ? 'हिंदी' : code === 'mr' ? 'मराठी' : 'English'}
              </button>
            ))}
          </div>
        </div>

        {/* Waveform & Progress Bar */}
        <div className="glass-subtle rounded-3xl p-5 space-y-4">
          <div className="flex items-center justify-center gap-1.5 h-10" aria-hidden="true">
            {Array.from({ length: 16 }).map((_, idx) => (
              <span
                key={idx}
                style={{ animationDelay: `${(idx % 5) * 140}ms` }}
                className={`w-1.5 rounded-full transition-all ${
                  isPlaying && !isPaused
                    ? 'h-8 bg-royal-500 animate-wave-bar'
                    : 'h-3 bg-slate-300 dark:bg-navy-600'
                }`}
              />
            ))}
          </div>

          <div className="space-y-1.5">
            <div className="h-3 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-royal-500 to-saffron-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-300">
              <span>{formatSeconds(overallElapsed)}</span>
              <span>-{formatSeconds(remainingSec)}</span>
            </div>
          </div>

          {/* Primary Transport Controls */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <AccessibleButton
              variant="secondary"
              onClick={() => handleSeek(-15)}
              aria-label="Seek backward 15 seconds"
            >
              <SkipBack className="w-4 h-4" />
              -15s
            </AccessibleButton>

            <button
              type="button"
              onClick={handleTogglePlayPause}
              aria-label={isPlaying && !isPaused ? t.player.pause : t.player.play}
              className="w-16 h-16 rounded-full bg-gradient-to-br from-royal-500 to-navy-800 text-white flex items-center justify-center shadow-glow hover:scale-105 transition-transform"
            >
              {isPlaying && !isPaused ? (
                <Pause className="w-7 h-7 fill-white" />
              ) : (
                <Play className="w-7 h-7 fill-white ml-0.5" />
              )}
            </button>

            <AccessibleButton
              variant="secondary"
              onClick={() => handleSeek(15)}
              aria-label="Seek forward 15 seconds"
            >
              +15s
              <SkipForward className="w-4 h-4" />
            </AccessibleButton>
          </div>

          {/* Replay, Restart, Speed & Volume */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              <AccessibleButton variant="ghost" onClick={() => playSectionAudio(sectionIdx, 0)}>
                <RotateCcw className="w-4 h-4" />
                {t.player.replay}
              </AccessibleButton>
              <AccessibleButton variant="ghost" onClick={() => playSectionAudio(0, 0)}>
                {t.player.restart}
              </AccessibleButton>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Speed selector */}
              <div className="flex items-center gap-1" role="group" aria-label={t.player.speed}>
                {SPEEDS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => {
                      void updateAccessibility({ narrationSpeed: sp });
                      if (isPlaying) playSectionAudio(sectionIdx, 0);
                    }}
                    className={`min-h-[38px] px-2.5 rounded-lg text-xs font-bold ${
                      speed === sp
                        ? 'bg-royal-500 text-white'
                        : 'bg-slate-200/70 dark:bg-navy-800'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>

              {/* Volume */}
              <label className="inline-flex items-center gap-2 text-xs font-bold">
                <Volume2 className="w-4 h-4 text-royal-500" />
                <input
                  type="range"
                  min={0.2}
                  max={1}
                  step={0.1}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label={t.player.volume}
                  className="w-20 accent-royal-500"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Section Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AccessibleButton
            variant="secondary"
            disabled={sectionIdx === 0}
            onClick={() => playSectionAudio(Math.max(0, sectionIdx - 1), 0)}
          >
            <ChevronLeft className="w-4 h-4" />
            {t.player.previousSection}
          </AccessibleButton>

          <button
            type="button"
            onClick={() => setShowTranscript((v) => !v)}
            className="min-h-[44px] px-4 rounded-xl text-sm font-bold text-royal-600 dark:text-electric-400 hover:bg-royal-500/10"
          >
            {t.player.transcriptToggle}
          </button>

          <AccessibleButton
            variant="secondary"
            disabled={sectionIdx >= lesson.sections.length - 1}
            onClick={() => playSectionAudio(Math.min(lesson.sections.length - 1, sectionIdx + 1), 0)}
          >
            {t.player.nextSection}
            <ChevronRight className="w-4 h-4" />
          </AccessibleButton>
        </div>

        {/* Optional Supporting Transcript & Key Takeaway */}
        {voiceWarning && (
          <div className="rounded-2xl bg-amber-500/15 border border-amber-500/30 px-4 py-3 text-sm font-semibold">
            {voiceWarning}
          </div>
        )}
        {showTranscript && (
          <div className="rounded-2xl bg-white/80 dark:bg-navy-900/70 border border-slate-200 dark:border-navy-700 p-5 space-y-3">
            <p className="text-base leading-relaxed">{currentSection.localizedNarration[narrationLang]}</p>
            <div className="p-3.5 rounded-xl bg-saffron-500/15 border border-saffron-500/30 text-sm font-semibold">
              {currentSection.keyTakeaway[narrationLang]}
            </div>
          </div>
        )}

        {/* Objectives + Complete + Tutor + Quiz */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="glass-subtle rounded-2xl p-4 space-y-2">
            <h2 className="font-bold text-sm uppercase tracking-wide text-royal-600 dark:text-electric-400">
              {t.player.learningObjectives}
            </h2>
            <ul className="space-y-1.5 text-sm list-disc pl-5">
              {lesson.learningObjectives[narrationLang].map((obj) => (
                <li key={obj}>{obj}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center gap-3">
            <AccessibleButton
              variant="primary"
              size="lg"
              onClick={() => void handleCompleteLesson()}
            >
              <CheckCircle2 className="w-5 h-5" />
              {savedProg?.completed ? t.library.completedBadge : t.player.markComplete}
            </AccessibleButton>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <AccessibleButton
                variant="secondary"
                onClick={() => navigate(`/tutor?lessonId=${lesson.lessonId}`)}
              >
                <Bot className="w-4 h-4" />
                {t.player.askTutorAboutLesson}
              </AccessibleButton>
              <AccessibleButton
                variant="accent"
                onClick={() => navigate(`/quiz/${lesson.quizId || `quiz-${lesson.categoryId}`}`)}
              >
                <ClipboardCheck className="w-4 h-4" />
                {t.player.takeQuizNow}
              </AccessibleButton>
            </div>
          </div>
        </div>
      </GlassCard>

      {lesson.video && <EducationalVideoCard video={lesson.video} />}
    </div>
  );
};
