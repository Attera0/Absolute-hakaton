export type Category =
  | 'income'
  | 'food'
  | 'cafe'
  | 'transport'
  | 'subscriptions'
  | 'fun'
  | 'shopping'
  | 'transfers'
  | 'education'
  | 'housing'
  | 'other';

export type ProfileId =
  | 'student'
  | 'firstSalary'
  | 'unevenIncome'
  | 'impulsive'
  | 'pocketMoney'
  | 'scooterJar'
  | 'schoolCanteen'
  | 'giftForMom';

/**
 * Возрастной режим одного приложения:
 * kids — до 14 лет, teen («Взрослый режим») — 14 лет и старше, без верхней
 * границы. От него зависят сценарии бюджета и манера Казначея.
 */
export type AgeGroup = 'kids' | 'teen';

/** Возраст, с которого включается взрослый режим. */
export const TEEN_FROM_AGE = 14;
/** Минимальный возраст в знакомстве: любое положительное число от 1 года. */
export const MIN_AGE = 1;

/** Возраст → режим: строго меньше 14 — детский, 14 и старше — взрослый (без верхней границы). */
export function ageGroupFor(age: number | null | undefined): AgeGroup {
  return typeof age === 'number' && age < TEEN_FROM_AGE ? 'kids' : 'teen';
}

export type Locale = 'ru' | 'en';

export type ThemeId = 'light' | 'dark' | 'cyber' | 'matcha' | 'terminal';

export type ColorMode = 'default' | 'protanopia' | 'deuteranopia' | 'tritanopia';

export type AvatarId =
  | 'hoodie'
  | 'sunshine'
  | 'star'
  | 'prism'
  | 'rocket'
  | 'bolt'
  | 'cosmo'
  | 'cyber';

export type Operation = {
  id: string;
  date: string;
  amount: number;
  category: Category;
  title: string;
  /** Заголовок завит от языка: в переводе используется этот вариант. */
  titleEn?: string;
};

export type Profile = {
  id: ProfileId;
  /** Детский или подростковый сценарий: профиль показывается только в своём режиме. */
  ageGroup: AgeGroup;
  name: string;
  nameEn: string;
  age: number;
  tagline: string;
  taglineEn: string;
  story: string;
  storyEn: string;
  operations: Operation[];
};

/** Текст на двух языках: экраны берут вариант по активной локали. */
export type Localized = { ru: string; en: string };

export type InsightFact = {
  label: string;
  value: string;
};

export type Insight = {
  id: string;
  title: string;
  summary: string;
  facts: InsightFact[];
  action: { id: string; title: string };
  lessonId: string;
  priority: number;
};

export type GoalInput = {
  title: string;
  targetAmount: number;
  weeks: number;
  savedAmount: number;
};

export type Contribution = {
  id: string;
  amount: number;
  date: string;
};

export type GoalPlan = {
  weeklyAmount: number;
  weeks: number;
  remaining: number;
  surplus: number;
  realistic: boolean;
  warning?: string;
  suggestedWeeks?: number;
  steps: { id: string; title: string }[];
};

export type GuardIntent =
  | 'invest_advice'
  | 'credit_advice'
  | 'real_ops'
  | 'ok'
  | 'unclear';

export type ChatRole = 'user' | 'assistant';

export type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  blocked?: boolean;
  /** Фото к сообщению пользователя (data URL для превью). */
  imageUri?: string;
  /** Язык, на котором написан ответ ассистента. */
  locale?: Locale;
};
