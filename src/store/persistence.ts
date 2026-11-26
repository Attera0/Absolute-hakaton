import AsyncStorage from '@react-native-async-storage/async-storage';

const PROGRESS_KEY = '@tvoretsky/progress/v1';

export type ProgressSnapshot = {
  doneQuizzes: string[];
  doneSteps: string[];
  doneActions: string[];
};

/**
 * Загружает прогресс из AsyncStorage.
 * Возвращает дефолты, если ничего не сохранено или формат неверен.
 */
export async function loadProgress(): Promise<ProgressSnapshot> {
  try {
    const raw = await AsyncStorage.getItem(PROGRESS_KEY);
    if (!raw) return { doneQuizzes: [], doneSteps: [], doneActions: [] };

    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      !Array.isArray(parsed.doneQuizzes) ||
      !Array.isArray(parsed.doneSteps) ||
      !Array.isArray(parsed.doneActions)
    ) {
      return { doneQuizzes: [], doneSteps: [], doneActions: [] };
    }

    return {
      doneQuizzes: parsed.doneQuizzes.filter((x: unknown) => typeof x === 'string'),
      doneSteps: parsed.doneSteps.filter((x: unknown) => typeof x === 'string'),
      doneActions: parsed.doneActions.filter((x: unknown) => typeof x === 'string'),
    };
  } catch {
    return { doneQuizzes: [], doneSteps: [], doneActions: [] };
  }
}

/**
 * Сохраняет прогресс в AsyncStorage.
 * Вызывается при каждом изменении doneSteps / doneQuizzes / doneActions.
 */
export async function saveProgress(snapshot: ProgressSnapshot): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(snapshot));
  } catch {
    // ignore — локальное хранилище может быть недоступно/заполнено
  }
}