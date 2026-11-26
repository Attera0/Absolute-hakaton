import { CATEGORY_TEXT } from '@/src/data/categories';
import type { Category, Locale } from '@/src/types';

/** Русская и английская локали формата денег и дат. */
export function moneyLocale(locale: Locale): string {
  return locale === 'en' ? 'en-US' : 'ru-RU';
}

export function formatMoney(amount: number, locale: Locale = 'ru'): string {
  const abs = Math.round(Math.abs(amount));
  const formatted = new Intl.NumberFormat(moneyLocale(locale)).format(abs);
  const sign = amount < 0 ? (locale === 'en' ? '-' : '−') : '';
  return `${sign}${formatted} ₽`;
}

export function formatDate(iso: string, locale: Locale = 'ru'): string {
  const [year, month, day] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(moneyLocale(locale), {
    day: 'numeric',
    month: 'short',
  }).format(new Date(year, month - 1, day));
}

export function categoryLabel(category: Category, locale: Locale): string {
  return CATEGORY_TEXT[category][locale] ?? category;
}
