/**
 * Генерация PNG-иконок приложения «Творецкий»: золотая четырёхлучевая
 * звезда-компас с вогнутыми гранями, удлинённым нижним лучом и тонким
 * тёмным просветом по оси. Фон — глубокий угольный с тёплым свечением.
 * Строго без букв, цифр и персонажей.
 *
 * Запуск: node scripts/generate-compass.mjs
 * Требуется пакет canvas (уже есть в зависимостях проекта).
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { createCanvas } = require('canvas');
const outDir = path.join(root, 'assets', 'images');

/** Угольный фон #0D0D0F с едва заметным тёплым радиальным свечением #1A1710. */
function paintBackground(ctx, size) {
  ctx.fillStyle = '#0D0D0F';
  ctx.fillRect(0, 0, size, size);
  const glow = ctx.createRadialGradient(
    size * 0.5,
    size * 0.47,
    0,
    size * 0.5,
    size * 0.47,
    size * 0.58,
  );
  glow.addColorStop(0, 'rgba(26, 23, 16, 1)');
  glow.addColorStop(0.55, 'rgba(20, 18, 13, 0.75)');
  glow.addColorStop(1, 'rgba(13, 13, 15, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
}

/**
 * Трасса четырёхлучевой звезды: острые кончики лучей + вогнутые дуги между ними.
 * Координаты заданы в доле от полурадиуса, чтобы геометрия масштабировалась.
 */
function starPath(ctx, cx, cy, R) {
  const up = R * 1.0; // верхний луч
  const side = R * 0.92; // левый и правый лучи
  const down = R * 1.28; // нижний луч — чуть вытянутый, как стрелка компаса
  const waist = R * 0.155; // узость «талии» у центра — изящество и острота

  const p = (x, y) => [cx + x, cy + y];
  const top = p(0, -up);
  const right = p(side, 0);
  const bottom = p(0, down);
  const left = p(-side, 0);
  const mid = (a, b, k = 0.5) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

  ctx.beginPath();
  ctx.moveTo(top[0], top[1]);
  // верх → правый: контрольные точки поджаты к центру (вогнутая грань)
  ctx.quadraticCurveTo(cx + waist, cy - up * 0.42, right[0], right[1]);
  ctx.quadraticCurveTo(cx + side * 0.42, cy + waist, bottom[0], bottom[1]);
  ctx.quadraticCurveTo(cx - side * 0.42, cy + waist, left[0], left[1]);
  ctx.quadraticCurveTo(cx - waist, cy - up * 0.42, top[0], top[1]);
  ctx.closePath();

  return { top, right, bottom, left, mid, waist };
}

/** Просвет-штрих по вертикальной оси: лёгкое сужение от центра к кончикам. */
function slitPath(ctx, cx, cy, R, wideAt) {
  const w = R * 0.045;
  const hw = wideAt;
  ctx.beginPath();
  ctx.moveTo(cx - w, cy);
  ctx.quadraticCurveTo(cx, cy - hw * 0.6, cx + w, cy);
  ctx.quadraticCurveTo(cx, cy + hw * 0.55, cx - w, cy);
  ctx.closePath();
}

function goldGradient(ctx, fromY, toY) {
  const g = ctx.createLinearGradient(0, fromY, 0, toY);
  g.addColorStop(0, '#FFE866');
  g.addColorStop(0.5, '#FFDD2D');
  g.addColorStop(1, '#EAB308');
  return g;
}

/**
 * Рисует звезду. режимы:
 *  - gold: градиент + грани + просвет;
 *  - mono: чистый белый силуэт без просвета и свечения.
 */
function paintStar(ctx, cx, cy, R, mono) {
  const { top, right, bottom, left } = starPath(ctx, cx, cy, R);
  const slit = R * 0.052;

  if (mono) {
    starPath(ctx, cx, cy, R);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    return;
  }

  // Мягкое золотое сияние под знаком.
  ctx.save();
  const halo = ctx.createRadialGradient(cx, cy, R * 0.05, cx, cy, R * 1.32);
  halo.addColorStop(0, 'rgba(255, 221, 45, 0.20)');
  halo.addColorStop(0.55, 'rgba(234, 179, 8, 0.06)');
  halo.addColorStop(1, 'rgba(234, 179, 8, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Тело звезды с золотым вертикальным градиентом.
  starPath(ctx, cx, cy, R);
  ctx.fillStyle = goldGradient(ctx, top[1], bottom[1]);
  ctx.fill();

  // Грани: левые половинки светлее, правые — глубже. Режем по оси X.
  ctx.save();
  starPath(ctx, cx, cy, R);
  ctx.clip();

  // Правая половина — тень.
  const shade = ctx.createLinearGradient(cx, 0, cx + R * 0.9, 0);
  shade.addColorStop(0, 'rgba(180, 120, 0, 0.0)');
  shade.addColorStop(1, 'rgba(180, 120, 0, 0.42)');
  ctx.fillStyle = shade;
  ctx.fillRect(cx, cy - R * 1.4, R * 1.1, R * 3);

  // Левая половина — блик.
  const sheen = ctx.createLinearGradient(cx - R * 0.9, 0, cx, 0);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.0)');
  sheen.addColorStop(1, 'rgba(255, 255, 255, 0.34)');
  ctx.fillStyle = sheen;
  ctx.fillRect(cx - R * 1.1, cy - R * 1.4, R * 1.1, R * 3);

  // Тонкая дорожка света вдоль левой грани верхнего луча.
  const edge = ctx.createLinearGradient(cx, top[1], cx, cy);
  edge.addColorStop(0, 'rgba(255, 253, 235, 0.85)');
  edge.addColorStop(1, 'rgba(255, 253, 235, 0.0)');
  ctx.strokeStyle = edge;
  ctx.lineWidth = R * 0.016;
  ctx.beginPath();
  ctx.moveTo(top[0], top[1]);
  ctx.quadraticCurveTo(cx + R * 0.05, cy - R * 0.45, cx - R * 0.03, cy);
  ctx.stroke();
  ctx.restore();

  // Тонкий тёмный просвет по вертикальной оси — ювелирная точность.
  slitPath(ctx, cx, cy, R, R * 0.86);
  ctx.fillStyle = 'rgba(13, 13, 15, 0.55)';
  ctx.fill();
  // Обратный блик по центру просвета, чтобы знак «звучал».
  ctx.beginPath();
  ctx.ellipse(cx, cy, R * 0.012, R * 0.05, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 245, 200, 0.9)';
  ctx.fill();

  void slit;
  void left;
  void right;
}

function savePng(name, size, opts) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  if (opts.background) paintBackground(ctx, size);
  paintStar(ctx, size / 2, size / 2, (size * opts.scale) / 2, !!opts.mono);
  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log('wrote', name, `${size}x${size}`, buf.length, 'bytes');
}

// Ширина знака = 2 * side = 2 * 0.92 * R = 0.92 * size * scale.
// scale 0.64 → ~59% ширины: внутри требуемых 58–62% и безопасной зоны Android.
const SCALE_FULL = 0.64;
const SCALE_ADAPTIVE = 0.62; // foreground/mono — чуть осторожнее для круглой маски

// iOS / общий icon.png: фон + звезда.
savePng('icon.png', 1024, { background: true, scale: SCALE_FULL });
// Android адаптивный фон: только угольный фон со свечением.
savePng('android-icon-background.png', 1024, { background: true, scale: 0 });
// Android передний план: золотая звезда на прозрачном.
savePng('android-icon-foreground.png', 1024, { scale: SCALE_ADAPTIVE });
// Android монохром: белый силуэт на прозрачном.
savePng('android-icon-monochrome.png', 1024, { scale: SCALE_ADAPTIVE, mono: true });
// Splash: звезда на прозрачном.
savePng('splash-icon.png', 1024, { scale: 0.6 });
// Favicon: с фоном.
savePng('favicon.png', 48, { background: true, scale: SCALE_FULL });

console.log('done');
