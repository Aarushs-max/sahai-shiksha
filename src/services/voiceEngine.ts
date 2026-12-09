import type { LanguageCode, QuizOption } from '@shared/types';

export const SPEECH_LANG_MAP: Record<LanguageCode, string> = {
  hi: 'hi-IN',
  mr: 'mr-IN',
  en: 'en-IN',
};

export const NO_VOICE_MESSAGES: Record<LanguageCode, string> = {
  en: 'No English voice is available in this browser. You can still read the full lesson text.',
  hi: 'इस ब्राउज़र/डिवाइस में हिंदी आवाज़ उपलब्ध नहीं है। कृपया नीचे दिया गया हिंदी पाठ पढ़ें।',
  mr: 'या ब्राउझर/डिव्हाइसवर मराठी आवाज उपलब्ध नाही. कृपया खालील मराठी मजकूर वाचा किंवा भाषा बदला.',
};

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  if (!voicesListenerAttached && typeof window.speechSynthesis.addEventListener === 'function') {
    voicesListenerAttached = true;
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      cachedVoices = window.speechSynthesis.getVoices();
    });
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
}

export type VoiceIntent =
  | { type: 'open_category'; categoryId: string }
  | { type: 'start_lesson'; query?: string }
  | { type: 'pause_lesson' }
  | { type: 'resume_lesson' }
  | { type: 'replay_lesson' }
  | { type: 'change_speed'; speed: 0.75 | 1 | 1.25 | 1.5 }
  | { type: 'start_quiz'; categoryId?: string }
  | { type: 'show_progress' }
  | { type: 'change_language'; language: LanguageCode }
  | { type: 'open_profile' }
  | { type: 'navigate_home' }
  | { type: 'open_tutor'; prompt?: string }
  | { type: 'destructive_reset' }
  | { type: 'unknown'; transcript: string };

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

export interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
}

export function getSpeechRecognitionConstructor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = w.SpeechRecognition || w.webkitSpeechRecognition;
  return (ctor as (new () => SpeechRecognitionLike) | undefined) ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionConstructor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function pickVoiceForLanguage(lang: LanguageCode): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = refreshVoices();
  if (!voices.length) return null;

  const exactTarget = SPEECH_LANG_MAP[lang].toLowerCase();
  const shortPrefix = `${lang.toLowerCase()}-`;

  // Strictly match the requested language (never fall back to English for Marathi/Hindi)
  return (
    voices.find((v) => v.lang.toLowerCase() === exactTarget) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(shortPrefix)) ||
    voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
    null
  );
}

export function hasVoiceForLanguage(lang: LanguageCode): boolean {
  return pickVoiceForLanguage(lang) !== null;
}

export interface SpeakResult {
  spoken: boolean;
  reason?: 'unsupported' | 'empty' | 'no_voice_for_language' | 'error';
  message?: string;
}

export function speakText(
  text: string,
  lang: LanguageCode,
  options?: {
    rate?: number;
    volume?: number;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: () => void;
  }
): SpeakResult {
  if (!isSpeechSynthesisSupported()) {
    options?.onError?.();
    return { spoken: false, reason: 'unsupported' };
  }
  if (!text.trim()) {
    options?.onError?.();
    return { spoken: false, reason: 'empty' };
  }

  const voices = refreshVoices();
  const voice = pickVoiceForLanguage(lang);

  // If voices are loaded on this browser and none match the selected language (especially Marathi),
  // refuse to silently speak English while pretending it is Marathi/Hindi.
  if (voices.length > 0 && !voice) {
    options?.onError?.();
    return {
      spoken: false,
      reason: 'no_voice_for_language',
      message: NO_VOICE_MESSAGES[lang],
    };
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[lang];
    utterance.rate = options?.rate ?? 1;
    utterance.volume = options?.volume ?? 1;

    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => options?.onStart?.();
    utterance.onend = () => options?.onEnd?.();
    utterance.onerror = () => options?.onError?.();

    window.speechSynthesis.speak(utterance);
    return { spoken: true };
  } catch {
    options?.onError?.();
    return { spoken: false, reason: 'error' };
  }
}

export function stopSpeaking(): void {
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function parseVoiceCommand(rawText: string): VoiceIntent {
  const text = rawText.trim().toLowerCase();
  if (!text) return { type: 'unknown', transcript: rawText };

  // Destructive action detection (requires explicit confirmation in UI)
  if (
    /(delete profile|reset progress|clear all|हटाओ|मिटाओ|डिलीट|प्रगती पुसा|सर्व पुसा)/i.test(text)
  ) {
    return { type: 'destructive_reset' };
  }

  // Change language
  if (/(switch to hindi|hindi mein|हिंदी में|मराठी नहीं हिंदी|भाषा हिंदी)/i.test(text)) {
    return { type: 'change_language', language: 'hi' };
  }
  if (
    /(switch to marathi|marathi madhe|मराठीत|भाषा मराठी|marathi)/i.test(text) &&
    /(change|language|बदल|मराठीत|switch)/i.test(text)
  ) {
    return { type: 'change_language', language: 'mr' };
  }
  if (/(switch to english|english mein|इंग्रजीत|अंग्रेज़ी में बदल)/i.test(text)) {
    return { type: 'change_language', language: 'en' };
  }

  // Playback controls
  if (/(pause|रोको|थांबा|थांबवा)/i.test(text)) {
    return { type: 'pause_lesson' };
  }
  if (/(resume|continue lesson|जारी रखो|पुढे चालवा)/i.test(text)) {
    return { type: 'resume_lesson' };
  }
  if (/(replay|repeat lesson|फिर से चलाओ|दोहराओ|पुन्हा ऐका)/i.test(text)) {
    return { type: 'replay_lesson' };
  }
  if (/(slow|धीमे|हळू|0\.75)/i.test(text) && /(speed|गति|वेग|speak|बोल)/i.test(text)) {
    return { type: 'change_speed', speed: 0.75 };
  }
  if (/(fast|तेज़|जलद|1\.25|1\.5)/i.test(text) && /(speed|गति|वेग)/i.test(text)) {
    return { type: 'change_speed', speed: 1.25 };
  }

  // Navigation: Home, Progress, Profile, Quiz, Tutor
  if (/(home|मुख्य पृष्ठ|मुख्यपृष्ठ|होम|घर)/i.test(text)) {
    return { type: 'navigate_home' };
  }
  if (/(progress|प्रोग्रेस|प्रगती|प्रगति|score|स्कोर|बॅज)/i.test(text)) {
    return { type: 'show_progress' };
  }
  if (/(profile|प्रोफ़ाइल|प्रोफाइल|account|खाते)/i.test(text)) {
    return { type: 'open_profile' };
  }
  if (/(quiz|क्विज़|क्विज|चाचणी|test|प्रश्नोत्तरी)/i.test(text)) {
    if (/(upi|payment|भुगतान|पेमेंट)/i.test(text)) {
      return { type: 'start_quiz', categoryId: 'safe-payments' };
    }
    if (/(english|अंग्रेज़ी|इंग्रजी)/i.test(text)) {
      return { type: 'start_quiz', categoryId: 'basic-english' };
    }
    return { type: 'start_quiz' };
  }
  if (/(tutor|ask|explain|सवाल|समझाओ|विचारा|what is|क्या है|म्हणजे काय)/i.test(text)) {
    return { type: 'open_tutor', prompt: rawText };
  }

  // Category intents (Hindi, Marathi, English)
  if (/(english|अंग्रेज़ी|अंग्रेजी|इंग्रजी)/i.test(text)) {
    return { type: 'open_category', categoryId: 'basic-english' };
  }
  if (/(upi|payment|qr|otp|scam|भुगतान|पेमेंट|यूपीआई)/i.test(text)) {
    return { type: 'open_category', categoryId: 'safe-payments' };
  }
  if (/(government|scheme|yojana|सरकारी|योजना)/i.test(text)) {
    return { type: 'open_category', categoryId: 'government-schemes' };
  }
  if (/(vocational|job|business|कौशल|व्यवसाय|व्यापार|नौकरी|नोकरी)/i.test(text)) {
    return { type: 'open_category', categoryId: 'vocational-skills' };
  }
  if (/(whatsapp|call|sms|smartphone|फोन|व्हाट्सएप|व्हॉट्सअॅप|स्मार्टफोन)/i.test(text)) {
    return { type: 'open_category', categoryId: 'smartphone-basics' };
  }
  if (/(digital|internet|google|email|डिजिटल|इंटरनेट|ईमेल)/i.test(text)) {
    return { type: 'open_category', categoryId: 'digital-literacy' };
  }

  // Next / start lesson
  if (/(next lesson|play.*lesson|start lesson|अगला पाठ|पुढचा धडा|पाठ चलाओ|धडा सुरू)/i.test(text)) {
    return { type: 'start_lesson' };
  }

  return { type: 'unknown', transcript: rawText };
}

export function matchQuizVoiceAnswer(
  transcript: string,
  options: QuizOption[],
  lang: LanguageCode
): { matchedOption: QuizOption | null; confidence: 'high' | 'uncertain' | 'none' } {
  const clean = transcript.trim().toLowerCase();
  if (!clean) return { matchedOption: null, confidence: 'none' };

  const ordinalPatterns = [
    /(^|\s)(1|one|first|option a|a|पहला|एक|पहिले)(\s|$)/i,
    /(^|\s)(2|two|second|option b|b|दूसरा|दो|दुसरे)(\s|$)/i,
    /(^|\s)(3|three|third|option c|c|तीसरा|तीन|तिसरे)(\s|$)/i,
  ];
  for (let i = 0; i < Math.min(options.length, ordinalPatterns.length); i++) {
    if (ordinalPatterns[i].test(clean)) {
      return { matchedOption: options[i], confidence: 'high' };
    }
  }

  let bestOption: QuizOption | null = null;
  let bestScore = 0;

  for (const opt of options) {
    let score = 0;
    const label = opt.localizedLabel[lang].toLowerCase();
    if (clean === label || label.includes(clean) || clean.includes(label)) {
      score += 3;
    }
    for (const kw of opt.voiceKeywords) {
      if (clean.includes(kw.toLowerCase())) {
        score += 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestOption = opt;
    }
  }

  if (!bestOption || bestScore === 0) {
    return { matchedOption: null, confidence: 'none' };
  }
  return {
    matchedOption: bestOption,
    confidence: bestScore >= 2 ? 'high' : 'uncertain',
  };
}
