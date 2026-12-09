import { Router } from 'express';
import { appStore } from '../store.js';

export const curriculumRouter = Router();

curriculumRouter.get('/categories', (_req, res) => {
  res.json({ categories: appStore.getCategories() });
});

curriculumRouter.get('/lessons', (req, res) => {
  const categoryId = typeof req.query.categoryId === 'string' ? req.query.categoryId : undefined;
  let lessons = appStore.getLessons(false);
  if (categoryId) {
    lessons = lessons.filter((l) => l.categoryId === categoryId);
  }
  res.json({ lessons });
});

curriculumRouter.get('/lessons/:lessonId', (req, res) => {
  const lesson = appStore.getLessonById(req.params.lessonId);
  if (!lesson || !lesson.published) {
    res.status(404).json({ error: 'Lesson not found' });
    return;
  }
  res.json({ lesson });
});

curriculumRouter.get('/quizzes', (_req, res) => {
  res.json({ quizzes: appStore.getQuizzes() });
});

curriculumRouter.get('/badges', (_req, res) => {
  res.json({ badges: appStore.getBadges() });
});
