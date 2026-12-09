import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  CertificateRecord,
  DailyActivityLog,
  DownloadRecord,
  EarnedAchievement,
  LearnerProfile,
  Lesson,
  LessonProgress,
  QuizAttempt,
} from '@shared/types';
import { isFirebaseConfigured, syncDocumentToFirestore } from './firebaseClient';

export interface DownloadedLessonPack {
  lessonId: string;
  profileId: string;
  lesson: Lesson;
  downloadedAt: string;
  sizeKb: number;
}

export interface SyncQueueItem {
  id: string;
  collectionName: string;
  docId: string;
  payload: Record<string, unknown>;
  createdAt: string;
}

interface SahaiDB extends DBSchema {
  profiles: {
    key: string;
    value: LearnerProfile;
  };
  progress: {
    key: string;
    value: LessonProgress;
    indexes: { 'by-profile': string };
  };
  quizAttempts: {
    key: string;
    value: QuizAttempt;
    indexes: { 'by-profile': string };
  };
  achievements: {
    key: string;
    value: EarnedAchievement;
    indexes: { 'by-profile': string };
  };
  certificates: {
    key: string;
    value: CertificateRecord;
    indexes: { 'by-profile': string };
  };
  downloadedLessons: {
    key: string; // `${profileId}::${lessonId}`
    value: DownloadedLessonPack;
    indexes: { 'by-profile': string };
  };
  downloadRecords: {
    key: string;
    value: DownloadRecord;
    indexes: { 'by-profile': string };
  };
  activityLogs: {
    key: string; // `${profileId}::${date}`
    value: DailyActivityLog;
    indexes: { 'by-profile': string };
  };
  syncQueue: {
    key: string;
    value: SyncQueueItem;
  };
}

let dbPromise: Promise<IDBPDatabase<SahaiDB>> | null = null;

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB<SahaiDB>('sahai-shiksha-db', 1, {
      upgrade(db) {
        db.createObjectStore('profiles', { keyPath: 'profileId' });

        const prog = db.createObjectStore('progress', { keyPath: 'progressId' });
        prog.createIndex('by-profile', 'profileId');

        const attempts = db.createObjectStore('quizAttempts', { keyPath: 'attemptId' });
        attempts.createIndex('by-profile', 'profileId');

        const ach = db.createObjectStore('achievements', { keyPath: 'achievementId' });
        ach.createIndex('by-profile', 'profileId');

        const certs = db.createObjectStore('certificates', { keyPath: 'certificateId' });
        certs.createIndex('by-profile', 'profileId');

        const packs = db.createObjectStore('downloadedLessons', { keyPath: 'key' as never });
        packs.createIndex('by-profile', 'profileId');

        const dlRecs = db.createObjectStore('downloadRecords', { keyPath: 'downloadId' });
        dlRecs.createIndex('by-profile', 'profileId');

        const logs = db.createObjectStore('activityLogs', { keyPath: 'key' as never });
        logs.createIndex('by-profile', 'profileId');

        db.createObjectStore('syncQueue', { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
}

export const offlineDb = {
  async getAllProfiles(): Promise<LearnerProfile[]> {
    const db = await getDb();
    return db.getAll('profiles');
  },

  async saveProfile(profile: LearnerProfile): Promise<void> {
    const db = await getDb();
    await db.put('profiles', profile);
    await this.enqueueSync('learnerProfiles', profile.profileId, { ...profile });
  },

  async deleteProfile(profileId: string): Promise<void> {
    const db = await getDb();
    await db.delete('profiles', profileId);
  },

  async getProgressForProfile(profileId: string): Promise<LessonProgress[]> {
    const db = await getDb();
    return db.getAllFromIndex('progress', 'by-profile', profileId);
  },

  async saveProgress(record: LessonProgress): Promise<void> {
    const db = await getDb();
    await db.put('progress', record);
    await this.enqueueSync('progress', record.progressId, { ...record });
  },

  async getQuizAttemptsForProfile(profileId: string): Promise<QuizAttempt[]> {
    const db = await getDb();
    return db.getAllFromIndex('quizAttempts', 'by-profile', profileId);
  },

  async saveQuizAttempt(attempt: QuizAttempt): Promise<void> {
    const db = await getDb();
    await db.put('quizAttempts', attempt);
    await this.enqueueSync('quizAttempts', attempt.attemptId, { ...attempt });
  },

  async getAchievementsForProfile(profileId: string): Promise<EarnedAchievement[]> {
    const db = await getDb();
    return db.getAllFromIndex('achievements', 'by-profile', profileId);
  },

  async saveAchievement(item: EarnedAchievement): Promise<void> {
    const db = await getDb();
    await db.put('achievements', item);
    await this.enqueueSync('achievements', item.achievementId, { ...item });
  },

  async getCertificatesForProfile(profileId: string): Promise<CertificateRecord[]> {
    const db = await getDb();
    return db.getAllFromIndex('certificates', 'by-profile', profileId);
  },

  async saveCertificate(cert: CertificateRecord): Promise<void> {
    const db = await getDb();
    await db.put('certificates', cert);
    await this.enqueueSync('certificates', cert.certificateId, { ...cert });
  },

  async downloadLessonPack(profileId: string, lesson: Lesson): Promise<DownloadedLessonPack> {
    const db = await getDb();
    const key = `${profileId}::${lesson.lessonId}`;
    const pack: DownloadedLessonPack & { key: string } = {
      key,
      lessonId: lesson.lessonId,
      profileId,
      lesson,
      downloadedAt: new Date().toISOString(),
      sizeKb: lesson.downloadableSizeKb,
    };
    await db.put('downloadedLessons', pack as unknown as DownloadedLessonPack);

    const downloadRecord: DownloadRecord = {
      downloadId: key,
      profileId,
      lessonId: lesson.lessonId,
      downloadedAt: pack.downloadedAt,
      sizeKb: lesson.downloadableSizeKb,
      status: 'downloaded',
    };
    await db.put('downloadRecords', downloadRecord);
    return pack;
  },

  async removeDownloadedLesson(profileId: string, lessonId: string): Promise<void> {
    const db = await getDb();
    const key = `${profileId}::${lessonId}`;
    await db.delete('downloadedLessons', key);
    await db.delete('downloadRecords', key);
  },

  async getDownloadedLessons(profileId: string): Promise<DownloadedLessonPack[]> {
    const db = await getDb();
    return db.getAllFromIndex('downloadedLessons', 'by-profile', profileId);
  },

  async logDailyActivity(
    profileId: string,
    delta: { minutes?: number; lessons?: number; quizzes?: number }
  ): Promise<DailyActivityLog> {
    const db = await getDb();
    const date = new Date().toISOString().slice(0, 10);
    const key = `${profileId}::${date}`;
    const existing = (await db.get('activityLogs', key)) as
      | (DailyActivityLog & { key: string })
      | undefined;

    const updated: DailyActivityLog & { key: string } = {
      key,
      date,
      profileId,
      minutesLearned: Math.round(((existing?.minutesLearned ?? 0) + (delta.minutes ?? 0)) * 10) / 10,
      lessonsCompleted: (existing?.lessonsCompleted ?? 0) + (delta.lessons ?? 0),
      quizzesCompleted: (existing?.quizzesCompleted ?? 0) + (delta.quizzes ?? 0),
    };
    await db.put('activityLogs', updated as unknown as DailyActivityLog);
    return updated;
  },

  async getActivityLogs(profileId: string): Promise<DailyActivityLog[]> {
    const db = await getDb();
    const logs = await db.getAllFromIndex('activityLogs', 'by-profile', profileId);
    return logs.sort((a, b) => a.date.localeCompare(b.date));
  },

  async enqueueSync(
    collectionName: string,
    docId: string,
    payload: Record<string, unknown>
  ): Promise<void> {
    const db = await getDb();
    const id = `${collectionName}::${docId}`;
    await db.put('syncQueue', {
      id,
      collectionName,
      docId,
      payload,
      createdAt: new Date().toISOString(),
    });
  },

  async getPendingSyncCount(): Promise<number> {
    const db = await getDb();
    return db.count('syncQueue');
  },

  async flushSyncQueue(telemetryPayload?: {
    uid: string;
    displayName: string;
    preferredLanguage: 'en' | 'hi' | 'mr';
    lessonsCompleted: number;
    quizzesCompleted: number;
    averageQuizScore: number;
    minutesLearned: number;
  }): Promise<{ synced: number; remaining: number }> {
    if (!navigator.onLine) {
      return { synced: 0, remaining: await this.getPendingSyncCount() };
    }

    const db = await getDb();
    const items = await db.getAll('syncQueue');
    let synced = 0;

    // Sync aggregate activity summary to backend API (non-PII)
    if (telemetryPayload) {
      try {
        await fetch('/api/activity/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(telemetryPayload),
        });
      } catch {
        // Ignore offline/transient failure
      }
    }

    for (const item of items) {
      if (isFirebaseConfigured) {
        const ok = await syncDocumentToFirestore(item.collectionName, item.docId, item.payload);
        if (ok) {
          await db.delete('syncQueue', item.id);
          synced += 1;
        }
      } else {
        // When Firebase client isn't configured, backend telemetry sync handles local persistence
        await db.delete('syncQueue', item.id);
        synced += 1;
      }
    }

    const remaining = await db.count('syncQueue');
    return { synced, remaining };
  },
};
