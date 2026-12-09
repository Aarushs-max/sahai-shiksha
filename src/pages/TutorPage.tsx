import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Bot, Mic, Send, ShieldAlert, Volume2 } from 'lucide-react';
import type { LanguageCode, TutorChatMessage } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { generateLocalTutorReply } from '@/services/localTutor';
import {
  getSpeechRecognitionConstructor,
  SPEECH_LANG_MAP,
  speakText,
  stopSpeaking,
  type SpeechRecognitionLike,
} from '@/services/voiceEngine';

const SUGGESTED_QUESTIONS: Record<LanguageCode, string[]> = {
  en: [
    'What is UPI and how do I pay safely?',
    'How do I spot a fake OTP or KYC call?',
    'Teach me 3 polite English sentences for a shop.',
  ],
  hi: [
    'यूपीआई (UPI) क्या है और यह सुरक्षित कैसे है?',
    'नकली ओटीपी या केवाईसी कॉल की पहचान कैसे करें?',
    'दुकान पर बोलने के 3 आसान अंग्रेज़ी वाक्य सिखाएं।',
  ],
  mr: [
    'यूपीआय (UPI) म्हणजे काय आणि ते सुरक्षित कसे वापरावे?',
    'बनावट ओटीपी किंवा केवायसी कॉल कसा ओळखावा?',
    'दुकानात बोलण्यासाठी ३ सोपी इंग्रजी वाक्ये शिकवा.',
  ],
};

interface ExtendedChatMessage extends TutorChatMessage {
  suggestedLessonId?: string;
  suggestedRoute?: string;
}

export const TutorPage: React.FC = () => {
  const { t, language, setLanguage, lessons, activeProfile } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialLessonId = searchParams.get('lessonId') || '';
  const initialPrompt = searchParams.get('q') || '';

  const [selectedLessonId, setSelectedLessonId] = useState<string>(initialLessonId);
  const [messages, setMessages] = useState<ExtendedChatMessage[]>([]);
  const [input, setInput] = useState(initialPrompt);
  const [listening, setListening] = useState(false);
  const [voiceWarning, setVoiceWarning] = useState<string | null>(null);

  const recRef = useRef<SpeechRecognitionLike | null>(null);

  // Sync voice recognition & stop ongoing speech cleanly when language changes (no page reset!)
  useEffect(() => {
    stopSpeaking();
    setVoiceWarning(null);
  }, [language]);

  useEffect(() => {
    return () => {
      recRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: ExtendedChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      language,
      timestamp: new Date().toISOString(),
    };

    const result = generateLocalTutorReply({
      message: trimmed,
      language,
      lessonId: selectedLessonId || undefined,
      lessons,
    });

    const assistantMsg: ExtendedChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: result.reply,
      language,
      timestamp: new Date().toISOString(),
      suggestedLessonId: result.suggestedLessonId,
      suggestedRoute: result.suggestedRoute,
    };

    setMessages((prev) => [...prev, userMsg, assistantMsg]);
    setInput('');
    setVoiceWarning(null);

    if (activeProfile.learningPreference !== 'tap_learn') {
      const speakRes = speakText(result.reply, language, {
        rate: activeProfile.accessibility.narrationSpeed,
      });
      if (!speakRes.spoken && speakRes.reason === 'no_voice_for_language') {
        setVoiceWarning(speakRes.message || null);
      }
    }
  };

  const startVoiceQuestion = () => {
    setVoiceWarning(null);
    const Ctor = getSpeechRecognitionConstructor();
    if (!Ctor) {
      setVoiceWarning(t.voice.unsupported);
      return;
    }
    const rec = new Ctor();
    rec.lang = SPEECH_LANG_MAP[language];
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    rec.onresult = (e) => {
      const text = e.results[0]?.[0]?.transcript || '';
      setListening(false);
      if (text.trim()) sendQuestion(text);
    };
    rec.onerror = () => {
      setListening(false);
      setVoiceWarning(t.voice.error);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <GlassCard variant="medium" className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-royal-500 to-navy-800 text-white flex items-center justify-center shrink-0">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold">{t.tutor.title}</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {t.tutor.subtitle} • Local Rule-Based Assistant (Works Offline)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Lesson context"
            value={selectedLessonId}
            onChange={(e) => setSelectedLessonId(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/20 text-xs sm:text-sm font-semibold max-w-[230px]"
          >
            <option value="">General Learning Help</option>
            {lessons.map((l) => (
              <option key={l.lessonId} value={l.lessonId}>
                {l.localizedTitles[language]}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-xl bg-slate-200/70 dark:bg-navy-900 p-0.5">
            {(['hi', 'mr', 'en'] as LanguageCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => void setLanguage(code)}
                className={`min-h-[38px] px-2.5 rounded-lg text-xs font-bold ${
                  language === code ? 'bg-royal-500 text-white' : ''
                }`}
              >
                {code === 'hi' ? 'हिंदी' : code === 'mr' ? 'मराठी' : 'EN'}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Transparency & Safety Banner */}
      <div className="rounded-2xl bg-amber-500/15 border border-amber-500/30 px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm">
        <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">{t.tutor.safetyNotice}</span>
          <p className="text-xs mt-0.5 opacity-85">
            Simulated local learning assistant using SahAI Shiksha’s built-in curriculum & FAQ rules (no external AI API or internet key needed).
          </p>
        </div>
      </div>

      {voiceWarning && (
        <div className="rounded-2xl bg-royal-500/12 border border-royal-500/30 px-4 py-2.5 text-xs sm:text-sm font-medium">
          {voiceWarning}
        </div>
      )}

      {/* Chat Area */}
      <GlassCard variant="elevated" className="p-4 sm:p-6 space-y-4 min-h-[360px] flex flex-col justify-between">
        <div className="space-y-4 max-h-[460px] overflow-y-auto pr-1">
          {messages.length === 0 && (
            <div className="py-6 text-center space-y-4">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Tap a question below, speak with the microphone, or type in {language === 'hi' ? 'हिंदी' : language === 'mr' ? 'मराठी' : 'English'}:
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {SUGGESTED_QUESTIONS[language].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendQuestion(q)}
                    className="min-h-[44px] px-4 py-2 rounded-2xl bg-white dark:bg-navy-800 border border-royal-500/25 text-sm font-semibold hover:bg-royal-500 hover:text-white transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] sm:max-w-[75%] rounded-3xl px-4 py-3.5 space-y-2.5 ${
                  msg.role === 'user'
                    ? 'bg-royal-500 text-white rounded-br-md'
                    : 'bg-white dark:bg-navy-800 border border-slate-200 dark:border-navy-600 rounded-bl-md'
                }`}
              >
                <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                {msg.role === 'assistant' && (
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        const res = speakText(msg.text, msg.language, {
                          rate: activeProfile.accessibility.narrationSpeed,
                        });
                        if (!res.spoken && res.reason === 'no_voice_for_language') {
                          setVoiceWarning(res.message || null);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-royal-600 dark:text-electric-400 hover:underline min-h-[32px]"
                    >
                      <Volume2 className="w-4 h-4" />
                      {t.tutor.readAloud}
                    </button>

                    {msg.suggestedLessonId && (
                      <button
                        type="button"
                        onClick={() => navigate(`/lesson/${msg.suggestedLessonId}`)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline min-h-[32px]"
                      >
                        Open Lesson
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {!msg.suggestedLessonId && msg.suggestedRoute && (
                      <button
                        type="button"
                        onClick={() => navigate(msg.suggestedRoute!)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline min-h-[32px]"
                      >
                        Explore Library
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="flex items-center gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10"
        >
          <button
            type="button"
            onClick={startVoiceQuestion}
            aria-label="Speak question to SahAI Assistant"
            className={`min-h-[48px] min-w-[48px] rounded-2xl flex items-center justify-center transition-colors ${
              listening
                ? 'bg-rose-500 text-white animate-pulse'
                : 'bg-saffron-500 text-navy-900 hover:bg-saffron-600'
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>

          <label htmlFor="tutor-input" className="sr-only">
            {t.tutor.placeholder}
          </label>
          <input
            id="tutor-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.tutor.placeholder}
            className="flex-1 min-h-[48px] px-4 rounded-2xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm sm:text-base"
          />

          <AccessibleButton type="submit" variant="primary" disabled={!input.trim()}>
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{t.voice.send}</span>
          </AccessibleButton>
        </form>
      </GlassCard>
    </div>
  );
};
