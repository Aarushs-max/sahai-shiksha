import { SEED_CATEGORIES, SEED_BADGES } from './categoriesAndBadges.js';
import { DIGITAL_AND_PAYMENT_LESSONS } from './lessonsDigitalAndPayments.js';
import { ENGLISH_AND_GOV_LESSONS } from './lessonsEnglishAndGov.js';
import { VOCATIONAL_AND_PHONE_LESSONS } from './lessonsVocationalAndPhone.js';
import { SEED_QUIZZES } from './quizzes.js';

export const SEED_LESSONS = [
  ...DIGITAL_AND_PAYMENT_LESSONS,
  ...ENGLISH_AND_GOV_LESSONS,
  ...VOCATIONAL_AND_PHONE_LESSONS,
];

export { SEED_CATEGORIES, SEED_BADGES, SEED_QUIZZES };
