import { useMemo, type ReactNode } from 'react';
import { Text, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import {
  paletteFor,
  ACCESSIBLE_BORDER_WIDTH,
  ACCESSIBLE_SCALE,
  type Palette,
} from '@/constants/theme';
import { useSettings } from '@/src/providers/SettingsProvider';

/**
 * Тема, режим для дальтоников и режим для слабовидящих превращаются в
 * палитру и флаги здесь, компоненты и экраны стилизуются функциями от них.
 */
export type ThemeContextValue = {
  palette: Palette;
  isDark: boolean;
  /** Включён режим для слабовидящих. */
  large: boolean;
};

export function useTheme(): ThemeContextValue {
  const { settings } = useSettings();
  return useMemo(() => {
    const palette = paletteFor(settings.theme, settings.colorMode);
    return { palette, isDark: palette.statusBar === 'light', large: settings.visuallyImpaired };
  }, [settings.theme, settings.colorMode, settings.visuallyImpaired]);
}

/**
 * Множитель текста для Text/TextInput вне React-дерева. Компоненты RN читают
 * `defaultProps` у вызывающей компоненты и наследуют только эти два ключа —
 * поэтому здесь нет провайдеров и обёрток, все экраны получают множитель.
 */
const textMultiplier = { value: 1 };
const textComponent = Text as unknown as { defaultProps?: { maxFontSizeMultiplier?: number } };
const inputComponent = TextInput as unknown as {
  defaultProps?: { allowFontScaling?: boolean; maxFontSizeMultiplier?: number };
};
Object.defineProperty(textComponent, 'defaultProps', {
  configurable: true,
  get: () => ({ maxFontSizeMultiplier: textMultiplier.value }),
  set: () => {},
});
Object.defineProperty(inputComponent, 'defaultProps', {
  configurable: true,
  get: () => ({ allowFontScaling: true, maxFontSizeMultiplier: textMultiplier.value }),
  set: () => {},
});

/**
 * Пересчитывает стили для режима для слабовидящих. Стили держим в
 * StyleSheet.create (lookup-таблицы), поэтому разворачиваем стили на лету и
 * кэшируем результат до смены набора.
 *
 * • fontSize — ×1.25, lineHeight растёт тем же коэффициентом. Мельче 10px
 *   (подписи табов, микро-метки) остаётся как есть: иначе не влезет.
 * • Отступы (padding/margin/gap) и высоты кнопок — ×1.25.
 * • Тонкие рамки (1 и hairline) — 2px; декоративные линии не трогаем.
 */
export function scaleStyles<S extends object>(styles: S, large: boolean): S {
  return large ? (memoScale(styles) as S) : styles;
}

const scaledCache = new WeakMap<object, object>();

function memoScale(styles: object): object {
  const cached = scaledCache.get(styles);
  if (cached) return cached;
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(styles)) {
    const bag = (styles as Record<string, Record<string, unknown>>)[key];
    if (!bag || isLookupTable(bag)) {
      out[key] = bag;
      continue;
    }
    const next = { ...bag };
    const fontSize = typeof bag.fontSize === 'number' ? bag.fontSize : undefined;
    for (const prop of Object.keys(next)) {
      const value = next[prop];
      if (typeof value !== 'number') continue;
      if (prop === 'fontSize') {
        if (fontSize !== undefined && fontSize >= 10) next.fontSize = Math.round(value * ACCESSIBLE_SCALE);
      } else if (prop === 'lineHeight') {
        next.lineHeight = Math.round(value * (fontScaleOf(fontSize) ?? ACCESSIBLE_SCALE));
      } else if (SPACING_PROPS.has(prop)) {
        if (value >= 4) next[prop] = Math.round(value * ACCESSIBLE_SCALE);
      } else if (BORDER_PROPS.has(prop) && value > 0 && value < ACCESSIBLE_BORDER_WIDTH) {
        next[prop] = ACCESSIBLE_BORDER_WIDTH;
      } else if ((prop === 'minHeight' || prop === 'height') && value >= 24) {
        next[prop] = Math.round(value * ACCESSIBLE_SCALE);
      }
    }
    out[key] = next;
  }
  scaledCache.set(styles, out);
  return out;
}

/** Мелкий текст не растёт — его lineHeight тоже остаётся прежним. */
function fontScaleOf(fontSize: number | undefined): number | undefined {
  if (fontSize === undefined) return undefined;
  return fontSize >= 10 ? ACCESSIBLE_SCALE : 1;
}

const SPACING_PROPS = new Set([
  'margin',
  'marginTop',
  'marginBottom',
  'marginLeft',
  'marginRight',
  'marginHorizontal',
  'marginVertical',
  'padding',
  'paddingTop',
  'paddingBottom',
  'paddingLeft',
  'paddingRight',
  'paddingHorizontal',
  'paddingVertical',
  'gap',
  'rowGap',
  'columnGap',
]);

const BORDER_PROPS = new Set([
  'borderWidth',
  'borderTopWidth',
  'borderBottomWidth',
  'borderLeftWidth',
  'borderRightWidth',
]);

/** Ячейка StyleSheet.create: id-таблица, а не плоский объект стиля. */
function isLookupTable(bag: Record<string, unknown>): boolean {
  return typeof bag === 'number' || '$$css' in bag;
}

/**
 * Эффект-хак не нужен: это просто точка в дереве, которая перечитывает
 * настройку при каждой смене режима. Родитель (RootLayout) перерисуется,
 * вместе с ним — всё приложение, а инлайн-стили прочтут useTheme().large.
 */
export function AccessibilityScale() {
  const { settings } = useSettings();
  // eslint-disable-next-line react-hooks/immutability -- модульный множитель читается RN вне React-дерева, эффект дал бы кадр со старым масштабом
  textMultiplier.value = settings.visuallyImpaired ? ACCESSIBLE_SCALE : 1;
  return null;
}

/** Фон экрана без скролла — для корневой вёрстки. */
export function ThemedBackdrop({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  const { palette } = useTheme();
  return <View style={[{ flex: 1, backgroundColor: palette.bg }, style]}>{children}</View>;
}
