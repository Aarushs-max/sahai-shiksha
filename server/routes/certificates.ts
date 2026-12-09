import { Router } from 'express';
import { z } from 'zod';
import { appStore } from '../store.js';

export const certificatesRouter = Router();

const IssueCertificateSchema = z.object({
  certificateId: z.string().min(6).max(64),
  uid: z.string().min(1).max(128),
  profileId: z.string().min(1).max(128),
  learnerName: z.string().trim().min(1).max(100),
  categoryId: z.string().min(1),
  completedLessonCount: z.number().int().min(1),
  passedQuizScore: z.number().min(60).max(100),
});

certificatesRouter.post('/', (req, res) => {
  const parsed = IssueCertificateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: 'Certificate eligibility requirements not met',
      details: parsed.error.flatten(),
    });
    return;
  }

  const data = parsed.data;
  const category = appStore.getCategories().find((c) => c.categoryId === data.categoryId);
  if (!category) {
    res.status(404).json({ error: 'Category not found' });
    return;
  }

  const categoryLessons = appStore
    .getLessons(false)
    .filter((l) => l.categoryId === data.categoryId);
  if (data.completedLessonCount < categoryLessons.length) {
    res.status(403).json({
      error: `Complete all ${categoryLessons.length} lessons in ${category.localizedTitles.en} before claiming a certificate.`,
    });
    return;
  }

  const record = appStore.registerCertificate({
    certificateId: data.certificateId.toUpperCase(),
    uid: data.uid,
    profileId: data.profileId,
    learnerName: data.learnerName,
    categoryId: data.categoryId,
    courseTitle: category.localizedTitles,
    achievementSummary: `Completed ${data.completedLessonCount} lessons & passed assessment with ${Math.round(
      data.passedQuizScore
    )}%`,
    issueDate: new Date().toISOString(),
    verified: true,
  });

  res.status(201).json({
    certificate: record,
    disclaimer:
      'Platform completion certificate issued by SahAI Shiksha Learning Platform. This is not a government-accredited academic qualification.',
  });
});

certificatesRouter.get('/verify/:certificateId', (req, res) => {
  const cert = appStore.getCertificateById(req.params.certificateId);
  if (!cert) {
    res.status(404).json({
      found: false,
      error: 'No certificate found with that ID.',
    });
    return;
  }

  res.json({
    found: true,
    certificate: cert,
    disclaimer:
      'Issued by SahAI Shiksha Learning Platform (Nirman Lab, Terna Engineering College). Platform certificate — not a government-accredited qualification.',
  });
});
