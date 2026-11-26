import { useMemo } from 'react';

import { translate, type TParams } from '@/src/i18n';
import { useSettings } from '@/src/providers/SettingsProvider';
import type { Locale } from '@/src/types';

export type TFunction = (key: string, params?: TParams) => string;

export type LocaleContextValue = {
  locale: Locale;
  t: TFunction;
};

/**
 * Перевод интерфейса. Смена языка мгновенно перерисовывает всё дерево:
 * подписка идёт на settings.locale из SettingsProvider.
 */
export function useT(): LocaleContextValue {
  const { settings } = useSettings();
  const locale = settings.locale;
  return useMemo(
    () => ({ locale, t: (key: string, params?: TParams) => translate(locale, key, params) }),
    [locale]
  );
}
