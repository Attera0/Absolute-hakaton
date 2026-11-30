import { translate } from '@/src/i18n';
import { formatDecimal, weeksWord } from '@/src/lib/profileText';
import { formatDate, formatMoney } from '@/src/lib/format';
import type { Locale } from '@/src/types';

/** День, от которого считается дата достижения цели. */
const DAY_MS = 24 * 60 * 60 * 1000;
const DAYS_IN_WEEK = 7;

function isoDay(now: Date): string {
  const month = `${now.getMonth() + 1}`.padStart(2, '0');
  const day = `${now.getDate()}`.padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

/** «1 неделя» / «3 недели» / «5 недель» — по правилам русского plural. */
function weekPhrase(count: number, locale: Locale): string {
  return `${count} ${weeksWord(count, locale)}`;
}

/** «12 недель», если их две и больше, иначе «7 дней». */
function durationPhrase(days: number, locale: Locale): string {
  if (locale === 'ru') {
    if (days >= 14) return weekPhrase(Math.round(days / DAYS_IN_WEEK), locale);
    return `${days} ${pluralDays(days)}`;
  }
  if (days >= 14) return `${Math.round(days / DAYS_IN_WEEK)} weeks`;
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}

function pluralDays(count: number): string {
  const mod10 = Math.abs(count) % 10;
  const mod100 = Math.abs(count) % 100;
  if (mod10 === 1 && mod100 !== 11) return 'день';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'дня';
  return 'дней';
}

/** Во сколько раз быстрее станет цель при добавке — для вывода. */
function timesFaster(before: number, after: number, locale: Locale): string | null {
  if (before <= 0 || after <= 0 || after >= before) return null;
  const factor = before / after;
  if (factor < 1.25) return null;
  return Number.isInteger(factor) ? `${factor}` : formatDecimal(factor, locale);
}

/** Распределение взноса по правилу 70/20/10: цель, подушка, свободные. */
export type SplitPlan = {
  goal: number;
  cushion: number;
  free: number;
};

/**
 * Делит сумму взноса: 70% — в цель, 20% — в подушку безопасности,
 * 10% — свободные. Копейки от округления возвращает цели: подушка и
 * свободные — круглые суммы, «хвост» не теряется.
 */
export function splitContribution(amount: number): SplitPlan {
  const value = Math.max(0, Math.round(amount));
  const cushion = Math.round(value * 0.2);
  const free = Math.round(value * 0.1);
  return { goal: value - cushion - free, cushion, free };
}

export type GoalIfPlan = {
  /** Выбираемая добавка к дневной норме. */
  extraPerDay: number;
  baseDaily: number;
  extraWeekly: number;
  newDaily: number;
  baseDays: number;
  newDays: number;
  savedDays: number;
  baseDate: string;
  newDate: string;
  /** Краткая строка для плашки: «−3 недели». */
  savedShort: string;
  /** Полный вывод модели «что если». */
  verdict: string;
};

export type IfPreset = { value: number; label: string };

/**
 * Модель «что если» для экрана цели: сколько добавка в день сокращает срок.
 * Считаем по оставшейся сумме и текущему недельному взносу — без магии
 * и без обещаний: только арифметика и две даты.
 */
export function buildGoalIf(
  remaining: number,
  weeklyAmount: number,
  extraPerDay: number,
  now: Date,
  locale: Locale
): GoalIfPlan {
  const left = Math.max(0, Math.round(remaining));
  // Текущий темп — это план по умолчанию; не меньше рубля в день, иначе
  // срок бесконечен и сравнивать нечего.
  const baseDaily = Math.max(1, Math.ceil(weeklyAmount / DAYS_IN_WEEK));
  const extra = Math.max(0, Math.round(extraPerDay));
  const newDaily = baseDaily + extra;
  const baseDays = Math.ceil(left / baseDaily);
  const newDays = Math.ceil(left / newDaily);
  const savedDays = Math.max(0, baseDays - newDays);

  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const baseDate = isoDay(new Date(start.getTime() + baseDays * DAY_MS));
  const newDate = isoDay(new Date(start.getTime() + newDays * DAY_MS));

  const savedShort =
    savedDays <= 0
      ? translate(locale, 'goalIf.savedNone')
      : `−${durationPhrase(savedDays, locale)}`;

  let verdict: string;
  if (left === 0) {
    verdict = translate(locale, 'goalIf.done');
  } else if (extra === 0) {
    verdict = translate(locale, 'goalIf.zero', {
      amount: formatMoney(newDaily, locale),
      date: formatDate(baseDate, locale),
    });
  } else {
    // Сначала план по текущему темпу, потом — что даёт добавка.
    verdict = translate(locale, 'goalIf.zero', {
      amount: formatMoney(baseDaily, locale),
      date: formatDate(baseDate, locale),
    });
    verdict += ' ';
    verdict +=
      savedDays <= 0
        ? translate(locale, 'goalIf.noSaved', {
            extra: formatMoney(extra, locale),
            daily: formatMoney(newDaily, locale),
            date: formatDate(newDate, locale),
          })
        : translate(locale, 'goalIf.verdict', {
            extra: formatMoney(extra, locale),
            daily: formatMoney(newDaily, locale),
            date: formatDate(newDate, locale),
            saved: durationPhrase(savedDays, locale),
          });
    const factor = timesFaster(baseDays, newDays, locale);
    if (factor) verdict += ` ${translate(locale, 'goalIf.faster', { factor })}`;
  }

  return {
    extraPerDay: extra,
    baseDaily,
    extraWeekly: extra * DAYS_IN_WEEK,
    newDaily,
    baseDays,
    newDays,
    savedDays,
    baseDate,
    newDate,
    savedShort,
    verdict,
  };
}

/** Добавки для кнопок быстрого выбора. */
export function ifPresets(locale: Locale): IfPreset[] {
  return [
    { value: 50, label: translate(locale, 'goalIf.plus', { amount: '50' }) },
    { value: 150, label: translate(locale, 'goalIf.plus', { amount: '150' }) },
    { value: 300, label: translate(locale, 'goalIf.plus', { amount: '300' }) },
  ];
}

export type ShareGoalText = {
  /** Заголовок карточки на экране. */
  headline: string;
  /** Короткая строка-состояние. */
  caption: string;
  /** Полный текст, который уходит в системный Share. */
  text: string;
};

/**
 * Текст карточки «поделиться целью»: процент считаем от своей цели,
 * сумма в приглашении вымышленная — приложение остаётся учебным.
 */
export function buildShareGoal(
  title: string,
  savedAmount: number,
  targetAmount: number,
  remaining: number,
  locale: Locale
): ShareGoalText {
  const percent = targetAmount > 0 ? Math.round((Math.min(savedAmount, targetAmount) / targetAmount) * 100) : 0;
  const safeTitle = title.trim() || (locale === 'en' ? 'my goal' : 'своя цель');
  const headline = locale === 'ru' ? `Я уже накопил ${percent}% сам!` : `I've saved ${percent}% all by myself!`;
  const caption =
    locale === 'ru'
      ? `Осталось ${formatMoney(remaining, locale)} до «${safeTitle}»`
      : `${formatMoney(remaining, locale)} left to reach “${safeTitle}”`;
  const text =
    locale === 'ru'
      ? [
          `Я уже накопил ${percent}% сам!`,
          `Цель: «${safeTitle}».`,
          `Осталось ${formatMoney(remaining, locale)} — я иду по плану и не беру в долг.`,
          `Поддержи меня: подарок вместо импульсивной покупки, и цель станет ближе.`,
        ].join('\n')
      : [
          `I've saved ${percent}% all by myself!`,
          `Goal: “${safeTitle}”.`,
          `${formatMoney(remaining, locale)} to go — I'm on plan and not borrowing.`,
          `Cheer me on: a gift instead of an impulse buy brings the goal closer.`,
        ].join('\n');
  return { headline, caption, text };
}
