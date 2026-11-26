/**
 * Генерация PNG-иконок приложения «Творецкий» в концепции
 * «Золотой маяк-кристалл»: объёмный маяк с гранями, сияющей вершиной-ромбом
 * и двумя мягкими золотистыми дугами-лучами. Без букв, цифр и лиц.
 *
 * Запуск: node scripts/generate-beacon.mjs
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
    size * 0.44,
    size * 0.34,
    size * 0.02,
    size * 0.5,
    size * 0.52,
    size * 0.78,
  );
  g.addColorStop(0, '#27272A');
  g.addColorStop(1, '#121214');
  return g;
}

/** Вертикальный градиент золота маяка. */
function goldGradient(ctx, from, to) {
  const g = ctx.createLinearGradient(0, from, 0, to);
  g.addColorStop(0, '#FFF078');
  g.addColorStop(0.48, '#FFDD2D');
  g.addColorStop(1, '#F59E0B');
  return g;
}

/**
 * Маяк-кристалл в координатах 100×100.
 * Центр по X = 50; вершина-ромб сверху, тело-башня, основание-плита.
 * Режимы: gold (градиент + грани), mono (белый силуэт), flat (одноцветный для монохрома).
 */
function paintBeacon(ctx, size, opts) {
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

  const solid = mono ? '#FFFFFF' : null;

  // ── Лучи: две мягкие дуги, расходящиеся вверх от вершины ──
  const apexY = 22;
  ctx.save();
  ctx.lineCap = 'round';
  if (!mono) {
    ctx.shadowColor = 'rgba(255, 221, 45, 0.55)';
    ctx.shadowBlur = 9;
  }
  const arcs = [
    { dx: -8, r: 21, start: Math.PI * 1.12, end: Math.PI * 1.62, w: 2.6, a: 0.85 },
    { dx: 8, r: 21, start: Math.PI * 1.38, end: Math.PI * 1.88, w: 2.6, a: 0.85 },
    { dx: -15, r: 29, start: Math.PI * 1.18, end: Math.PI * 1.52, w: 1.4, a: 0.45 },
    { dx: 15, r: 29, start: Math.PI * 1.48, end: Math.PI * 1.82, w: 1.4, a: 0.45 },
  ];
  for (const arc of arcs) {
    ctx.save();
    ctx.globalAlpha = mono ? 1 : arc.a;
    ctx.strokeStyle = mono ? '#FFFFFF' : '#FFE777';
    ctx.lineWidth = arc.w;
    ctx.beginPath();
    ctx.arc(50 + arc.dx, apexY, arc.r, arc.start, arc.end);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // ── Свечение вокруг вершины ──
  if (!mono) {
    const glow = ctx.createRadialGradient(50, apexY + 8, 1, 50, apexY + 8, 26);
    glow.addColorStop(0, 'rgba(255, 249, 196, 0.65)');
    glow.addColorStop(0.45, 'rgba(255, 221, 45, 0.22)');
    glow.addColorStop(1, 'rgba(255, 221, 45, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(50, apexY + 8, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  // ── Вершина-ромб с фацетом ──
  const diamondTop = 15;
  const diamondMid = 30;
  const diamondBot = 45;
  ctx.save();
  if (!mono) {
    ctx.shadowColor = 'rgba(255, 240, 120, 0.75)';
    ctx.shadowBlur = 10;
  }
  ctx.beginPath();
  ctx.moveTo(50, diamondTop);
  ctx.lineTo(62, diamondMid);
  ctx.lineTo(50, diamondBot);
  ctx.lineTo(38, diamondMid);
  ctx.closePath();
  ctx.fillStyle = solid || goldGradient(ctx, diamondTop, diamondBot);
  ctx.fill();
  ctx.restore();

  if (!mono) {
    // Левая светлая грань и правая тёмная — объём.
    ctx.beginPath();
    ctx.moveTo(50, diamondTop);
    ctx.lineTo(38, diamondMid);
    ctx.lineTo(50, diamondBot);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(50, diamondTop);
    ctx.lineTo(62, diamondMid);
    ctx.lineTo(50, diamondBot);
    ctx.closePath();
    ctx.fillStyle = 'rgba(245, 158, 11, 0.42)';
    ctx.fill();
    // Блик на верхней кромке.
    ctx.beginPath();
    ctx.moveTo(50, diamondTop);
    ctx.lineTo(56, diamondMid);
    ctx.lineTo(50, diamondMid + 5);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fill();
  }

  // ── Тело маяка: сужающаяся кверху башня с фацетами ──
  const bodyTop = 45;
  const bodyBot = 84;

  if (!mono) {
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 4;
    ctx.beginPath();
    ctx.moveTo(36, bodyTop);
    ctx.lineTo(64, bodyTop);
    ctx.lineTo(70, bodyBot);
    ctx.lineTo(30, bodyBot);
    ctx.closePath();
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.moveTo(36, bodyTop);
  ctx.lineTo(64, bodyTop);
  ctx.lineTo(70, bodyBot);
  ctx.lineTo(30, bodyBot);
  ctx.closePath();
  ctx.fillStyle = solid || goldGradient(ctx, bodyTop, bodyBot);
  ctx.fill();

  if (!mono) {
    // Три грани: светлая левая, средняя, тёмная правая.
    ctx.beginPath();
    ctx.moveTo(36, bodyTop);
    ctx.lineTo(44, bodyTop);
    ctx.lineTo(40.5, bodyBot);
    ctx.lineTo(30, bodyBot);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(44, bodyTop);
    ctx.lineTo(56, bodyTop);
    ctx.lineTo(59, bodyBot);
    ctx.lineTo(40.5, bodyBot);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(56, bodyTop);
    ctx.lineTo(64, bodyTop);
    ctx.lineTo(70, bodyBot);
    ctx.lineTo(59, bodyBot);
    ctx.closePath();
    ctx.fillStyle = 'rgba(180, 83, 9, 0.4)';
    ctx.fill();

    // Световое окно-ромб в центре башни.
    ctx.save();
    ctx.globalAlpha = 0.92;
    const wg = ctx.createLinearGradient(0, 52, 0, 68);
    wg.addColorStop(0, '#FFFDF0');
    wg.addColorStop(1, '#FFE777');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(50, 52);
    ctx.lineTo(56, 60);
    ctx.lineTo(50, 68);
    ctx.lineTo(44, 60);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ── Основание-плита ──
  const baseTop = 84;
  const baseBot = 92;
  ctx.beginPath();
  ctx.moveTo(25, baseTop + 1.5);
  ctx.lineTo(75, baseTop + 1.5);
  ctx.lineTo(70, baseBot);
  ctx.lineTo(30, baseBot);
  ctx.closePath();
  ctx.fillStyle = solid || goldGradient(ctx, baseTop, baseBot);
  ctx.fill();
  if (!mono) {
    ctx.beginPath();
    ctx.moveTo(25, baseTop + 1.5);
    ctx.lineTo(75, baseTop + 1.5);
    ctx.lineTo(73, baseTop + 4);
    ctx.lineTo(27, baseTop + 4);
    ctx.closePath();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.fill();
  }

  ctx.restore();
}

function savePng(name, size, opts) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  paintBeacon(ctx, size, opts);
  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log('wrote', name, `${size}x${size}`, buf.length, 'bytes');
}

// iOS / общий icon.png: фон на весь холст + маяк.
savePng('icon.png', 1024, { fullBleed: true, fit: 0.74 });
// Android адаптивный фон: только градиент.
savePng('android-icon-background.png', 1024, { fullBleed: true, fit: 0 });
// Android передний план: маяк на прозрачном в безопасной зоне 66%.
savePng('android-icon-foreground.png', 1024, { fullBleed: false, fit: 0.55 });
// Android монохром: белый силуэт на прозрачном в безопасной зоне 66%.
savePng('android-icon-monochrome.png', 1024, { fullBleed: false, fit: 0.55, mono: true });
// Splash: маяк на прозрачном.
savePng('splash-icon.png', 1024, { fullBleed: false, fit: 0.52 });
// Favicon: с фоном.
savePng('favicon.png', 48, { fullBleed: true, fit: 0.74 });

console.log('done');
