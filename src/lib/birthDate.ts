/** Верхняя граница возраста при вводе даты рождения. */
export const MAX_AGE = 80;
/** Нижняя граница возраста при вводе даты рождения. */
export const MIN_AGE_BIRTH = 1;

const DAYS_IN_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function isLeap(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year: number, month: number): number {
  if (month === 2 && isLeap(year)) return 29;
  return DAYS_IN_MONTH[month - 1] ?? 0;
}

/** Возраст на текущую дату с учётом месяца и дня рождения. */
export function ageFromBirthDate(birth: Date, today: Date = new Date()): number {
  let age = today.getFullYear() - birth.getFullYear();
  const beforeBirthday =
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  if (beforeBirthday) age -= 1;
  return age;
}

/** ISO YYYY-MM-DD → «ДД.ММ.ГГГГ». Для неполной строки возвращает исходную дату. */
export function formatBirthDisplay(iso: string | null | undefined): string {
  if (!iso) return '';
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return iso;
  return `${match[3]}.${match[2]}.${match[1]}`;
}

/**
 * Маска ввода даты рождения: пользователь набирает только цифры,
 * точки проставляются автоматически (15052010 → 15.05.2010).
 */
export function maskBirthDigits(digits: string): string {
  const clean = digits.replace(/\D/g, '').slice(0, 8);
  const day = clean.slice(0, 2);
  const month = clean.slice(2, 4);
  const year = clean.slice(4, 8);
  return [day, month, year].filter(Boolean).join('.');
}

export type BirthDateResult =
  | { ok: true; iso: string; age: number }
  | { ok: false; reason: 'incomplete' | 'invalid' | 'range' };

/**
 * Разбирает ДД.ММ.ГГГГ, проверяет календарную корректность (нет 31 февраля)
 * и возраст от 1 до 80 лет включительно.
 */
export function parseBirthDate(text: string, today: Date = new Date()): BirthDateResult {
  const digits = text.replace(/\D/g, '');
  if (digits.length < 8) return { ok: false, reason: 'incomplete' };

  const day = Number(digits.slice(0, 2));
  const month = Number(digits.slice(2, 4));
  const year = Number(digits.slice(4, 8));

  if (month < 1 || month > 12) return { ok: false, reason: 'invalid' };
  if (day < 1 || day > daysInMonth(year, month)) return { ok: false, reason: 'invalid' };

  const birth = new Date(year, month - 1, day);
  if (birth > today) return { ok: false, reason: 'invalid' };

  const age = ageFromBirthDate(birth, today);
  if (age < MIN_AGE_BIRTH || age > MAX_AGE) return { ok: false, reason: 'range' };

  const iso = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return { ok: true, iso, age };
}

/** Текущий возраст по сохранённой дате рождения (null — дата неизвестна). */
export function currentAge(birthDate: string | null | undefined, today: Date = new Date()): number | null {
  if (!birthDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birthDate);
  if (!match) return null;
  const birth = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  if (Number.isNaN(birth.getTime())) return null;
  return ageFromBirthDate(birth, today);
}
