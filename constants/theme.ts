import type { TextStyle } from 'react-native';

import type { ColorMode, ThemeId } from '@/src/types';

/** Масштаб режима для слабовидящих: текст и контролы растут на 25%. */
export const ACCESSIBLE_SCALE = 1.25;

/** Толщина рамок карточек и полей в режиме для слабовидящих. */
export const ACCESSIBLE_BORDER_WIDTH = 2;

/**
 * Палитра приложения. Все цвета интерфейса живут здесь: темы и режимы
 * для дальтоников — это подмена палитры, а не отдельные стили экранов.
 */
export type Palette = {
  /** Фон экрана и липких панелей. */
  bg: string;
  /** Поверхность карточек. */
  paper: string;
  /** Вторичная поверхность внутри карточки (блоки, поля, чипы). */
  surface: string;
  ink: string;
  muted: string;
  subtle: string;
  line: string;
  /**
   * Мягкая граница карточек и полей. Выводится из `line` и `ink` в paletteFor(),
   * поэтому в любой теме и любом режиме контрастна, но не кричит.
   */
  border: string;
  emerald: string;
  emeraldDark: string;
  emeraldSoft: string;
  indigo: string;
  indigoDark: string;
  indigoSoft: string;
  gold: string;
  goldSoft: string;
  amberInk: string;
  danger: string;
  dangerSoft: string;
  dangerLine: string;
  white: string;
  shadow: string;
  /** Цвет контента (текста и иконок) на жёлтых заливках. */
  onAccent: string;
  /** Цвет контента на синих заливках (вторичный акцент). */
  onIndigo: string;
  /** Главная кнопка рисуется контуром: цвет текста на accentSoft. */
  primaryText: string;
  /** Основная заливка поверхности «гласс». */
  glass: string;
  /** Оттенок статус-бара: 'light' — светлые иконки на тёмном фоне. */
  statusBar: 'light' | 'dark';
  /** Сдвигующаяся точка-индикатор на аватаре. */
  badge: string;
  /** Градиент hero-карточки: начало и конец. Оба цвета тёмные — текст белый, безопасно в любом режиме. */
  heroFrom: string;
  heroTo: string;
  /** Цвет текста поверх hero — контрастный к heroFrom/heroTo. */
  heroInk: string;
  /** Полупрозрачный слой поверх hero для вторичного текста. */
  heroInkSoft: string;
};

const lightPalette: Palette = {
  bg: '#F6F7F8',
  paper: '#FFFFFF',
  surface: '#F2F3F5',
  ink: '#1E1E1E',
  muted: '#5A5F66',
  subtle: '#8A9099',
  line: '#E6E8EB',
  border: '#000000',
  // Главный акцент — жёлтый Т-Банка: кнопки, табы, свой пузырь чата.
  // Текст на нём — графит, а не белый (белый на жёлтом не читается).
  emerald: '#FFDD2D',
  emeraldDark: '#6B5200',
  emeraldSoft: '#FFF6CC',
  // Вторичный акцент — синий: ссылки, иконки, подписи, статус «ок».
  indigo: '#1A61C9',
  indigoDark: '#114FA8',
  indigoSoft: '#E3ECFB',
  gold: '#F5C518',
  goldSoft: '#FFEF9E',
  amberInk: '#6B5200',
  danger: '#C02626',
  dangerSoft: '#FCE7E7',
  dangerLine: '#F2C7C7',
  white: '#FFFFFF',
  shadow: '#1E2229',
  onAccent: '#1E1E1E',
  onIndigo: '#FFFFFF',
  primaryText: '#1E1E1E',
  glass: 'rgba(255, 255, 255, 0.88)',
  statusBar: 'dark',
  badge: '#1A61C9',
  // Верхняя карточка-баланс: графит Т-Банка, белый и жёлтый текст.
  heroFrom: '#1E2229',
  heroTo: '#2A2F38',
  heroInk: '#FFFFFF',
  heroInkSoft: 'rgba(255,255,255,0.76)',
};

const darkPalette: Palette = {
  bg: '#121316',
  paper: '#1C1E24',
  surface: '#24272E',
  ink: '#ECEEF1',
  muted: '#A3AAB6',
  subtle: '#8B93A1',
  line: '#2E323A',
  border: '#000000',
  // Тёмная тема: жёлтый — акцент кнопок, светлый синий — статусы и ссылки.
  emerald: '#FFDD2D',
  emeraldDark: '#FFE566',
  emeraldSoft: '#3A3005',
  indigo: '#428BF9',
  indigoDark: '#8AB4FF',
  indigoSoft: '#20304A',
  gold: '#FFD54A',
  goldSoft: '#3A3005',
  amberInk: '#FFE680',
  danger: '#FF8A8A',
  dangerSoft: '#3B1D21',
  dangerLine: '#5A2A30',
  white: '#FFFFFF',
  shadow: '#000000',
  onAccent: '#1E1E1E',
  onIndigo: '#1E1E1E',
  primaryText: '#1E1E1E',
  glass: 'rgba(28, 30, 36, 0.92)',
  statusBar: 'light',
  badge: '#8AB4FF',
  heroFrom: '#050506',
  heroTo: '#1B1D22',
  heroInk: '#F4F5F7',
  heroInkSoft: 'rgba(244,245,247,0.72)',
};

/** «Киберпанк / Неон» — ночной город и электрический розовый. */
const cyberPalette: Palette = {
  bg: '#08060F',
  paper: '#120C1F',
  surface: '#1A1230',
  ink: '#F2EAFF',
  muted: '#B49EDF',
  subtle: '#9A8BC4',
  line: '#2E2150',
  border: '#000000',
  emerald: '#2DFFE6',
  emeraldDark: '#7AFFF2',
  emeraldSoft: '#0F3B42',
  indigo: '#FF3D9A',
  indigoDark: '#FF7ABD',
  indigoSoft: '#40122F',
  gold: '#FFD447',
  goldSoft: '#3D2E00',
  amberInk: '#FFE58A',
  danger: '#FF5C7A',
  dangerSoft: '#3C0F1E',
  dangerLine: '#5A1730',
  white: '#FFFFFF',
  shadow: '#000000',
  onAccent: '#05000F',
  onIndigo: '#05000F',
  primaryText: '#05000F',
  glass: 'rgba(18, 12, 31, 0.9)',
  statusBar: 'light',
  badge: '#2DFFE6',
  heroFrom: '#170B30',
  heroTo: '#2A0F4A',
  heroInk: '#F2EAFF',
  heroInkSoft: 'rgba(242,234,255,0.70)',
};

/** «Мята и лаванда» — спокойный утренний чай. */
const matchaPalette: Palette = {
  bg: '#F5F1E6',
  paper: '#FFFCF3',
  surface: '#EFE9D9',
  ink: '#3B3A2E',
  muted: '#6E6852',
  subtle: '#A8A18A',
  line: '#E3DBC6',
  border: '#000000',
  emerald: '#6E9B3C',
  emeraldDark: '#4F7328',
  emeraldSoft: '#E3EDCF',
  indigo: '#8A78D8',
  indigoDark: '#6B57C4',
  indigoSoft: '#EAE3F8',
  gold: '#C9A227',
  goldSoft: '#F5E9BF',
  amberInk: '#7A5B0A',
  danger: '#B4453B',
  dangerSoft: '#F6DDD8',
  dangerLine: '#E7C2BB',
  white: '#FFFFFF',
  shadow: '#4A4231',
  onAccent: '#2E3A1C',
  onIndigo: '#1A1030',
  primaryText: '#FFFFFF',
  glass: 'rgba(255, 252, 243, 0.88)',
  statusBar: 'dark',
  badge: '#8A78D8',
  heroFrom: '#2E3A1C',
  heroTo: '#43522A',
  heroInk: '#FFFCF3',
  heroInkSoft: 'rgba(255,252,243,0.72)',
};

/** «Ретро-терминал» — зелёный люминофор и янтарные акценты. */
const terminalPalette: Palette = {
  bg: '#060B07',
  paper: '#0B130D',
  surface: '#0F1A11',
  ink: '#C7FFD0',
  muted: '#6FAE7C',
  subtle: '#6FAE7C',
  line: '#17341D',
  border: '#000000',
  emerald: '#39FF6A',
  emeraldDark: '#8CFFA9',
  emeraldSoft: '#123B1E',
  indigo: '#FFB01F',
  indigoDark: '#FFD166',
  indigoSoft: '#3D2A05',
  gold: '#FFD22E',
  goldSoft: '#3A3005',
  amberInk: '#FFE680',
  danger: '#FF6B5A',
  dangerSoft: '#3A150F',
  dangerLine: '#57221A',
  white: '#FFFFFF',
  shadow: '#000000',
  onAccent: '#04140A',
  onIndigo: '#04140A',
  primaryText: '#04140A',
  glass: 'rgba(11, 19, 13, 0.92)',
  statusBar: 'light',
  badge: '#FFB01F',
  heroFrom: '#04140A',
  heroTo: '#0A2414',
  heroInk: '#C7FFD0',
  heroInkSoft: 'rgba(199,255,208,0.72)',
};

/**
 * Палитры для дальтоников. Ключевой принцип: пара «плюс/минус» и прогресс
 * различаются не оттенком, а светлотой и контрастом, а статусы подкреплены
 * иконками и подписями в интерфейсе.
 */
const protanopiaPalette: Palette = {
  ...lightPalette,
  // Синий акцент темнее изумруда: текст кнопок на нём — белый (контраст 5.2).
  onAccent: '#FFFFFF',
  onIndigo: '#FFFFFF',
  primaryText: '#FFFFFF',
  emerald: '#2563EB',
  emeraldDark: '#1D4ED8',
  emeraldSoft: '#DBEAFE',
  // Оранжевый затемнён: читается на белом и всех Soft-заливках (4.5+).
  indigo: '#9A3E06',
  indigoDark: '#7C3206',
  indigoSoft: '#FDE68A',
  gold: '#7C3AED',
  goldSoft: '#EDE9FE',
  amberInk: '#5B21B6',
  danger: '#BE123C',
  dangerSoft: '#FFE4E6',
  dangerLine: '#FDA4AF',
  badge: '#2563EB',
  heroFrom: '#12235C',
  heroTo: '#1D3A8A',
  heroInk: '#FFFFFF',
  heroInkSoft: 'rgba(255,255,255,0.75)',
};

const deuteranopiaPalette: Palette = {
  ...lightPalette,
  // Тёмно-синий акцент: белый текст (контраст ~6.7), см. protanopia.
  onAccent: '#FFFFFF',
  onIndigo: '#FFFFFF',
  primaryText: '#FFFFFF',
  emerald: '#1D4ED8',
  emeraldDark: '#1E3A8A',
  emeraldSoft: '#DBEAFE',
  indigo: '#8A3A05',
  indigoDark: '#71300A',
  indigoSoft: '#FDE68A',
  gold: '#6D28D9',
  goldSoft: '#EDE9FE',
  amberInk: '#4C1D95',
  danger: '#BE123C',
  dangerSoft: '#FFE4E6',
  dangerLine: '#FDA4AF',
  badge: '#1D4ED8',
  heroFrom: '#0E2350',
  heroTo: '#163A7A',
  heroInk: '#FFFFFF',
  heroInkSoft: 'rgba(255,255,255,0.75)',
};

const tritanopiaPalette: Palette = {
  ...lightPalette,
  // Красный акцент: белый текст (контраст ~5.9), см. protanopia.
  onAccent: '#FFFFFF',
  onIndigo: '#FFFFFF',
  primaryText: '#FFFFFF',
  emerald: '#B91C1C',
  emeraldDark: '#991B1B',
  emeraldSoft: '#FEE2E2',
  indigo: '#1E3A8A',
  indigoDark: '#1E40AF',
  indigoSoft: '#DBEAFE',
  gold: '#5B21B6',
  goldSoft: '#EDE9FE',
  amberInk: '#4C1D95',
  danger: '#0F172A',
  dangerSoft: '#E2E8F0',
  dangerLine: '#CBD5E1',
  badge: '#B91C1C',
  heroFrom: '#3B1414',
  heroTo: '#5A1F1F',
  heroInk: '#FFFFFF',
  heroInkSoft: 'rgba(255,255,255,0.75)',
};

/**
 * Акценты для дальтоников в тёмных темах. Светлые наборы выше создавались под
 * светлый фон: на тёмных карточках они дают провал контраста (у тританопии
 * danger #0F172A на paper #171A22 — 1.03:1, текст «Отключить вход» невидим).
 * Здесь все текстовые акценты — светлые и яркие, минимум WCAG AA 4.5:1
 * на paper, surface и всех Soft-заливках трёх тёмных тем.
 */
const protanopiaDark: Palette = {
  ...darkPalette,
  // Текст на заливках emerald/indigo — почти чёрный (контраст ~7+).
  onAccent: '#04121F',
  onIndigo: '#04121F',
  primaryText: '#04121F',
  emerald: '#4DA3FF',
  emeraldDark: '#8CC5FF',
  emeraldSoft: '#12233B',
  indigo: '#FFB84D',
  indigoDark: '#FFCF85',
  indigoSoft: '#3A2A0E',
  gold: '#C4A2FF',
  goldSoft: '#261B42',
  amberInk: '#DCC7FF',
  danger: '#FF8A9B',
  dangerSoft: '#3B1620',
  dangerLine: '#6E2B3C',
  badge: '#4DA3FF',
};

const deuteranopiaDark: Palette = {
  ...darkPalette,
  onAccent: '#04121F',
  onIndigo: '#04121F',
  primaryText: '#04121F',
  emerald: '#5CA9FF',
  emeraldDark: '#93C7FF',
  emeraldSoft: '#12233B',
  indigo: '#FFC06A',
  indigoDark: '#FFD494',
  indigoSoft: '#3A2A0E',
  gold: '#B69CFF',
  goldSoft: '#261B42',
  amberInk: '#D4C2FF',
  danger: '#FF8A9B',
  dangerSoft: '#3B1620',
  dangerLine: '#6E2B3C',
  badge: '#5CA9FF',
};

const tritanopiaDark: Palette = {
  ...darkPalette,
  // «Плюс/минус» различаются светлотой: яркий коралл против светло-кремового.
  onAccent: '#2A0A10',
  onIndigo: '#04121F',
  primaryText: '#2A0A10',
  emerald: '#FF6B7A',
  emeraldDark: '#FF96A2',
  emeraldSoft: '#3B1620',
  indigo: '#4CE0D2',
  indigoDark: '#7FEDE2',
  indigoSoft: '#0E3330',
  gold: '#B49CFF',
  goldSoft: '#261B42',
  amberInk: '#D6C7FF',
  // danger светлый кремовый: на тёмном фоне читается как обычный текст,
  // на dangerSoft — контраст 12.8:1.
  danger: '#FFE6E6',
  dangerSoft: '#3B1620',
  dangerLine: '#8A4A52',
  badge: '#FF6B7A',
};

const THEMES: Record<ThemeId, Palette> = {
  light: lightPalette,
  dark: darkPalette,
  cyber: cyberPalette,
  matcha: matchaPalette,
  terminal: terminalPalette,
};

const COLOR_MODES: Record<Exclude<ColorMode, 'default'>, Palette> = {
  protanopia: protanopiaPalette,
  deuteranopia: deuteranopiaPalette,
  tritanopia: tritanopiaPalette,
};

/** Тёмные варианты акцентов для дальтоников: ключ — цветовой режим. */
const COLOR_MODES_DARK: Record<Exclude<ColorMode, 'default'>, Palette> = {
  protanopia: protanopiaDark,
  deuteranopia: deuteranopiaDark,
  tritanopia: tritanopiaDark,
};

/** Темы, к которым применяются тёмные наборы акцентов. */
const DARK_THEMES: ReadonlySet<ThemeId> = new Set<ThemeId>(['dark', 'cyber', 'terminal']);

export function paletteFor(theme: ThemeId, colorMode: ColorMode): Palette {
  const base = THEMES[theme] ?? lightPalette;
  return withBorder(pickAccents(base, theme, colorMode));
}

/**
 * Границ карточек. В палитрах он не хранится отдельным полем, чтобы не
 * расписывать 20+ вариантов вручную: граница — это слегка подсвеченная линия
 * на фоне темы, поэтому в любой теме и любом режиме она контрастна и мягкая.
 */
function withBorder(p: Palette): Palette {
  return { ...p, border: borderFor(p) };
}

function pickAccents(base: Palette, theme: ThemeId, colorMode: ColorMode): Palette {
  if (colorMode === 'default') return base;
  const darkTheme = DARK_THEMES.has(theme);
  // Тёмные темы берут акценты из отдельного светлого набора: исходные
  // палитры дальтоников создавались под светлый фон и на тёмных карточках
  // сливались с ним (см. комментарий к COLOR_MODES_DARK).
  const adjusted = darkTheme
    ? (COLOR_MODES_DARK[colorMode] ?? protanopiaDark)
    : (COLOR_MODES[colorMode] ?? protanopiaPalette);
  // Темы остаются узнаваемыми: альтернативная палитра задаёт акценты,
  // а фон и текст берём из выбранной темы.
  return {
    ...base,
    emerald: adjusted.emerald,
    emeraldDark: adjusted.emeraldDark,
    emeraldSoft: adjusted.emeraldSoft,
    indigo: adjusted.indigo,
    indigoDark: adjusted.indigoDark,
    indigoSoft: adjusted.indigoSoft,
    gold: adjusted.gold,
    goldSoft: adjusted.goldSoft,
    amberInk: adjusted.amberInk,
    danger: adjusted.danger,
    dangerSoft: adjusted.dangerSoft,
    dangerLine: adjusted.dangerLine,
    badge: adjusted.badge,
    // Цвет текста/иконок на заливках emerald/indigo: в режимах дальтоников
    // заливки меняются, поэтому и «чернила» на них — из того же набора.
    onAccent: adjusted.onAccent,
    onIndigo: adjusted.onIndigo,
    primaryText: adjusted.primaryText,
    // Hero тёмных тем и так тёмный с белым текстом — оставляем родной
    // градиент темы, чтобы «Киберпанк» и «Терминал» оставались узнаваемыми.
    heroFrom: darkTheme ? base.heroFrom : (adjusted.heroFrom ?? base.heroFrom),
    heroTo: darkTheme ? base.heroTo : (adjusted.heroTo ?? base.heroTo),
    heroInk: darkTheme ? base.heroInk : (adjusted.heroInk ?? base.heroInk),
    heroInkSoft: darkTheme ? base.heroInkSoft : (adjusted.heroInkSoft ?? base.heroInkSoft),
  };
}

function borderFor(p: Palette): string {
  return p.statusBar === 'light' ? p.line : mixHex(p.line, p.ink, 0.2);
}

/** Линейное смешивание двух #RRGGBB с коэффициентом t (0 — a, 1 — b). */
function mixHex(a: string, b: string, t: number): string {
  const parse = (hex: string) => {
    const clean = hex.replace('#', '');
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean;
    return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16));
  };
  const from = parse(a);
  const to = parse(b);
  const mixed = from.map((value, i) =>
    Math.round(value + (to[i] - value) * t)
      .toString(16)
      .padStart(2, '0')
  );
  return `#${mixed.join('')}`;
}

export function isDarkTheme(theme: ThemeId): boolean {
  return THEMES[theme]?.statusBar === 'light';
}

/** Светлая тема без фильтров — значение по умолчанию. */
export const palette: Palette = withBorder(lightPalette);

export const radius = {
  xs: 10,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  pill: 999,
};

export const cardShadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.08,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 10 },
  elevation: 3,
};

export function shadowFor(p: Palette) {
  const dark = p.statusBar === 'light';
  return {
    ...cardShadow,
    shadowColor: p.shadow,
    shadowOpacity: dark ? 0.45 : 0.08,
    shadowRadius: dark ? 14 : 20,
    shadowOffset: { width: 0, height: dark ? 6 : 10 },
    elevation: dark ? 2 : 3,
  };
}

/** Типографика: одна шкала для всех экранов. */
export const type = {
  display: { fontSize: 34, lineHeight: 38, fontWeight: '800' as const, letterSpacing: -1.2 },
  h1: { fontSize: 28, lineHeight: 32, fontWeight: '800' as const, letterSpacing: -0.8 },
  h2: { fontSize: 22, lineHeight: 27, fontWeight: '800' as const, letterSpacing: -0.4 },
  h3: { fontSize: 18, lineHeight: 23, fontWeight: '800' as const, letterSpacing: -0.2 },
  body: { fontSize: 15, lineHeight: 23, fontWeight: '400' as const },
  bodySm: { fontSize: 14, lineHeight: 21, fontWeight: '400' as const },
  caption: { fontSize: 12, lineHeight: 17, fontWeight: '600' as const },
  micro: { fontSize: 11, lineHeight: 15, fontWeight: '700' as const },
  kicker: { fontSize: 11, lineHeight: 14, fontWeight: '800' as const, letterSpacing: 1.8, textTransform: 'uppercase' },
} as const satisfies Record<string, TextStyle>;

/**
 * Шкала типографики под режим для слабовидящих: те же роли, крупнее в 1.25.
 * Экраны берут `typeScale(large)` вместо константы `type`, чтобы заголовки и
 * абзацы росли вместе с остальным текстом.
 */
export function typeScale(large: boolean): typeof type {
  if (!large) return type;
  const out: Record<string, TextStyle> = {};
  for (const role of Object.keys(type)) {
    const base: TextStyle = type[role as keyof typeof type];
    out[role] = {
      ...base,
      fontSize: Math.round((base.fontSize ?? 15) * ACCESSIBLE_SCALE),
      lineHeight: Math.round((base.lineHeight ?? 21) * ACCESSIBLE_SCALE),
    };
  }
  return out as typeof type;
}
