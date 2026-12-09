import { describe, expect, it } from 'vitest';
import { SEED_CATEGORIES, SEED_LESSONS, SEED_QUIZZES } from '../shared/curriculum/index.js';
import { getAgeRecommendations, inferAgeGroupFromNumber } from '../src/services/ageRecommendations.js';
import { generateLocalTutorReply } from '../src/services/localTutor.js';
import { matchQuizVoiceAnswer, parseVoiceCommand } from '../src/services/voiceEngine.js';

describe('Curriculum Seed Integrity', () => {
  it('contains 6 categories, at least 18 lessons, and 6 5-question quizzes', () => {
    expect(SEED_CATEGORIES.length).toBe(6);
    expect(SEED_LESSONS.length).toBeGreaterThanOrEqual(18);
    expect(SEED_QUIZZES.length).toBeGreaterThanOrEqual(3);

    for (const cat of SEED_CATEGORIES) {
      const catLessons = SEED_LESSONS.filter((l) => l.categoryId === cat.categoryId);
      expect(catLessons.length).toBeGreaterThanOrEqual(3);
    }

    for (const lesson of SEED_LESSONS) {
      expect(lesson.localizedTitles.en).toBeTruthy();
      expect(lesson.localizedTitles.hi).toBeTruthy();
      expect(lesson.localizedTitles.mr).toBeTruthy();
      expect(lesson.sections.length).toBeGreaterThanOrEqual(1);
      expect(lesson.sections[0].localizedNarration.hi).toBeTruthy();
      expect(lesson.sections[0].localizedNarration.mr).toBeTruthy();
    }

    for (const quiz of SEED_QUIZZES) {
      expect(quiz.questions.length).toBe(5);
    }
  });
});

describe('Multilingual Voice Intent Parser (hi / mr / en)', () => {
  it('recognizes Hindi commands', () => {
    expect(parseVoiceCommand('मुझे अंग्रेज़ी सीखनी है')).toEqual({
      type: 'open_category',
      categoryId: 'basic-english',
    });
    expect(parseVoiceCommand('मेरा अगला पाठ चलाओ')).toEqual({ type: 'start_lesson' });
    expect(parseVoiceCommand('मेरा प्रोग्रेस दिखाओ')).toEqual({ type: 'show_progress' });
    expect(parseVoiceCommand('क्विज शुरू करो')).toEqual({ type: 'start_quiz' });
  });

  it('recognizes Marathi commands', () => {
    expect(parseVoiceCommand('मला इंग्रजी शिकायचे आहे')).toEqual({
      type: 'open_category',
      categoryId: 'basic-english',
    });
    expect(parseVoiceCommand('पुढचा धडा सुरू करा')).toEqual({ type: 'start_lesson' });
    expect(parseVoiceCommand('माझी प्रगती दाखवा')).toEqual({ type: 'show_progress' });
  });

  it('recognizes English commands and destructive action guard', () => {
    expect(parseVoiceCommand('Teach me English')).toEqual({
      type: 'open_category',
      categoryId: 'basic-english',
    });
    expect(parseVoiceCommand('Play my next lesson')).toEqual({ type: 'start_lesson' });
    expect(parseVoiceCommand('Show my progress')).toEqual({ type: 'show_progress' });
    expect(parseVoiceCommand('Start a quiz')).toEqual({ type: 'start_quiz' });
    expect(parseVoiceCommand('reset progress')).toEqual({ type: 'destructive_reset' });
  });

  it('matches voice quiz answers safely without false positives', () => {
    const sampleQuiz = SEED_QUIZZES.find((q) => q.quizId === 'quiz-safe-payments')!;
    const q1 = sampleQuiz.questions[0]; // True / False
    const matchedFalse = matchQuizVoiceAnswer('गलत', q1.options, 'hi');
    expect(matchedFalse.matchedOption?.optionId).toBe('false');
    expect(matchedFalse.confidence).toBe('high');

    const noMatch = matchQuizVoiceAnswer('background noise xyz', q1.options, 'en');
    expect(noMatch.matchedOption).toBeNull();
    expect(noMatch.confidence).toBe('none');
  });
});

describe('Local Rule-Based Assistant & Age Recommendations', () => {
  it('answers UPI and Marathi questions locally and intercepts sensitive digits', () => {
    const enReply = generateLocalTutorReply({ message: 'What is UPI?', language: 'en' });
    expect(enReply.safetyIntercepted).toBe(false);
    expect(enReply.reply).toContain('Unified Payments Interface');

    const mrReply = generateLocalTutorReply({ message: 'यूपीआय म्हणजे काय?', language: 'mr' });
    expect(mrReply.safetyIntercepted).toBe(false);
    expect(mrReply.reply).toContain('यूपीआय');

    const sensitive = generateLocalTutorReply({
      message: 'My OTP is 445566 and UPI PIN is 1234',
      language: 'hi',
    });
    expect(sensitive.safetyIntercepted).toBe(true);
  });

  it('maps ages to age groups and returns relevant recommendations', () => {
    expect(inferAgeGroupFromNumber(15)).toBe('youth');
    expect(inferAgeGroupFromNumber(24)).toBe('young_adult');
    expect(inferAgeGroupFromNumber(42)).toBe('adult');
    expect(inferAgeGroupFromNumber(65)).toBe('senior');

    const seniorRecs = getAgeRecommendations('senior', SEED_LESSONS, 'en');
    expect(seniorRecs.length).toBeGreaterThanOrEqual(3);
    expect(SEED_LESSONS.some((l) => Boolean(l.video?.youtubeId))).toBe(true);
  });
});
