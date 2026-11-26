/**
 * Генерация PNG-иконок приложения «Творецкий» из векторного дизайна
 * «Трамплин роста»: три ступени вверх + искра роста. Без букв и персонажей.
 *
 * Запуск: node scripts/generate-trampoline.mjs
 * Требуется dev-зависимость canvas (установлена в этом репозитории).
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { createCanvas } = require('canvas');
const outDir = path.join(root, 'assets', 'images');

/** Глубокий графитовый радиальный фон #27272A → #121214. */
function bgGradient(ctx, size) {
  const g = ctx.createRadialGradient(
    size * 0.45,
    size * 0.35,
    size * 0.05,
    size * 0.5,
    size * 0.5,
    size * 0.75,
  );
  g.addColorStop(0, '#27272A');
  g.addColorStop(1, '#121214');
  return g;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Рисует «трамплин роста» в координатах 100×100.
 * mono — одноцветная версия для android-icon-monochrome (чёрное на прозрачном).
 * fit — масштаб вписывания (адаптивная иконка Android видит ~66% холста).
 * fullBleed — предварительно залить весь холст графитовым градиентом.
 */
function paintTrampoline(ctx, size, opts) {
  const mono = opts.mono || false;
  const fit = opts.fit == null ? 1 : opts.fit;
  const fullBleed = opts.fullBleed || false;
  ctx.save();
  if (fullBleed) {
    ctx.fillStyle = bgGradient(ctx, size);
    ctx.fillRect(0, 0, size, size);
  }
  const inner = 100;
  const scale = (size / inner) * fit;
  const offset = (size - inner * scale) / 2;
  ctx.translate(offset, offset);
  ctx.scale(scale, scale);

  // Три ступени роста: высоты 24 / 40 / 58.
  const baseY = 92;
  const bars = [
    { x: 22, h: 24, w: 14 },
    { x: 43, h: 40, w: 14 },
    { x: 64, h: 58, w: 14 },
  ];
  for (const b of bars) {
    const y = baseY - b.h;
    const r = 4;
    if (!mono) {
      // Мягкая тень под столбиком.
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 12;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = '#000';
      roundRect(ctx, b.x, y, b.w, b.h, r);
      ctx.fill();
      ctx.restore();
    }
    let fill;
    if (mono) {
      fill = '#000000';
    } else {
      const g = ctx.createLinearGradient(0, y, 0, baseY);
      g.addColorStop(0, '#FFF078');
      g.addColorStop(0.5, '#FFDD2D');
      g.addColorStop(1, '#F59E0B');
      fill = g;
    }
    ctx.fillStyle = fill;
    roundRect(ctx, b.x, y, b.w, b.h, r);
    ctx.fill();
    if (!mono) {
      // Верхний световой блик.
      ctx.save();
      ctx.globalAlpha = 0.45;
      const hg = ctx.createLinearGradient(0, y, 0, y + b.h * 0.35);
      hg.addColorStop(0, 'rgba(255,255,255,0.9)');
      hg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hg;
      roundRect(ctx, b.x + 1.5, y + 1.5, b.w - 3, b.h * 0.32, r - 1);
      ctx.fill();
      ctx.restore();
    }
  }

  // Четырёхлучевая искра роста над самым высоким столбиком.
  const cx = 71;
  const cy = 26;
  const len = 13;
  ctx.save();
  ctx.translate(cx, cy);
  if (!mono) {
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, len);
    glow.addColorStop(0, 'rgba(255,255,255,0.95)');
    glow.addColorStop(0.3, '#FFF078');
    glow.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = glow;
  } else {
    ctx.fillStyle = '#000000';
  }
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 2) * i);
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(2.2, 0);
    ctx.lineTo(0, len * 0.35);
    ctx.lineTo(-2.2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  if (!mono) {
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  }
  ctx.restore();

  ctx.restore();
}

function savePng(name, size, opts) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  paintTrampoline(ctx, size, opts);
  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log('wrote', name, size, buf.length, 'bytes');
}

// iOS / общий icon.png: фон на весь холст + символ.
savePng('icon.png', 1024, { fullBleed: true, fit: 0.78 });
// Android адаптивный фон: только градиент.
savePng('android-icon-background.png', 1024, { fullBleed: true, fit: 0 });
// Android адаптивный передний план: символ в безопасной зоне 66%.
savePng('android-icon-foreground.png', 1024, { fullBleed: false, fit: 0.66 });
// Android монохром: символ одним цветом в безопасной зоне.
savePng('android-icon-monochrome.png', 1024, { fullBleed: false, fit: 0.66, mono: true });
// Splash: символ на прозрачном (фон задаёт app.json #F4F1EA).
savePng('splash-icon.png', 1024, { fullBleed: false, fit: 0.6 });
// Favicon: маленькая версия с фоном.
savePng('favicon.png', 48, { fullBleed: true, fit: 0.78 });

console.log('done');
