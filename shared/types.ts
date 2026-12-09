export type LanguageCode = 'en' | 'hi' | 'mr';

export type LearningPreference = 'listen_speak' | 'tap_learn' | 'both';

export type AgeGroup = 'youth' | 'young_adult' | 'adult' | 'senior';

export type UserRole = 'learner' | 'teacher' | 'admin';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'practical';

export type LocalizedText = Record<LanguageCode, string>;

export type LocalizedStringArray = Record<LanguageCode, string[]>;

export interface AccessibilitySettings {
  fontSize: 'normal' | 'large' | 'extra_large';
  highContrast: boolean;
  darkMode: boolean;
  reducedMotion: boolean;
  screenReaderLabels: boolean;
  narrationSpeed: 0.75 | 1 | 1.25 | 1.5;
  showTranscript: boolean;
  simpleMode: boolean;
}

export interface LearnerProfile {
  profileId: string;
  ownerUid: string;
  name: string;
  age?: number;
  ageGroup?: AgeGroup;
  preferredLanguage: LanguageCode;
  learningPreference: LearningPreference;
  accessibility: AccessibilitySettings;
  isGuest: boolean;
  isSample?: boolean;
  dailyGoalMinutes: number;
  avatarColor: string;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  categoryId: string;
  slug: string;
  localizedTitles: LocalizedText;
  localizedDescriptions: LocalizedText;
  iconKey: string;
  accentColor: string;
  sortOrder: number;
}

export interface LessonSection {
  sectionId: string;
  localizedHeading: LocalizedText;
  localizedBody: LocalizedText;
  localizedNarration: LocalizedText;
  estimatedSeconds: number;
  keyTakeaway: LocalizedText;
}

export interface EducationalVideo {
  provider: 'youtube';
  youtubeId: string;
  title: string;
  sourceName: string;
  durationLabel?: string;
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
}

export interface Lesson {
  lessonId: string;
  categoryId: string;
  localizedTitles: LocalizedText;
  localizedDescriptions: LocalizedText;
  difficulty: DifficultyLevel;
  durationMinutes: number;
  illustrationKey: string;
  learningObjectives: LocalizedStringArray;
  sections: LessonSection[];
  quizId?: string;
  video?: EducationalVideo;
  audioAssets?: Partial<Record<LanguageCode, string>>;
  downloadableSizeKb: number;
  published: boolean;
  isSampleSeed?: boolean;
  createdAt: string;
  updatedAt: string;
}

export type QuizQuestionType = 'multiple_choice' | 'true_false' | 'picture_based';

export interface QuizOption {
  optionId: string;
  localizedLabel: LocalizedText;
  voiceKeywords: string[];
  visualKey?: string;
}

export interface QuizQuestion {
  questionId: string;
  type: QuizQuestionType;
  visualKey?: string;
  localizedPrompt: LocalizedText;
  options: QuizOption[];
  correctOptionId: string;
  localizedExplanation: LocalizedText;
}

export interface Quiz {
  quizId: string;
  categoryId: string;
  lessonId?: string;
  localizedTitle: LocalizedText;
  localizedDescription: LocalizedText;
  passingPercentage: number;
  questions: QuizQuestion[];
}

export interface LessonProgress {
  progressId: string;
  uid: string;
  profileId: string;
  lessonId: string;
  categoryId: string;
  completionPercentage: number;
  lastSectionIndex: number;
  lastPositionSeconds: number;
  minutesSpent: number;
  completed: boolean;
  bookmarked?: boolean;
  updatedAt: string;
  syncStatus: 'synced' | 'pending';
}

export interface QuizAnswerRecord {
  questionId: string;
  selectedOptionId: string;
  correct: boolean;
  answeredByVoice: boolean;
}

export interface QuizAttempt {
  attemptId: string;
  uid: string;
  profileId: string;
  quizId: string;
  categoryId: string;
  lessonId?: string;
  answers: QuizAnswerRecord[];
  correctCount: number;
  totalQuestions: number;
  scorePercentage: number;
  timeTakenSeconds: number;
  completedAt: string;
  syncStatus: 'synced' | 'pending';
}

export interface BadgeDefinition {
  badgeId: string;
  localizedTitle: LocalizedText;
  localizedDescription: LocalizedText;
  iconKey: string;
  starsReward: number;
  criteriaType:
    | 'first_lesson'
    | 'five_lessons'
    | 'first_quiz'
    | 'digital_explorer'
    | 'english_beginner'
    | 'safe_payments'
    | 'streak_3';
}

export interface EarnedAchievement {
  achievementId: string;
  uid: string;
  profileId: string;
  badgeId: string;
  earnedAt: string;
}

export interface CertificateRecord {
  certificateId: string;
  uid: string;
  profileId: string;
  learnerName: string;
  categoryId: string;
  courseTitle: LocalizedText;
  achievementSummary: string;
  issueDate: string;
  verified: boolean;
}

export interface DownloadRecord {
  downloadId: string;
  profileId: string;
  lessonId: string;
  downloadedAt: string;
  sizeKb: number;
  status: 'downloaded';
}

export interface DailyActivityLog {
  date: string; // YYYY-MM-DD
  profileId: string;
  minutesLearned: number;
  lessonsCompleted: number;
  quizzesCompleted: number;
}

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  language: LanguageCode;
  timestamp: string;
  isError?: boolean;
}
