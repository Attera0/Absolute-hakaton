/**
 * Сборка набора иконок «Творецкий» из готового SVG-логотипа
 * (золотая звезда с вырезом маяка, прозрачный фон).
 *
 * Пайплайн (sharp, временная dev-зависимость):
 *   1. SVG → PNG с запасом по размеру;
 *   2. trim до фактических границ знака;
 *   3. resize ровно до 656 px по бо́льшей стороне (64% холста) без искажений;
 *   4. центрирование на квадратах 1024×1024 (фон / прозрачность);
 *   5. monochrome: белый цвет с сохранением альфы и выреза маяка;
 *   6. favicon 64×64 из icon.png.
 *
 * Запуск: node scripts/build-icons-from-logo.mjs [path\to\logo.svg|png]
 */
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'assets', 'images');
const inputPath = process.argv[2] ?? path.join(root, 'assets', 'brand', 'lighthouse_star.svg');

const BG = { r: 10, g: 10, b: 12, alpha: 1 }; // #0A0A0C
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 };
const CANVAS = 1024;
const LOGO = 656; // 64% от 1024

/** Растеризует вход (SVG или PNG) и обрезает до фактических границ знака. */
async function prepare(input) {
  const isSvg = input.toLowerCase().endsWith('.svg');
  let source = sharp(input);
  if (isSvg) {
    // Плотность подбираем так, чтобы SVG растеризовался крупнее целевого размера.
    source = sharp(input, { density: 2400 });
  }
  const raster = await source
    .resize({ width: LOGO * 6, height: LOGO * 6, fit: 'inside', background: TRANSPARENT })
    .png()
    .toBuffer();

  const trimmed = await sharp(raster).trim({ threshold: 1 }).png().toBuffer();
  const meta = await sharp(trimmed).metadata();
  console.log('trimmed sign:', `${meta.width}x${meta.height}`);

  // Вписываем в 656×656 по бо́льшей стороне, сохраняя пропорции.
  return sharp(trimmed)
    .resize({
      width: LOGO,
      height: LOGO,
      fit: 'inside',
      background: TRANSPARENT,
    })
    .png()
    .toBuffer();
}

/** Кладёт логотип по центру 1024×1024 над указанным фоном. */
async function compose(logo, background) {
  const base = sharp({
    create: { width: CANVAS, height: CANVAS, channels: 4, background },
  });
  return base.composite([{ input: logo, gravity: 'centre' }]).png().toBuffer();
}

/** Перекрашивает логотип в белый, сохраняя альфу. */
async function toWhite(logo) {
  const { data, info } = await sharp(logo)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(data.length);
  for (let i = 0; i < data.length; i += 4) {
    out[i] = 255;
    out[i + 1] = 255;
    out[i + 2] = 255;
    out[i + 3] = data[i + 3];
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer();
}

async function main() {
  if (!fs.existsSync(inputPath)) {
    throw new Error(`логотип не найден: ${inputPath}`);
  }

  const logo = await prepare(inputPath);

  const icon = await compose(logo, BG);
  await fs.promises.writeFile(path.join(outDir, 'icon.png'), icon);

  const transparentLogo = await compose(logo, TRANSPARENT);
  await fs.promises.writeFile(path.join(outDir, 'android-icon-foreground.png'), transparentLogo);
  await fs.promises.writeFile(path.join(outDir, 'splash-icon.png'), transparentLogo);

  await fs.promises.writeFile(
    path.join(outDir, 'android-icon-background.png'),
    await sharp({ create: { width: CANVAS, height: CANVAS, channels: 4, background: BG } })
      .png()
      .toBuffer(),
  );

  await fs.promises.writeFile(
    path.join(outDir, 'android-icon-monochrome.png'),
    await compose(await toWhite(logo), TRANSPARENT),
  );

  await fs.promises.writeFile(
    path.join(outDir, 'favicon.png'),
    await sharp(icon).resize(64, 64).png().toBuffer(),
  );

  console.log('done: 6 files written to', outDir);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
