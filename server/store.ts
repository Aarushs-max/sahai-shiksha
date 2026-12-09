import fs from 'fs';
import path from 'path';
import {
  SEED_BADGES,
  SEED_CATEGORIES,
  SEED_LESSONS,
  SEED_QUIZZES,
} from '../shared/curriculum/index.js';
import type {
  BadgeDefinition,
  Category,
  CertificateRecord,
  Lesson,
  Quiz,
  UserRole,
} from '../shared/types.js';
import { getFirestoreAdmin } from './firebaseAdmin.js';

export interface RegisteredLearnerSummary {
  uid: string;
  displayName: string;
  email?: string;
  role: UserRole;
  preferredLanguage: 'en' | 'hi' | 'mr';
  lessonsCompleted: number;
  quizzesCompleted: number;
  averageQuizScore: number;
  minutesLearned: number;
  lastActiveAt: string;
  isSample?: boolean;
}

interface PersistedStore {
  categories: Category[];
  lessons: Lesson[];
  quizzes: Quiz[];
  badges: BadgeDefinition[];
  certificates: CertificateRecord[];
  learners: RegisteredLearnerSummary[];
}

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const STORE_PATH = path.join(DATA_DIR, 'runtime-store.json');

const SAMPLE_LEARNERS: RegisteredLearnerSummary[] = [
  {
    uid: 'sample-learner-sunita',
    displayName: 'Sunita Devi (Sample)',
    role: 'learner',
    preferredLanguage: 'hi',
    lessonsCompleted: 4,
    quizzesCompleted: 2,
    averageQuizScore: 90,
    minutesLearned: 28,
    lastActiveAt: '2026-01-20T10:15:00.000Z',
    isSample: true,
  },
  {
    uid: 'sample-learner-ramesh',
    displayName: 'Ramesh Patil (Sample)',
    role: 'learner',
    preferredLanguage: 'mr',
    lessonsCompleted: 6,
    quizzesCompleted: 3,
    averageQuizScore: 86,
    minutesLearned: 42,
    lastActiveAt: '2026-01-22T14:30:00.000Z',
    isSample: true,
  },
  {
    uid: 'sample-teacher-asha',
    displayName: 'Asha Kulkarni (Sample Teacher)',
    role: 'teacher',
    preferredLanguage: 'mr',
    lessonsCompleted: 12,
    quizzesCompleted: 6,
    averageQuizScore: 96,
    minutesLearned: 75,
    lastActiveAt: '2026-01-23T09:00:00.000Z',
    isSample: true,
  },
];

function buildInitialStore(): PersistedStore {
  return {
    categories: structuredClone(SEED_CATEGORIES),
    lessons: structuredClone(SEED_LESSONS),
    quizzes: structuredClone(SEED_QUIZZES),
    badges: structuredClone(SEED_BADGES),
    certificates: [],
    learners: structuredClone(SAMPLE_LEARNERS),
  };
}

class AppStore {
  private data: PersistedStore;

  constructor() {
    this.data = this.loadFromDisk();
  }

  private loadFromDisk(): PersistedStore {
    try {
      if (fs.existsSync(STORE_PATH)) {
        const raw = fs.readFileSync(STORE_PATH, 'utf-8');
        const parsed = JSON.parse(raw) as Partial<PersistedStore>;
        const initial = buildInitialStore();
        return {
          categories: parsed.categories?.length ? parsed.categories : initial.categories,
          lessons: parsed.lessons?.length ? parsed.lessons : initial.lessons,
          quizzes: parsed.quizzes?.length ? parsed.quizzes : initial.quizzes,
          badges: parsed.badges?.length ? parsed.badges : initial.badges,
          certificates: parsed.certificates ?? [],
          learners: parsed.learners?.length ? parsed.learners : initial.learners,
        };
      }
    } catch (err) {
      console.warn('[Store] Failed to load runtime store, using seed data:', err);
    }
    const fresh = buildInitialStore();
    this.saveToDisk(fresh);
    return fresh;
  }

  private saveToDisk(next: PersistedStore = this.data) {
    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      fs.writeFileSync(STORE_PATH, JSON.stringify(next, null, 2), 'utf-8');
    } catch (err) {
      console.warn('[Store] Could not write store to disk:', err);
    }
  }

  getCategories(): Category[] {
    return [...this.data.categories].sort((a, b) => a.sortOrder - b.sortOrder);
  }

  upsertCategory(category: Category): Category {
    const idx = this.data.categories.findIndex((c) => c.categoryId === category.categoryId);
    if (idx >= 0) {
      this.data.categories[idx] = category;
    } else {
      this.data.categories.push(category);
    }
    this.saveToDisk();
    void this.syncDoc('categories', category.categoryId, category);
    return category;
  }

  getLessons(includeUnpublished = false): Lesson[] {
    return includeUnpublished
      ? [...this.data.lessons]
      : this.data.lessons.filter((l) => l.published);
  }

  getLessonById(lessonId: string): Lesson | undefined {
    return this.data.lessons.find((l) => l.lessonId === lessonId);
  }

  upsertLesson(lesson: Lesson): Lesson {
    const idx = this.data.lessons.findIndex((l) => l.lessonId === lesson.lessonId);
    if (idx >= 0) {
      this.data.lessons[idx] = lesson;
    } else {
      this.data.lessons.push(lesson);
    }
    this.saveToDisk();
    void this.syncDoc('lessons', lesson.lessonId, lesson);
    return lesson;
  }

  deleteLesson(lessonId: string): boolean {
    const before = this.data.lessons.length;
    this.data.lessons = this.data.lessons.filter((l) => l.lessonId !== lessonId);
    if (this.data.lessons.length === before) return false;
    this.saveToDisk();
    void this.deleteDoc('lessons', lessonId);
    return true;
  }

  getQuizzes(): Quiz[] {
    return [...this.data.quizzes];
  }

  upsertQuiz(quiz: Quiz): Quiz {
    const idx = this.data.quizzes.findIndex((q) => q.quizId === quiz.quizId);
    if (idx >= 0) {
      this.data.quizzes[idx] = quiz;
    } else {
      this.data.quizzes.push(quiz);
    }
    this.saveToDisk();
    void this.syncDoc('quizzes', quiz.quizId, quiz);
    return quiz;
  }

  getBadges(): BadgeDefinition[] {
    return [...this.data.badges];
  }

  getCertificates(): CertificateRecord[] {
    return [...this.data.certificates];
  }

  getCertificateById(certificateId: string): CertificateRecord | undefined {
    return this.data.certificates.find(
      (c) => c.certificateId.toUpperCase() === certificateId.trim().toUpperCase()
    );
  }

  registerCertificate(record: CertificateRecord): CertificateRecord {
    const existing = this.getCertificateById(record.certificateId);
    if (!existing) {
      this.data.certificates.push(record);
      this.saveToDisk();
      void this.syncDoc('certificates', record.certificateId, record);
    }
    return existing || record;
  }

  revokeCertificate(certificateId: string): boolean {
    const idx = this.data.certificates.findIndex((c) => c.certificateId === certificateId);
    if (idx < 0) return false;
    this.data.certificates[idx] = { ...this.data.certificates[idx], verified: false };
    this.saveToDisk();
    void this.syncDoc('certificates', certificateId, this.data.certificates[idx]);
    return true;
  }

  getLearners(): RegisteredLearnerSummary[] {
    return [...this.data.learners];
  }

  upsertLearnerActivity(summary: RegisteredLearnerSummary): RegisteredLearnerSummary {
    const idx = this.data.learners.findIndex((l) => l.uid === summary.uid);
    if (idx >= 0) {
      this.data.learners[idx] = { ...this.data.learners[idx], ...summary };
    } else {
      this.data.learners.push(summary);
    }
    this.saveToDisk();
    return summary;
  }

  private async syncDoc(collection: string, id: string, data: unknown) {
    try {
      const db = getFirestoreAdmin();
      if (!db) return;
      await db.collection(collection).doc(id).set(JSON.parse(JSON.stringify(data)), { merge: true });
    } catch (err) {
      console.warn(`[Store] Firestore sync skipped for ${collection}/${id}:`, err);
    }
  }

  private async deleteDoc(collection: string, id: string) {
    try {
      const db = getFirestoreAdmin();
      if (!db) return;
      await db.collection(collection).doc(id).delete();
    } catch (err) {
      console.warn(`[Store] Firestore delete skipped for ${collection}/${id}:`, err);
    }
  }
}

export const appStore = new AppStore();
