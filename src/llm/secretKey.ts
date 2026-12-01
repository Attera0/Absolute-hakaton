/**
 * Маскировка API-ключа Klinch.
 *
 * Metro вшивает в релизный бандл ТОЛЬКО литеральные process.env.EXPO_PUBLIC_*
 * обращения — поэтому ключ не читается из окружения вовсе: вместо этого
 * scripts/make-key-blobs.mjs локально превращает ключ из .env.local в три
 * числовых массива (secretBlobs.gen.ts, в .gitignore), а здесь ключ
 * собирается XOR-преобразованием в момент запроса. В бандле и в Git нет
 * открытой строки kl_live_... — поиск по index.android.bundle её не находит.
 *
 * Это маскировка, а не шифрование: ключ технически восстановим из бандла,
 * но не строковым поиском. Для настоящего секрета нужен прокси-сервер.
 */
import { BLOB_A, BLOB_B, BLOB_ORDER, KEY_LENGTH } from './secretBlobs.gen';

let cachedKey: string | undefined;

/** Собирает ключ из массивов: порядок байт — BLOB_ORDER, байт = A XOR B. */
function assemble(): string {
  const length = Number(KEY_LENGTH);
  if (length === 0) return '';
  const parts = new Array<number>(length);
  for (let i = 0; i < length; i += 1) {
    parts[BLOB_ORDER[i]] = BLOB_A[i] ^ BLOB_B[i];
  }
  let out = '';
  const CHUNK = 4096;
  for (let start = 0; start < parts.length; start += CHUNK) {
    out += String.fromCharCode(...parts.slice(start, start + CHUNK));
  }
  return out;
}

/**
 * Ключ Klinch. Читается один раз и кэшируется: XOR по ~40 байтам — дёшево,
 * но на каждый запрос делать это незачем.
 * Возвращает undefined, если массивы не сгенерированы — приложение
 * честно уходит в «Локальный режим».
 */
export function getKlinchApiKey(): string | undefined {
  if (cachedKey === undefined) {
    const key = assemble();
    cachedKey = key.length > 0 ? key : undefined;
  }
  return cachedKey;
}
