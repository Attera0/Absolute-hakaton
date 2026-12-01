import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { CATEGORY_TEXT } from '@/src/data/categories';
import { defaultProfileFor, getProfile, START_GOALS } from '@/src/data/profiles';
import { summarizeOperations } from '@/src/engine/aggregates';
import { buildGoalPlan } from '@/src/engine/goalPlan';
import { splitContribution } from '@/src/engine/goalIf';
import { insightsForProfile } from '@/src/engine/insights';
import { formatMoney } from '@/src/lib/format';
import { translate } from '@/src/i18n';
import { wordInsight } from '@/src/llm/assist';
import { loadProgress, saveProgress } from '@/src/store/persistence';
import type {
  AgeGroup,
  Category,
  ChatMessage,
  Contribution,
  GoalInput,
  Insight,
  Locale,
  ProfileId,
} from '@/src/types';

const DEFAULT_PROFILE_ID: ProfileId = 'impulsive';

function freshGoal(ageGroup: AgeGroup = 'teen'): GoalInput {
  return { ...START_GOALS[ageGroup] };
}

function welcomeChat(locale: Locale = 'ru'): ChatMessage[] {
  return [
    {
      id: 'hello',
      role: 'assistant',
      text: translate(locale, 'fallback.hello'),
    },
  ];
}

function insightsFor(profileId: ProfileId): Insight[] {
  return insightsForProfile(getProfile(profileId));
}

export type AppState = {
  profileId: ProfileId;
  goal: GoalInput;
  contributions: Contribution[];
  /** Накоплено в подушку по правилу 70/20/10 (20% от взносов). */
  cushionSaved: number;
  /** Накоплено в «свободные» по правилу 70/20/10 (10% от взносов). */
  freeSaved: number;
  /** Режим распределения: взнос делится 70/20/10 вместо 100% в цель. */
  splitEnabled: boolean;
  doneActions: string[];
  doneQuizzes: string[];
  doneSteps: string[];
  chat: ChatMessage[];
  insightTexts: Record<string, string>;
  insights: Insight[];
  /**
   * Зеркало настройки «Режим для слабовидящих». Источник истины и хранение —
   * SettingsProvider (AsyncStorage); стор держит значение для подписчиков и
   * получает его через setVisuallyImpaired.
   */
  visuallyImpaired: boolean;
  setVisuallyImpaired: (value: boolean) => void;
  setProfile: (id: ProfileId) => void;
  /** Переключение детского/подросткового режима: сценарий и стартовая цель меняются вместе. */
  setAgeGroup: (ageGroup: AgeGroup) => void;
  /** Привести сценарий в соответствие с сохранённым режимом (после перезагрузки). */
  syncAgeGroup: (ageGroup: AgeGroup) => void;
  setGoal: (patch: Partial<GoalInput>) => void;
  addContribution: (amount: number) => void;
  setSplitEnabled: (value: boolean) => void;
  /** Перенести накопленную подушку обратно в цель (при выключении режима). */
  moveCushionToGoal: () => void;
  resetGoalProgress: () => void;
  toggleAction: (id: string) => void;
  markQuiz: (quizId: string) => void;
  completeStep: (stepId: string) => void;
  pushChat: (message: ChatMessage) => void;
  /**
   * Добавляет вопрос пользователя и возвращает историю ДО него.
   * Так вопрос уходит в LLM ровно один раз: и в чат, и в последнем
   * сообщении запроса (completeChat), без повторной копии в истории.
   */
  pushChatAsk: (
    message: ChatMessage
  ) => { role: 'user' | 'assistant'; text: string }[];
  clearChat: (locale?: Locale) => void;
  refreshInsights: () => void;
  hydrateInsightTexts: (locale?: Locale) => Promise<void>;
  hydrateProgress: () => Promise<void>;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      profileId: DEFAULT_PROFILE_ID,
      goal: freshGoal(),
      contributions: [],
      cushionSaved: 0,
      freeSaved: 0,
      splitEnabled: false,
      doneActions: [],
      doneQuizzes: [],
      doneSteps: [],
      chat: welcomeChat(),
      insightTexts: {},
      insights: insightsFor(DEFAULT_PROFILE_ID),
      visuallyImpaired: false,

      setVisuallyImpaired: (value) => set({ visuallyImpaired: value }),

      /**
       * Смена профиля сбрасывает цель, историю взносов и выполненные шаги,
       * а подсказки пересчитываются сразу — без ожидания экрана.
       */
      setProfile: (id) => {
        set({
          profileId: id,
          goal: freshGoal(),
          contributions: [],
          doneActions: [],
          doneQuizzes: [],
          doneSteps: [],
          chat: welcomeChat(),
          insightTexts: {},
          insights: insightsFor(id),
        });
        saveProgress({ doneQuizzes: [], doneSteps: [], doneActions: [] });
      },

      setAgeGroup: (ageGroup) => {
        const nextProfile = defaultProfileFor(ageGroup);
        const previous = get().chat[0];
        const locale = previous && previous.id === 'hello' && previous.locale === 'en' ? 'en' : 'ru';
        set({
          profileId: nextProfile.id,
          goal: freshGoal(ageGroup),
          contributions: [],
          doneActions: [],
          doneQuizzes: [],
          doneSteps: [],
          chat: welcomeChat(locale),
          insightTexts: {},
          insights: insightsFor(nextProfile.id),
        });
        saveProgress({ doneQuizzes: [], doneSteps: [], doneActions: [] });
      },

      /**
       * Синхронизация с настройками после перезагрузки: режим сохраняется,
       * а стор начинается с подросткового сценария. Если режим не совпадает,
       * а сценарий из чужой группы — тихо выбираем первый сценарий режима.
       * Выбранный вручную сценарий своей группы не трогаем.
       */
      syncAgeGroup: (ageGroup) => {
        const state = get();
        if (getProfile(state.profileId).ageGroup === ageGroup) return;
        const nextProfile = defaultProfileFor(ageGroup);
        const locale = state.chat[0]?.locale === 'en' ? 'en' : 'ru';
        set({
          profileId: nextProfile.id,
          goal: freshGoal(ageGroup),
          contributions: [],
          doneActions: [],
          doneQuizzes: [],
          doneSteps: [],
          chat: welcomeChat(locale),
          insightTexts: {},
          insights: insightsFor(nextProfile.id),
        });
        void saveProgress({ doneQuizzes: [], doneSteps: [], doneActions: [] });
      },

      setGoal: (patch) => {
        const state = get();
        const next: GoalInput = { ...state.goal, ...patch };
        const targetAmount = Number.isFinite(next.targetAmount)
          ? Math.max(0, Math.round(next.targetAmount))
          : state.goal.targetAmount;
        const weeks = Number.isFinite(next.weeks)
          ? Math.max(1, Math.round(next.weeks))
          : state.goal.weeks;
        const rawSaved = Number.isFinite(next.savedAmount)
          ? next.savedAmount
          : state.goal.savedAmount;
        const savedAmount = Math.min(Math.max(0, Math.round(rawSaved)), targetAmount);

        set({ goal: { ...next, targetAmount, weeks, savedAmount } });
      },

      addContribution: (amount) => {
        const value = Math.max(0, Math.round(amount));
        if (value === 0) return;

        const state = get();
        // Режим 70/20/10: фактическая сумма делится на цель/подушку/свободные —
        // в цель идёт только 70-процентная доля. Без режима — всё в цель.
        const split = state.splitEnabled ? splitContribution(value) : null;
        const toGoal = split ? split.goal : value;
        const savedAmount = Math.min(state.goal.targetAmount, state.goal.savedAmount + toGoal);
        if (savedAmount === state.goal.savedAmount && !split) return;

        set({
          goal: { ...state.goal, savedAmount },
          cushionSaved: state.cushionSaved + (split?.cushion ?? 0),
          freeSaved: state.freeSaved + (split?.free ?? 0),
          contributions: [
            ...state.contributions,
            {
              id: `contrib-${Date.now()}-${state.contributions.length}`,
              amount: value,
              date: new Date().toISOString(),
            },
          ],
        });
      },

      setSplitEnabled: (value) => set({ splitEnabled: value }),

      /**
       * Подушка возвращается в цель: сумма добавляется к savedAmount
       * (в пределах остатка цели), счётчик подушки обнуляется.
       */
      moveCushionToGoal: () => {
        const state = get();
        const cushion = Math.round(state.cushionSaved);
        if (cushion <= 0) return;
        const savedAmount = Math.min(
          state.goal.targetAmount,
          state.goal.savedAmount + cushion
        );
        const moved = savedAmount - state.goal.savedAmount;
        set({
          goal: { ...state.goal, savedAmount },
          cushionSaved: state.cushionSaved - moved,
          contributions:
            moved > 0
              ? [
                  ...state.contributions,
                  {
                    id: `contrib-cushion-${Date.now()}`,
                    amount: moved,
                    date: new Date().toISOString(),
                  },
                ]
              : state.contributions,
        });
      },

      resetGoalProgress: () =>
        set({
          goal: { ...get().goal, savedAmount: 0 },
          contributions: [],
          cushionSaved: 0,
          freeSaved: 0,
        }),

      toggleAction: (id) => {
        const done = get().doneActions;
        set({
          doneActions: done.includes(id) ? done.filter((item) => item !== id) : [...done, id],
        });
      },

      markQuiz: (quizId) => {
        const done = get().doneQuizzes;
        if (!done.includes(quizId)) {
          const next = [...done, quizId];
          set({ doneQuizzes: next });
          saveProgress({ doneQuizzes: next, doneSteps: get().doneSteps, doneActions: get().doneActions });
        }
      },

      completeStep: (stepId) => {
        const done = get().doneSteps;
        if (!done.includes(stepId)) {
          const next = [...done, stepId];
          set({ doneSteps: next });
          saveProgress({ doneQuizzes: get().doneQuizzes, doneSteps: next, doneActions: get().doneActions });
        }
      },

      pushChat: (message) => set({ chat: [...get().chat, message] }),

      pushChatAsk: (message) => {
        const before = selectChatHistory(get());
        set({ chat: [...get().chat, message] });
        return before;
      },

      clearChat: (locale?: Locale) => set({ chat: welcomeChat(locale) }),

      refreshInsights: () => set({ insights: insightsFor(get().profileId) }),

      hydrateProgress: async () => {
        const progress = await loadProgress();
        set({
          doneQuizzes: progress.doneQuizzes,
          doneSteps: progress.doneSteps,
          doneActions: progress.doneActions,
        });
      },

      hydrateInsightTexts: async (locale: Locale = 'ru') => {
        const { profileId, insights } = get();
        const profile = getProfile(profileId);
        const entries = await Promise.all(
          insights.map(
            async (insight) => [insight.id, await wordInsight(profile, insight, locale)] as const
          )
        );

        // Пока шёл запрос, пользователь мог сменить профиль — не перезаписываем.
        if (get().profileId !== profileId) return;
        set({ insightTexts: Object.fromEntries(entries) });
      },
    }),
    {
      name: '@tvoretsky/app/v4',
      storage: createJSONStorage(() => AsyncStorage),
      version: 4,
      migrate: (persistedState, version) => {
        const state = persistedState as Partial<AppState> | null;
        if (!state) return {} as AppState;
        const migrated: Partial<AppState> = { ...state };
        // Версия 1 → 2: добавляем зеркало режима для слабовидящих.
        if ((version as number) < 2) {
          migrated.visuallyImpaired = false;
        }
        // Версия 2 → 3: настройки безопасности ПИН-кода и новых полей.
        if ((version as number) < 3) {
          migrated.visuallyImpaired = migrated.visuallyImpaired ?? false;
        }
        // Версия 3 → 4: режим 70/20/10 — накопления подушки и свободных.
        if ((version as number) < 4) {
          migrated.cushionSaved = 0;
          migrated.freeSaved = 0;
          migrated.splitEnabled = false;
        }
        return migrated as AppState;
      },
    }
  )
);

/** Прогресс накопления от 0 до 1 для прогресс-бара. */
export function selectGoalProgress(state: AppState): number {
  if (state.goal.targetAmount <= 0) return 0;
  return Math.min(Math.max(state.goal.savedAmount / state.goal.targetAmount, 0), 1);
}

/** Живые цифры бюджета для промпта ИИ-помощника. */
export function selectBudgetBlock(state: AppState, locale: Locale = 'ru'): string {
  const profile = getProfile(state.profileId);
  const snapshot = summarizeOperations(profile.operations);
  const topCategories = (Object.entries(snapshot.byCategory) as [string, number][])
    .filter(([category, value]) => category !== 'income' && value > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([category, value]) => `${CATEGORY_TEXT[category as Category]?.[locale] ?? category} — ${formatMoney(value)}`)
    .join(', ');

  return [
    translate(locale, 'prompt.budget.lines', {
      income: formatMoney(snapshot.income),
      expenses: formatMoney(snapshot.expenses),
      surplus: formatMoney(snapshot.surplus),
      subs: formatMoney(snapshot.subscriptions),
    }),
    topCategories
      ? translate(locale, 'prompt.budget.top', { list: topCategories })
      : '',
  ]
    .filter(Boolean)
    .join('. ');
}

/** Текст про текущую цель — чтобы ИИ считал, а не фантазировал. */
export function selectGoalBlock(state: AppState, locale: Locale = 'ru'): string {
  const plan = buildGoalPlan(state.goal, getProfile(state.profileId).operations, locale);
  const percent =
    state.goal.targetAmount > 0
      ? Math.round((state.goal.savedAmount / state.goal.targetAmount) * 100)
      : 0;
  return translate(locale, 'prompt.goalBlock', {
    title: state.goal.title,
    amount: formatMoney(state.goal.targetAmount),
    weeks: state.goal.weeks,
    saved: formatMoney(state.goal.savedAmount),
    percent,
    weekly: formatMoney(plan.weeklyAmount),
    remaining: formatMoney(plan.remaining),
  }) + (plan.realistic
    ? `. ${translate(locale, 'prompt.goalRealistic')}`
    : `. ${translate(locale, 'prompt.goalUnrealistic', { warning: plan.warning ?? '' })}`);
}

/** История диалога в формате для LLM (без служебного приветствия). */
export function selectChatHistory(
  state: AppState,
  locale: Locale = 'ru'
): { role: 'user' | 'assistant'; text: string }[] {
  const MAX_ASSISTANT_LEN = 350;
  return state.chat
    .filter((message) => message.id !== 'hello' && message.text.trim().length > 0)
    .slice(-6)
    .map((message) => {
      let text: string;
      if (message.imageUri) {
        text = `${message.text} ${translate(locale, 'fallback.attachedPhoto')}`;
      } else {
        text = message.text;
      }
      // Ограничиваем длину сообщений ассистента, чтобы не раздувать контекст.
      if (message.role === 'assistant' && text.length > MAX_ASSISTANT_LEN) {
        text = text.slice(0, MAX_ASSISTANT_LEN - 1).trim() + '…';
      }
      return { role: message.role, text };
    });
}
