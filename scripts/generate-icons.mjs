/**
 * Генерация PNG-иконок приложения из векторного дизайна «Казначея»
 * (тот же персонаж, что в components/ui.tsx → Mascot).
 *
 * Запуск: npx tsx scripts/generate-icons.mjs
 * Требуется dev-зависимость canvas (установлена в этом репозитории).
 */
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const { createCanvas } = require('canvas');

/**
 * Рисует «Казначея» в координатах 100×100 (единый источник дизайна с Mascot).
 * mono — одноцветная версия для android-icon-monochrome (тёмное на прозрачном).
 * fit — масштаб вписывания (адаптивная иконка Android обрезает до ~66% холста).
 * fullBleed — предварительно залить весь холст графитовым градиентом (icon.png для iOS).
 */
function paintMascot(ctx, size, { mono = false, smile = true, fit = 1, fullBleed = false } = {}) {
  const s = size / 100;
  ctx.save();
  ctx.scale(s, s);
  if (fit !== 1) {
    ctx.translate(50, 50);
    ctx.scale(fit, fit);
    ctx.translate(-50, -50);
  }
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (fullBleed) {
    // iOS-иконка: без прозрачных углов — весь квадрат в графитовом градиенте.
    const bleed = ctx.createRadialGradient(38, 30, 4, 50, 50, 78);
    bleed.addColorStop(0, '#33333A');
    bleed.addColorStop(0.62, '#1E1E24');
    bleed.addColorStop(1, '#101014');
    ctx.fillStyle = bleed;
    ctx.fillRect(-2, -2, 104, 104);
  }

  if (!mono) {
    // ── Фон-диск: золотая рамка + графитовый радиальный градиент ──
    ctx.beginPath();
    ctx.arc(50, 50, 48, 0, Math.PI * 2);
    ctx.fillStyle = '#FFDD2D';
    ctx.fill();
    const bg = ctx.createRadialGradient(38, 30, 4, 50, 50, 62);
    bg.addColorStop(0, '#33333A');
    bg.addColorStop(0.62, '#1E1E24');
    bg.addColorStop(1, '#101014');
    ctx.beginPath();
    ctx.arc(50, 50, 46, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
  }

  // ── Ушки-антеннки: стебли + круглые кончики ──
  ctx.strokeStyle = mono ? '#101014' : '#FFC61A';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(38, 31);
  ctx.bezierCurveTo(34, 24, 28, 22, 22, 23);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(62, 31);
  ctx.bezierCurveTo(66, 24, 72, 22, 78, 23);
  ctx.stroke();

  // ── Тело: объёмный градиент (#FFF078 → #FFDD2D → #F59E0B) ──
  let body = null;
  if (!mono) {
    body = ctx.createRadialGradient(40, 24, 4, 50, 57, 44);
    body.addColorStop(0, '#FFF078');
    body.addColorStop(0.55, '#FFDD2D');
    body.addColorStop(1, '#F59E0B');
  }
  const fillBody = () => {
    ctx.fillStyle = mono ? '#101014' : body;
    ctx.fill();
  };

  ctx.beginPath();
  ctx.arc(20, 22, 5.2, 0, Math.PI * 2);
  fillBody();
  ctx.beginPath();
  ctx.arc(80, 22, 5.2, 0, Math.PI * 2);
  fillBody();

  ctx.beginPath();
  ctx.ellipse(50, 57, 34, 32, 0, 0, Math.PI * 2);
  fillBody();

  if (!mono) {
    // Мягкая тень снизу тела
    ctx.beginPath();
    ctx.ellipse(50, 84.5, 21, 6.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(180, 83, 9, 0.42)';
    ctx.fill();
    // Верхний блик
    ctx.beginPath();
    ctx.ellipse(38.5, 40, 8, 5.4, (-24 * Math.PI) / 180, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fill();
  }

  // ── Глаза: белки, зрачки, блики ──
  const eye = (cx) => {
    if (mono) return; // силуэт: без деталей лица
    ctx.beginPath();
    ctx.ellipse(cx, 55.4, 7, 7.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    const inward = cx < 50 ? 1 : -1;
    ctx.beginPath();
    ctx.arc(cx - 1.4 * inward, 56.8, 3.7, 0, Math.PI * 2);
    ctx.fillStyle = '#141418';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 1.4 * inward, 53.2, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
  };
  eye(39);
  eye(61);

  if (!mono) {
    // ── Рот: ухмылка (по умолчанию) или сдержанная линия ──
    ctx.strokeStyle = '#5B2A0F';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    if (smile) {
      ctx.moveTo(37.5, 66.5);
      ctx.bezierCurveTo(42.5, 71.5, 55.5, 71.5, 62.5, 65);
    } else {
      ctx.moveTo(43, 68.5);
      ctx.bezierCurveTo(47, 70.3, 53, 70.3, 57, 68.5);
    }
    ctx.stroke();

    if (smile) {
      // Клычок под правым краем улыбки
      ctx.beginPath();
      ctx.moveTo(57, 68.6);
      ctx.bezierCurveTo(58.8, 68.6, 59.8, 70.2, 59.6, 72.4);
      ctx.bezierCurveTo(58.2, 71.6, 56.6, 70.4, 56.2, 68.8);
      ctx.closePath();
      ctx.fillStyle = '#FFFFFF';
      ctx.fill();
    }
  }

  // ── Бабочка-галстук ──
  if (mono) {
    // В силуэте вырезаем бабочку прозрачным вырезом — читается форма галстука.
    ctx.globalCompositeOperation = 'destination-out';
  }
  const bow = (dir) => {
    ctx.beginPath();
    ctx.moveTo(50 + 12 * dir, 79.5);
    ctx.lineTo(50 + 1.6 * dir, 84);
    ctx.lineTo(50 + 12 * dir, 88.5);
    ctx.bezierCurveTo(50 + 13.6 * dir, 86.5, 50 + 13.6 * dir, 81.5, 50 + 12 * dir, 79.5);
    ctx.closePath();
    ctx.fillStyle = mono ? '#101014' : '#17171B';
    ctx.fill();
  };
  bow(-1);
  bow(1);
  if (mono) {
    ctx.globalCompositeOperation = 'source-over';
  } else {
    ctx.beginPath();
    ctx.ellipse(50, 84, 2.8, 3.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#17171B';
    ctx.fill();
  }

  ctx.restore();
}

/** Рендер в PNG заданного размера. */
function renderPng(size, opts) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  paintMascot(ctx, size, opts);
  return canvas.toBuffer('image/png');
}

const assets = path.join(root, 'assets', 'images');
const out = (name, size, opts) => {
  fs.writeFileSync(path.join(assets, name), renderPng(size, opts));
  console.log(`OK ${name} ${size}x${size}`);
};

out('icon.png', 1024, { fullBleed: true });
out('android-icon-foreground.png', 1080, { fit: 0.62 });
out('favicon.png', 256, {});
out('splash-icon.png', 200, {});
out('android-icon-monochrome.png', 1080, { mono: true, smile: false, fit: 0.62 });

// Фон адаптивной иконки Android — графитовый радиальный градиент 1080×1080.
const bgCanvas = createCanvas(1080, 1080);
const bgCtx = bgCanvas.getContext('2d');
const bg = bgCtx.createRadialGradient(410, 324, 43, 540, 540, 670);
bg.addColorStop(0, '#33333A');
bg.addColorStop(0.62, '#1E1E24');
bg.addColorStop(1, '#101014');
bgCtx.fillStyle = bg;
bgCtx.fillRect(0, 0, 1080, 1080);
fs.writeFileSync(path.join(assets, 'android-icon-background.png'), bgCanvas.toBuffer('image/png'));
console.log('OK android-icon-background.png 1080x1080');
