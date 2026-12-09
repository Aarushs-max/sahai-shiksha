import { Router } from 'express';
import { z } from 'zod';
import { serverConfig } from '../config.js';
import { authenticateRequest, requireRole, signDemoStaffToken } from '../middleware/auth.js';
import { appStore } from '../store.js';

export const adminRouter = Router();

// Secure demo role bootstrap (requires server ADMIN_SETUP_SECRET, never trusts client role header)
const SetupRoleSchema = z.object({
  setupSecret: z.string().min(1),
  role: z.enum(['admin', 'teacher']),
  displayName: z.string().trim().min(2).max(80).default('SahAI Demo Educator'),
});

adminRouter.post('/auth/setup-demo-role', (req, res) => {
  const parsed = SetupRoleSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid setup request' });
    return;
  }

  if (parsed.data.setupSecret !== serverConfig.adminSetupSecret) {
    res.status(403).json({ error: 'Invalid setup secret. Check ADMIN_SETUP_SECRET in .env.' });
    return;
  }

  const uid = `demo-${parsed.data.role}-${Date.now().toString(36)}`;
  const token = signDemoStaffToken({
    uid,
    email: `${parsed.data.role}@sahaishiksha.local`,
    role: parsed.data.role,
  });

  res.json({
    token,
    user: {
      uid,
      displayName: parsed.data.displayName,
      role: parsed.data.role,
    },
  });
});

// Learner activity telemetry sync (authenticated or guest profile sync, non-PII summary)
const ActivitySyncSchema = z.object({
  uid: z.string().min(1).max(128),
  displayName: z.string().trim().min(1).max(80),
  preferredLanguage: z.enum(['en', 'hi', 'mr']),
  lessonsCompleted: z.number().int().min(0),
  quizzesCompleted: z.number().int().min(0),
  averageQuizScore: z.number().min(0).max(100),
  minutesLearned: z.number().min(0),
});

adminRouter.post('/activity/sync', (req, res) => {
  const parsed = ActivitySyncSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid activity payload' });
    return;
  }

  const saved = appStore.upsertLearnerActivity({
    ...parsed.data,
    role: 'learner',
    lastActiveAt: new Date().toISOString(),
    isSample: false,
  });
  res.json({ ok: true, learner: saved });
});

// All routes below require verified teacher or admin authentication
adminRouter.use('/admin', authenticateRequest);

adminRouter.get('/admin/overview', requireRole('admin', 'teacher'), (_req, res) => {
  const learners = appStore.getLearners();
  const lessons = appStore.getLessons(true);
  const categories = appStore.getCategories();
  const quizzes = appStore.getQuizzes();
  const certificates = appStore.getCertificates();

  const totalLearners = learners.length;
  const activeLearners = learners.filter((l) => l.lessonsCompleted > 0 || l.quizzesCompleted > 0).length;
  const totalCompletions = learners.reduce((acc, l) => acc + l.lessonsCompleted, 0);
  const avgQuizScore =
    learners.length > 0
      ? Math.round(learners.reduce((acc, l) => acc + l.averageQuizScore, 0) / learners.length)
      : 0;

  res.json({
    metrics: {
      totalLearners,
      activeLearners,
      publishedLessons: lessons.filter((l) => l.published).length,
      totalLessons: lessons.length,
      totalCategories: categories.length,
      totalQuizzes: quizzes.length,
      totalCertificates: certificates.length,
      totalCompletions,
      averageQuizScore: avgQuizScore,
    },
    learners,
    categories,
    lessons,
    quizzes,
    certificates,
  });
});

const CategorySchema = z.object({
  categoryId: z.string().min(2).max(64),
  slug: z.string().min(2).max(64),
  localizedTitles: z.object({ en: z.string().min(1), hi: z.string().min(1), mr: z.string().min(1) }),
  localizedDescriptions: z.object({ en: z.string().min(1), hi: z.string().min(1), mr: z.string().min(1) }),
  iconKey: z.string().default('book'),
  accentColor: z.string().default('#326BFF'),
  sortOrder: z.number().int().default(10),
});

adminRouter.post('/admin/categories', requireRole('admin'), (req, res) => {
  const parsed = CategorySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid category data', details: parsed.error.flatten() });
    return;
  }
  const saved = appStore.upsertCategory(parsed.data);
  res.json({ category: saved });
});

const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  hi: z.string().min(1),
  mr: z.string().min(1),
});

const LessonUpsertSchema = z.object({
  lessonId: z.string().min(2).max(80),
  categoryId: z.string().min(2).max(64),
  localizedTitles: LocalizedTextSchema,
  localizedDescriptions: LocalizedTextSchema,
  difficulty: z.enum(['beginner', 'intermediate', 'practical']),
  durationMinutes: z.number().int().min(1).max(120),
  illustrationKey: z.string().default('smartphone-guide'),
  learningObjectives: z.object({
    en: z.array(z.string()).default([]),
    hi: z.array(z.string()).default([]),
    mr: z.array(z.string()).default([]),
  }),
  sections: z
    .array(
      z.object({
        sectionId: z.string().min(1),
        localizedHeading: LocalizedTextSchema,
        localizedBody: LocalizedTextSchema,
        localizedNarration: LocalizedTextSchema,
        estimatedSeconds: z.number().int().min(10).max(600).default(45),
        keyTakeaway: LocalizedTextSchema,
      })
    )
    .min(1),
  quizId: z.string().optional(),
  downloadableSizeKb: z.number().int().min(1).default(35),
  published: z.boolean().default(true),
});

adminRouter.post('/admin/lessons', requireRole('admin'), (req, res) => {
  const parsed = LessonUpsertSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid lesson payload', details: parsed.error.flatten() });
    return;
  }
  const existing = appStore.getLessonById(parsed.data.lessonId);
  const now = new Date().toISOString();
  const saved = appStore.upsertLesson({
    ...parsed.data,
    isSampleSeed: existing?.isSampleSeed ?? false,
    createdAt: existing?.createdAt ?? now,
    updatedAt: now,
  });
  res.json({ lesson: saved });
});

adminRouter.delete('/admin/lessons/:lessonId', requireRole('admin'), (req, res) => {
  const deleted = appStore.deleteLesson(String(req.params.lessonId));
  if (!deleted) {
    res.status(404).json({ error: 'Lesson not found' });
    return;
  }
  res.json({ ok: true });
});

adminRouter.post('/admin/certificates/:certificateId/revoke', requireRole('admin'), (req, res) => {
  const ok = appStore.revokeCertificate(String(req.params.certificateId));
  if (!ok) {
    res.status(404).json({ error: 'Certificate not found' });
    return;
  }
  res.json({ ok: true });
});

adminRouter.get('/admin/reports/export', requireRole('admin', 'teacher'), (req, res) => {
  const format = req.query.format === 'csv' ? 'csv' : 'json';
  const learners = appStore.getLearners();

  if (format === 'csv') {
    const header =
      'uid,displayName,role,preferredLanguage,lessonsCompleted,quizzesCompleted,averageQuizScore,minutesLearned,isSample,lastActiveAt';
    const rows = learners.map((l) =>
      [
        l.uid,
        `"${l.displayName.replace(/"/g, '""')}"`,
        l.role,
        l.preferredLanguage,
        l.lessonsCompleted,
        l.quizzesCompleted,
        l.averageQuizScore,
        l.minutesLearned,
        Boolean(l.isSample),
        l.lastActiveAt,
      ].join(',')
    );
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="sahai-shiksha-report.csv"');
    res.send([header, ...rows].join('\n'));
    return;
  }

  res.json({
    exportedAt: new Date().toISOString(),
    totalLearners: learners.length,
    learners,
  });
});
