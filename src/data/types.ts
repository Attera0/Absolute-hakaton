import type { AgeGroup, Category } from '@/src/types';

/**
 * Урок хранится парой языков, а не отдельными файлами: так id, quizId и
 * порядок всегда совпадают, а переключение языка не ищет «соседний» урок.
 */
export type LessonCopy = {
  id: string;
  /** Детский или подростковый курс: во вкладке «Учёба» видно только свою группу. */
  ageGroup: AgeGroup;
  title: string;
  summary: string;
  minutes: number;
  body: string[];
  quizId: string;
};

export type LessonText = {
  ru: LessonCopy;
  en: LessonCopy;
};

export type QuizQuestionCopy = {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizCopy = {
  id: string;
  lessonId: string;
  title: string;
  questions: QuizQuestionCopy[];
};

export type QuizText = {
  ru: QuizCopy;
  en: QuizCopy;
};

export type CategoriesText = {
  ru: Record<Category, string>;
  en: Record<Category, string>;
};
