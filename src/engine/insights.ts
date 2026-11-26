import {
  FALLBACK_INSIGHT_RULES,
  INSIGHT_RULES,
  KIDS_INSIGHT_RULES,
  type InsightRule,
  type InsightRuleContext,
} from '@/src/data/rules';
import type { Insight, Locale, Operation, Profile, ProfileId } from '@/src/types';

import { incomeVolatility, summarizeOperations } from './aggregates';

function pct(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

/** Собирает цифры-факты из вымышленных операций выбранного профиля. */
export function buildInsightContext(operations: Operation[]): InsightRuleContext {
  const snap = summarizeOperations(operations);
  const bufferMonths =
    snap.surplus > 0 && snap.expenses > 0 ? snap.surplus / snap.expenses : 0;

  return {
    income: snap.income,
    expenses: snap.expenses,
    surplus: snap.surplus,
    expenseRatio: pct(snap.expenses, snap.income),
    subscriptions: snap.subscriptions,
    subscriptionShare: pct(snap.subscriptions, snap.income),
    subscriptionCount: snap.subscriptionCount,
    cafeLast7: snap.cafeLast7,
    cafeCountLast7: snap.cafeCountLast7,
    cafeShare: pct(snap.byCategory.cafe, snap.income),
    impulseCountLast7: snap.impulseCountLast7,
    impulseSumLast7: snap.impulseSumLast7,
    shoppingTotal: snap.shoppingTotal,
    shoppingWithin3DaysOfIncome: snap.shoppingWithin3DaysOfIncome,
    taxi: snap.taxi,
    transportTotal: snap.byCategory.transport,
    transferTotal: snap.transferTotal,
    smallOpsCount: snap.smallOpsCount,
    smallOpsSum: snap.smallOpsSum,
    volatility: incomeVolatility(snap.weeklyIncomes),
    bufferMonths,
    activeIncomeWeeks: snap.weeklyIncomes.filter((value) => value > 0).length,
  };
}

function toInsight(rule: InsightRule, ctx: InsightRuleContext, profileId: ProfileId, locale: Locale): Insight {
  const profileBoost = rule.profiles?.includes(profileId) ? 3 : 0;
  return {
    id: rule.id,
    title: rule.title[locale],
    summary: rule.summary(ctx, locale),
    facts: rule.facts(ctx, locale).map((fact) => ({ label: fact.label[locale], value: fact.value[locale] })),
    action: { id: rule.action.id, title: rule.action.title[locale] },
    lessonId: rule.lessonId,
    priority: rule.priority + profileBoost,
  };
}

/**
 * Отбирает 3–5 приоритетных карточек: сначала правила, которые сработали
 * по цифрам профиля, затем базовые карточки-навыки, если их меньше трёх.
 */
export function buildInsights(profile: Profile, operations: Operation[], locale: Locale = 'ru'): Insight[] {
  const ctx = buildInsightContext(operations);
  const byId = new Map<string, Insight>();
  // Детские сценарии получают свои подсказки: те же цифры, но слова
  // копилки и карманных денег вместо подушек и зарплат. В их наборе уже
  // есть базовая карточка, поэтому fallback-правила взрослым и остаются.
  const kids = profile.ageGroup === 'kids';
  const rules = kids ? KIDS_INSIGHT_RULES : [...INSIGHT_RULES, ...FALLBACK_INSIGHT_RULES];

  for (const rule of rules) {
    if (byId.size >= 5) break;
    if (!rule.when(ctx)) continue;
    // Fallback-правила подставляются, только если не хватает трёх карточек.
    const isFallback = FALLBACK_INSIGHT_RULES.includes(rule);
    if (isFallback && byId.size >= 3) break;
    if (!byId.has(rule.id)) byId.set(rule.id, toInsight(rule, ctx, profile.id, locale));
  }

  return [...byId.values()]
    .sort((a, b) => b.priority - a.priority)
    .slice(0, 5);
}

export function insightsForProfile(profile: Profile, locale: Locale = 'ru'): Insight[] {
  return buildInsights(profile, profile.operations, locale);
}
