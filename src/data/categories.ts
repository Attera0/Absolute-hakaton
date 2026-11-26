import type { Category } from '@/src/types';

export const CATEGORY_TEXT: Record<Category, { ru: string; en: string }> = {
  income: { ru: 'Доход', en: 'Income' },
  food: { ru: 'Продукты', en: 'Groceries' },
  cafe: { ru: 'Кафе и доставка', en: 'Cafés & delivery' },
  transport: { ru: 'Транспорт', en: 'Transport' },
  subscriptions: { ru: 'Подписки', en: 'Subscriptions' },
  fun: { ru: 'Развлечения', en: 'Fun' },
  shopping: { ru: 'Покупки', en: 'Shopping' },
  transfers: { ru: 'Переводы', en: 'Transfers' },
  education: { ru: 'Учёба', en: 'Education' },
  housing: { ru: 'Жильё', en: 'Housing' },
  other: { ru: 'Другое', en: 'Other' },
};

export const CATEGORY_LABELS = Object.fromEntries(
  Object.entries(CATEGORY_TEXT).map(([category, text]) => [category, text.ru])
) as Record<Category, string>;
