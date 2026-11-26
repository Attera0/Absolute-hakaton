/**
 * Иконка «Творецкий» — принцип негативного пространства (negative space):
 * Слой 1 — сплошная золотая четырёхлучевая звезда-вспышка (заливка
 * градиентом #FFE47A → #F5B82E → #D98A00, без обводки):
 *   - верхний луч: вершина (512, 260);
 *   - боковые лучи: вершины (265, 455) и (759, 455);
 *   - два симметричных нижних луча-опоры: (472, 745) и (552, 745),
 *     вогнутые внешние грани от боковых лучей.
 * Слой 2 — вырез силуэта маяка с куполом по центру (x=512):
 *   - башня-трапеция y 495..750, ширина 42 → 64 (x 491..533 → 480..544);
 *   - карниз-балкончик y 490..502, ширина 58 (x 483..541);
 *   - фонарная комната и купол y 412..490, ширина 38, шпиль до y=412;
 *   - крошечный золотой огонёк 12×20 в куполе в точке (512, 462).
 *
 * Фон — #0A0A0C. Знак ~500×520 в центре холста 1024×1024.
 * Запуск: node scripts/generate-lighthouse.mjs (canvas уже в проекте).
 */
import { createRequire } from 'node:module';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { createCanvas } = require('canvas');
const outDir = path.join(root, 'assets', 'images');

const BG = '#0A0A0C';
const CX = 512;

/** Чистый угольно-чёрный фон. */
function paintBackground(ctx, size) {
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, size, size);
}

/** Золотой градиент по ТЗ. */
function goldGradient(ctx, fromY, toY) {
  const g = ctx.createLinearGradient(0, fromY, 0, toY);
  g.addColorStop(0, '#FFE47A');
  g.addColorStop(0.52, '#F5B82E');
  g.addColorStop(1, '#D98A00');
  return g;
}

/**
 * Слой 1: сплошная звезда-вспышка.
 * Верхний луч → правый боковой (вогнутая грань) → нижняя правая опора →
 * центральная нижняя впадина (между опорами, маяк «стоит» в ней) →
 * нижняя левая опора → левый боковой → замыкание на верхний луч.
 */
function starPath(ctx) {
  ctx.beginPath();
  ctx.moveTo(512, 260); // верхний кончик
  ctx.quadraticCurveTo(560, 380, 759, 455); // верх → правый кончик
  ctx.quadraticCurveTo(640, 520, 552, 745); // правый → низ правой опоры
  ctx.quadraticCurveTo(532, 640, 512, 640); // правая опора → нижняя впадина
  ctx.quadraticCurveTo(492, 640, 472, 745); // впадина → левая опора
  ctx.quadraticCurveTo(384, 520, 265, 455); // левая опора → левый кончик
  ctx.quadraticCurveTo(464, 380, 512, 260); // левый кончик → верх
  ctx.closePath();
}

/**
 * Слой 2: силуэт маяка для выреза.
 * Карниз → купол со шпилем → башня-трапеция. Один замкнутый путь.
 */
function lighthousePath(ctx) {
  ctx.beginPath();
  // Карниз-балкончик: y 490..502, x 483..541.
  ctx.moveTo(483, 490);
  ctx.lineTo(541, 490);
  ctx.lineTo(541, 502);
  ctx.lineTo(533, 502); // правый верх башни
  // Башня-трапеция: y 502..750, сужение 64 → 42 уже учтено координатами.
  ctx.lineTo(544, 750);
  ctx.lineTo(480, 750);
  ctx.lineTo(491, 502); // левый верх башни
  ctx.lineTo(483, 502);
  ctx.lineTo(483, 490); // замыкание карниза слева
  ctx.closePath();
  // Фонарная комната и купол: y 412..490, ширина 38, шпиль до y=412.
  ctx.moveTo(493, 490); // левый низ фонарной комнаты
  ctx.lineTo(493, 452); // левая стена до купола
  ctx.quadraticCurveTo(493, 428, 512, 412); // левая дуга купола к шпилю
  ctx.quadraticCurveTo(531, 428, 531, 452); // правая дуга купола
  ctx.lineTo(531, 490); // правая стена
  ctx.closePath();
}

/** Огонёк в куполе: золотой прямоугольник 12×20 в точке (512, 462). */
function lightPath(ctx) {
  ctx.beginPath();
  ctx.rect(512 - 6, 462 - 10, 12, 20);
  ctx.closePath();
}

/**
 * Рисует знак. mode:
 *  - 'cutout'  — вырез цветом фона (для icon.png);
 *  - 'alpha'   — вырез прозрачностью (для foreground/mono/splash);
 *  - 'mono'    — белый силуэт с прозрачным вырезом.
 */
function drawMark(ctx, mode) {
  // 1) Сплошная звезда.
  starPath(ctx);
  if (mode === 'mono') {
    ctx.fillStyle = '#FFFFFF';
  } else {
    ctx.fillStyle = goldGradient(ctx, 260, 745);
  }
  ctx.fill();

  // 2) Вырез силуэта маяка.
  if (mode === 'cutout') {
    ctx.fillStyle = BG;
  } else {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
  }
  lighthousePath(ctx);
  ctx.fill('evenodd');
  if (mode !== 'cutout') ctx.restore();

  // 3) Огонёк в куполе (не вырезаем — рисуем поверх).
  if (mode !== 'mono') {
    lightPath(ctx);
    ctx.fillStyle = '#FFE47A';
    ctx.fill();
  }
}

function savePng(name, size, opts) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  if (opts.background) paintBackground(ctx, size);

  // Файл фона — только заливка, без знака.
  if (!opts.backgroundOnly) {
    const k = size / 1024;
    ctx.scale(k, k);
    drawMark(ctx, opts.mode);
  }

  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(outDir, name), buf);
  console.log('wrote', name, `${size}x${size}`, buf.length, 'bytes');
}

savePng('icon.png', 1024, { background: true, mode: 'cutout' });
savePng('android-icon-background.png', 1024, { background: true, backgroundOnly: true });
savePng('android-icon-foreground.png', 1024, { mode: 'alpha' });
savePng('android-icon-monochrome.png', 1024, { mode: 'mono' });
savePng('splash-icon.png', 1024, { mode: 'alpha' });
savePng('favicon.png', 48, { background: true, mode: 'cutout' });

console.log('done');
