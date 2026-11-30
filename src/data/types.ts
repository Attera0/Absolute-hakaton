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
  /** Симулятор «одна ситуация — 2–3 решения с суммой в рублях» на слайде кейса. */
  simulator?: SimulatorCopy;
  /** Практическая награда за прохождение: что разблокируется и на сколько растёт защита. */
  reward: string;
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

/**
 * Мини-симулятор урока: короткая ситуация с бюджетом, 2–3 решения на выбор.
 * У каждого решения есть последствие в рублях — сколько осталось или ушло
 * на комфорт. Итог сравнивается с хорошим сценарием и даёт одно из трёх
 * заключений: по счёту, с запасом или перебор.
 */
export type SimulatorChoice = {
  id: string;
  label: string;
  /** Последствие выбора, например «+1 200 ₽ в копилке». */
  result: string;
  /** Разбор выбора (показывается после нажатия). */
  note: string;
  /** Сколько рублей остаётся после выбора. */
  money: number;
  /** Как выбор влияет на защиту бюджета: 0 — никак, отрицательные — минус. */
  defense: number;
};

export type SimulatorCopy = {
  /** Короткий заголовок, например «Выжить неделю на 2 000 ₽». */
  title: string;
  /** Ситуация в одну-две строки: сколько есть, на сколько и что нужно решить. */
  scene: string;
  decisions: { id: string; question: string; choices: SimulatorChoice[] }[];
  /** Подпись строки «осталось денег». */
  moneyLabel: string;
  /** Подпись строки «защита бюджета». */
  defenseLabel: string;
  /** Итог: сколько осталось и сколько ушло на комфорт. */
  verdict: (money: number, extra: number, locale: Locale) => string;
};

/** Дискриминант интерактивного мини-тренажёра на слайде урока. */
export type WidgetKind = 'slider' | 'sort' | 'trader' | 'basket' | 'week-budget' | 'savings';

export type WidgetItemCopy = { id: string; label: string };

/**
 * Мини-тренажёр внутри урока:
 * - slider: потяни ползунок — посмотри накопление по формуле урока;
 * - sort: разложи траты по двум корзинам (обязательные / импульсивные);
 * - trader: выбери стратегию в мини-кейсе и сразу увидь разбор;
 * - basket: быстрая игра «Нужное или хотелка» — карточки покупок по очереди;
 * - week-budget: симулятор «Бюджет недели» — выбирай решения, шкала цели растёт;
 * - savings: калькулятор-ползунок «дневная экономия × недели = копилка».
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
    }
  | {
      /** Быстрая игра «Нужное или хотелка»: карточки покупок по очереди. */
      kind: 'basket';
      id: string;
      title: string;
      /** Покупка одной строкой, например «Проездной на месяц — 1 200 ₽». */
      items: { id: string; label: string; price: number; essential: boolean; why: string }[];
      /** Кнопка «Обязательное». */
      essentialLabel: string;
      /** Кнопка «Импульсивное». */
      impulseLabel: string;
      /** Разбор после ответа. */
      explain: (item: { id: string; label: string; essential: boolean; why: string }, locale: Locale) => string;
      /** Итог после всех карточек. */
      done: (score: number, total: number, locale: Locale) => string;
    }
  | {
      /** Симулятор «Бюджет недели»: решения + шкала цели. */
      kind: 'week-budget';
      id: string;
      title: string;
      /** Ситуация одной строкой. */
      scene: string;
      /** Решения недели: «+350 ₽» экономит, «−450 ₽» тратит. */
      choices: {
        id: string;
        label: string;
        amount: number;
        /** Разбор этого решения. */
        why: string;
      }[];
      /** Заголовок шкалы, например «Копилка за 4 недели». */
      scaleTitle: string;
      /** Цель шкалы: сколько нужно накопить, чтобы шкала заполнилась. */
      goal: number;
      /** Стартовая сумма в копилке. */
      start: number;
      /** Итоговая подпись для выбранного набора решений. */
      verdict: (total: number, locale: Locale) => string;
    }
  | {
      /** Калькулятор-ползунок «дневная экономия × недели = копилка». */
      kind: 'savings';
      id: string;
      title: string;
      /** Подпись первого ползунка. */
      dailyLabel: string;
      /** Шаг первого ползунка, ₽ в день. */
      dailyStep: number;
      /** Максимум первого ползунка в шагах. */
      dailyTicks: number;
      /** Подпись второго ползунка. */
      weeksLabel: string;
      /** Максимум второго ползунка в шагах. */
      weeksTicks: number;
      /** Итог: «{total} за {weeks} нед. — это {item}». */
      verdict: (total: number, days: number, weeks: number, locale: Locale) => string;
    };
