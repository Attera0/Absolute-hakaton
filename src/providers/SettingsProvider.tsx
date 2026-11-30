import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { currentAge } from '@/src/lib/birthDate';
import {
  ageGroupFor,
  type AgeGroup,
  type AvatarId,
  type ColorMode,
  type Locale,
  type ThemeId,
} from '@/src/types';
/**
 * Пользовательские настройки: имя, возраст и режим, аватар, тема, режим
 * дальтоников, режим для слабовидящих, язык и вход по ПИН-коду. Всё лежит в
 * AsyncStorage — приложение не ходит на сервер и не знает ничего о реальных
 * картах и счетах.
 */
export type Settings = {
  name: string;
  /** Дата рождения (ISO YYYY-MM-DD). null — ещё не спрашивали. */
  birthDate: string | null;
  /** Временная метка блокировки ввода ПИН-кода (ms). null — нет блокировки. */
  pinLockedUntil: number | null;
  /** Количество подряд идущих неудачных попыток ввода ПИН-кода. */
  pinFailCount: number;
  /** Вычисляется динамически из birthDate на текущую дату. */
  age: number | null;
  /** Режим приложения. Выводится из возраста при знакомстве; в настройках его больше не переключают. */
  ageGroup: AgeGroup;
  avatarId: AvatarId;
  avatarUri: string | null;
  theme: ThemeId;
  colorMode: ColorMode;
  /** Режим для слабовидящих: крупнее текст, выше кнопки, отступы и чётче рамки. */
  visuallyImpaired: boolean;
  locale: Locale;
  /** Хэш ПИН-кода (salt:hash). null — вход по паролю отключён. */
  pinHash: string | null;
  /** Пользователь прошёл экран знакомства хотя бы один раз. */
  onboarded: boolean;
};

export const DEFAULT_SETTINGS: Settings = {
  name: '',
  birthDate: null,
  age: null,
  ageGroup: 'teen',
  avatarId: 'hoodie',
  avatarUri: null,
  theme: 'light',
  colorMode: 'default',
  visuallyImpaired: false,
  locale: 'ru',
  pinHash: null,
  pinLockedUntil: null,
  pinFailCount: 0,
  onboarded: false,
};

const STORAGE_KEY = '@tvoretsky/settings/v1';

const THEMES: ThemeId[] = ['light', 'dark', 'cyber', 'matcha', 'terminal'];
const COLOR_MODES: ColorMode[] = ['default', 'protanopia', 'deuteranopia', 'tritanopia'];
const LOCALES: Locale[] = ['ru', 'en'];
const AGE_GROUPS: AgeGroup[] = ['kids', 'teen'];
const AVATARS: AvatarId[] = [
  'hoodie',
  'sunshine',
  'rocket',
  'star',
  'bolt',
  'prism',
  'cosmo',
  'cyber',
];

export function pinHashOf(pin: string, salt: string): string {
  // Не криптография, а защита от случайного взгляда: ПИН не хранится открытым.
  let hash = 2166136261;
  const input = `${salt}:${pin}`;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `${salt}:${(hash >>> 0).toString(36)}`;
}

export function verifyPin(pin: string, stored: string | null | undefined): boolean {
  if (!stored) return false;
  const salt = stored.split(':')[0] ?? '';
  return pinHashOf(pin, salt) === stored;
}

/** ПИН-код считается неверным — регистрируем неудачу, при 5 блокируем на 30 с. */
export const PIN_FAIL_LIMIT = 5;
export const PIN_LOCK_MS = 30 * 1000;

export function recordPinFailure(settings: Settings): Settings {
  const failCount = (settings.pinFailCount ?? 0) + 1;
  const lockedUntil =
    failCount >= PIN_FAIL_LIMIT ? Date.now() + PIN_LOCK_MS : null;
  return { ...settings, pinFailCount: failCount, pinLockedUntil: lockedUntil };
}

/** Сброс счётчика неудач после успешного ввода. */
export function resetPinFailures(settings: Settings): Settings {
  return { ...settings, pinFailCount: 0, pinLockedUntil: null };
}

/** Время блокировки, остающееся до истечения (ms), или 0. */
export function pinLockRemaining(settings: Settings): number {
  const until = settings.pinLockedUntil ?? null;
  if (!until) return 0;
  const remaining = until - Date.now();
  return remaining > 0 ? remaining : 0;
}

export function nextPinSalt(): string {
  const now = Date.now();
  return `${now}-${Math.floor(Math.random() * 1e9).toString(36)}`;
}

function pick<T extends string>(value: unknown, allowed: T[], fallback: T): T {
  return typeof value === 'string' && (allowed as string[]).includes(value)
    ? (value as T)
    : fallback;
}

function sanitize(raw: unknown): Settings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const value = raw as Partial<Settings>;
  const birthDate =
    typeof value.birthDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.birthDate)
      ? value.birthDate
      : null;
  const age = birthDate ? currentAge(birthDate) : null;
  // Возраст и режим приводятся друг к другу через update(); при загрузке
  // проверяем сохранённый режим. Для профилей без возраста режима нет —
  // такие настройки попадают в подростковый.
  const ageGroup: AgeGroup = pick(value.ageGroup, AGE_GROUPS, ageGroupFor(age));
  return {
    name: typeof value.name === 'string' ? value.name.slice(0, 40) : '',
    birthDate,
    age,
    ageGroup,
    avatarId: pick(value.avatarId, AVATARS, 'hoodie'),
    avatarUri: typeof value.avatarUri === 'string' ? value.avatarUri : null,
    theme: pick(value.theme, THEMES, 'light'),
    colorMode: pick(value.colorMode, COLOR_MODES, 'default'),
    visuallyImpaired: value.visuallyImpaired === true,
    locale: pick(value.locale, LOCALES, 'ru'),
    pinHash: typeof value.pinHash === 'string' && value.pinHash.includes(':') ? value.pinHash : null,
    pinLockedUntil: typeof value.pinLockedUntil === 'number' ? value.pinLockedUntil : null,
    pinFailCount:
      typeof value.pinFailCount === 'number' && Number.isFinite(value.pinFailCount)
        ? Math.max(0, Math.floor(value.pinFailCount))
        : 0,
    onboarded: value.onboarded === true,
  };
}

export type SettingsContextValue = {
  settings: Settings;
  hydrated: boolean;
  update: (patch: Partial<Settings>) => void;
  /** Полный сброс: снова знакомство, настройки по умолчанию. */
  resetProfile: () => Promise<void>;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (!alive) return;
        if (stored) setSettings(sanitize(JSON.parse(stored)));
      } catch {
        // Битые данные не роняют приложение — начинаем с чистых настроек.
      } finally {
        if (alive) setHydrated(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const persist = useCallback((next: Settings) => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next)).catch(() => {
      // Нет доступа к хранилищу (например, приватный режим веба) — не критично.
    });
  }, []);

  const update = useCallback(
    (patch: Partial<Settings>) => {
      setSettings((prev) => {
        const next = { ...prev, ...patch };
        // Дата рождения всегда пересчитывает возраст и режим динамически.
        if (patch.birthDate !== undefined) {
          next.age = patch.birthDate ? currentAge(patch.birthDate) : null;
          next.ageGroup = ageGroupFor(next.age);
        } else if (patch.ageGroup !== undefined && patch.birthDate === undefined) {
          // Подстраховка: режим без даты рождения — сохраняем возраст внутри группы.
          next.birthDate = prev.birthDate;
          next.age = prev.age;
        }
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const resetProfile = useCallback(async () => {
    const next: Settings = { ...DEFAULT_SETTINGS, locale: settings.locale };
    setSettings(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Тот же сценарий: сброс в памяти уже применён.
    }
  }, [settings.locale]);

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, hydrated, update, resetProfile }),
    [settings, hydrated, update, resetProfile]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used inside SettingsProvider');
  return ctx;
}

/** Имя пользователя для экранов: своё имя или подсказка по локали. */
export function displayName(settings: Settings, locale: Locale): string {
  const trimmed = settings.name.trim();
  if (trimmed) return trimmed;
  return locale === 'en' ? 'friend' : 'друг';
}
