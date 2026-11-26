import { formatMoney } from '@/src/lib/format';
import { translate } from '@/src/i18n';
import type { GoalInput, GoalPlan, Locale, Operation } from '@/src/types';

import { summarizeOperations } from './aggregates';

/** Среднее число недель в месяце — нужно, чтобы сравнить взнос с остатком. */
const WEEKS_PER_MONTH = 4.3;

export function estimateMonthlySurplus(operations: Operation[]): number {
  return summarizeOperations(operations).surplus;
}

/**
 * Превращает цель в еженедельный взнос и честно предупреждает, если
 * по учебному сценарию план не сходится. Никаких кредитов и инвестиций:
 * только сумма, срок и уже накопленное.
 */
export function buildGoalPlan(input: GoalInput, operations: Operation[], locale: Locale = 'ru'): GoalPlan {
  const targetAmount = Number.isFinite(input.targetAmount)
    ? Math.max(0, Math.round(input.targetAmount))
    : 0;
  const savedAmount = Number.isFinite(input.savedAmount)
    ? Math.min(Math.max(0, Math.round(input.savedAmount)), targetAmount)
    : 0;
  const remaining = Math.max(targetAmount - savedAmount, 0);
  const weeks = Math.max(1, Math.round(Number.isFinite(input.weeks) ? input.weeks : 1));
  const weeklyAmount = remaining === 0 ? 0 : Math.ceil(remaining / weeks);

  const monthlySurplus = estimateMonthlySurplus(operations);
  const weeklySurplus = Math.max(monthlySurplus / WEEKS_PER_MONTH, 0);
  const realistic =
    remaining === 0 || (weeklySurplus > 0 && weeklyAmount <= weeklySurplus);

  let suggestedWeeks: number | undefined;
  let warning: string | undefined;

  if (!realistic) {
    if (weeklySurplus > 0) {
      suggestedWeeks = Math.max(1, Math.ceil(remaining / weeklySurplus));
      warning = translate(locale, 'goalPlan.warningAbove', {
        surplus: formatMoney(monthlySurplus, locale),
        weekly: formatMoney(weeklyAmount, locale),
        weeklySurplus: formatMoney(weeklySurplus, locale),
        weeks: suggestedWeeks,
      });
    } else {
      warning = translate(locale, 'goalPlan.warningEmpty');
    }
  }

  const steps = [
    {
      id: 'name-why',
      title: translate(locale, 'goalPlan.nameWhy'),
    },
    {
      id: 'split-week',
      title:
        remaining === 0
          ? translate(locale, 'goalPlan.splitWeekDone')
          : translate(locale, 'goalPlan.splitWeek', { amount: formatMoney(weeklyAmount, locale) }),
    },
    {
      id: 'payday-habit',
      title: translate(locale, 'goalPlan.paydayHabit'),
    },
    {
      id: 'one-cut',
      title: translate(locale, 'goalPlan.oneCut'),
    },
    {
      id: 'no-debt',
      title: translate(locale, 'goalPlan.noDebt'),
    },
  ];

  return {
    weeklyAmount,
    weeks,
    remaining,
    surplus: monthlySurplus,
    realistic,
    warning,
    suggestedWeeks,
    steps,
  };
}
