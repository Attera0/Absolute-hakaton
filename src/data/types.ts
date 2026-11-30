import type { AgeGroup, Category, Locale } from '@/src/types';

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
  /** Интерактивный мини-тренажёр на слайде «Разбор кейса» (опционально). */
  widgets?: WidgetCopy[];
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

/** Дискриминант интерактивного мини-тренажёра на слайде урока. */
export type WidgetKind = 'slider' | 'sort' | 'trader';

export type WidgetItemCopy = { id: string; label: string };

/**
 * Мини-тренажёр внутри урока:
 * - slider: потяни ползунок — посмотри накопление по формуле урока;
 * - sort: разложи траты по двум корзинам (обязательные / импульсивные);
 * - trader: выбери стратегию в мини-кейсе и сразу увидь разбор.
 */
export type WidgetCopy =
  | {
      kind: 'slider';
      id: string;
      title: string;
      /** Подпись слева от ползунка (минимум). */
      minLabel: string;
      /** Подпись справа от ползунка (максимум). */
      maxLabel: string;
      /** Шаг ползунка, например 50 ₽. */
      step: number;
      /** Формула: строка с {value}, например «{value} ₽ в день — это {year} ₽ за год». */
      format: (value: number, locale: Locale) => string;
      /** Подсказка под результатом. */
      hint: (locale: Locale) => string;
    }
  | {
      kind: 'sort';
      id: string;
      title: string;
      /** Две корзины: куда раскладывать. */
      leftLabel: string;
      rightLabel: string;
      items: WidgetItemCopy[];
      /** Куда относится каждый item: 'left' | 'right'. */
      answers: Record<string, 'left' | 'right'>;
      done: (locale: Locale) => string;
    }
  | {
      kind: 'trader';
      id: string;
      title: string;
      /** Ситуация одной строкой. */
      scene: string;
      /** Порог, выше которого выбор «верный»: значение ползунка/суммы. */
      budget: number;
      /** Валюта и подпись ползунка. */
      sliderLabel: string;
      max: number;
      step: number;
      /** Форматирование выбранного значения. */
      valueLabel: (value: number, locale: Locale) => string;
      /** Разбор выбора: спокойный план против импульса. */
      verdict: (ok: boolean, locale: Locale) => string;
    };
