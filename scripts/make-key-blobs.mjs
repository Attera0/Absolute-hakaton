/**
 * Генератор замаскированных массивов ключа Klinch.
 *
 * Читает EXPO_PUBLIC_KLINCH_API_KEY из .env.local и пишет
 * src/llm/secretBlobs.gen.ts (в .gitignore) — три числовых массива,
 * из которых getKlinchApiKey() собирает ключ XOR-преобразованием в момент
 * запроса. Открытая строка kl_live_... нигде не сохраняется: ни в коде,
 * ни в generated-файле (там только числа).
 *
 * Запуск: node scripts/make-key-blobs.mjs
 * Если .env.local отсутствует или ключ пуст — файл-заготовка с нулями,
 * чтобы сборка и типы не падали; приложение тогда работает в «Локальном режиме».
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const envPath = join(root, '.env.local');
const outPath = join(root, 'src', 'llm', 'secretBlobs.gen.ts');

function readKeyFromEnv() {
  if (!existsSync(envPath)) return '';
  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*EXPO_PUBLIC_KLINCH_API_KEY\s*=\s*(.*)\s*$/);
    if (m) return m[1].replace(/^["']|["']$/g, '').trim();
  }
  return '';
}

/** Небезопасный ГПСЧ с зерном: детерминированные массивы, diff у файла стабильный. */
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function byteBlobs(key) {
  const bytes = Buffer.from(key, 'utf8');
  const rand = mulberry32(0x5eed1a7c);
  // Порядок байт: перемешанные индексы, чтобы байты ключа не лежали в blobA/blobB
  // подряд и поиск по шаблонам не давал зацепок.
  const order = Array.from({ length: bytes.length }, (_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Два случайных масла: XOR двух последовательностей даёт байты ключа,
  // причём байт i пары (A,B) относится к позиции order[i] ключа.
  const blobA = new Uint8Array(bytes.length);
  const blobB = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i += 1) {
    blobA[i] = Math.floor(rand() * 256);
    blobB[i] = bytes[order[i]] ^ blobA[i];
  }
  return { blobA, blobB, order, length: bytes.length };
}

const key = readKeyFromEnv();
const hasKey = key.length > 0;
const { blobA, blobB, order } = byteBlobs(hasKey ? key : '\0'.repeat(40));

const fmt = (arr) => arr.join(',');
const body = `/**
 * СГЕНЕРИРОВАНО scripts/make-key-blobs.mjs из .env.local — не редактировать,
 * не коммитить (см. .gitignore). Открытая строка ключа нигде не хранится:
 * только числа, из которых getKlinchApiKey() собирает ключ XOR-преобразованием.
 */
export const KEY_LENGTH = ${hasKey ? blobA.length : 0};
export const BLOB_A: readonly number[] = [${fmt(blobA)}];
export const BLOB_B: readonly number[] = [${fmt(blobB)}];
export const BLOB_ORDER: readonly number[] = [${fmt(order)}];
`;

writeFileSync(outPath, body, 'utf8');
console.log(hasKey
  ? `secretBlobs.gen.ts written: KEY_LENGTH=${blobA.length} (key masked, plaintext not saved)`
  : 'secretBlobs.gen.ts written: empty key (app will stay in local mode)');
