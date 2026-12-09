import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, RotateCcw, Send, Square, Volume2 } from 'lucide-react';
import type { LanguageCode } from '@shared/types';
import { useApp } from '@/context/AppContext';
import {
  getSpeechRecognitionConstructor,
  isSpeechRecognitionSupported,
  parseVoiceCommand,
  SPEECH_LANG_MAP,
  speakText,
  stopSpeaking,
  type SpeechRecognitionLike,
} from '@/services/voiceEngine';
import { AccessibleButton } from '@/components/ui/GlassPrimitives';

type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

const EXAMPLE_COMMANDS: Record<LanguageCode, string[]> = {
  en: ['Teach me English', 'Safe payments', 'Show my progress', 'Start a quiz'],
  hi: ['मुझे अंग्रेज़ी सीखनी है', 'सुरक्षित भुगतान', 'मेरा प्रोग्रेस दिखाओ', 'क्विज शुरू करो'],
  mr: ['मला इंग्रजी शिकायचे आहे', 'सुरक्षित पेमेंट', 'माझी प्रगती दाखवा', 'चाचणी सुरू करा'],
};

const RESPONSE_CONFIRMATIONS: Record<
  LanguageCode,
  {
    openedCategory: (name: string) => string;
    startingLesson: (name: string) => string;
    openingProgress: string;
    openingProfile: string;
    openingHome: string;
    startingQuiz: string;
    languageChanged: string;
    openingTutor: string;
    noMatch: string;
  }
> = {
  en: {
    openedCategory: (name) => `Opening ${name} lessons.`,
    startingLesson: (name) => `Starting ${name}.`,
    openingProgress: 'Showing your learning progress.',
    openingProfile: 'Opening your learner profile.',
    openingHome: 'Going to Home.',
    startingQuiz: 'Starting your quiz now.',
    languageChanged: 'Language updated to English.',
    openingTutor: 'Opening SahAI Tutor to help you.',
    noMatch: "I couldn't match a navigation command. Opening SahAI Tutor to answer your question!",
  },
  hi: {
    openedCategory: (name) => `${name} के पाठ खोल रहा हूँ।`,
    startingLesson: (name) => `${name} पाठ शुरू कर रहा हूँ।`,
    openingProgress: 'आपकी सीखने की प्रगति दिखा रहा हूँ।',
    openingProfile: 'आपकी प्रोफ़ाइल खोल रहा हूँ।',
    openingHome: 'होम स्क्रीन पर जा रहे हैं।',
    startingQuiz: 'क्विज़ शुरू कर रहा हूँ।',
    languageChanged: 'भाषा हिंदी में बदल दी गई है।',
    openingTutor: 'आपकी मदद के लिए SahAI ट्यूटर खोल रहा हूँ।',
    noMatch: 'कमांड समझ नहीं आई, इसलिए आपके सवाल के लिए SahAI ट्यूटर खोल रहा हूँ।',
  },
  mr: {
    openedCategory: (name) => `${name} चे धडे उघडत आहे.`,
    startingLesson: (name) => `${name} धडा सुरू करत आहे.`,
    openingProgress: 'तुमची प्रगती दाखवत आहे.',
    openingProfile: 'तुमचे प्रोफाइल उघडत आहे.',
    openingHome: 'मुख्यपृष्ठावर जात आहे.',
    startingQuiz: 'चाचणी सुरू करत आहे.',
    languageChanged: 'भाषा मराठीमध्ये बदलली आहे.',
    openingTutor: 'मदतीसाठी SahAI ट्यूटर उघडत आहे.',
    noMatch: 'आदेश समजला नाही, तुमच्या प्रश्नासाठी SahAI ट्यूटर उघडत आहे.',
  },
};

export const SahaiVoiceOrb: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const {
    language,
    setLanguage,
    t,
    categories,
    lessons,
    progressList,
    activeProfile,
    updateAccessibility,
    resetActiveProfileProgress,
    requestConfirm,
    isOnline,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [transcript, setTranscript] = useState('');
  const [lastSpoken, setLastSpoken] = useState('');
  const [errorReason, setErrorReason] = useState<string | null>(null);
  const [fallbackInput, setFallbackInput] = useState('');

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechSupported = isSpeechRecognitionSupported();

  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const speakResponse = useCallback(
    (msg: string, overrideLang?: LanguageCode) => {
      const speakLang = overrideLang || language;
      setLastSpoken(msg);
      setVoiceState('speaking');
      const res = speakText(msg, speakLang, {
        rate: activeProfile.accessibility.narrationSpeed,
        onEnd: () => setVoiceState('idle'),
        onError: () => setVoiceState('idle'),
      });
      if (!res.spoken) {
        setVoiceState('idle');
        if (res.reason === 'no_voice_for_language' && res.message) {
          setErrorReason(res.message);
        }
      }
    },
    [activeProfile.accessibility.narrationSpeed, language]
  );

  const executeCommand = useCallback(
    async (rawText: string) => {
      setVoiceState('processing');
      setTranscript(rawText);
      const intent = parseVoiceCommand(rawText);
      const msgs = RESPONSE_CONFIRMATIONS[language];

      switch (intent.type) {
        case 'open_category': {
          const cat = categories.find((c) => c.categoryId === intent.categoryId);
          const label = cat ? cat.localizedTitles[language] : intent.categoryId;
          speakResponse(msgs.openedCategory(label));
          navigate(`/learn?category=${intent.categoryId}`);
          break;
        }
        case 'start_lesson': {
          const nextLesson =
            lessons.find((l) => !progressList.some((p) => p.lessonId === l.lessonId && p.completed)) ||
            lessons[0];
          if (nextLesson) {
            speakResponse(msgs.startingLesson(nextLesson.localizedTitles[language]));
            navigate(`/lesson/${nextLesson.lessonId}`);
          }
          break;
        }
        case 'start_quiz': {
          speakResponse(msgs.startingQuiz);
          const quizId = intent.categoryId ? `quiz-${intent.categoryId}` : 'quiz-digital-literacy';
          navigate(`/quiz/${quizId}`);
          break;
        }
        case 'show_progress': {
          speakResponse(msgs.openingProgress);
          navigate('/progress');
          break;
        }
        case 'open_profile': {
          speakResponse(msgs.openingProfile);
          navigate('/profile');
          break;
        }
        case 'navigate_home': {
          speakResponse(msgs.openingHome);
          navigate('/');
          break;
        }
        case 'change_language': {
          await setLanguage(intent.language);
          speakResponse(RESPONSE_CONFIRMATIONS[intent.language].languageChanged, intent.language);
          break;
        }
        case 'change_speed': {
          await updateAccessibility({ narrationSpeed: intent.speed });
          speakResponse(`Playback speed set to ${intent.speed}x.`);
          break;
        }
        case 'pause_lesson': {
          stopSpeaking();
          setVoiceState('idle');
          pushToast('Audio paused.', 'info');
          break;
        }
        case 'resume_lesson':
        case 'replay_lesson': {
          if (lastSpoken) {
            speakResponse(lastSpoken);
          } else {
            const first = lessons[0];
            if (first) navigate(`/lesson/${first.lessonId}`);
          }
          break;
        }
        case 'destructive_reset': {
          setVoiceState('idle');
          requestConfirm({
            title: 'Confirm Reset Progress',
            message: 'Are you sure you want to clear active profile progress? This cannot be undone.',
            confirmLabel: 'Reset Progress',
            onConfirm: resetActiveProfileProgress,
          });
          break;
        }
        case 'open_tutor': {
          speakResponse(msgs.openingTutor);
          navigate(`/tutor?q=${encodeURIComponent(intent.prompt || rawText)}`);
          break;
        }
        default: {
          speakResponse(msgs.noMatch);
          navigate(`/tutor?q=${encodeURIComponent(rawText)}`);
        }
      }
    },
    [
      categories,
      language,
      lastSpoken,
      lessons,
      navigate,
      progressList,
      pushToast,
      requestConfirm,
      resetActiveProfileProgress,
      setLanguage,
      speakResponse,
      updateAccessibility,
    ]
  );

  const startListening = () => {
    setErrorReason(null);
    stopSpeaking();

    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      setVoiceState('error');
      setErrorReason(t.voice.unsupported);
      return;
    }

    try {
      const rec = new Ctor();
      rec.lang = SPEECH_LANG_MAP[language];
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      rec.onresult = (event) => {
        const spoken = event.results[0]?.[0]?.transcript || '';
        if (spoken.trim()) {
          void executeCommand(spoken);
        } else {
          setVoiceState('error');
          setErrorReason(t.voice.error);
        }
      };

      rec.onerror = (event) => {
        setVoiceState('error');
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setErrorReason(t.voice.permissionDenied);
        } else if (event.error === 'network') {
          setErrorReason(t.voice.offlineVoiceNote);
        } else {
          setErrorReason(t.voice.error);
        }
      };

      rec.onend = () => {
        setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      };

      recognitionRef.current = rec;
      setVoiceState('listening');
      rec.start();
    } catch {
      setVoiceState('error');
      setErrorReason(t.voice.unsupported);
    }
  };

  const stopAll = () => {
    recognitionRef.current?.stop();
    stopSpeaking();
    setVoiceState('idle');
  };

  const statusText =
    voiceState === 'listening'
      ? t.voice.listening
      : voiceState === 'processing'
        ? t.voice.processing
        : voiceState === 'speaking'
          ? t.voice.speaking
          : voiceState === 'error'
            ? t.voice.error
            : t.voice.idle;

  return (
    <div className={`flex flex-col items-center text-center ${compact ? 'gap-3' : 'gap-5'}`}>
      {/* Microphone Orb with Animated Sound Rings */}
      <div className="relative flex items-center justify-center my-2">
        {voiceState === 'listening' && (
          <>
            <span
              className="absolute w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-royal-500/25 animate-pulse-ring"
              aria-hidden="true"
            />
            <span
              className="absolute w-44 h-44 sm:w-48 sm:h-48 rounded-full border-2 border-electric-400/40 animate-ping"
              aria-hidden="true"
            />
          </>
        )}
        {voiceState === 'speaking' && (
          <span
            className="absolute w-36 h-36 rounded-full bg-saffron-500/25 animate-pulse"
            aria-hidden="true"
          />
        )}

        <button
          type="button"
          onClick={voiceState === 'listening' ? stopAll : startListening}
          aria-label={voiceState === 'listening' ? t.voice.stop : t.voice.tapMic}
          className={`relative z-10 flex flex-col items-center justify-center rounded-full text-white transition-transform duration-200 focus-visible:ring-4 focus-visible:ring-saffron-400 ${
            compact ? 'w-24 h-24' : 'w-32 h-32 sm:w-36 sm:h-36'
          } ${
            voiceState === 'listening'
              ? 'bg-gradient-to-br from-rose-500 to-royal-600 shadow-glow scale-105'
              : voiceState === 'speaking'
                ? 'bg-gradient-to-br from-saffron-500 to-royal-600 shadow-glow-saffron'
                : 'bg-gradient-to-br from-navy-800 via-royal-600 to-royal-500 hover:scale-[1.03] shadow-glow'
          }`}
        >
          {voiceState === 'listening' ? (
            <Square className="w-9 h-9 fill-white" />
          ) : voiceState === 'speaking' ? (
            <Volume2 className="w-10 h-10" />
          ) : speechSupported ? (
            <Mic className={compact ? 'w-9 h-9' : 'w-12 h-12'} />
          ) : (
            <MicOff className={compact ? 'w-9 h-9' : 'w-11 h-11'} />
          )}
          <span className="text-[11px] font-bold uppercase tracking-wider mt-1.5 opacity-95">
            {voiceState === 'listening' ? t.voice.stop : 'SahAI'}
          </span>
        </button>
      </div>

      {/* Live Soundwave Bars when Listening / Speaking */}
      {(voiceState === 'listening' || voiceState === 'speaking') && (
        <div className="flex items-center justify-center gap-1.5 h-6" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((bar) => (
            <span
              key={bar}
              style={{ animationDelay: `${bar * 120}ms` }}
              className={`w-1.5 h-6 rounded-full animate-wave-bar ${
                voiceState === 'speaking' ? 'bg-saffron-500' : 'bg-royal-500'
              }`}
            />
          ))}
        </div>
      )}

      {/* Status + Live Transcript */}
      <div className="space-y-1.5 max-w-lg">
        <p className="text-base sm:text-lg font-bold" aria-live="polite">
          {statusText}
        </p>
        {transcript && (
          <p className="text-sm px-3 py-1.5 rounded-xl bg-royal-500/10 text-royal-700 dark:text-electric-400 inline-block">
            “{transcript}”
          </p>
        )}
        {errorReason && (
          <p className="text-sm text-amber-800 dark:text-amber-200 bg-amber-500/15 border border-amber-500/30 rounded-2xl px-4 py-2.5">
            {errorReason}
          </p>
        )}
        {!isOnline && (
          <p className="text-xs text-slate-600 dark:text-slate-300">{t.voice.offlineVoiceNote}</p>
        )}
      </div>

      {/* Stop & Repeat Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {(voiceState === 'listening' || voiceState === 'speaking') && (
          <AccessibleButton variant="danger" onClick={stopAll}>
            <Square className="w-4 h-4 fill-current" />
            {t.voice.stop}
          </AccessibleButton>
        )}
        {lastSpoken && (
          <AccessibleButton variant="secondary" onClick={() => speakResponse(lastSpoken)}>
            <RotateCcw className="w-4 h-4" />
            {t.voice.repeat}
          </AccessibleButton>
        )}
      </div>

      {/* Tap-based Example Command Chips & Text Fallback */}
      {!compact && (
        <div className="w-full max-w-xl space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-300 mr-1">
              {t.voice.examplesTitle}
            </span>
            {EXAMPLE_COMMANDS[language].map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => void executeCommand(cmd)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-white/80 dark:bg-navy-700/80 hover:bg-royal-500 hover:text-white border border-royal-500/20 transition-colors"
              >
                “{cmd}”
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!fallbackInput.trim()) return;
              const val = fallbackInput;
              setFallbackInput('');
              void executeCommand(val);
            }}
            className="flex items-center gap-2"
          >
            <label htmlFor="sahai-voice-fallback" className="sr-only">
              {t.voice.typeInstead}
            </label>
            <input
              id="sahai-voice-fallback"
              type="text"
              value={fallbackInput}
              onChange={(e) => setFallbackInput(e.target.value)}
              placeholder={t.voice.askPlaceholder}
              className="flex-1 min-h-[48px] px-4 rounded-2xl bg-white/90 dark:bg-navy-800/90 border border-royal-500/25 text-sm sm:text-base placeholder:text-slate-400"
            />
            <AccessibleButton type="submit" variant="primary" aria-label={t.voice.send}>
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">{t.voice.send}</span>
            </AccessibleButton>
          </form>
        </div>
      )}
    </div>
  );
};
