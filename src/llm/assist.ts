import { findForbiddenTopics } from '@/src/data/forbiddenTopics';
import {
  classifyIntent,
  friendlyRefusal,
  isBlockedIntent,
  isSelfAbout,
} from '@/src/guardrails/classify';
import type { AgeGroup, Insight, Locale, Profile } from '@/src/types';

import { completeChat, completeVisionChat, isLlmConfigured } from './client';
import {
  templateChatAnswer,
  templateClarification,
  templateInsightSummary,
  templateVisionAnswer,
} from './fallback';
import {
  systemPrompt,
  type ChatContext,
  chatUserPrompt,
  insightWordingUser,
  visionUserPrompt,
} from './prompts';

export type AssistResult = {
  text: string;
  blocked: boolean;
  source: 'guardrail' | 'llm' | 'template';
};

export type AnswerExtras = {
  /** Готовый блок цифр бюджета для промпта. */
  budgetBlock?: string;
  /** Готовый блок цели для промпта. */
  goalBlock?: string;
  /** История диалога. */
  history?: { role: 'user' | 'assistant'; text: string }[];
  /** Язык ответа: по умолчанию русский. */
  locale?: Locale;
  /** Возрастной режим: детская или подростковая манера. По умолчанию — режим профиля. */
  ageGroup?: AgeGroup;
  /** Настоящий возраст пользователя, если известен. */
  age?: number | null;
};

/** Чтобы отказы не повторялись подряд, выбираем вариант по счётчику. */
let refusalTick = 0;

export async function wordInsight(
  profile: Profile,
  insight: Insight,
  locale: Locale = 'ru'
): Promise<string> {
  if (!isLlmConfigured()) return templateInsightSummary(insight);

  const text = await completeChat(
    systemPrompt(locale, profile.ageGroup),
    insightWordingUser(profile, insight, locale)
  );
  if (text && findForbiddenTopics(text).length === 0) return text;

  return templateInsightSummary(insight);
}

function buildContext(
  profile: Profile,
  insights: Insight[],
  extras: AnswerExtras
): ChatContext {
  return {
    profile,
    locale: extras.locale ?? 'ru',
    ageGroup: extras.ageGroup ?? profile.ageGroup,
    age: extras.age ?? null,
    insights,
    budgetBlock: extras.budgetBlock,
    goalBlock: extras.goalBlock,
    history: extras.history,
  };
}

/**
 * Сначала работает фильтр запретов, потом — LLM, а при любой ошибке
 * или отсутствии ключа включается локальный ответ.
 */
export async function answerQuestion(
  question: string,
  profile: Profile,
  insights: Insight[],
  extras: AnswerExtras = {}
): Promise<AssistResult> {
  const locale = extras.locale ?? 'ru';
  const ageGroup = extras.ageGroup ?? profile.ageGroup;
  const intent = classifyIntent(question);

  if (isBlockedIntent(intent)) {
    const variant = refusalTick++;
    return { text: friendlyRefusal(intent, variant, locale), blocked: true, source: 'guardrail' };
  }

  if (intent === 'unclear') {
    // Детской версии не нужен «умный» ответ: говорим простыми словами.
    return {
      text: templateChatAnswer(question, profile, insights, locale, ageGroup),
      blocked: false,
      source: 'template',
    };
  }

  if (isLlmConfigured()) {
    const context = buildContext(profile, insights, extras);
    const text = await completeChat(
      systemPrompt(locale, ageGroup),
      chatUserPrompt(context, question),
      extras.history,
      { ageGroup, locale }
    );
    if (text) {
      // Вопрос о самом Казначее не прогоняем через фильтр запретов: модель
      // рассказывает о себе, и это не «продуктовый» ответ.
      const selfAbout = isSelfAbout(question);
      const leakedIntent = classifyIntent(text);
      if (!selfAbout && isBlockedIntent(leakedIntent)) {
        return {
          text: friendlyRefusal(leakedIntent, refusalTick++, locale),
          blocked: true,
          source: 'guardrail',
        };
      }

      if (!selfAbout && findForbiddenTopics(text).length > 0) {
        return {
          text: templateChatAnswer(question, profile, insights, locale, ageGroup),
          blocked: false,
          source: 'template',
        };
      }

      return { text, blocked: false, source: 'llm' };
    }
  }

  return {
    text:
      templateChatAnswer(question, profile, insights, locale, ageGroup) ||
      templateClarification(locale),
    blocked: false,
    source: 'template',
  };
}

/**
 * Разбор фотографии товара. Вопрос про покупку сам по себе безопасен,
 * но текст пользователя всё равно прогоняем через фильтр.
 */
export async function answerPhotoQuestion(
  question: string,
  imageBase64: string,
  mimeType: string,
  profile: Profile,
  insights: Insight[],
  extras: AnswerExtras = {}
): Promise<AssistResult> {
  const locale = extras.locale ?? 'ru';
  const ageGroup = extras.ageGroup ?? profile.ageGroup;
  const intent = classifyIntent(question);

  if (isBlockedIntent(intent)) {
    return {
      text: friendlyRefusal(intent, refusalTick++, locale),
      blocked: true,
      source: 'guardrail',
    };
  }

  if (isLlmConfigured()) {
    const context = buildContext(profile, insights, extras);
    const prompt = question || translatePromptQuestion(locale);
    const text = await completeVisionChat(
      systemPrompt(locale, ageGroup),
      visionUserPrompt(context, prompt),
      imageBase64,
      mimeType
    );
    if (text) {
      const selfAbout = isSelfAbout(question);
      const leakedIntent = classifyIntent(text);
      if (!selfAbout && isBlockedIntent(leakedIntent)) {
        return {
          text: friendlyRefusal(leakedIntent, refusalTick++, locale),
          blocked: true,
          source: 'guardrail',
        };
      }
      if (!selfAbout && findForbiddenTopics(text).length > 0) {
        return {
          text: templateVisionAnswer(question, profile, insights, locale, ageGroup),
          blocked: false,
          source: 'template',
        };
      }
      return { text, blocked: false, source: 'llm' };
    }
  }

  return {
    text: templateVisionAnswer(question, profile, insights, locale, ageGroup),
    blocked: false,
    source: 'template',
  };
}

function translatePromptQuestion(locale: Locale): string {
  return locale === 'en'
    ? 'Should I buy this now?'
    : 'Стоит ли брать это сейчас?';
}