import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Mic,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { QuizAnswerRecord, QuizOption } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { QuizVisualBadge } from '@/components/illustrations/CategoryIllustrations';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import {
  getSpeechRecognitionConstructor,
  matchQuizVoiceAnswer,
  SPEECH_LANG_MAP,
  speakText,
  stopSpeaking,
  type SpeechRecognitionLike,
} from '@/services/voiceEngine';

export const QuizPage: React.FC = () => {
  const { quizId } = useParams<{ quizId: string }>();
  const navigate = useNavigate();
  const {
    t,
    language,
    quizzes,
    activeProfile,
    lessons,
    progressList,
    submitQuizAttempt,
    issueCertificate,
    pushToast,
  } = useApp();

  const quiz = useMemo(
    () => quizzes.find((q) => q.quizId === quizId) || quizzes[0],
    [quizzes, quizId]
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [answeredByVoice, setAnsweredByVoice] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<QuizAnswerRecord[]>([]);
  const [finished, setFinished] = useState(false);
  const [startTimeMs] = useState(() => Date.now());
  const [finalTimeSec, setFinalTimeSec] = useState(0);

  const [listeningVoice, setListeningVoice] = useState(false);
  const [uncertainMatch, setUncertainMatch] = useState<{
    option: QuizOption;
    heard: string;
  } | null>(null);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    return () => {
      recRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  if (!quiz) {
    return (
      <GlassCard variant="solid" className="p-8 text-center">
        <p className="font-bold">Quiz not found.</p>
      </GlassCard>
    );
  }

  const question = quiz.questions[currentIdx];

  const speakQuestion = () => {
    if (!question) return;
    setVoiceNote(null);
    const optsText = question.options
      .map((o, i) => `${i + 1}: ${o.localizedLabel[language]}`)
      .join('. ');
    const res = speakText(`${question.localizedPrompt[language]}. ${optsText}`, language, {
      rate: activeProfile.accessibility.narrationSpeed,
    });
    if (!res.spoken && res.reason === 'no_voice_for_language' && res.message) {
      setVoiceNote(res.message);
    }
  };

  const lockAnswer = (optionId: string, viaVoice: boolean) => {
    if (revealed) return;
    setSelectedOptionId(optionId);
    setAnsweredByVoice(viaVoice);
    setRevealed(true);
    setUncertainMatch(null);

    const isCorrect = optionId === question.correctOptionId;
    const feedback = `${
      isCorrect ? t.quiz.correctTitle : t.quiz.incorrectTitle
    } ${question.localizedExplanation[language]}`;
    speakText(feedback, language, { rate: activeProfile.accessibility.narrationSpeed });
  };

  const startVoiceAnswer = () => {
    setVoiceNote(null);
    setUncertainMatch(null);
    stopSpeaking();

    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      setVoiceNote(t.voice.unsupported);
      return;
    }

    try {
      const rec = new Ctor();
      rec.lang = SPEECH_LANG_MAP[language];
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      rec.onresult = (event) => {
        const heard = event.results[0]?.[0]?.transcript || '';
        const match = matchQuizVoiceAnswer(heard, question.options, language);
        setListeningVoice(false);

        if (match.matchedOption && match.confidence === 'high') {
          lockAnswer(match.matchedOption.optionId, true);
        } else if (match.matchedOption && match.confidence === 'uncertain') {
          setUncertainMatch({ option: match.matchedOption, heard });
        } else {
          // Never mark incorrect when speech recognition fails!
          setVoiceNote(`Heard "${heard}". ${t.quiz.tapFallbackNote}`);
        }
      };

      rec.onerror = () => {
        setListeningVoice(false);
        setVoiceNote(t.quiz.tapFallbackNote);
      };

      rec.onend = () => setListeningVoice(false);

      recRef.current = rec;
      setListeningVoice(true);
      rec.start();
    } catch {
      setListeningVoice(false);
      setVoiceNote(t.quiz.tapFallbackNote);
    }
  };

  const handleNext = async () => {
    if (!selectedOptionId) return;
    const record: QuizAnswerRecord = {
      questionId: question.questionId,
      selectedOptionId,
      correct: selectedOptionId === question.correctOptionId,
      answeredByVoice,
    };
    const nextAnswers = [...answers, record];
    setAnswers(nextAnswers);

    if (currentIdx + 1 < quiz.questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOptionId(null);
      setRevealed(false);
      setVoiceNote(null);
      setUncertainMatch(null);
      stopSpeaking();
    } else {
      const elapsed = Math.max(1, Math.round((Date.now() - startTimeMs) / 1000));
      const correctCount = nextAnswers.filter((a) => a.correct).length;
      const pct = Math.round((correctCount / quiz.questions.length) * 100);
      setFinalTimeSec(elapsed);
      setFinished(true);
      await submitQuizAttempt({
        quizId: quiz.quizId,
        categoryId: quiz.categoryId,
        lessonId: quiz.lessonId,
        answers: nextAnswers,
        correctCount,
        totalQuestions: quiz.questions.length,
        scorePercentage: pct,
        timeTakenSeconds: elapsed,
      });
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedOptionId(null);
    setRevealed(false);
    setAnswers([]);
    setFinished(false);
    setVoiceNote(null);
    setUncertainMatch(null);
  };

  // Results Screen
  if (finished) {
    const correctCount = answers.filter((a) => a.correct).length;
    const pct = Math.round((correctCount / quiz.questions.length) * 100);
    const catLessons = lessons.filter((l) => l.categoryId === quiz.categoryId);
    const completedCatCount = catLessons.filter((l) =>
      progressList.some((p) => p.lessonId === l.lessonId && p.completed)
    ).length;
    const canClaimCert = pct >= quiz.passingPercentage && completedCatCount >= catLessons.length;
    const nextSuggestedLesson = catLessons.find(
      (l) => !progressList.some((p) => p.lessonId === l.lessonId && p.completed)
    );

    return (
      <div className="max-w-2xl mx-auto">
        <GlassCard variant="elevated" className="p-6 sm:p-8 text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-saffron-500/20 text-saffron-600 dark:text-saffron-400 flex items-center justify-center mx-auto">
            <Award className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
              {t.quiz.resultsTitle}
            </h1>
            <p className="text-slate-600 dark:text-slate-300">{quiz.localizedTitle[language]}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="glass-subtle rounded-2xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-royal-600 dark:text-electric-400">
                {pct}%
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                {t.quiz.scoreLabel}
              </div>
            </div>
            <div className="glass-subtle rounded-2xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
                {correctCount}/{quiz.questions.length}
              </div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">Correct</div>
            </div>
            <div className="glass-subtle rounded-2xl p-4">
              <div className="text-2xl sm:text-3xl font-extrabold">{finalTimeSec}s</div>
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                {t.quiz.timeTaken}
              </div>
            </div>
          </div>

          {canClaimCert ? (
            <AccessibleButton
              variant="accent"
              size="lg"
              className="w-full"
              onClick={async () => {
                try {
                  await issueCertificate(quiz.categoryId);
                  navigate('/progress');
                } catch (err) {
                  pushToast(err instanceof Error ? err.message : 'Cannot issue certificate yet.', 'warning');
                }
              }}
            >
              <Award className="w-5 h-5" />
              {t.quiz.claimCertificate}
            </AccessibleButton>
          ) : nextSuggestedLesson ? (
            <div className="glass-subtle rounded-2xl p-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold text-royal-600 dark:text-electric-400">
                  Recommended Next Lesson
                </div>
                <div className="font-bold">{nextSuggestedLesson.localizedTitles[language]}</div>
              </div>
              <AccessibleButton
                variant="primary"
                onClick={() => navigate(`/lesson/${nextSuggestedLesson.lessonId}`)}
              >
                {t.library.startLesson}
              </AccessibleButton>
            </div>
          ) : null}

          <div className="flex flex-wrap justify-center gap-3">
            <AccessibleButton variant="secondary" onClick={handleRetry}>
              <RotateCcw className="w-4 h-4" />
              {t.quiz.tryAgain}
            </AccessibleButton>
            <AccessibleButton variant="primary" onClick={() => navigate('/learn')}>
              {t.quiz.backToLibrary}
            </AccessibleButton>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header & Progress Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>
            {t.quiz.questionOf} {currentIdx + 1} / {quiz.questions.length}
          </span>
          <span>{quiz.localizedTitle[language]}</span>
        </div>
        <div className="h-3 rounded-full bg-slate-200 dark:bg-navy-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-royal-500 to-saffron-500 transition-all"
            style={{ width: `${((currentIdx + 1) / quiz.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <GlassCard variant="elevated" className="p-5 sm:p-8 space-y-5">
        <div className="flex flex-col items-start">
          {question.type === 'picture_based' && <QuizVisualBadge visualKey={question.visualKey} />}
          <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">
            {question.localizedPrompt[language]}
          </h1>
        </div>

        {/* Audio & Voice Answer Controls */}
        <div className="flex flex-wrap gap-2.5">
          <AccessibleButton variant="secondary" onClick={speakQuestion}>
            <Volume2 className="w-4 h-4 text-royal-500" />
            {t.quiz.readAloud}
          </AccessibleButton>
          {!revealed && (
            <AccessibleButton
              variant={listeningVoice ? 'danger' : 'accent'}
              onClick={startVoiceAnswer}
            >
              <Mic className="w-4 h-4" />
              {listeningVoice ? t.quiz.listeningAnswer : t.quiz.answerByVoice}
            </AccessibleButton>
          )}
        </div>

        {voiceNote && (
          <div className="rounded-2xl bg-amber-500/15 border border-amber-500/30 px-4 py-3 text-sm font-medium">
            {voiceNote}
          </div>
        )}

        {/* Uncertain Voice Confirmation Prompt */}
        {uncertainMatch && !revealed && (
          <div className="rounded-2xl bg-royal-500/12 border border-royal-500/30 p-4 space-y-3">
            <p className="text-sm font-bold">
              {t.quiz.confirmVoicePrompt} “{uncertainMatch.option.localizedLabel[language]}”?
            </p>
            <div className="flex flex-wrap gap-2">
              <AccessibleButton
                variant="primary"
                onClick={() => lockAnswer(uncertainMatch.option.optionId, true)}
              >
                {t.quiz.confirmYes}
              </AccessibleButton>
              <AccessibleButton variant="secondary" onClick={startVoiceAnswer}>
                {t.quiz.confirmRetry}
              </AccessibleButton>
            </div>
          </div>
        )}

        {/* Answer Option Cards (Tap-to-answer always available) */}
        <div className="space-y-3">
          {question.options.map((opt) => {
            const isSelected = selectedOptionId === opt.optionId;
            const isCorrectOpt = opt.optionId === question.correctOptionId;

            let styleClass =
              'bg-white dark:bg-navy-800 border-slate-200 dark:border-navy-600 hover:border-royal-500';
            if (revealed) {
              if (isCorrectOpt) {
                styleClass = 'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-100';
              } else if (isSelected && !isCorrectOpt) {
                styleClass = 'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-100';
              }
            }

            return (
              <button
                key={opt.optionId}
                type="button"
                disabled={revealed}
                onClick={() => lockAnswer(opt.optionId, false)}
                className={`w-full min-h-[60px] p-4 rounded-2xl border-2 text-left font-bold text-base flex items-center justify-between gap-3 transition-all ${styleClass}`}
              >
                <span>{opt.localizedLabel[language]}</span>
                {revealed && isCorrectOpt && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                {revealed && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback + Explanation */}
        {revealed && (
          <div className="rounded-2xl bg-slate-100 dark:bg-navy-900/80 p-4 space-y-3 border border-slate-200 dark:border-navy-700">
            <div className="font-extrabold text-base">
              {selectedOptionId === question.correctOptionId
                ? t.quiz.correctTitle
                : t.quiz.incorrectTitle}
            </div>
            <p className="text-sm leading-relaxed">{question.localizedExplanation[language]}</p>
            <AccessibleButton variant="primary" size="lg" className="w-full" onClick={() => void handleNext()}>
              {currentIdx + 1 < quiz.questions.length ? t.quiz.nextQuestion : t.quiz.finishQuiz}
              <ArrowRight className="w-4 h-4" />
            </AccessibleButton>
          </div>
        )}
      </GlassCard>
    </div>
  );
};
