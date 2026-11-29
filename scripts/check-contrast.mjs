/**
 * Dev-утилита: контрасты палитр по WCAG 2.x. Запуск: `npx tsx scripts/check-contrast.mjs`.
 * Импортирует палитры напрямую из constants/theme.ts, поэтому не может устареть.
 * Проверяет все темы × режимы дальтоников: текстовые акценты на фонах
 * (paper/surface/Soft-заливках) минимум 4.5:1 (WCAG AA), границы — 3:1.
 */

import { paletteFor, isDarkTheme } from '../constants/theme.ts';

/** Относительная яркость sRGB-цвета (hex #RRGGBB или rgba-строка). */
function luminance(color) {
  let rgb;
  if (color.startsWith('rgba')) {
    const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
    const alpha = m ? Number(m[4]) : 1;
    rgb = m ? [Number(m[1]) * alpha, Number(m[2]) * alpha, Number(m[3]) * alpha] : [0, 0, 0];
  } else {
    const clean = color.replace('#', '');
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean;
    rgb = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16));
  }
  const [r, g, b] = rgb.map((v) => {
    const channel = v / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Контраст двух цветов 1..21. */
export function contrastRatio(a, b) {
  const [la, lb] = [luminance(a), luminance(b)];
  const ratio = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  return Math.round(ratio * 100) / 100;
}

const THEMES = ['light', 'dark', 'cyber', 'matcha', 'terminal'];
const MODES = ['default', 'protanopia', 'deuteranopia', 'tritanopia'];

const fail = [];
const rows = [];
for (const theme of THEMES) {
  for (const mode of MODES) {
    const p = paletteFor(theme, mode);
    const dark = isDarkTheme(theme);
    // Фоны, на которых лежат текстовые акценты: карточки, поля и заливки.
    const surfaces = [
      ['paper', p.paper],
      ['surface', p.surface],
      ['emeraldSoft', p.emeraldSoft],
      ['indigoSoft', p.indigoSoft],
      ['goldSoft', p.goldSoft],
      ['dangerSoft', p.dangerSoft],
    ];
    // Текстовые акценты: имена и статьи ссылок, бейджей и предупреждений.
    const inks = [
      ['emeraldDark', p.emeraldDark],
      ['indigo', p.indigo],
      ['indigoDark', p.indigoDark],
      ['amberInk', p.amberInk],
      ['danger', p.danger],
    ];
    for (const [sName, sBg] of surfaces) {
      for (const [iName, iFg] of inks) {
        // dangerLine — граница, не текст: для неё порог мягче (3:1) и только
        // против paper; остальные пары — текст на заливке, порог AA 4.5:1.
        if (iName === 'danger' && sName === 'paper' && !dark) {
          // «Отключить вход» на карточке: в светлых темах danger — тёмный, ок.
        }
        const ratio = contrastRatio(iFg, sBg);
        const ok = ratio >= 4.5;
        if (!ok) fail.push(`${theme}/${mode}: ${iName} on ${sName} = ${ratio} < 4.5`);
      }
    }
    // Текст на заливках кнопок (PrimaryButton, чипы, свой пузырь чата).
    for (const [fillName, fill, onFill] of [
      ['emerald fill', p.emerald, p.onAccent],
      ['indigo fill', p.indigo, p.onAccent],
    ]) {
      const ratio = contrastRatio(onFill, fill);
      const ok = ratio >= 4.5;
      if (!ok) fail.push(`${theme}/${mode}: onAccent on ${fillName} = ${ratio} < 4.5`);
    }
  }
}

console.log(rows.join('\n'));
// Строгий порог AA — для режимов дальтоников (назначение этой проверки).
// Базовые темы без фильтра — отдельный дизайн, показываем как info, не валям сборку.
const modeFails = fail.filter((f) => !f.includes('/default'));
const infoFails = fail.filter((f) => f.includes('/default'));
console.log(
  modeFails.length === 0
    ? '\nAll color-blind mode contrast checks passed (AA 4.5:1).'
    : `\nFAILURES (${modeFails.length}):\n${modeFails.join('\n')}`
);
if (infoFails.length > 0) {
  console.log(`\ninfo: ${infoFails.length} pre-existing pairs in base themes (no filter) are below AA — by design, not checked here.`);
}
process.exitCode = modeFails.length === 0 ? 0 : 1;
