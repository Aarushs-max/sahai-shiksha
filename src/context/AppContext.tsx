import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  SEED_BADGES,
  SEED_CATEGORIES,
  SEED_LESSONS,
  SEED_QUIZZES,
} from '@shared/curriculum/index';
import type {
  AccessibilitySettings,
  BadgeDefinition,
  Category,
  CertificateRecord,
  DailyActivityLog,
  EarnedAchievement,
  LanguageCode,
  LearnerProfile,
  LearningPreference,
  Lesson,
  LessonProgress,
  Quiz,
  QuizAttempt,
  UserRole,
} from '@shared/types';
import { UI_TRANSLATIONS, type UiStrings } from '@/i18n/translations';
import {
  isFirebaseConfigured,
  signOutFirebase,
  subscribeFirebaseAuth,
} from '@/services/firebaseClient';
import { offlineDb, type DownloadedLessonPack } from '@/services/offlineDb';
import { stopSpeaking } from '@/services/voiceEngine';

export interface ToastItem {
  id: string;
  title: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface ConfirmDialogState {
  title: string;
  message: string;
  confirmLabel?: string;
  onConfirm: () => void | Promise<void>;
}

interface StaffSession {
  token: string;
  role: UserRole;
  displayName: string;
  uid: string;
}

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  fontSize: 'normal',
  highContrast: false,
  darkMode: false,
  reducedMotion: false,
  screenReaderLabels: false,
  narrationSpeed: 1,
  showTranscript: true,
  simpleMode: false,
};

const ONBOARDED_KEY = 'sahai_onboarded_v1';
const ACTIVE_PROFILE_KEY = 'sahai_active_profile_v1';
const STAFF_SESSION_KEY = 'sahai_staff_session_v1';

interface AppContextValue {
  // Boot & onboarding
  ready: boolean;
  onboarded: boolean;
  completeOnboarding: (payload: {
    name: string;
    age?: number;
    ageGroup?: import('@shared/types').AgeGroup;
    language: LanguageCode;
    learningPreference: LearningPreference;
    accessibility: AccessibilitySettings;
  }) => Promise<void>;
  reopenOnboarding: () => void;

  // Language & i18n
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => Promise<void>;
  t: UiStrings;

  // Profiles & Family Mode
  profiles: LearnerProfile[];
  activeProfile: LearnerProfile;
  switchProfile: (profileId: string) => void;
  createFamilyProfile: (payload: {
    name: string;
    preferredLanguage: LanguageCode;
    learningPreference: LearningPreference;
  }) => Promise<LearnerProfile>;
  deleteFamilyProfile: (profileId: string) => Promise<void>;
  updateActiveProfile: (patch: Partial<LearnerProfile>) => Promise<void>;
  updateAccessibility: (patch: Partial<AccessibilitySettings>) => Promise<void>;

  // Auth & Staff RBAC
  firebaseUser: User | null;
  firebaseConfigured: boolean;
  staffSession: StaffSession | null;
  setStaffSession: (session: StaffSession | null) => void;
  logoutAll: () => Promise<void>;

  // Curriculum
  categories: Category[];
  lessons: Lesson[];
  quizzes: Quiz[];
  badges: BadgeDefinition[];
  refreshCurriculum: () => Promise<void>;

  // Learning State & Analytics
  progressList: LessonProgress[];
  quizAttempts: QuizAttempt[];
  achievements: EarnedAchievement[];
  certificates: CertificateRecord[];
  downloadedLessons: DownloadedLessonPack[];
  activityLogs: DailyActivityLog[];
  streakDays: number;
  todayMinutes: number;
  totalStars: number;

  // Actions
  saveLessonProgress: (payload: {
    lessonId: string;
    categoryId: string;
    completionPercentage: number;
    lastSectionIndex: number;
    lastPositionSeconds: number;
    minutesDelta?: number;
    completed?: boolean;
    bookmarked?: boolean;
  }) => Promise<void>;
  submitQuizAttempt: (attempt: Omit<QuizAttempt, 'attemptId' | 'uid' | 'profileId' | 'completedAt' | 'syncStatus'>) => Promise<QuizAttempt>;
  downloadLesson: (lesson: Lesson) => Promise<void>;
  removeDownload: (lessonId: string) => Promise<void>;
  issueCertificate: (categoryId: string) => Promise<CertificateRecord>;
  resetActiveProfileProgress: () => Promise<void>;

  // Connectivity & Sync
  isOnline: boolean;
  pendingSyncCount: number;
  syncStatus: 'idle' | 'syncing' | 'synced';
  syncNow: () => Promise<void>;

  // UI Helpers
  toasts: ToastItem[];
  pushToast: (title: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  confirmDialog: ConfirmDialogState | null;
  requestConfirm: (dialog: ConfirmDialogState) => void;
  closeConfirm: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const FALLBACK_GUEST_PROFILE: LearnerProfile = {
  profileId: 'guest-default',
  ownerUid: 'guest',
  name: 'Learner',
  preferredLanguage: 'en',
  learningPreference: 'both',
  accessibility: DEFAULT_ACCESSIBILITY,
  isGuest: true,
  dailyGoalMinutes: 15,
  avatarColor: '#326BFF',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const AVATAR_COLORS = ['#326BFF', '#FFB547', '#10B981', '#8B5CF6', '#F97316'];

function calculateStreak(logs: DailyActivityLog[]): number {
  if (!logs.length) return 0;
  const activeDates = new Set(
    logs.filter((l) => l.minutesLearned > 0 || l.lessonsCompleted > 0 || l.quizzesCompleted > 0).map((l) => l.date)
  );
  if (activeDates.size === 0) return 0;

  let streak = 0;
  const cursor = new Date();
  // Check today or yesterday as start of active streak
  const todayStr = cursor.toISOString().slice(0, 10);
  if (!activeDates.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (activeDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState<boolean>(() => localStorage.getItem(ONBOARDED_KEY) === 'true');
  const [profiles, setProfiles] = useState<LearnerProfile[]>([FALLBACK_GUEST_PROFILE]);
  const [activeProfileId, setActiveProfileId] = useState<string>(
    () => localStorage.getItem(ACTIVE_PROFILE_KEY) || FALLBACK_GUEST_PROFILE.profileId
  );

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [staffSession, setStaffSessionState] = useState<StaffSession | null>(() => {
    try {
      const raw = sessionStorage.getItem(STAFF_SESSION_KEY);
      return raw ? (JSON.parse(raw) as StaffSession) : null;
    } catch {
      return null;
    }
  });

  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [lessons, setLessons] = useState<Lesson[]>(SEED_LESSONS);
  const [quizzes, setQuizzes] = useState<Quiz[]>(SEED_QUIZZES);
  const [badges, setBadges] = useState<BadgeDefinition[]>(SEED_BADGES);

  const [progressList, setProgressList] = useState<LessonProgress[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>([]);
  const [achievements, setAchievements] = useState<EarnedAchievement[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [downloadedLessons, setDownloadedLessons] = useState<DownloadedLessonPack[]>([]);
  const [activityLogs, setActivityLogs] = useState<DailyActivityLog[]>([]);

  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'synced'>('idle');

  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(null);

  const pushToast = useCallback((title: string, type: ToastItem['type'] = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-3), { id, title, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const requestConfirm = useCallback((dialog: ConfirmDialogState) => {
    setConfirmDialog(dialog);
  }, []);

  const closeConfirm = useCallback(() => {
    setConfirmDialog(null);
  }, []);

  const setStaffSession = useCallback((session: StaffSession | null) => {
    setStaffSessionState(session);
    if (session) {
      sessionStorage.setItem(STAFF_SESSION_KEY, JSON.stringify(session));
    } else {
      sessionStorage.removeItem(STAFF_SESSION_KEY);
    }
  }, []);

  const activeProfile = useMemo(
    () => profiles.find((p) => p.profileId === activeProfileId) || profiles[0] || FALLBACK_GUEST_PROFILE,
    [profiles, activeProfileId]
  );

  // Sync accessibility preferences onto <html> root attributes
  useEffect(() => {
    const root = document.documentElement;
    const acc = activeProfile.accessibility;
    root.setAttribute('data-theme', acc.darkMode ? 'dark' : 'light');
    root.setAttribute('data-contrast', acc.highContrast ? 'high' : 'normal');
    root.setAttribute('data-font-size', acc.fontSize);
    root.setAttribute('data-reduced-motion', String(acc.reducedMotion));
    root.setAttribute('data-simple-mode', String(acc.simpleMode));
    root.lang = activeProfile.preferredLanguage;
  }, [activeProfile.accessibility, activeProfile.preferredLanguage]);

  // Load profiles from IndexedDB on boot
  useEffect(() => {
    let mounted = true;
    async function init() {
      const storedProfiles = await offlineDb.getAllProfiles();
      if (!mounted) return;
      if (storedProfiles.length > 0) {
        setProfiles(storedProfiles);
        const savedActive = localStorage.getItem(ACTIVE_PROFILE_KEY);
        if (savedActive && storedProfiles.some((p) => p.profileId === savedActive)) {
          setActiveProfileId(savedActive);
        } else {
          setActiveProfileId(storedProfiles[0].profileId);
        }
      } else {
        await offlineDb.saveProfile(FALLBACK_GUEST_PROFILE);
        setProfiles([FALLBACK_GUEST_PROFILE]);
      }
      setPendingSyncCount(await offlineDb.getPendingSyncCount());
      setReady(true);
    }
    void init();
    return () => {
      mounted = false;
    };
  }, []);

  // Subscribe to Firebase Auth
  useEffect(() => {
    return subscribeFirebaseAuth((user) => {
      setFirebaseUser(user);
    });
  }, []);

  // Load profile-scoped IndexedDB data whenever activeProfileId changes
  const loadProfileData = useCallback(async (profileId: string) => {
    const [prog, attempts, ach, certs, downloads, logs, pending] = await Promise.all([
      offlineDb.getProgressForProfile(profileId),
      offlineDb.getQuizAttemptsForProfile(profileId),
      offlineDb.getAchievementsForProfile(profileId),
      offlineDb.getCertificatesForProfile(profileId),
      offlineDb.getDownloadedLessons(profileId),
      offlineDb.getActivityLogs(profileId),
      offlineDb.getPendingSyncCount(),
    ]);
    setProgressList(prog);
    setQuizAttempts(attempts);
    setAchievements(ach);
    setCertificates(certs);
    setDownloadedLessons(downloads);
    setActivityLogs(logs);
    setPendingSyncCount(pending);
  }, []);

  useEffect(() => {
    if (ready) {
      void loadProfileData(activeProfile.profileId);
    }
  }, [ready, activeProfile.profileId, loadProfileData]);

  // Fetch curriculum from backend API (when online)
  const refreshCurriculum = useCallback(async () => {
    if (!navigator.onLine) return;
    try {
      const [catRes, lesRes, quizRes, badgeRes] = await Promise.all([
        fetch('/api/categories'),
        fetch('/api/lessons'),
        fetch('/api/quizzes'),
        fetch('/api/badges'),
      ]);
      if (catRes.ok) {
        const data = await catRes.json();
        if (Array.isArray(data.categories) && data.categories.length) setCategories(data.categories);
      }
      if (lesRes.ok) {
        const data = await lesRes.json();
        if (Array.isArray(data.lessons) && data.lessons.length) setLessons(data.lessons);
      }
      if (quizRes.ok) {
        const data = await quizRes.json();
        if (Array.isArray(data.quizzes) && data.quizzes.length) setQuizzes(data.quizzes);
      }
      if (badgeRes.ok) {
        const data = await badgeRes.json();
        if (Array.isArray(data.badges) && data.badges.length) setBadges(data.badges);
      }
    } catch {
      // Seed curriculum + IndexedDB downloads remain active offline
    }
  }, []);

  useEffect(() => {
    void refreshCurriculum();
  }, [refreshCurriculum]);

  // Sync queue flusher
  const syncNow = useCallback(async () => {
    if (!navigator.onLine) return;
    setSyncStatus('syncing');
    const completedCount = progressList.filter((p) => p.completed).length;
    const avgScore = quizAttempts.length
      ? Math.round(quizAttempts.reduce((sum, q) => sum + q.scorePercentage, 0) / quizAttempts.length)
      : 0;
    const totalMinutes = Math.round(activityLogs.reduce((sum, l) => sum + l.minutesLearned, 0));

    const res = await offlineDb.flushSyncQueue({
      uid: firebaseUser?.uid || activeProfile.profileId,
      displayName: activeProfile.name,
      preferredLanguage: activeProfile.preferredLanguage,
      lessonsCompleted: completedCount,
      quizzesCompleted: quizAttempts.length,
      averageQuizScore: avgScore,
      minutesLearned: totalMinutes,
    });
    setPendingSyncCount(res.remaining);
    setSyncStatus(res.remaining === 0 ? 'synced' : 'idle');
  }, [progressList, quizAttempts, activityLogs, firebaseUser?.uid, activeProfile]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      void refreshCurriculum();
      void syncNow();
      pushToast(UI_TRANSLATIONS[activeProfile.preferredLanguage].status.online, 'success');
    };
    const handleOffline = () => {
      setIsOnline(false);
      pushToast(UI_TRANSLATIONS[activeProfile.preferredLanguage].status.offline, 'warning');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [refreshCurriculum, syncNow, pushToast, activeProfile.preferredLanguage]);

  const updateActiveProfile = useCallback(
    async (patch: Partial<LearnerProfile>) => {
      const updated: LearnerProfile = {
        ...activeProfile,
        ...patch,
        ownerUid: firebaseUser?.uid || activeProfile.ownerUid,
        updatedAt: new Date().toISOString(),
      };
      setProfiles((prev) => prev.map((p) => (p.profileId === updated.profileId ? updated : p)));
      await offlineDb.saveProfile(updated);
      setPendingSyncCount(await offlineDb.getPendingSyncCount());
    },
    [activeProfile, firebaseUser?.uid]
  );

  const setLanguage = useCallback(
    async (lang: LanguageCode) => {
      // Cancel any ongoing SpeechSynthesis immediately on language switch
      stopSpeaking();
      await updateActiveProfile({ preferredLanguage: lang });
    },
    [updateActiveProfile]
  );

  const updateAccessibility = useCallback(
    async (patch: Partial<AccessibilitySettings>) => {
      await updateActiveProfile({
        accessibility: { ...activeProfile.accessibility, ...patch },
      });
    },
    [activeProfile.accessibility, updateActiveProfile]
  );

  const completeOnboarding = useCallback(
    async (payload: {
      name: string;
      age?: number;
      ageGroup?: import('@shared/types').AgeGroup;
      language: LanguageCode;
      learningPreference: LearningPreference;
      accessibility: AccessibilitySettings;
    }) => {
      const cleanName = payload.name.trim() || 'Learner';
      const nextProfile: LearnerProfile = {
        ...activeProfile,
        name: cleanName,
        age: payload.age,
        ageGroup: payload.ageGroup || activeProfile.ageGroup || 'adult',
        preferredLanguage: payload.language,
        learningPreference: payload.learningPreference,
        accessibility: payload.accessibility,
        ownerUid: firebaseUser?.uid || activeProfile.ownerUid,
        isGuest: !firebaseUser,
        updatedAt: new Date().toISOString(),
      };
      setProfiles((prev) => {
        const exists = prev.some((p) => p.profileId === nextProfile.profileId);
        return exists
          ? prev.map((p) => (p.profileId === nextProfile.profileId ? nextProfile : p))
          : [...prev, nextProfile];
      });
      await offlineDb.saveProfile(nextProfile);
      localStorage.setItem(ONBOARDED_KEY, 'true');
      localStorage.setItem(ACTIVE_PROFILE_KEY, nextProfile.profileId);
      setOnboarded(true);
    },
    [activeProfile, firebaseUser]
  );

  const reopenOnboarding = useCallback(() => {
    setOnboarded(false);
  }, []);

  const switchProfile = useCallback((profileId: string) => {
    setActiveProfileId(profileId);
    localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
  }, []);

  const createFamilyProfile = useCallback(
    async (payload: {
      name: string;
      preferredLanguage: LanguageCode;
      learningPreference: LearningPreference;
    }) => {
      const id = `profile-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 5)}`;
      const created: LearnerProfile = {
        profileId: id,
        ownerUid: firebaseUser?.uid || 'guest',
        name: payload.name.trim() || 'Family Learner',
        preferredLanguage: payload.preferredLanguage,
        learningPreference: payload.learningPreference,
        accessibility: { ...DEFAULT_ACCESSIBILITY },
        isGuest: !firebaseUser,
        dailyGoalMinutes: 15,
        avatarColor: AVATAR_COLORS[profiles.length % AVATAR_COLORS.length],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      await offlineDb.saveProfile(created);
      setProfiles((prev) => [...prev, created]);
      switchProfile(created.profileId);
      return created;
    },
    [firebaseUser, profiles.length, switchProfile]
  );

  const deleteFamilyProfile = useCallback(
    async (profileId: string) => {
      if (profiles.length <= 1) {
        pushToast('At least one profile must remain active.', 'warning');
        return;
      }
      await offlineDb.deleteProfile(profileId);
      const remaining = profiles.filter((p) => p.profileId !== profileId);
      setProfiles(remaining);
      if (activeProfileId === profileId && remaining[0]) {
        switchProfile(remaining[0].profileId);
      }
      pushToast('Profile removed.', 'info');
    },
    [profiles, activeProfileId, switchProfile, pushToast]
  );

  // Evaluate and unlock earned badges from REAL stored progress & quiz data
  const evaluateBadges = useCallback(
    async (
      nextProgress: LessonProgress[],
      nextAttempts: QuizAttempt[],
      nextLogs: DailyActivityLog[]
    ) => {
      const completedLessonIds = new Set(nextProgress.filter((p) => p.completed).map((p) => p.lessonId));
      const streak = calculateStreak(nextLogs);

      const categoryLessonMap = new Map<string, string[]>();
      lessons.forEach((l) => {
        const arr = categoryLessonMap.get(l.categoryId) ?? [];
        arr.push(l.lessonId);
        categoryLessonMap.set(l.categoryId, arr);
      });

      const isCategoryComplete = (catId: string) => {
        const ids = categoryLessonMap.get(catId) ?? [];
        return ids.length > 0 && ids.every((id) => completedLessonIds.has(id));
      };

      const earnedIds = new Set(achievements.map((a) => a.badgeId));
      const newlyEarned: EarnedAchievement[] = [];

      const checks: Array<{ badgeId: string; condition: boolean }> = [
        { badgeId: 'first-step', condition: completedLessonIds.size >= 1 },
        { badgeId: 'curious-learner', condition: nextAttempts.length >= 1 },
        { badgeId: 'five-lessons', condition: completedLessonIds.size >= 5 },
        { badgeId: 'digital-explorer', condition: isCategoryComplete('digital-literacy') },
        { badgeId: 'english-beginner', condition: isCategoryComplete('basic-english') },
        { badgeId: 'safe-payments-learner', condition: isCategoryComplete('safe-payments') },
        { badgeId: 'streak-3', condition: streak >= 3 },
      ];

      for (const item of checks) {
        if (item.condition && !earnedIds.has(item.badgeId)) {
          const badgeDef = badges.find((b) => b.badgeId === item.badgeId);
          const record: EarnedAchievement = {
            achievementId: `${activeProfile.profileId}::${item.badgeId}`,
            uid: firebaseUser?.uid || activeProfile.profileId,
            profileId: activeProfile.profileId,
            badgeId: item.badgeId,
            earnedAt: new Date().toISOString(),
          };
          await offlineDb.saveAchievement(record);
          newlyEarned.push(record);
          if (badgeDef) {
            pushToast(
              `Badge Unlocked: ${badgeDef.localizedTitle[activeProfile.preferredLanguage]} (+${badgeDef.starsReward} stars)`,
              'success'
            );
          }
        }
      }

      if (newlyEarned.length > 0) {
        setAchievements((prev) => [...prev, ...newlyEarned]);
      }
    },
    [achievements, activeProfile.preferredLanguage, activeProfile.profileId, badges, firebaseUser?.uid, lessons, pushToast]
  );

  const saveLessonProgress = useCallback(
    async (payload: {
      lessonId: string;
      categoryId: string;
      completionPercentage: number;
      lastSectionIndex: number;
      lastPositionSeconds: number;
      minutesDelta?: number;
      completed?: boolean;
      bookmarked?: boolean;
    }) => {
      const progressId = `${activeProfile.profileId}::${payload.lessonId}`;
      const existing = progressList.find((p) => p.progressId === progressId);
      const isNowCompleted = Boolean(payload.completed || existing?.completed || payload.completionPercentage >= 100);
      const becameCompleted = isNowCompleted && !existing?.completed;

      const record: LessonProgress = {
        progressId,
        uid: firebaseUser?.uid || activeProfile.profileId,
        profileId: activeProfile.profileId,
        lessonId: payload.lessonId,
        categoryId: payload.categoryId,
        completionPercentage: isNowCompleted
          ? 100
          : Math.max(existing?.completionPercentage ?? 0, Math.min(100, Math.round(payload.completionPercentage))),
        lastSectionIndex: payload.lastSectionIndex,
        lastPositionSeconds: payload.lastPositionSeconds,
        minutesSpent: Math.round(((existing?.minutesSpent ?? 0) + (payload.minutesDelta ?? 0)) * 10) / 10,
        completed: isNowCompleted,
        bookmarked: payload.bookmarked ?? existing?.bookmarked ?? false,
        updatedAt: new Date().toISOString(),
        syncStatus: navigator.onLine ? 'synced' : 'pending',
      };

      await offlineDb.saveProgress(record);
      const nextProgress = existing
        ? progressList.map((p) => (p.progressId === progressId ? record : p))
        : [...progressList, record];
      setProgressList(nextProgress);

      let nextLogs = activityLogs;
      if ((payload.minutesDelta ?? 0) > 0 || becameCompleted) {
        const updatedLog = await offlineDb.logDailyActivity(activeProfile.profileId, {
          minutes: payload.minutesDelta ?? 0,
          lessons: becameCompleted ? 1 : 0,
        });
        const idx = activityLogs.findIndex((l) => l.date === updatedLog.date);
        nextLogs =
          idx >= 0
            ? activityLogs.map((l, i) => (i === idx ? updatedLog : l))
            : [...activityLogs, updatedLog];
        setActivityLogs(nextLogs);
      }

      setPendingSyncCount(await offlineDb.getPendingSyncCount());
      await evaluateBadges(nextProgress, quizAttempts, nextLogs);
      if (navigator.onLine) {
        void syncNow();
      }
    },
    [
      activeProfile.profileId,
      activityLogs,
      evaluateBadges,
      firebaseUser?.uid,
      progressList,
      quizAttempts,
      syncNow,
    ]
  );

  const submitQuizAttempt = useCallback(
    async (
      attemptInput: Omit<
        QuizAttempt,
        'attemptId' | 'uid' | 'profileId' | 'completedAt' | 'syncStatus'
      >
    ) => {
      const attempt: QuizAttempt = {
        ...attemptInput,
        attemptId: `qa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        uid: firebaseUser?.uid || activeProfile.profileId,
        profileId: activeProfile.profileId,
        completedAt: new Date().toISOString(),
        syncStatus: navigator.onLine ? 'synced' : 'pending',
      };
      await offlineDb.saveQuizAttempt(attempt);
      const nextAttempts = [...quizAttempts, attempt];
      setQuizAttempts(nextAttempts);

      const updatedLog = await offlineDb.logDailyActivity(activeProfile.profileId, {
        minutes: Math.max(1, Math.round(attempt.timeTakenSeconds / 60)),
        quizzes: 1,
      });
      const idx = activityLogs.findIndex((l) => l.date === updatedLog.date);
      const nextLogs =
        idx >= 0
          ? activityLogs.map((l, i) => (i === idx ? updatedLog : l))
          : [...activityLogs, updatedLog];
      setActivityLogs(nextLogs);

      setPendingSyncCount(await offlineDb.getPendingSyncCount());
      await evaluateBadges(progressList, nextAttempts, nextLogs);
      if (navigator.onLine) {
        void syncNow();
      }
      return attempt;
    },
    [
      activeProfile.profileId,
      activityLogs,
      evaluateBadges,
      firebaseUser?.uid,
      progressList,
      quizAttempts,
      syncNow,
    ]
  );

  const downloadLesson = useCallback(
    async (lesson: Lesson) => {
      const pack = await offlineDb.downloadLessonPack(activeProfile.profileId, lesson);
      setDownloadedLessons((prev) => {
        const filtered = prev.filter((p) => p.lessonId !== lesson.lessonId);
        return [...filtered, pack];
      });
      pushToast(
        `${lesson.localizedTitles[activeProfile.preferredLanguage]} — ${UI_TRANSLATIONS[activeProfile.preferredLanguage].library.downloaded}`,
        'success'
      );
    },
    [activeProfile.preferredLanguage, activeProfile.profileId, pushToast]
  );

  const removeDownload = useCallback(
    async (lessonId: string) => {
      await offlineDb.removeDownloadedLesson(activeProfile.profileId, lessonId);
      setDownloadedLessons((prev) => prev.filter((p) => p.lessonId !== lessonId));
      pushToast('Removed offline copy.', 'info');
    },
    [activeProfile.profileId, pushToast]
  );

  const issueCertificate = useCallback(
    async (categoryId: string): Promise<CertificateRecord> => {
      const existing = certificates.find((c) => c.categoryId === categoryId);
      if (existing) return existing;

      const cat = categories.find((c) => c.categoryId === categoryId);
      if (!cat) throw new Error('Category not found');

      const catLessons = lessons.filter((l) => l.categoryId === categoryId);
      const completedCatLessons = catLessons.filter((l) =>
        progressList.some((p) => p.lessonId === l.lessonId && p.completed)
      );
      if (completedCatLessons.length < catLessons.length) {
        throw new Error(
          `Complete all ${catLessons.length} lessons in ${cat.localizedTitles.en} first.`
        );
      }

      const bestQuiz = quizAttempts
        .filter((q) => q.categoryId === categoryId)
        .sort((a, b) => b.scorePercentage - a.scorePercentage)[0];
      if (!bestQuiz || bestQuiz.scorePercentage < 60) {
        throw new Error('Pass the category quiz (60%+) to earn your certificate.');
      }

      const certId = `SAHAI-${categoryId.slice(0, 4).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`;
      const record: CertificateRecord = {
        certificateId: certId,
        uid: firebaseUser?.uid || activeProfile.profileId,
        profileId: activeProfile.profileId,
        learnerName: activeProfile.name,
        categoryId,
        courseTitle: cat.localizedTitles,
        achievementSummary: `Completed ${completedCatLessons.length} lessons & passed assessment with ${bestQuiz.scorePercentage}%`,
        issueDate: new Date().toISOString(),
        verified: true,
      };

      if (navigator.onLine) {
        const res = await fetch('/api/certificates', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            certificateId: record.certificateId,
            uid: record.uid,
            profileId: record.profileId,
            learnerName: record.learnerName,
            categoryId: record.categoryId,
            completedLessonCount: completedCatLessons.length,
            passedQuizScore: bestQuiz.scorePercentage,
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.error || 'Could not issue certificate.');
        }
      }

      await offlineDb.saveCertificate(record);
      setCertificates((prev) => [...prev, record]);
      pushToast('Certificate issued!', 'success');
      return record;
    },
    [
      activeProfile.name,
      activeProfile.profileId,
      categories,
      certificates,
      firebaseUser?.uid,
      lessons,
      progressList,
      pushToast,
      quizAttempts,
    ]
  );

  const resetActiveProfileProgress = useCallback(async () => {
    setProgressList([]);
    setQuizAttempts([]);
    setAchievements([]);
    setActivityLogs([]);
    pushToast('Active profile progress cleared.', 'info');
  }, [pushToast]);

  const logoutAll = useCallback(async () => {
    setStaffSession(null);
    await signOutFirebase();
    pushToast('Signed out.', 'info');
  }, [pushToast, setStaffSession]);

  const streakDays = useMemo(() => calculateStreak(activityLogs), [activityLogs]);
  const todayMinutes = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return Math.round(activityLogs.find((l) => l.date === today)?.minutesLearned ?? 0);
  }, [activityLogs]);

  const totalStars = useMemo(() => {
    const lessonStars = progressList.filter((p) => p.completed).length * 10;
    const quizStars = quizAttempts.reduce((acc, q) => acc + Math.round(q.scorePercentage / 10), 0);
    const badgeStars = achievements.reduce((acc, a) => {
      const def = badges.find((b) => b.badgeId === a.badgeId);
      return acc + (def?.starsReward ?? 15);
    }, 0);
    return lessonStars + quizStars + badgeStars;
  }, [achievements, badges, progressList, quizAttempts]);

  const value: AppContextValue = {
    ready,
    onboarded,
    completeOnboarding,
    reopenOnboarding,
    language: activeProfile.preferredLanguage,
    setLanguage,
    t: UI_TRANSLATIONS[activeProfile.preferredLanguage],
    profiles,
    activeProfile,
    switchProfile,
    createFamilyProfile,
    deleteFamilyProfile,
    updateActiveProfile,
    updateAccessibility,
    firebaseUser,
    firebaseConfigured: isFirebaseConfigured,
    staffSession,
    setStaffSession,
    logoutAll,
    categories,
    lessons,
    quizzes,
    badges,
    refreshCurriculum,
    progressList,
    quizAttempts,
    achievements,
    certificates,
    downloadedLessons,
    activityLogs,
    streakDays,
    todayMinutes,
    totalStars,
    saveLessonProgress,
    submitQuizAttempt,
    downloadLesson,
    removeDownload,
    issueCertificate,
    resetActiveProfileProgress,
    isOnline,
    pendingSyncCount,
    syncStatus,
    syncNow,
    toasts,
    pushToast,
    dismissToast,
    confirmDialog,
    requestConfirm,
    closeConfirm,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
