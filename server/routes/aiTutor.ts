import { Router } from 'express';
import { z } from 'zod';
import { appStore } from '../store.js';

export const aiTutorRouter = Router();

const TutorRequestSchema = z.object({
  message: z.string().trim().min(1).max(1000),
  language: z.enum(['en', 'hi', 'mr']).default('en'),
  lessonId: z.string().optional(),
});

aiTutorRouter.get('/status', (_req, res) => {
  res.json({
    configured: true,
    mode: 'local_rule_based',
    description: 'Local rule-based learning assistant (no external AI API required)',
  });
});

aiTutorRouter.post('/tutor', (req, res) => {
  const parsed = TutorRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid question.' });
    return;
  }

  const { message, language, lessonId } = parsed.data;
  const lesson = lessonId ? appStore.getLessonById(lessonId) : undefined;

  res.json({
    mode: 'local_rule_based',
    language,
    lessonTitle: lesson?.localizedTitles[language],
    messageReceived: message,
  });
});
