/**
 * Клиент провайдера KLINCH с vision-поддержкой.
 * EXPO_PUBLIC_* вшиваются Metro в релизный бандл ТОЛЬКО при статическом
 * (литеральном) обращении process.env.EXPO_PUBLIC_* — динамическое чтение
 * process.env[key] работает в dev, но в release/preview-сборке даёт undefined
 * и приложение уходит в «Локальный режим». Поэтому снимок окружения делаем
 * литерально (совместимо с нативом и вебом).
 */
import { type AgeGroup, type Locale } from '@/src/types';
import { getKlinchApiKey } from './secretKey';

const DEFAULT_BASE = 'https://ru.klinch.cloud/v1';
const DEFAULT_MODEL = 'claude-haiku-5.5';
const DEFAULT_FALLBACK_MODEL_1 = 'gpt-6-luna';
const DEFAULT_FALLBACK_MODEL_2 = 'qwen3-max';
/** Каскад: основная → запасная → быстрый текстовый резерв. */
const MODEL_TIMEOUTS_MS = [45_000, 45_000, 30_000] as const;
/** Таймауты с фото (vision): 45с на основную, 45с на запасную, 30с на текстовый резерв. */
const MODEL_TIMEOUTS_VISION_MS = [45_000, 45_000, 30_000] as const;
/** Только одна попытка per model — ошибка → переход к следующей модели каскада. */
const MAX_RETRIES = 1;
/** Пауза перед повтором после обрыва сети или ошибок 502/503/504. */
const RETRY_DELAY_MS = 800;

/**
 * Локальный кэш текстовых ответов LLM.
 * Ключ — нормализованный текст запроса + возрастной режим + язык.
 * TTL — 24 часа. Повторные вопросы и нажатия на быстрые подсказки
 * возвращают ответ мгновенно без лишнего расхода токенов.
 */
const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
type CacheEntry = { text: string; at: number };
const responseCache = new Map<string, CacheEntry>();

/**
 * In-flight блокировка: защита от параллельных дублирующихся запросов,
 * если пользователь дважды нажал «Отправить». Ключ — тот же, что у кэша.
 */
const inflight = new Map<string, Promise<string | null>>();

function normalizeQuery(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

function cacheKey(text: string, ageGroup: AgeGroup, locale: Locale): string {
  return `${ageGroup}:${locale}:${normalizeQuery(text)}`;
}

function getCached(key: string): string | null {
  const entry = responseCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.at > CACHE_TTL_MS) {
    responseCache.delete(key);
    return null;
  }
  return entry.text;
}

function setCached(key: string, text: string): void {
  responseCache.set(key, { text, at: Date.now() });
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readEnv(key: string): string | undefined {
  // Доступ по ключу из снимка, а не по process.env[key]: Metro инлайнит
  // только литеральные process.env.EXPO_PUBLIC_* обращения (см. ENV ниже).
  const snapshot = ENV as Record<string, string | undefined>;
  return snapshot[key];
}

/**
 * Статический снимок окружения. Каждая переменная читается литеральным
 * process.env.EXPO_PUBLIC_* — именно так Metro вшивает их в release-бандл.
 * Добавление новой переменной = добавить строку сюда.
 * Ключ API здесь НЕ хранится: он собирается в secretKey.getKlinchApiKey()
 * из замаскированных массивов, чтобы в бандле не было открытой строки ключа.
 */
const ENV = {
  EXPO_PUBLIC_KLINCH_BASE_URL: process.env.EXPO_PUBLIC_KLINCH_BASE_URL,
  EXPO_PUBLIC_KLINCH_MODEL: process.env.EXPO_PUBLIC_KLINCH_MODEL,
  EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_1: process.env.EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_1,
  EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_2: process.env.EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_2,
} as const;

function readApiKey(): string | undefined {
  // Ключ не из окружения, а из замаскированных массивов (см. secretKey.ts):
  // в бандле нет ни открытой строки ключа, ни литерала EXPO_PUBLIC_KLINCH_API_KEY,
  // который Metro инлайнил бы в релизную сборку.
  return getKlinchApiKey();
}

function baseUrl(): string {
  return (readEnv('EXPO_PUBLIC_KLINCH_BASE_URL')?.trim() || DEFAULT_BASE).replace(/\/+$/, '');
}

export function primaryModel(): string {
  return readEnv('EXPO_PUBLIC_KLINCH_MODEL')?.trim() || DEFAULT_MODEL;
}

function fallbackModel1(): string {
  return readEnv('EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_1')?.trim() || DEFAULT_FALLBACK_MODEL_1;
}

function fallbackModel2(): string {
  return readEnv('EXPO_PUBLIC_KLINCH_FALLBACK_MODEL_2')?.trim() || DEFAULT_FALLBACK_MODEL_2;
}

/**
 * Порядок каскада: основная, запасная, текстовый резерв.
 * Пустые значения из окружения выбрасываются, дубликаты — тоже.
 */
export function modelChain(): string[] {
  const chain = [primaryModel(), fallbackModel1(), fallbackModel2()];
  const unique: string[] = [];
  for (const model of chain) {
    if (model && !unique.includes(model)) unique.push(model);
  }
  return unique.length > 0 ? unique : [DEFAULT_MODEL];
}

export function llmProviderLabel(): string {
  return `KLINCH · ${primaryModel()}`;
}

/** Ключ необязателен: без него приложение работает на локальных ответах. */
export function isLlmConfigured(): boolean {
  return Boolean(readApiKey());
}

export type ChatContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export type ChatMessageInput = {
  role: 'system' | 'user' | 'assistant';
  content: string | ChatContentPart[];
};

type RawContent = string | { type?: string; text?: string }[] | null | undefined;

async function postChat(
  model: string,
  messages: ChatMessageInput[],
  timeoutMs: number,
  temperature: number,
  attempt = 1
): Promise<string | null> {
  const apiKey = readApiKey();
  if (!apiKey) return null;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : undefined;

  try {
    const response = await fetch(`${baseUrl()}/chat/completions`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        temperature,
        max_tokens: 2000,
        messages,
      }),
      signal: controller?.signal,
    });

    if (!response.ok) {
      const status = response.status;
      const body = await response.text().catch(() => '');
      // Шлюз иногда моргает 502/503/504 — один повтор с паузой спасает демо.
      if ((status === 502 || status === 503 || status === 504 || status >= 500) && attempt < MAX_RETRIES) {
        await delay(RETRY_DELAY_MS);
        return postChat(model, messages, timeoutMs, temperature, attempt + 1);
      }
      if (typeof console !== 'undefined') {
        console.warn('[llm] HTTP', status, body.slice(0, 300));
      }
      return null;
    }

    const json = (await response.json()) as {
      choices?: { message?: { content?: RawContent } }[];
    };
    const raw = json.choices?.[0]?.message?.content;
    const text =
      typeof raw === 'string'
        ? raw
        : Array.isArray(raw)
          ? raw.map((part) => part?.text ?? '').join('')
          : '';
    return text.trim() || null;
  } catch (error) {
    // Обрыв сети, таймаут, неверный ключ — всё ведёт к следующей модели каскада.
    // Временный сбой сети даёт ещё одну попытку с паузой RETRY_DELAY_MS.
    // Собственный abort по таймауту не повторяем: для этого есть каскад.
    const message = error instanceof Error ? error.message : String(error);
    const aborted = (error instanceof Error && error.name === 'AbortError') || /abort|cancel/i.test(message);
    if (attempt < MAX_RETRIES && !aborted) {
      await delay(RETRY_DELAY_MS);
      return postChat(model, messages, timeoutMs, temperature, attempt + 1);
    }
    if (typeof console !== 'undefined') {
      console.warn('[llm] запрос не удался:', message);
    }
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Каскад моделей: идём по цепочке, пока кто-то не ответит текстом.
 * Локальный fallback включается, только когда промолчали все.
 */
async function runCascade(
  buildMessages: (model: string, visionCapable: boolean) => ChatMessageInput[],
  temperature: number,
  hasImage: boolean
): Promise<string | null> {
  const chain = modelChain();
  const timeouts = hasImage ? MODEL_TIMEOUTS_VISION_MS : MODEL_TIMEOUTS_MS;
  for (let index = 0; index < chain.length; index += 1) {
    const model = chain[index];
    const timeout = timeouts[index] ?? timeouts[timeouts.length - 1];
    // Фото понимают только первые модели каскада; последняя — текстовый резерв.
    const visionCapable = !hasImage || index < chain.length - 1;
    const result = await postChat(model, buildMessages(model, visionCapable), timeout, temperature);
    if (result) return result;
    if (typeof console !== 'undefined') {
      console.warn(`[llm] модель ${model} не ответила, перехожу к следующей`);
    }
  }
  return null;
}

/**
 * Обычный запрос. Любая ошибка, таймаут или пустой ответ возвращают null —
 * вызывающий код обязан перейти на fallback.
 */
export async function completeChat(
  system: string,
  user: string,
  history: { role: 'user' | 'assistant'; text: string }[] = [],
  extras?: { ageGroup?: AgeGroup; locale?: Locale }
): Promise<string | null> {
  const ageGroup = extras?.ageGroup ?? 'teen';
  const locale = extras?.locale ?? 'ru';
  const key = cacheKey(user, ageGroup, locale);

  // 1. Кэш: повторный вопрос возвращает ответ мгновенно.
  const cached = getCached(key);
  if (cached) return cached;

  // 2. In-flight блокировка: дублирующийся запрос, который уже летит,
  //    ждёт того же результата — не посылаем второй запрос к провайдеру.
  const existing = inflight.get(key);
  if (existing) return existing;

  const messages: ChatMessageInput[] = [
    { role: 'system', content: system },
    ...history.slice(-8).map((item) => ({ role: item.role, content: item.text })),
    { role: 'user', content: user },
  ];

  const promise = runCascade(() => messages, 0.85, false).then((text) => {
    inflight.delete(key);
    if (text) setCached(key, text);
    return text;
  });
  inflight.set(key, promise);
  return promise;
}

/** Чистим data URL: в запрос уходит только base64. */
function stripDataUrl(imageBase64: string): string {
  const comma = imageBase64.indexOf(',');
  if (imageBase64.startsWith('data:') && comma > 0) return imageBase64.slice(comma + 1);
  return imageBase64;
}

function guessMime(imageBase64: string, fallback: string): string {
  if (imageBase64.startsWith('data:')) {
    const match = /^data:([^;,]+)/.exec(imageBase64);
    if (match) return match[1];
  }
  return fallback;
}

/**
 * Vision-запрос: фото (base64) + текст. Формат image_url совместим
 * с OpenAI-style vision API. Если дошли до текстового резерва каскада,
 * картинка отбрасывается — в промпт уходит текстовая пометка.
 */
export async function completeVisionChat(
  system: string,
  user: string,
  imageBase64: string,
  mimeType = 'image/jpeg'
): Promise<string | null> {
  const clean = stripDataUrl(imageBase64);
  if (!clean) return null;

  const url = `data:${guessMime(imageBase64, mimeType)};base64,${clean}`;

  const buildMessages = (model: string, visionCapable: boolean): ChatMessageInput[] => [
    { role: 'system', content: system },
    {
      role: 'user',
      content: visionCapable
        ? [{ type: 'text', text: user }, { type: 'image_url', image_url: { url } }]
        : `${user}\n\n[Фото чека недоступно: модель ${model} не работает с изображениями, ответь по тексту.]`,
    },
  ];

  return runCascade(buildMessages, 0.7, true);
}
