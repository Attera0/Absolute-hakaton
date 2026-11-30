import { formatMoney } from '@/src/lib/format';
import type { Localized, Locale, ProfileId } from '@/src/types';

/**
 * Всё, что нужно правилу подсказки. Контекст собирается из вымышленных
 * операций профиля, поэтому правила не знают ничего о реальных клиентах.
 */
export type InsightRuleContext = {
  income: number;
  expenses: number;
  surplus: number;
  expenseRatio: number;
  subscriptions: number;
  subscriptionShare: number;
  subscriptionCount: number;
  cafeLast7: number;
  cafeCountLast7: number;
  cafeShare: number;
  impulseCountLast7: number;
  impulseSumLast7: number;
  shoppingTotal: number;
  shoppingWithin3DaysOfIncome: number;
  taxi: number;
  transportTotal: number;
  transferTotal: number;
  smallOpsCount: number;
  smallOpsSum: number;
  volatility: number;
  bufferMonths: number;
  activeIncomeWeeks: number;
};

export type InsightRule = {
  id: string;
  title: { ru: string; en: string };
  lessonId: string;
  action: { id: string; title: { ru: string; en: string } };
  priority: number;
  /** Профили, для которых карточка особенно уместна. */
  profiles?: ProfileId[];
  when: (ctx: InsightRuleContext) => boolean;
  summary: (ctx: InsightRuleContext, locale: Locale) => string;
  facts: (ctx: InsightRuleContext, locale: Locale) => { label: Localized; value: Localized }[];
};

function share(part: number, whole: number): number {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

function months(value: number, locale: Locale): string {
  if (value > 0 && value < 0.1) return locale === 'en' ? 'less than 0.1' : 'меньше 0,1';
  return value
    .toFixed(1)
    .replace('.', locale === 'en' ? '.' : ',');
}

function pluralRu(count: number, one: string, few: string, many: string): string {
  const mod10 = Math.abs(count) % 10;
  const mod100 = Math.abs(count) % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}

function plural(count: number, ru: { one: string; few: string; many: string }, en: { one: string; many: string }, locale: Locale): string {
  return locale === 'ru'
    ? pluralRu(count, ru.one, ru.few, ru.many)
    : count === 1
      ? en.one
      : en.many;
}

/**
 * Каталог правил. Порядок в массиве не важен: движок сортирует карточки
 * по priority и учитывает профиль.
 */
export const INSIGHT_RULES: InsightRule[] = [
  {
    id: 'impulse-week',
    title: { ru: 'Импульсивных трат больше трёх за неделю', en: 'More than three impulse buys this week' },
    lessonId: 'budget-503020',
    action: {
      id: 'cafe-home-night',
      title: { ru: 'Один ужин дома вместо доставки на этой неделе', en: 'Cook one dinner at home instead of ordering this week' },
    },
    priority: 13,
    profiles: ['impulsive', 'student'],
    when: (ctx) => ctx.impulseCountLast7 >= 3,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `За 7 дней ${ctx.impulseCountLast7} ${plural(ctx.impulseCountLast7, { one: 'трата', few: 'траты', many: 'трат' }, { one: 'impulse buy', many: 'impulse buys' }, locale)} из категорий «кафе», «покупки» и «развлечения» на ${formatMoney(ctx.impulseSumLast7, locale)}. Один домашний ужин уже сдвигает цель.`
        : `In 7 days: ${ctx.impulseCountLast7} ${plural(ctx.impulseCountLast7, { one: 'трата', few: 'траты', many: 'трат' }, { one: 'impulse buy', many: 'impulse buys' }, locale)} purchases in cafés, shopping and fun for ${formatMoney(ctx.impulseSumLast7, locale)}. One home dinner already moves the goal.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Импульсивных трат', en: 'Impulse buys' }, value: { ru: String(ctx.impulseCountLast7), en: String(ctx.impulseCountLast7) } },
      { label: { ru: 'Сумма за 7 дней', en: 'Sum for 7 days' }, value: { ru: formatMoney(ctx.impulseSumLast7, locale), en: formatMoney(ctx.impulseSumLast7, locale) } },
      { label: { ru: 'Из них кафе', en: 'Of that, cafés' }, value: { ru: formatMoney(ctx.cafeLast7, locale), en: formatMoney(ctx.cafeLast7, locale) } },
    ],
  },
  {
    id: 'subscriptions-share',
    title: { ru: 'Подписки складываются незаметно', en: 'Subscriptions add up quietly' },
    lessonId: 'subscriptions',
    action: {
      id: 'subs-audit',
      title: { ru: 'Выписать подписки и выключить одну неиспользуемую', en: 'List subscriptions and cancel one unused' },
    },
    priority: 12,
    profiles: ['firstSalary', 'student'],
    when: (ctx) => ctx.subscriptionShare >= 4 || ctx.subscriptions >= 800,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Сервисы забирают ${formatMoney(ctx.subscriptions, locale)} (${ctx.subscriptionShare}% дохода сценария). Отметьте, чем реально пользовались в этом месяце.`
        : `Services take ${formatMoney(ctx.subscriptions, locale)} — that is ${ctx.subscriptionShare}% of scenario income. Mark what you actually used this month.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Все подписки', en: 'All subscriptions' }, value: { ru: formatMoney(ctx.subscriptions, locale), en: formatMoney(ctx.subscriptions, locale) } },
      { label: { ru: 'Доля от дохода', en: 'Share of income' }, value: { ru: `${ctx.subscriptionShare}%`, en: `${ctx.subscriptionShare}%` } },
      { label: { ru: 'Списаний', en: 'Charges' }, value: { ru: String(ctx.subscriptionCount), en: String(ctx.subscriptionCount) } },
    ],
  },
  {
    id: 'payday-splurge',
    title: { ru: 'Покупки в первые дни после выплаты', en: 'Shopping in the first days after payday' },
    lessonId: 'budget-503020',
    action: {
      id: 'wait-48h',
      title: { ru: 'Отложить одну «хотелку» на 48 часов', en: 'Put one “want” on hold for 48 hours' },
    },
    priority: 11,
    profiles: ['firstSalary', 'impulsive'],
    when: (ctx) => ctx.shoppingWithin3DaysOfIncome >= 3000,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Около ${formatMoney(ctx.shoppingWithin3DaysOfIncome, locale)} ушло на покупки в первые дни после дохода. Правило 48 часов возвращает выбор.`
        : `About ${formatMoney(ctx.shoppingWithin3DaysOfIncome, locale)} went to shopping right after income. The 48-hour rule brings the choice back.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Шопинг у выплаты', en: 'Shopping after payday' }, value: { ru: formatMoney(ctx.shoppingWithin3DaysOfIncome, locale), en: formatMoney(ctx.shoppingWithin3DaysOfIncome, locale) } },
      { label: { ru: 'Весь шопинг', en: 'All shopping' }, value: { ru: formatMoney(ctx.shoppingTotal, locale), en: formatMoney(ctx.shoppingTotal, locale) } },
      { label: { ru: 'Доля расходов', en: 'Share of expenses' }, value: { ru: `${share(ctx.shoppingWithin3DaysOfIncome, ctx.expenses)}%`, en: `${share(ctx.shoppingWithin3DaysOfIncome, ctx.expenses)}%` } },
    ],
  },
  {
    id: 'no-buffer',
    title: { ru: 'Резерв почти не остаётся', en: 'Almost nothing is left over' },
    lessonId: 'safety-pillow',
    action: {
      id: 'buffer-transfer',
      title: { ru: 'Отложить 5% следующего учебного дохода в цель', en: 'Save 5% of the next training income toward the goal' },
    },
    priority: 16,
    profiles: ['student', 'impulsive'],
    when: (ctx) => ctx.income > 0 && (ctx.expenseRatio >= 85 || ctx.surplus < ctx.income * 0.1),
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Расходы ≈ ${ctx.expenseRatio}% дохода, свободными остаются ${formatMoney(Math.max(ctx.surplus, 0), locale)}. Подушка на месяц ещё не собрана.`
        : `Expenses are about ${ctx.expenseRatio}% of income, leaving ${formatMoney(Math.max(ctx.surplus, 0), locale)} free. A one-month pillow is not there yet.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Доход сценария', en: 'Scenario income' }, value: { ru: formatMoney(ctx.income, locale), en: formatMoney(ctx.income, locale) } },
      { label: { ru: 'Расходы', en: 'Expenses' }, value: { ru: formatMoney(ctx.expenses, locale), en: formatMoney(ctx.expenses, locale) } },
      { label: { ru: 'Остаток', en: 'Left over' }, value: { ru: formatMoney(ctx.surplus, locale), en: formatMoney(ctx.surplus, locale) } },
    ],
  },
  {
    id: 'buffer-under-month',
    title: { ru: 'Подушки пока меньше одного месяца', en: 'The pillow is under one month' },
    lessonId: 'safety-pillow',
    action: {
      id: 'buffer-first-week',
      title: { ru: 'Отложить первый взнос в подушку до конца недели', en: 'Make the first pillow top-up before the week ends' },
    },
    priority: 14,
    profiles: ['unevenIncome', 'firstSalary'],
    when: (ctx) => ctx.surplus > 0 && ctx.bufferMonths < 1,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Остаток сценария покрывает ≈ ${months(ctx.bufferMonths, locale)} мес. обычных трат. Первая ступень подушки — один месяц.`
        : `The scenario surplus covers ≈ ${months(ctx.bufferMonths, locale)} months of regular expenses. The first step is one month.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Резерв в месяцах', en: 'Reserve in months' }, value: { ru: `${months(ctx.bufferMonths, locale)} мес.`, en: `${months(ctx.bufferMonths, locale)} months` } },
      { label: { ru: 'Расходы сценария', en: 'Scenario expenses' }, value: { ru: formatMoney(ctx.expenses, locale), en: formatMoney(ctx.expenses, locale) } },
      { label: { ru: 'Остаток', en: 'Left over' }, value: { ru: formatMoney(ctx.surplus, locale), en: formatMoney(ctx.surplus, locale) } },
    ],
  },
  {
    id: 'income-volatility',
    title: { ru: 'Доход скачет — запас нужен раньше', en: 'Income jumps — build the reserve earlier' },
    lessonId: 'safety-pillow',
    action: {
      id: 'good-week-save',
      title: { ru: 'В удачную неделю сразу отметить взнос в цель', en: 'Mark a goal top-up right in a good week' },
    },
    priority: 15,
    profiles: ['unevenIncome'],
    when: (ctx) => ctx.volatility >= 0.35,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Выплаты в сценарии неровные: разброс ${Math.round(ctx.volatility * 100)}%. Подушку собирают в удачные недели, а не после импульса.`
        : `Payouts vary: spread ${Math.round(ctx.volatility * 100)}%. The pillow is filled in good weeks, not after an impulse.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Колебание выплат', en: 'Payout spread' }, value: { ru: `${Math.round(ctx.volatility * 100)}%`, en: `${Math.round(ctx.volatility * 100)}%` } },
      { label: { ru: 'Недель с доходом', en: 'Weeks with income' }, value: { ru: String(ctx.activeIncomeWeeks), en: String(ctx.activeIncomeWeeks) } },
      { label: { ru: 'Доход сценария', en: 'Scenario income' }, value: { ru: formatMoney(ctx.income, locale), en: formatMoney(ctx.income, locale) } },
    ],
  },
  {
    id: 'taxi-leaks',
    title: { ru: 'Такси закрывает дыры в расписании', en: 'Taxis patch up the schedule' },
    lessonId: 'budget-503020',
    action: {
      id: 'one-route',
      title: { ru: 'Заранее выбрать один маршрут без такси', en: 'Pick one route in advance without a taxi' },
    },
    priority: 9,
    profiles: ['unevenIncome'],
    when: (ctx) => ctx.taxi >= 1500,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Такси в сценарии: ${formatMoney(ctx.taxi, locale)}. Часть поездок заменяется маршрутом, особенно в недели без крупного дохода.`
        : `Taxis in the scenario: ${formatMoney(ctx.taxi, locale)}. Some rides are replaced by a route, especially in weeks without a big payout.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Такси', en: 'Taxi' }, value: { ru: formatMoney(ctx.taxi, locale), en: formatMoney(ctx.taxi, locale) } },
      { label: { ru: 'Весь транспорт', en: 'All transport' }, value: { ru: formatMoney(ctx.transportTotal, locale), en: formatMoney(ctx.transportTotal, locale) } },
      { label: { ru: 'Доля транспорта', en: 'Share of transport' }, value: { ru: `${share(ctx.transportTotal, ctx.expenses)}%`, en: `${share(ctx.transportTotal, ctx.expenses)}%` } },
    ],
  },
  {
    id: 'small-leaks',
    title: { ru: 'Мелочи собираются в заметную сумму', en: 'Small buys add up' },
    lessonId: 'budget-503020',
    action: {
      id: 'pack-snacks',
      title: { ru: 'Два дня взять перекус из дома', en: 'Bring snacks from home for two days' },
    },
    priority: 8,
    profiles: ['student', 'impulsive'],
    when: (ctx) => ctx.smallOpsCount >= 6,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `${ctx.smallOpsCount} ${plural(ctx.smallOpsCount, { one: 'операция', few: 'операции', many: 'операций' }, { one: 'small charge', many: 'small charges' }, locale)} до 400 ₽ дали ${formatMoney(ctx.smallOpsSum, locale)}. Это не «ерунда», если у цели есть срок.`
        : `${ctx.smallOpsCount} ${plural(ctx.smallOpsCount, { one: 'операция', few: 'операции', many: 'операций' }, { one: 'small charge', many: 'small charges' }, locale)} under 400 ₽ came to ${formatMoney(ctx.smallOpsSum, locale)}. Not a small thing when the goal has a deadline.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Мелких списаний', en: 'Small charges' }, value: { ru: String(ctx.smallOpsCount), en: String(ctx.smallOpsCount) } },
      { label: { ru: 'Сумма', en: 'Sum' }, value: { ru: formatMoney(ctx.smallOpsSum, locale), en: formatMoney(ctx.smallOpsSum, locale) } },
      { label: { ru: 'Доля расходов', en: 'Share of expenses' }, value: { ru: `${share(ctx.smallOpsSum, ctx.expenses)}%`, en: `${share(ctx.smallOpsSum, ctx.expenses)}%` } },
    ],
  },
  {
    id: 'transfers-planned',
    title: { ru: 'Переводы близким — тоже статья бюджета', en: 'Supporting family is a budget line too' },
    lessonId: 'budget-503020',
    action: {
      id: 'plan-transfer',
      title: { ru: 'Внести регулярный перевод в план месяца', en: 'Add the regular transfer to the monthly plan' },
    },
    priority: 7,
    when: (ctx) => ctx.transferTotal >= 1500,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Переводы в сценарии: ${formatMoney(ctx.transferTotal, locale)}. Регулярную поддержку близких планируют как нужду, а не как «внезапность».`
        : `Transfers in the scenario: ${formatMoney(ctx.transferTotal, locale)}. Regular support is planned as a need, not a “surprise”.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Переводы', en: 'Transfers' }, value: { ru: formatMoney(ctx.transferTotal, locale), en: formatMoney(ctx.transferTotal, locale) } },
      { label: { ru: 'Доля расходов', en: 'Share of expenses' }, value: { ru: `${share(ctx.transferTotal, ctx.expenses)}%`, en: `${share(ctx.transferTotal, ctx.expenses)}%` } },
    ],
  },
];

/**
 * Базовые карточки-навыки. Движок добавляет их, если по цифрам сценария
 * набралось меньше трёх подсказок.
 */
export const FALLBACK_INSIGHT_RULES: InsightRule[] = [
  {
    id: 'card-hygiene',
    title: { ru: 'Короткий навык: карта и коды', en: 'Quick skill: card and codes' },
    lessonId: 'card-safety',
    action: { id: 'no-codes', title: { ru: 'Пройти мини-квиз про безопасность карты', en: 'Take the card safety quiz' } },
    priority: 5,
    when: () => true,
    summary: (_ctx, _locale) =>
      _locale === 'ru'
        ? 'Пока разбираем учебные траты, закрепите правило: коды и CVV не отправляют даже «очень вежливой поддержке».'
        : 'While we dig into training expenses, lock the rule in: never send codes or CVV, even to a “very polite support agent”.',
    facts: () => [
      { label: { ru: 'Формат', en: 'Format' }, value: { ru: 'Чеклист, не банковский продукт', en: 'A checklist, not a bank product' } },
    ],
  },
  {
    id: 'saving-not-debt',
    title: { ru: 'Цель копят, а не «закрывают кредитом»', en: 'Goals are saved for, not “covered by a loan”' },
    lessonId: 'saving-vs-credit',
    action: { id: 'open-goal', title: { ru: 'Открыть цель и посмотреть еженедельный взнос', en: 'Open the goal and check the weekly top-up' } },
    priority: 4,
    when: () => true,
    summary: (_ctx, _locale) =>
      _locale === 'ru'
        ? 'Если срок жмёт, сначала двигают дату или сумму. Этот гид не подбирает займы и бумаги — только план из запаса.'
        : 'If the term is too tight, move the date or the amount first. This guide does not pick loans or securities — only a savings plan.',
    facts: () => [
      { label: { ru: 'Формат', en: 'Format' }, value: { ru: 'План накопления без долга', en: 'A savings plan without debt' } },
    ],
  },
  {
    id: 'goal-start',
    title: { ru: 'Цель без срока — просто желание', en: 'A goal without a term is just a wish' },
    lessonId: 'budget-503020',
    action: { id: 'set-goal-week', title: { ru: 'Задать цели сумму и срок в неделях', en: 'Give the goal an amount and a term in weeks' } },
    priority: 3,
    when: () => true,
    summary: (_ctx, _locale) =>
      _locale === 'ru'
        ? 'Сумма, срок и уже накопленное превращаются в понятный еженедельный взнос. Начните с одной цели, а не с пяти.'
        : 'Amount, term and what is already saved turn into a clear weekly top-up. Start with one goal, not five.',
    facts: () => [
      { label: { ru: 'Шаг', en: 'Step' }, value: { ru: 'Цель → срок → взнос', en: 'Goal → term → top-up' } },
    ],
  },
];

/**
 * Подсказки для детского режима 6–13 лет: те же цифры сценария, но слова
 * копилки и карманных денег. Правила выше остаются для подростков.
 */
export const KIDS_INSIGHT_RULES: InsightRule[] = [
  {
    id: 'kids-pocket-week',
    title: { ru: 'Карманные и перекусы за неделю', en: 'Pocket money and snacks this week' },
    lessonId: 'budget-503020',
    action: {
      id: 'kids-pack-snack',
      title: { ru: 'Два дня взять перекус из дома', en: 'Bring a snack from home for two days' },
    },
    priority: 13,
    when: (ctx) => ctx.surplus <= 0 && ctx.expenses > 0,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `За месяц ушло ${formatMoney(ctx.expenses, locale)}, а пришло ${formatMoney(ctx.income, locale)}: маленькие покупки понемногу съели копилку. Одна булочка заменится домашней — и цель приблизится.`
        : `This month ${formatMoney(ctx.expenses, locale)} went out and ${formatMoney(ctx.income, locale)} came in: small buys ate the piggy bank little by little. Swap one bun for one from home and the goal gets closer.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Пришло за месяц', en: 'Came in this month' }, value: { ru: formatMoney(ctx.income, locale), en: formatMoney(ctx.income, locale) } },
      { label: { ru: 'Ушло за месяц', en: 'Went out this month' }, value: { ru: formatMoney(ctx.expenses, locale), en: formatMoney(ctx.expenses, locale) } },
    ],
  },
  {
    id: 'kids-treats',
    title: { ru: 'Сладости и перекусы собираются в сумму', en: 'Sweets and snacks add up' },
    lessonId: 'budget-503020',
    action: {
      id: 'kids-one-treat',
      title: { ru: 'Выбрать одну сладость в день', en: 'Pick one treat a day' },
    },
    priority: 10,
    when: (ctx) => ctx.cafeShare >= 40 && ctx.cafeCountLast7 >= 2,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Перекусы и сладости забирают ${ctx.cafeShare}% всех денег сценария — за неделю это ${formatMoney(ctx.cafeLast7, locale)}. Половина этой суммы в копилке уже заметна.`
        : `Snacks and sweets take ${ctx.cafeShare}% of all the scenario money — that is ${formatMoney(ctx.cafeLast7, locale)} in a week. Half of that in the jar already shows.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Перекусов за 7 дней', en: 'Snacks in 7 days' }, value: { ru: String(ctx.cafeCountLast7), en: String(ctx.cafeCountLast7) } },
      { label: { ru: 'Сумма за 7 дней', en: 'Sum in 7 days' }, value: { ru: formatMoney(ctx.cafeLast7, locale), en: formatMoney(ctx.cafeLast7, locale) } },
    ],
  },
  {
    id: 'kids-wants',
    title: { ru: 'Хотелки за неделю', en: 'Wants this week' },
    lessonId: 'budget-503020',
    action: {
      id: 'kids-wait-tomorrow',
      title: { ru: 'Подождать до завтра перед покупкой', en: 'Wait until tomorrow before buying' },
    },
    priority: 11,
    when: (ctx) => ctx.impulseCountLast7 >= 2,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `За 7 дней ${ctx.impulseCountLast7} ${pluralRu(ctx.impulseCountLast7, 'покупка', 'покупки', 'покупок')} из развлечений и магазинов на ${formatMoney(ctx.impulseSumLast7, locale)}. Это уже кусочек самоката — можно отложить в копилку.`
        : `In 7 days: ${ctx.impulseCountLast7} fun or shop ${ctx.impulseCountLast7 === 1 ? 'purchase' : 'purchases'} for ${formatMoney(ctx.impulseSumLast7, locale)}. That is a piece of your scooter — it can go into the jar.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Хотелок за 7 дней', en: 'Wants in 7 days' }, value: { ru: String(ctx.impulseCountLast7), en: String(ctx.impulseCountLast7) } },
      { label: { ru: 'Сумма', en: 'Sum' }, value: { ru: formatMoney(ctx.impulseSumLast7, locale), en: formatMoney(ctx.impulseSumLast7, locale) } },
    ],
  },
  {
    id: 'kids-money-left',
    title: { ru: 'Денежки ещё остались', en: 'There is still money left' },
    lessonId: 'budget-503020',
    action: {
      id: 'kids-save-half',
      title: { ru: 'Отложить в копилку половину остатка', en: 'Put half of what is left into the jar' },
    },
    priority: 9,
    when: (ctx) => ctx.surplus > 0 && ctx.income > 0 && ctx.surplus / ctx.income >= 0.15,
    summary: (ctx, locale) =>
      locale === 'ru'
        ? `Осталось ${formatMoney(ctx.surplus, locale)} — отличный повод положить половину в копилку. Так копилка на мечту растёт без больших усилий.`
        : `${formatMoney(ctx.surplus, locale)} left over — a great reason to put half into the jar. That way the dream jar grows without much effort.`,
    facts: (ctx, locale) => [
      { label: { ru: 'Остаток', en: 'Left over' }, value: { ru: formatMoney(ctx.surplus, locale), en: formatMoney(ctx.surplus, locale) } },
      { label: { ru: 'Если отложить половину', en: 'If half goes to the jar' }, value: { ru: formatMoney(Math.round(ctx.surplus / 2), locale), en: formatMoney(Math.round(ctx.surplus / 2), locale) } },
    ],
  },
  {
    id: 'kids-piggy-start',
    title: { ru: 'Первая копилка', en: 'Your first piggy bank' },
    lessonId: 'budget-503020',
    action: { id: 'kids-open-goal', title: { ru: 'Посмотреть план копилки', en: 'Open the piggy bank plan' } },
    priority: 8,
    when: () => true,
    summary: (_ctx, locale) =>
      locale === 'ru'
        ? 'Копить просто: каждый раз кладёшь немного в копилку. Чем меньше взнос, тем дольше копить — но мечта всё ближе.'
        : 'Saving is simple: add a little to the jar each time. A smaller top-up means a bit longer, but the dream still gets closer.',
    facts: () => [
      { label: { ru: 'Шаг', en: 'Step' }, value: { ru: 'Мечта → сколько стоит → в неделю', en: 'Dream → price → per week' } },
    ],
  },
];
