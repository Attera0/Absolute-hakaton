import type { Locale, Profile } from '@/src/types';

export function profileText(profile: Profile, locale: Locale) {
  return {
    name: locale === 'en' ? profile.nameEn : profile.name,
    tagline: locale === 'en' ? profile.taglineEn : profile.tagline,
    story: locale === 'en' ? profile.storyEn : profile.story,
    operationTitle: operationTitleFor(locale),
  };
}

export function operationTitleFor(locale: Locale) {
  return (operation: { title: string; titleEn?: string }) =>
    locale === 'en' ? (operation.titleEn ?? operation.title) : operation.title;
}

/** Русские формы множественного числа для «недель», «операций» и т. п. */
export function pluralRu(count: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(count) % 10;
  const mod100 = Math.abs(count) % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

export function weeksWord(count: number, locale: Locale): string {
  return locale === 'en' ? pluralEn(count, 'week', 'weeks') : pluralRu(count, 'неделя', 'недели', 'недель');
}

export function operationsWord(count: number, locale: Locale): string {
  return locale === 'en'
    ? pluralEn(count, 'operation', 'operations')
    : pluralRu(count, 'операция', 'операции', 'операций');
}

export function pluralEn(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}

export function formatDecimal(value: number, locale: Locale): string {
  return value.toFixed(1).replace('.', locale === 'en' ? '.' : ',');
}
