/**
 * Dev-утилита: контрасты палитр по WCAG 2.x. Запуск: `node scripts/check-contrast.mjs`.
 * Не импортируется приложением: самодостаточна (без алиасов и TS-трансформации).
 * ВАЖНО: значения продублированы из constants/theme.ts — редактируешь палитры,
 * обнови и здесь (scripts/check-contrast.mjs), иначе прогон проверит устаревшее.
 */

/** Относительная яркость sRGB-цвета (hex #RGB/#RRGGBB или rgba-белый поверх фона). */
function luminance(color: string): number {
  let rgb: number[];
  if (color.startsWith('rgba')) {
    // rgba(255,255,255,α) трактуем как белый с альфой α поверх чёрного:
    // для подписей на тёмном hero этого достаточно (эффект ≈ серый α*255).
    const m = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/);
    const alpha = m ? Number(m[4]) : 1;
    rgb = m ? [Number(m[1]) * alpha, Number(m[2]) * alpha, Number(m[3]) * alpha] : [0, 0, 0];
  } else {
    const clean = color.replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    rgb = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16));
  }
  const [r, g, b] = rgb.map((v) => {
    const channel = v / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Контраст двух цветов 1..21. */
export function contrastRatio(a: string, b: string): number {
  const [la, lb] = [luminance(a), luminance(b)];
  const ratio = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  return Math.round(ratio * 100) / 100;
}

// Значения из constants/theme.ts (themeId → поля). alpha-подписи считаем
// от белого/ink с alpha: rgba → «серый α*255» на чёрном фоне.
const themes: Record<string, { paper: string; ink: string; muted: string; heroFrom: string; heroInk: string; heroInkSoft: string }> = {
  light: { paper: '#FFFFFF', ink: '#111827', muted: '#6B7280', heroFrom: '#0B3B2E', heroInk: '#FFFFFF', heroInkSoft: 'rgba(255,255,255,0.72)' },
  dark: { paper: '#171A22', ink: '#F3F5F9', muted: '#A5ADBF', heroFrom: '#0F2A24', heroInk: '#F3F5F9', heroInkSoft: 'rgba(243,245,249,0.70)' },
  cyber: { paper: '#120C1F', ink: '#F2EAFF', muted: '#B49EDF', heroFrom: '#170B30', heroInk: '#F2EAFF', heroInkSoft: 'rgba(242,234,255,0.70)' },
  matcha: { paper: '#FFFCF3', ink: '#3B3A2E', muted: '#6E6852', heroFrom: '#2E3A1C', heroInk: '#FFFCF3', heroInkSoft: 'rgba(255,252,243,0.72)' },
  terminal: { paper: '#0B130D', ink: '#C7FFD0', muted: '#6FAE7C', heroFrom: '#04140A', heroInk: '#C7FFD0', heroInkSoft: 'rgba(199,255,208,0.72)' },
};

const fail = [];
const rows = [];
for (const [name, palette] of Object.entries(themes)) {
  const checks: [string, string, string, number][] = [
    ['ink/paper', palette.ink, palette.paper, 4.5],
    ['muted/paper', palette.muted, palette.paper, 4.5],
    ['heroInk/heroFrom', palette.heroInk, palette.heroFrom, 4.5],
    ['heroInkSoft/heroFrom', palette.heroInkSoft, palette.heroFrom, 3],
  ];
  for (const [label, fg, bg, min] of checks) {
    const ratio = contrastRatio(fg, bg);
    const ok = ratio >= min;
    if (!ok) fail.push(`${name}: ${label} ${ratio} < ${min}`);
    rows.push(`  ${name.padEnd(9)} ${label.padEnd(18)} ${String(ratio).padEnd(6)} ${ok ? 'ok' : 'FAIL'} (min ${min})`);
  }
}
console.log(rows.join('\n'));
console.log(fail.length === 0 ? '\nAll contrast checks passed.' : `\nFAILURES:\n${fail.join('\n')}`);
process.exitCode = fail.length === 0 ? 0 : 1;