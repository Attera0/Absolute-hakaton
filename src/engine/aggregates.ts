import type { Category, Operation } from '@/src/types';

export type CategoryTotals = Record<Category, number>;

export type MoneySnapshot = {
  income: number;
  expenses: number;
  surplus: number;
  byCategory: CategoryTotals;
  cafeLast7: number;
  cafeCountLast7: number;
  impulseCountLast7: number;
  impulseSumLast7: number;
  subscriptions: number;
  subscriptionCount: number;
  taxi: number;
  shoppingTotal: number;
  shoppingWithin3DaysOfIncome: number;
  transferTotal: number;
  smallOpsCount: number;
  smallOpsSum: number;
  weeklyIncomes: number[];
};

const EMPTY: CategoryTotals = {
  income: 0,
  food: 0,
  cafe: 0,
  transport: 0,
  subscriptions: 0,
  fun: 0,
  shopping: 0,
  transfers: 0,
  education: 0,
  housing: 0,
  other: 0,
};

function daysBetween(a: string, b: string): number {
  const da = new Date(a).getTime();
  const db = new Date(b).getTime();
  return Math.abs(db - da) / (1000 * 60 * 60 * 24);
}

function weekIndex(date: string, maxDate: string): number {
  return Math.floor(daysBetween(date, maxDate) / 7);
}

export function summarizeOperations(operations: Operation[]): MoneySnapshot {
  const byCategory: CategoryTotals = { ...EMPTY };
  let income = 0;
  let expenses = 0;
  const incomeDates: string[] = [];
  const dates = operations.map((o) => o.date).sort();
  const maxDate = dates[dates.length - 1] ?? '2026-11-26';
  const weeklyIncomes = [0, 0, 0, 0, 0];
  let subscriptionCount = 0;
  let smallOpsCount = 0;
  let smallOpsSum = 0;

  for (const op of operations) {
    if (op.amount > 0) {
      income += op.amount;
      byCategory.income += op.amount;
      incomeDates.push(op.date);
      const w = Math.min(weekIndex(op.date, maxDate), weeklyIncomes.length - 1);
      weeklyIncomes[w] += op.amount;
    } else {
      const spent = -op.amount;
      expenses += spent;
      byCategory[op.category] += spent;
      if (op.category === 'subscriptions') subscriptionCount += 1;
      if (spent > 0 && spent <= 400) {
        smallOpsCount += 1;
        smallOpsSum += spent;
      }
    }
  }

  let cafeLast7 = 0;
  let cafeCountLast7 = 0;
  let impulseCountLast7 = 0;
  let impulseSumLast7 = 0;
  let taxi = 0;
  let shoppingWithin3DaysOfIncome = 0;

  for (const op of operations) {
    if (op.amount >= 0) continue;
    const spent = -op.amount;
    const fromEnd = daysBetween(op.date, maxDate);
    if (op.category === 'cafe' && fromEnd <= 7) {
      cafeLast7 += spent;
      cafeCountLast7 += 1;
    }
    if ((op.category === 'cafe' || op.category === 'shopping' || op.category === 'fun') && fromEnd <= 7) {
      impulseCountLast7 += 1;
      impulseSumLast7 += spent;
    }
    if (op.category === 'transport' && /такси/i.test(op.title)) {
      taxi += spent;
    }
    if (op.category === 'shopping') {
      const nearPayday = incomeDates.some((d) => daysBetween(d, op.date) <= 3);
      if (nearPayday) shoppingWithin3DaysOfIncome += spent;
    }
  }

  return {
    income,
    expenses,
    surplus: income - expenses,
    byCategory,
    cafeLast7,
    cafeCountLast7,
    impulseCountLast7,
    impulseSumLast7,
    subscriptions: byCategory.subscriptions,
    subscriptionCount,
    taxi,
    shoppingTotal: byCategory.shopping,
    shoppingWithin3DaysOfIncome,
    transferTotal: byCategory.transfers,
    smallOpsCount,
    smallOpsSum,
    weeklyIncomes,
  };
}

export function incomeVolatility(weeklyIncomes: number[]): number {
  const active = weeklyIncomes.filter((v) => v > 0);
  if (active.length < 2) return 0;
  const mean = active.reduce((a, b) => a + b, 0) / active.length;
  if (mean === 0) return 0;
  const variance =
    active.reduce((acc, v) => acc + (v - mean) ** 2, 0) / active.length;
  return Math.sqrt(variance) / mean;
}
