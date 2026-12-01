/**
 * Страховка для сборок без локально сгенерированного файла.
 *
 * Если src/llm/secretBlobs.gen.ts отсутствует (например, на облачном воркере),
 * создаёт заготовку с нулями, чтобы бандл собирался, а приложение работало
 * в «Локальном режиме». Существующий файл никогда не перезаписывается.
 *
 * Запуск: node scripts/ensure-blobs-file.mjs (вызывается из npm postinstall).
 */
import { writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outPath = join(root, 'src', 'llm', 'secretBlobs.gen.ts');

if (existsSync(outPath)) {
  console.log('secretBlobs.gen.ts already present — keeping it');
} else {
  writeFileSync(
    outPath,
    `/**
 * ЗАГОТОВКА: файл не был сгенерирован (см. .gitignore). Нулевая длина —
 * приложение остаётся в «Локальном режиме», сборка не падает.
 */
export const KEY_LENGTH = 0;
export const BLOB_A: readonly number[] = [];
export const BLOB_B: readonly number[] = [];
export const BLOB_ORDER: readonly number[] = [];
`,
    'utf8'
  );
  console.log('secretBlobs.gen.ts placeholder written (local mode)');
}
