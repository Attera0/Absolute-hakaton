import type { LessonCopy, LessonText } from '@/src/data/types';
import type { AgeGroup, Locale } from '@/src/types';

/**
 * Уроки в живом молодёжном стиле: узнаваемые бытовые ситуации, суммы в ₽
 * и короткие практические челленджи. Без рекламы продуктов, без инвестиций
 * и кредитов. Каждый урок хранит обе локали с одинаковыми id.
 *
 * `ageGroup` делит курс на два: подростковый (14–17) и детский (6–13).
 * Вкладка «Учёба» и счётчик зачётов считают только уроки своей группы.
 */

/** Короткий форматтер денег для виджетов: 12345 → «12 345». */
function format(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

/**
 * Английские разборы для игры «нужное или хотелка» урока 50/30/20:
 * русские тексты живут прямо в ru-виджете, переводы — здесь, чтобы не
 * дублировать структуру карточек.
 */
const EN_BASKET: Record<string, { why: string }> = {
  b1: { why: 'Without the pass you cannot get to school — this is the base, always in the budget.' },
  b2: { why: 'A skin changes the picture, not the day. Impulse: 24-hour pause first, decision after.' },
  b3: { why: 'Food every day is a need. Such spending is planned first.' },
  b4: { why: 'Late delivery is a classic impulse: hunger + scrolling = minus 1,100 ₽.' },
  b5: { why: 'The first coffee is a habit, the fourth is an impulse. A coffee cap saves 2–3K a month.' },
  b6: { why: 'It ran out — so it is needed now. A need takes priority over wants.' },
};

export const LESSON_TEXTS: LessonText[] = [
  {
    ru: {
      id: 'cs2-eco-round',
      title: 'Первая зарплата: три дня спустя',
      summary:
        'Пришло 45 000 ₽ в пятницу, а к среде на карте 6 000 ₽. Разбираем приём «сначала заплати себе» с формулой.',
      minutes: 3,
      quizId: 'quiz-cs2',
      ageGroup: 'teen',
      body: [
        'Пятница, 18:00. На карту падает первая зарплата — 45 000 ₽. В субботу поездка с друзьями: 4 000 ₽. В маркетплейсе «скидка 50% только сегодня» — ещё 3 500 ₽. Доставка еды ночью — 1 200 ₽. К среде остаётся 6 000 ₽ на две недели.',
        'Финансовый приём «сначала заплати себе»: в день дохода переводим в запас фиксированную долю до любых трат. Формула: Взнос = Доход × Доля. Например, 45 000 × 0,10 = 4 500 ₽ уходит в запас в первый же вечер, и на остальное остаётся 40 500 ₽.',
        'Почему это работает: траты растягиваются на то, что осталось, а не наоборот. Если откладывать «что останется», остаток почти всегда ноль; если откладывать первым действием — запас растёт даже при тех же тратах.',
        'Правило на каждый месяц: Взнос = Доход × 10%. Через четыре месяца это уже 18 000 ₽ — почти месяц обычных трат этого сценария.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-cs2-saverate',
          title: 'Потяни и посмотри: сколько накопится за год',
          minLabel: '5%',
          maxLabel: '30%',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `Откладываешь ${value}% от 45 000 ₽ — это ${format(value * 450)} ₽ в месяц и ${format(value * 450 * 12)} ₽ за год.`
              : `You save ${value}% of 45,000 ₽ — that is ${format(value * 450)} ₽ a month and ${format(value * 450 * 12)} ₽ a year.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Даже 5% каждый месяц — это 27 000 ₽ за год. Больше доля — быстрее подушка, но в реальной жизни не задирай её до нуля.'
              : 'Even 5% a month is 27,000 ₽ a year. A bigger share fills the pillow faster, but in real life do not push it to zero.',
        },
      ],
    },
    en: {
      id: 'cs2-eco-round',
      title: 'First salary: three days later',
      summary:
        '45,000 ₽ landed on Friday, and by Wednesday the card shows 6,000 ₽. The “pay yourself first” method, with a formula.',
      minutes: 3,
      quizId: 'quiz-cs2',
      ageGroup: 'teen',
      body: [
        'Friday, 6 p.m. The first salary lands: 45,000 ₽. Saturday with friends: 4,000 ₽. A marketplace “50% off today only”: another 3,500 ₽. Late-night food delivery: 1,200 ₽. By Wednesday 6,000 ₽ have to last two weeks.',
        'The “pay yourself first” method: on payday, move a fixed share into savings before any spending. Formula: Top-up = Income × Share. For example, 45,000 × 0.10 = 4,500 ₽ goes into savings the very first evening, leaving 40,500 ₽ for everything else.',
        'Why it works: spending stretches to what is left, not the other way round. If you save “what remains”, the remainder is almost always zero; if you save first, the reserve grows even with the same spending.',
        'A rule for every month: Top-up = Income × 10%. Four months later that is 18,000 ₽ — almost a month of ordinary spending in this scenario.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-cs2-saverate',
          title: 'Drag and see: what adds up in a year',
          minLabel: '5%',
          maxLabel: '30%',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `Откладываешь ${value}% от 45 000 ₽ — это ${format(value * 450)} ₽ в месяц и ${format(value * 450 * 12)} ₽ за год.`
              : `You save ${value}% of 45,000 ₽ — that is ${format(value * 450)} ₽ a month and ${format(value * 450 * 12)} ₽ a year.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Даже 5% каждый месяц — это 27 000 ₽ за год. Больше доля — быстрее подушка, но в реальной жизни не задирай её до нуля.'
              : 'Even 5% a month is 27,000 ₽ a year. A bigger share fills the pillow faster, but in real life do not push it to zero.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'rpg-grind',
      title: 'Мелкие траты по 300 ₽',
      summary:
        'Кофе, доставка, такси «чуть-чуть» — почему они незаметны по отдельности и разорительны вместе.',
      minutes: 3,
      quizId: 'quiz-rpg',
      ageGroup: 'teen',
      body: [
        'Утро: кофе с собой 300 ₽. Обед в доставке 450 ₽. Вечером такси, потому что лень идти 15 минут, — 280 ₽. Каждая трата кажется мелочью. За месяц таких «мелочей» набегает 12 000–15 000 ₽.',
        'Финансовый приём «недельный аудит мелочей»: раз в неделю складываем мелкие списания одной суммой. Формула: Мелочи за месяц = Сумма за день × 30. Кофе 300 ₽ в день — это 9 000 ₽ в месяц, дороже проездного в четыре раза.',
        'Приём «налог на импульс»: каждая незапланированная покупка тянет за собой равный перевод в копилку. Купил кофе за 300 ₽ — отправь 300 ₽ в запас. Привычка либо сожмётся, либо начнёт финансироваться честно.',
        'Второе правило: одна цифра за неделю работает сильнее сорока отдельных списаний. 3 000 ₽ мелочей за неделю = 12 000 ₽ урезанного бюджета в следующем месяце.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-rpg-sort',
          title: 'Разложи траты: обязательные или импульс',
          leftLabel: 'Обязательные',
          rightLabel: 'Импульс',
          items: [
            { id: 's1', label: 'Проездной на месяц — 640 ₽' },
            { id: 's2', label: 'Кофе «просто захотел» — 300 ₽' },
            { id: 's3', label: 'Продукты на неделю — 1 800 ₽' },
            { id: 's4', label: 'Стрим в моменте за 399 ₽' },
            { id: 's5', label: 'Такси вместо 15 минут пешком — 280 ₽' },
            { id: 's6', label: 'Доставка еды ночью — 590 ₽' },
          ],
          answers: { s1: 'left', s2: 'right', s3: 'left', s4: 'right', s5: 'right', s6: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Верно разложено! Обязательные остаются в бюджете всегда, импульс — тот, что режут первым, если у цели есть срок.'
              : 'Sorted! Needs stay in the budget no matter what; impulse is the first thing to cut when the goal has a deadline.',
        },
        {
          kind: 'week-budget',
          id: 'w-rpg-week',
          title: 'Симулятор: бюджет недели',
          scene: 'Неделя с 2 500 ₽ на всё. Цель — 3 000 ₽ в копилке к концу месяца. Отметь, что сделаешь на этой неделе.',
          choices: [
            { id: 'w1', label: 'Взять еду из дома вместо доставки', amount: 350, why: 'Контейнер из дома вместо 450 ₽ доставки — самая дешёвая экономия недели.' },
            { id: 'w2', label: 'Поехать на такси «всего один раз»', amount: -450, why: 'Одно такси = две поездки на автобусе. Импульс съедает экономию еды из дома.' },
            { id: 'w3', label: 'Отменить подписку, которую не смотрел', amount: 399, why: 'Подписка без просмотра — чистый минус. Отмена ничего не стоит.' },
            { id: 'w4', label: 'Заказать ещё один стрим в моменте', amount: -399, why: 'Второй стрим поверх первого — двойная плата за одно желание.' },
          ],
          scaleTitle: 'Копилка за 4 недели',
          goal: 3000,
          start: 0,
          verdict: (total, locale) =>
            locale === 'ru'
              ? total >= 3000
                ? `В копилке ${format(total)} ₽ — цель месяца закрыта. Каждое решение недели работает на неё.`
                : `В копилке ${format(total)} ₽ из 3 000 ₽. Убери одно «−» из недели — и цель ближе.`
              : total >= 3000
                ? `${format(total)} ₽ in the jar — the month goal is closed. Every week decision works for it.`
                : `${format(total)} ₽ of 3,000 ₽. Drop one “−” from the week and the goal is closer.`,
        },
      ],
    },
    en: {
      id: 'rpg-grind',
      title: 'Small 300 ₽ purchases',
      summary:
        'Coffee, delivery, “just a short” taxi ride — invisible one by one, ruinous together.',
      minutes: 3,
      quizId: 'quiz-rpg',
      ageGroup: 'teen',
      body: [
        'Morning coffee to go: 300 ₽. Lunch ordered in: 450 ₽. A taxi in the evening because walking for 15 minutes is too much: 280 ₽. Each one feels like a tiny treat. Over a month these “tiny treats” add up to 12,000–15,000 ₽.',
        'The “weekly small-spend audit”: once a week, add up small charges into one figure. Formula: Month of small buys = Daily sum × 30. A 300 ₽ coffee every day is 9,000 ₽ a month — four times the price of a transit pass.',
        'The “impulse tax” trick: every unplanned purchase pulls an equal transfer into savings. Bought a 300 ₽ coffee — send 300 ₽ to the goal. Either the habit shrinks, or it starts funding itself honestly.',
        'Rule two: one figure for the week beats forty separate charges. 3,000 ₽ of small buys a week means 12,000 ₽ trimmed from next month’s budget.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-rpg-sort',
          title: 'Sort the spends: needs or impulse',
          leftLabel: 'Needs',
          rightLabel: 'Impulse',
          items: [
            { id: 's1', label: 'Monthly transit pass — 640 ₽' },
            { id: 's2', label: 'A coffee “just felt like it” — 300 ₽' },
            { id: 's3', label: 'Groceries for the week — 1,800 ₽' },
            { id: 's4', label: 'A stream on the spot for 399 ₽' },
            { id: 's5', label: 'Taxi instead of 15 minutes walking — 280 ₽' },
            { id: 's6', label: 'Late-night food delivery — 590 ₽' },
          ],
          answers: { s1: 'left', s2: 'right', s3: 'left', s4: 'right', s5: 'right', s6: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Верно разложено! Обязательные остаются в бюджете всегда, импульс — тот, что режут первым, если у цели есть срок.'
              : 'Sorted! Needs stay in the budget no matter what; impulse is the first thing to cut when the goal has a deadline.',
        },
        {
          kind: 'week-budget',
          id: 'w-rpg-week',
          title: 'Simulator: the weekly budget',
          scene: 'A week with 2,500 ₽ for everything. The goal — 3,000 ₽ in the jar by the end of the month. Tick what you will do this week.',
          choices: [
            { id: 'w1', label: 'Take food from home instead of ordering in', amount: 350, why: 'A container from home instead of a 450 ₽ delivery is the cheapest saving of the week.' },
            { id: 'w2', label: 'Take a taxi “just this once”', amount: -450, why: 'One taxi = two bus rides. The impulse eats the whole food saving.' },
            { id: 'w3', label: 'Cancel the subscription you never watch', amount: 399, why: 'An unwatched subscription is a pure minus. Cancelling costs nothing.' },
            { id: 'w4', label: 'Add another streaming service on the spot', amount: -399, why: 'A second stream on top of the first — double payment for one want.' },
          ],
          scaleTitle: 'Jar in 4 weeks',
          goal: 3000,
          start: 0,
          verdict: (total, locale) =>
            locale === 'ru'
              ? total >= 3000
                ? `В копилке ${format(total)} ₽ — цель месяца закрыта. Каждое решение недели работает на неё.`
                : `В копилке ${format(total)} ₽ из 3 000 ₽. Убери одно «−» из недели — и цель ближе.`
              : total >= 3000
                ? `${format(total)} ₽ in the jar — the month goal is closed. Every week decision works for it.`
                : `${format(total)} ₽ of 3,000 ₽. Drop one “−” from the week and the goal is closer.`,
        },
      ],
    },
  },
  {
    ru: {
      id: 'survival-resources',
      title: 'Поездка с друзьями на выходные',
      summary:
        '250 ₽ доплаты до бесплатной доставки, «потом скинемся» и другие ловушки совместных выходных.',
      minutes: 3,
      quizId: 'quiz-survival',
      ageGroup: 'teen',
      body: [
        'Четверо друзей едут на выходные за город. Итоговая сумма размытая: «примерно 5 000 с человека». Онлайн одна бронь, на месте — доплаты: парковка, мангал, ещё одна ночь. В конце просят 7 800 ₽ вместо 5 000 ₽, и никто не помнит почему.',
        'Финансовый приём «фиксированный лимит до выезда»: до поездки записываем верхнюю границу и держим её на отдельной карте. Формула: Лимит = Транспорт + Жильё + Еда + 10% запаса. Для этой поездки: 1 500 + 3 000 + 900 + 540 ≈ 5 940 ₽.',
        'Размытость чужих решений лечится цифрой: когда тратит «команда», ты один не чувствуешь сумму. Своя строка в калькуляторе возвращает контроль: всё, что выше лимита, — только по общему решению.',
        'Правило трёх корзин для поездки: 70% — дорога и жильё, 20% — еда, 10% — непредвиденное и обратный билет. Корзина «непредвиденное» почти всегда пригождается.',
      ],
      widgets: [
        {
          kind: 'trader',
          id: 'w-survival-limit',
          title: 'Реши сам: дотягивать до лимита?',
          scene:
            'До выезда ты собрал 5 200 ₽. Друзья предлагают доплатить ещё 900 ₽ за вторую ночь. Твой лимит на поездку — 6 000 ₽.',
          budget: 6000,
          sliderLabel: 'Твой бюджет на поездку, ₽',
          max: 8000,
          step: 100,
          valueLabel: (value, locale) =>
            locale === 'ru' ? `${format(value)} ₽ из лимита 6 000 ₽` : `${format(value)} ₽ of the 6,000 ₽ limit`,
          verdict: (ok, locale) =>
            locale === 'ru'
              ? ok
                ? 'Верно: 5 200 ₽ + 900 = 6 100 ₽ — выше лимита. Вариант без доплаты: остаться одну ночь или поделить аренду иначе.'
                : 'Доплата выводит за лимит: 6 100 ₽ вместо 6 000 ₽. Смотри на итоговую сумму, а не на «всего 900 ₽».'
              : ok
                ? 'Right: 5,200 ₽ + 900 = 6,100 ₽ — over the limit. The no-extra option: stay one night or split the rent differently.'
                : 'The extra pushes you over: 6,100 ₽ instead of 6,000 ₽. Look at the total, not at “only 900 ₽”.',
        },
      ],
    },
    en: {
      id: 'survival-resources',
      title: 'A weekend trip with friends',
      summary:
        'A 250 ₽ top-up for free delivery, “we will settle up later” and other traps of group weekends.',
      minutes: 3,
      quizId: 'quiz-survival',
      ageGroup: 'teen',
      body: [
        'Four friends head out of town for a weekend. The final price is blurry: “about 5,000 per person”. One online booking, then extras on site: parking, a grill, one more night. At the end you are asked for 7,800 ₽ instead of 5,000 ₽, and nobody remembers why.',
        'The “fixed limit before you leave” method: before the trip, write down a hard ceiling and keep it on a separate card. Formula: Limit = Transport + Lodging + Food + 10% buffer. For this trip: 1,500 + 3,000 + 900 + 540 ≈ 5,940 ₽.',
        'Blurry group decisions are cured by a number: when “the team” pays, you never feel the sum yourself. Your own line in the calculator brings control back: anything above the limit is decided together, out loud.',
        'The three-bucket rule for a trip: 70% for travel and lodging, 20% for food, 10% for the unexpected and the way back. The “unexpected” bucket almost always comes in handy.',
      ],
      widgets: [
        {
          kind: 'trader',
          id: 'w-survival-limit',
          title: 'Decide for yourself: top up to the limit?',
          scene:
            'Before the trip you have gathered 5,200 ₽. Friends offer to chip in another 900 ₽ for a second night. Your trip limit is 6,000 ₽.',
          budget: 6000,
          sliderLabel: 'Your trip budget, ₽',
          max: 8000,
          step: 100,
          valueLabel: (value, locale) =>
            locale === 'ru' ? `${format(value)} ₽ из лимита 6 000 ₽` : `${format(value)} ₽ of the 6,000 ₽ limit`,
          verdict: (ok, locale) =>
            locale === 'ru'
              ? ok
                ? 'Верно: 5 200 ₽ + 900 = 6 100 ₽ — выше лимита. Вариант без доплаты: остаться одну ночь или поделить аренду иначе.'
                : 'Доплата выводит за лимит: 6 100 ₽ вместо 6 000 ₽. Смотри на итоговую сумму, а не на «всего 900 ₽».'
              : ok
                ? 'Right: 5,200 ₽ + 900 = 6,100 ₽ — over the limit. The no-extra option: stay one night or split the rent differently.'
                : 'The extra pushes you over: 6,100 ₽ instead of 6,000 ₽. Look at the total, not at “only 900 ₽”.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'series-marketers',
      title: 'Скидка 70%, которой не существует',
      summary:
        'Распродажа, таймер и «осталось 2 штуки»: считаем реальную выгоду вместо нарисованной.',
      minutes: 3,
      quizId: 'quiz-series',
      ageGroup: 'teen',
      body: [
        'Кроссовки стоили 8 900 ₽, сейчас «минус 70%» — 2 670 ₽, и на экране тикает таймер. Кажется, что ты выиграл 6 230 ₽. На самом деле за неделю до акции цена была 3 200 ₽, и этих кроссовок тебе не было нужно.',
        'Финансовый приём «цена в часах»: делим цену на свой доход в час. Формула: Часы = Цена ÷ Ставка в час. При подработке 250 ₽/час кроссовки за 2 670 ₽ стоят почти 11 часов жизни — две полные рабочие смены.',
        'Правило 24 часов: нажал «в корзину» — не плати, вернись на следующий день. Скидка, ради которой вещь покупают без раздумий, переживёт сутки; импульс — нет.',
        'Второе правило: список из трёх вещей и лимит до распродажи. 4 000 ₽ лимита защищают лучше, чем сила воли в час «до конца акции». Настоящая выгода = (Старая реальная цена − Новая цена) × (1, если вещь была в списке; 0, если нет).',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-series-hours',
          title: 'Потяни: скольким часам работы равна покупка',
          minLabel: '500 ₽',
          maxLabel: '8 000 ₽',
          step: 100,
          format: (value, locale) =>
            locale === 'ru'
              ? `Покупка за ${format(value)} ₽ при ставке 250 ₽/час — это ${Math.ceil(value / 250)} ч работы. Половина ставки в смене — почти рабочая неделя.`
              : `A ${format(value)} ₽ purchase at 250 ₽/hour is ${Math.ceil(value / 250)} hours of work. Half of that on a shift — close to a working week.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Цена в часах — самый честный курс обмена: товар стоит не денег, а времени, которое ты на него работаешь.'
              : 'The price in hours is the most honest exchange rate: a thing costs not money but the time you work for it.',
        },
      ],
    },
    en: {
      id: 'series-marketers',
      title: 'A 70% discount that does not exist',
      summary:
        'A sale, a timer and “only 2 left”: counting the real benefit instead of the painted one.',
      minutes: 3,
      quizId: 'quiz-series',
      ageGroup: 'teen',
      body: [
        'The sneakers cost 8,900 ₽, now “70% off” makes them 2,670 ₽, and a timer is ticking on screen. It feels like you won 6,230 ₽. In reality, a week before the sale they cost 3,200 ₽ — and you did not need them.',
        'The “price in hours” method: divide the price by your hourly rate. Formula: Hours = Price ÷ Hourly rate. At a side-gig rate of 250 ₽/hour, 2,670 ₽ sneakers cost almost 11 hours of life — two full shifts.',
        'The 24-hour rule: you tapped “add to cart” — do not pay, come back tomorrow. A discount you would buy the thing for without hesitation survives a day; an impulse does not.',
        'Rule two: a list of three things and a limit set before the sale. A 4,000 ₽ cap protects you better than willpower in the “last hour”. Real benefit = (Old real price − New price) × (1 if the thing was on your list; 0 if not).',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-series-hours',
          title: 'Drag: how many work hours does it cost',
          minLabel: '500 ₽',
          maxLabel: '8,000 ₽',
          step: 100,
          format: (value, locale) =>
            locale === 'ru'
              ? `Покупка за ${format(value)} ₽ при ставке 250 ₽/час — это ${Math.ceil(value / 250)} ч работы. Половина ставки в смене — почти рабочая неделя.`
              : `A ${format(value)} ₽ purchase at 250 ₽/hour is ${Math.ceil(value / 250)} hours of work. Half of that on a shift — close to a working week.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Цена в часах — самый честный курс обмена: товар стоит не денег, а времени, которое ты на него работаешь.'
              : 'The price in hours is the most honest exchange rate: a thing costs not money but the time you work for it.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'budget-503020',
      title: 'Бюджет 50 / 30 / 20',
      summary: 'Простая рамка на три корзины: нужды, желания и запас — с калькулятором под твой доход.',
      minutes: 3,
      quizId: 'quiz-budget',
      ageGroup: 'teen',
      body: [
        'Формула рамки: Нужды = Доход × 0,50, Желания = Доход × 0,30, Запас = Доход × 0,20. Для стипендии 8 000 ₽: 4 000 / 2 400 / 1 600 ₽. Это ориентир, а не закон физики.',
        'Если нужды съедают больше 50%, пропорцию двигают, а не отменяют: Запас = Доход × 0,10, Желания = Доход × 0,20, остальное — нужды. Главное — не занулять запас, потому что навык копить теряется быстрее, чем возвращается.',
        'Порядок действий: сначала факт (куда ушли деньги за месяц), потом двигаем 5–10% в запас, а не сразу 20%. Резкий переход чаще всего заканчивается откатом на второй неделе.',
        'Практика: выбери одну категорию желаний и поставь ей недельный лимит. Лимит = Желания × 7 ÷ 30. Для 2 400 ₽ желаний это примерно 560 ₽ в неделю на кафе, игры и мелочи.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-budget-calc',
          title: 'Потяни: собери свой бюджет 50/30/20',
          minLabel: '10 тыс.',
          maxLabel: '80 тыс.',
          step: 5000,
          format: (value, locale) =>
            locale === 'ru'
              ? `Доход ${format(value)} ₽ → нужды ${format(value * 0.5)} ₽ · желания ${format(value * 0.3)} ₽ · запас ${format(value * 0.2)} ₽.`
              : `Income ${format(value)} ₽ → needs ${format(value * 0.5)} ₽ · wants ${format(value * 0.3)} ₽ · savings ${format(value * 0.2)} ₽.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Запас 20% — точка опоры: с ним цель копится сама, а пропорцию легко ужать до 10%, когда нужды подрастут.'
              : 'The 20% savings line is the anchor: with it the goal funds itself, and the frame can shrink to 10% when needs grow.',
        },
        {
          kind: 'basket',
          id: 'w-budget-basket',
          title: 'Игра: нужное или хотелка?',
          items: [
            {
              id: 'b1',
              label: 'Проездной на месяц',
              price: 1200,
              essential: true,
              why: 'Без проездного не попасть на учёбу — это база, она всегда в бюджете.',
            },
            {
              id: 'b2',
              label: 'Новый скин в игре',
              price: 890,
              essential: false,
              why: 'Скин меняет картинку, но не меняет день. Импульс: сначала пауза 24 часа, потом решение.',
            },
            {
              id: 'b3',
              label: 'Обед в столовой',
              price: 250,
              essential: true,
              why: 'Еда каждый день — нужда. Такие траты планируют первыми.',
            },
            {
              id: 'b4',
              label: 'Доставка роллов в 23:40',
              price: 1100,
              essential: false,
              why: 'Ночная доставка — классический импульс: голод + скролл = минус 1 100 ₽.',
            },
            {
              id: 'b5',
              label: 'Кофе «взбодриться» в четвёртый раз за день',
              price: 300,
              essential: false,
              why: 'Первый кофе — привычка, четвёртый — импульс. Лимит на кофе спасает 2–3 тыс. в месяц.',
            },
            {
              id: 'b6',
              label: 'Шампунь взамен закончившегося',
              price: 450,
              essential: true,
              why: 'Закончился — значит нужен сейчас. Это нужда, у неё приоритет над хотелками.',
            },
          ],
          essentialLabel: 'Обязательное',
          impulseLabel: 'Импульсивное',
          explain: (item, locale) =>
            locale === 'ru' ? item.why : EN_BASKET[item.id]?.why ?? item.why,
          done: (score, total, locale) =>
            locale === 'ru'
              ? `Верно ${score} из ${total}! Обязательное — база бюджета, хотелка — та, что режется первой, когда у цели есть срок.`
              : `Correct ${score} of ${total}! Needs are the base of the budget; a want is the first thing to cut when the goal has a deadline.`,
        },
      ],
    },
    en: {
      id: 'budget-503020',
      title: 'The 50 / 30 / 20 budget',
      summary: 'A simple three-bucket frame: needs, wants and savings — with a calculator for your income.',
      minutes: 3,
      quizId: 'quiz-budget',
      ageGroup: 'teen',
      body: [
        'The frame formula: Needs = Income × 0.50, Wants = Income × 0.30, Savings = Income × 0.20. For an 8,000 ₽ scholarship: 4,000 / 2,400 / 1,600 ₽. It is a guide, not a law of physics.',
        'If needs eat more than 50%, the frame bends instead of breaking: Savings = Income × 0.10, Wants = Income × 0.20, the rest is needs. The point is never zeroing out savings — the saving habit is lost faster than it comes back.',
        'The order of actions: fact first (where the money went this month), then move 5–10% into savings, not 20% at once. A harsh cut usually rolls back in the second week.',
        'Practice: pick one wants category and set a weekly limit. Limit = Wants × 7 ÷ 30. For 2,400 ₽ of wants that is about 560 ₽ a week for cafés, games and small things.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-budget-calc',
          title: 'Drag: build your own 50/30/20 budget',
          minLabel: '10K',
          maxLabel: '80K',
          step: 5000,
          format: (value, locale) =>
            locale === 'ru'
              ? `Доход ${format(value)} ₽ → нужды ${format(value * 0.5)} ₽ · желания ${format(value * 0.3)} ₽ · запас ${format(value * 0.2)} ₽.`
              : `Income ${format(value)} ₽ → needs ${format(value * 0.5)} ₽ · wants ${format(value * 0.3)} ₽ · savings ${format(value * 0.2)} ₽.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Запас 20% — точка опоры: с ним цель копится сама, а пропорцию легко ужать до 10%, когда нужды подрастут.'
              : 'The 20% savings line is the anchor: with it the goal funds itself, and the frame can shrink to 10% when needs grow.',
        },
        {
          kind: 'basket',
          id: 'w-budget-basket',
          title: 'Game: need or want?',
          items: [
            {
              id: 'b1',
              label: 'Monthly transit pass',
              price: 1200,
              essential: true,
              why: 'Without the pass you cannot get to school — this is the base, always in the budget.',
            },
            {
              id: 'b2',
              label: 'A new game skin',
              price: 890,
              essential: false,
              why: 'A skin changes the picture, not the day. Impulse: 24-hour pause first, decision after.',
            },
            {
              id: 'b3',
              label: 'Lunch at the canteen',
              price: 250,
              essential: true,
              why: 'Food every day is a need. Such spending is planned first.',
            },
            {
              id: 'b4',
              label: 'Late-night roll delivery at 11:40 p.m.',
              price: 1100,
              essential: false,
              why: 'Late delivery is a classic impulse: hunger + scrolling = minus 1,100 ₽.',
            },
            {
              id: 'b5',
              label: 'A fourth “wake-up” coffee of the day',
              price: 300,
              essential: false,
              why: 'The first coffee is a habit, the fourth is an impulse. A coffee cap saves 2–3K a month.',
            },
            {
              id: 'b6',
              label: 'Shampoo to replace the empty bottle',
              price: 450,
              essential: true,
              why: 'It ran out — so it is needed now. A need takes priority over wants.',
            },
          ],
          essentialLabel: 'A need',
          impulseLabel: 'An impulse',
          explain: (item) => item.why,
          done: (_score, _total, locale) =>
            locale === 'ru'
              ? 'Верно! Обязательное — база бюджета, хотелка — та, что режется первой, когда у цели есть срок.'
              : `Correct! Needs are the base of the budget; a want is the first thing to cut when the goal has a deadline.`,
        },
      ],
    },
  },
  {
    ru: {
      id: 'safety-pillow',
      title: 'Подушка безопасности',
      summary:
        'Формула первой ступени: подушка = месячные расходы. Считаем скорость накопления на ползунке.',
      minutes: 3,
      quizId: 'quiz-pillow',
      ageGroup: 'teen',
      body: [
        'Подушка — деньги, которые не тратят на хотелки. Их задача — пережить болезнь, паузу в подработке или сломанный телефон.',
        'Финансовая формула первой ступени: Подушка = Расходы за месяц. В этом сценарии это примерно 30 000 ₽. Формула скорости: Недель = Подушка ÷ Недельный взнос. При взносе 1 000 ₽ в неделю — 30 недель; при 2 000 ₽ — 15 недель.',
        'Подушку не собирают кредитом и не кладут в рискованные инструменты: цель — доступность в любой день, а не доходность. Недоступная подушка — это не подушка.',
        'Практика: сразу после дохода переводить фиксированную сумму в цель. Даже 500 ₽ в неделю дают 26 000 ₽ за год — почти полная первая ступень.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-pillow-speed',
          title: 'Потяни: за сколько недель соберётся подушка 30 000 ₽',
          minLabel: '500 ₽/нед',
          maxLabel: '3 000 ₽/нед',
          step: 250,
          format: (value, locale) =>
            locale === 'ru'
              ? `Взнос ${format(value)} ₽ в неделю → подушка 30 000 ₽ соберётся за ${Math.ceil(30000 / value)} нед. — это ${Math.ceil((30000 / value) * 7 / 30)} мес.`
              : `A ${format(value)} ₽ weekly top-up fills the 30,000 ₽ pillow in ${Math.ceil(30000 / value)} weeks — about ${Math.ceil((30000 / value) * 7 / 30)} months.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Удвоенный взнос вдвое сокращает срок: подушка отвечает на скорость, а не на размер дохода.'
              : 'Doubling the top-up halves the term: the pillow responds to speed, not to the size of the income.',
        },
      ],
    },
    en: {
      id: 'safety-pillow',
      title: 'Safety pillow',
      summary:
        'The first-step formula: pillow = one month of expenses. Counting the build-up speed on a slider.',
      minutes: 3,
      quizId: 'quiz-pillow',
      ageGroup: 'teen',
      body: [
        'The pillow is money you never spend on wants. Its job is to survive illness, a pause in a side gig or a broken phone.',
        'The first-step formula: Pillow = One month of expenses. In this scenario that is about 30,000 ₽. Speed formula: Weeks = Pillow ÷ Weekly top-up. At 1,000 ₽ a week — 30 weeks; at 2,000 ₽ — 15 weeks.',
        'The pillow is not built with credit and does not go into risky instruments: the goal is same-day availability, not returns. An unavailable pillow is not a pillow.',
        'Practice: right after income arrives, move a fixed amount into the goal. Even 500 ₽ a week gives 26,000 ₽ a year — almost the whole first step.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-pillow-speed',
          title: 'Drag: how fast the 30,000 ₽ pillow fills up',
          minLabel: '500 ₽/wk',
          maxLabel: '3,000 ₽/wk',
          step: 250,
          format: (value, locale) =>
            locale === 'ru'
              ? `Взнос ${format(value)} ₽ в неделю → подушка 30 000 ₽ соберётся за ${Math.ceil(30000 / value)} нед. — это ${Math.ceil((30000 / value) * 7 / 30)} мес.`
              : `A ${format(value)} ₽ weekly top-up fills the 30,000 ₽ pillow in ${Math.ceil(30000 / value)} weeks — about ${Math.ceil((30000 / value) * 7 / 30)} months.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Удвоенный взнос вдвое сокращает срок: подушка отвечает на скорость, а не на размер дохода.'
              : 'Doubling the top-up halves the term: the pillow responds to speed, not to the size of the income.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'subscriptions',
      title: 'Тихие подписки',
      summary: 'Сервисы по 199 ₽ незаметны по отдельности и очень заметны в сумме.',
      minutes: 2,
      quizId: 'quiz-subs',
      ageGroup: 'teen',
      body: [
        'Подписка — это решение, которое повторяется каждый месяц, даже если ты нажал «оформить» один раз. Бесплатный пробный период на 7 дней почти всегда заканчивается автосписанием 499 ₽, о котором никто не напоминает.',
        'Формула подписочной нагрузки: Год = Цена в месяц × 12. Пять сервисов по 199 ₽ — это 995 ₽ в месяц и почти 12 000 ₽ в год, хотя каждый по отдельности кажется мелочью.',
        'Правило замены: новая подписка оформляется только вместо старой. Хочешь второй музыкальный сервис — сначала отмени первый, иначе платишь дважды за одно и то же желание.',
        'Правило пробного периода: ставь напоминание за день до конца бесплатных дней. Отмена занимает две минуты, забытое автосписание — это уже покупка.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-subs-load',
          title: 'Потяни: сколько подписок и сколько это в год',
          minLabel: '1 шт.',
          maxLabel: '10 шт.',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `${value} подписок по 199 ₽ — это ${format(value * 199)} ₽ в месяц и ${format(value * 199 * 12)} ₽ в год.`
              : `${value} subscriptions at 199 ₽ each — ${format(value * 199)} ₽ a month and ${format(value * 199 * 12)} ₽ a year.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Каждая лишняя подписка стоит не 199 ₽, а 2 388 ₽ в год. Отмена одной сравнима с целой неделей кафе.'
              : 'Every extra subscription costs not 199 ₽ but 2,388 ₽ a year. Dropping one is worth about a week of café visits.',
        },
      ],
    },
    en: {
      id: 'subscriptions',
      title: 'Quiet subscriptions',
      summary: '199 ₽ services are invisible one by one and very visible as a sum.',
      minutes: 2,
      quizId: 'quiz-subs',
      ageGroup: 'teen',
      body: [
        'A subscription is a decision that repeats every month, even if you tapped “subscribe” once. A free 7-day trial almost always ends with an automatic 499 ₽ charge nobody reminds you about.',
        'The subscription-load formula: Year = Monthly price × 12. Five services at 199 ₽ are 995 ₽ a month and almost 12,000 ₽ a year, even though each one looks tiny.',
        'The replacement rule: a new subscription only goes in place of an old one. Want a second music service — cancel the first, otherwise you pay twice for the same want.',
        'The trial rule: set a reminder the day before the free days end. Cancelling takes two minutes; a forgotten auto-charge is already a purchase.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-subs-load',
          title: 'Drag: how many subscriptions, and what it costs a year',
          minLabel: '1',
          maxLabel: '10',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `${value} подписок по 199 ₽ — это ${format(value * 199)} ₽ в месяц и ${format(value * 199 * 12)} ₽ в год.`
              : `${value} subscriptions at 199 ₽ each — ${format(value * 199)} ₽ a month and ${format(value * 199 * 12)} ₽ a year.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Каждая лишняя подписка стоит не 199 ₽, а 2 388 ₽ в год. Отмена одной сравнима с целой неделей кафе.'
              : 'Every extra subscription costs not 199 ₽ but 2,388 ₽ a year. Dropping one is worth about a week of café visits.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'card-safety',
      title: 'Безопасность карты',
      summary: 'Короткий чеклист, чтобы не отдать доступ «поддержке из мессенджера».',
      minutes: 3,
      quizId: 'quiz-card',
      ageGroup: 'teen',
      body: [
        'Код из СМС, CVV и полный номер карты не сообщают никому: ни «службе безопасности», ни «курьеру», ни «другу для проверки». У настоящего банка эти данные уже есть.',
        'Формула безопасной покупки: Лимит карты = Лимит на день ≤ Запас, который можно потерять. Для покупок в незнакомом месте — виртуальная карта ровно на сумму покупки.',
        'Проверка за 10 секунд: если сообщение требует «действовать сейчас» и просит код — это не банк, а спешка. Спешка и есть главный признак обмана.',
        'Если карта светилась на фото или в чате — блокируй и перевыпускай сразу. Скорость важнее стыда.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-card-sort',
          title: 'Что можно и что нельзя: разложи по корзинам',
          leftLabel: 'Безопасно',
          rightLabel: 'Красный флаг',
          items: [
            { id: 'c1', label: 'Открыть приложение банка и посмотреть операции' },
            { id: 'c2', label: 'Продиктовать CVV «курьеру банка» по телефону' },
            { id: 'c3', label: 'Заблокировать карту в приложении, если потерял' },
            { id: 'c4', label: 'Ввести код из СМС на сайте «поддержки»' },
            { id: 'c5', label: 'Оформить виртуальную карту на 1 000 ₽ для покупки' },
            { id: 'c6', label: 'Перейти по ссылке из СМС и ввести пароль' },
          ],
          answers: { c1: 'left', c2: 'right', c3: 'left', c4: 'right', c5: 'left', c6: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Все красные флаги — это просьба отдать код или перейти по ссылке. Настоящему банку твои пароли уже известны, а просить их он никогда не будет.'
              : 'All red flags come down to being asked for a code or a link. Your real bank already knows your passwords — and will never ask for them.',
        },
      ],
    },
    en: {
      id: 'card-safety',
      title: 'Card safety',
      summary: 'A short checklist so access never goes to “support in a messenger”.',
      minutes: 3,
      quizId: 'quiz-card',
      ageGroup: 'teen',
      body: [
        'Never share an SMS code, the CVV or the full card number: not with a “security service”, not with a “courier”, not with a “friend checking the limit”. Your real bank already has this data.',
        'The safe-purchase formula: Card limit = Daily limit ≤ the reserve you can afford to lose. For unfamiliar places, a virtual card for exactly the purchase amount.',
        'A 10-second check: if a message demands you “act now” and asks for a code — it is not the bank, it is urgency. Urgency itself is the main sign of a scam.',
        'If your card showed up in a photo or a chat — block and reissue it right away. Speed matters more than embarrassment.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-card-sort',
          title: 'What is allowed and what is not: sort into buckets',
          leftLabel: 'Safe',
          rightLabel: 'Red flag',
          items: [
            { id: 'c1', label: 'Open the bank app and check transactions' },
            { id: 'c2', label: 'Read the CVV to a “bank courier” over the phone' },
            { id: 'c3', label: 'Block the card in the app if you lose it' },
            { id: 'c4', label: 'Enter an SMS code on a “support” website' },
            { id: 'c5', label: 'Create a virtual card for 1,000 ₽ for one purchase' },
            { id: 'c6', label: 'Open a link from an SMS and type your password' },
          ],
          answers: { c1: 'left', c2: 'right', c3: 'left', c4: 'right', c5: 'left', c6: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Все красные флаги — это просьба отдать код или перейти по ссылке. Настоящему банку твои пароли уже известны, а просить их он никогда не будет.'
              : 'All red flags come down to being asked for a code or a link. Your real bank already knows your passwords — and will never ask for them.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'saving-vs-credit',
      title: 'Накопление и кредит — не одно и то же',
      summary: 'Покупка в долг меняет цену вещи. Резерв даёт выбор без срочности.',
      minutes: 3,
      quizId: 'quiz-credit',
      ageGroup: 'teen',
      body: [
        'Кредит и рассрочка — не «волшебные деньги», а перенос траты в будущее плюс плата за время. Вещь не дешевеет от того, что её покупают в долг: она становится дороже.',
        'Формула срока накопления: Недель = (Цена − Накоплено) ÷ Взнос в неделю. Телефон за 24 000 ₽ при взносе 1 500 ₽ в неделю — 16 недель спокойного накопления вместо долга.',
        'Этот помощник не подбирает кредитные продукты и не сравнивает банки. Он объясняет логику: сначала цель и срок, потом решение.',
        'Правило двух недель: если срок накопления больше двух недель, а вещь не срочная — не берём в долг, а ставим в план. Долг обсуждают со специалистом банка лично и только для настоящей необходимости.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-credit-weeks',
          title: 'Потяни: сколько недель копить на телефон за 24 000 ₽',
          minLabel: '500 ₽/нед',
          maxLabel: '4 000 ₽/нед',
          step: 250,
          format: (value, locale) =>
            locale === 'ru'
              ? `Взнос ${format(value)} ₽ в неделю → телефон за 24 000 ₽ через ${Math.ceil(24000 / value)} нед. без долга.`
              : `A ${format(value)} ₽ weekly top-up → the 24,000 ₽ phone in ${Math.ceil(24000 / value)} weeks, debt-free.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Накопление идёт в твою сторону: вещь достаётся той же ценой, но без будущих платежей и без спешки.'
              : 'Saving works in your favour: the same price, no future payments and no rush.',
        },
        {
          kind: 'savings',
          id: 'w-credit-savings-calc',
          title: 'Калькулятор: сколько отложишь к сроку',
          dailyLabel: 'Откладывать в день',
          dailyStep: 50,
          dailyTicks: 8,
          weeksLabel: 'Недель до цели',
          weeksTicks: 8,
          verdict: (total, daily, weeks, locale) =>
            locale === 'ru'
              ? `${format(total)} ₽ в копилке: ${format(daily)} ₽ в день × ${weeks} нед. Телефон за 24 000 ₽ соберётся на ${Math.floor(total / 24000 * 100)}%.`
              : `${format(total)} ₽ in the jar: ${format(daily)} ₽ a day × ${weeks} weeks. The 24,000 ₽ phone is ${Math.floor((total / 24000) * 100)}% funded.`,
        },
      ],
    },
    en: {
      id: 'saving-vs-credit',
      title: 'Saving and credit are not the same',
      summary: 'Buying on debt changes the price of a thing. Savings give you a choice without urgency.',
      minutes: 3,
      quizId: 'quiz-credit',
      ageGroup: 'teen',
      body: [
        'Credit and installments are not “magic money”: they move a purchase into the future and add a price for time. A thing does not get cheaper when bought on debt — it gets more expensive.',
        'The saving-term formula: Weeks = (Price − Already saved) ÷ Weekly top-up. A 24,000 ₽ phone at 1,500 ₽ a week is 16 weeks of calm saving instead of debt.',
        'This assistant does not pick credit products and does not compare banks. It explains the logic: goal and term first, decision second.',
        'The two-week rule: if the saving term is longer than two weeks and the thing is not urgent — no debt, put it on the plan. Talk about debt with a bank specialist in person, and only for a genuine need.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-credit-weeks',
          title: 'Drag: how many weeks to save for a 24,000 ₽ phone',
          minLabel: '500 ₽/wk',
          maxLabel: '4,000 ₽/wk',
          step: 250,
          format: (value, locale) =>
            locale === 'ru'
              ? `Взнос ${format(value)} ₽ в неделю → телефон за 24 000 ₽ через ${Math.ceil(24000 / value)} нед. без долга.`
              : `A ${format(value)} ₽ weekly top-up → the 24,000 ₽ phone in ${Math.ceil(24000 / value)} weeks, debt-free.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Накопление идёт в твою сторону: вещь достаётся той же ценой, но без будущих платежей и без спешки.'
              : 'Saving works in your favour: the same price, no future payments and no rush.',
        },
        {
          kind: 'savings',
          id: 'w-credit-savings-calc',
          title: 'Calculator: how much you will have by the deadline',
          dailyLabel: 'Save per day',
          dailyStep: 50,
          dailyTicks: 8,
          weeksLabel: 'Weeks to the goal',
          weeksTicks: 8,
          verdict: (total, daily, weeks, locale) =>
            locale === 'ru'
              ? `${format(total)} ₽ в копилке: ${format(daily)} ₽ в день × ${weeks} нед. Телефон за 24 000 ₽ соберётся на ${Math.floor(total / 24000 * 100)}%.`
              : `${format(total)} ₽ in the jar: ${format(daily)} ₽ a day × ${weeks} weeks. The 24,000 ₽ phone is ${Math.floor((total / 24000) * 100)}% funded.`,
        },
      ],
    },
  },
  {
    ru: {
      id: 'kids-money-from',
      ageGroup: 'kids',
      title: 'Откуда берутся деньги',
      summary:
        'Работа родителей, карманные деньги и банкомат, который не бесконечный, — простыми словами.',
      minutes: 2,
      quizId: 'quiz-kids-money',
      body: [
        'Утром мама и папа уходят на работу. Там они делают нужное людям дело: лечат, строят, готовят обед. За такую работу взрослым платят зарплату — деньги, которые приходят в конце месяца или дважды в месяц на их карту.',
        'Деньги у семьи не появляются сами: сначала работа, потом деньги. Зарплата даётся на месяц — на еду, проезд, одежду и вкусности для всей семьи. Карманные деньги — твоя часть: их дают, чтобы ты сам учился решать, что купить, а что отложить.',
        'Банкомат деньги не выдаёт сам: он берёт их с карты, как ты берёшь из копилки. Если на карте мало денег, банкомат пишет «недостаточно средств» — это не он сломался, это на карте правда пусто.',
        'Первый шаг: вечером спроси у родителей, за что им платят и как они планируют деньги на месяц. Это не секрет — так ты увидишь, откуда и куда идут деньги дома.',
      ],
    },
    en: {
      id: 'kids-money-from',
      ageGroup: 'kids',
      title: 'Where money comes from',
      summary: 'Parents at work, pocket money and an ATM that is not endless — explained simply.',
      minutes: 2,
      quizId: 'quiz-kids-money',
      body: [
        'In the morning mom or dad goes to work. There they do something people need: treat patients, build houses, cook lunch. For that work grown-ups get a salary — money that arrives on their card once a month or twice a month.',
        'Money does not appear in a family on its own: first the work, then the money. A salary has to cover a whole month: food, bus rides, clothes and treats for the whole family. Pocket money is your part: you get it to learn what to buy and what to save.',
        'An ATM does not create money: it takes it from a card, just like you take it out of your piggy bank. If the card has little money, the ATM says “not enough funds” — it is not broken, the card is really empty.',
        'First step: in the evening ask your parents what they get paid for and how they plan a month of money. It is not a secret — that is how you see where the money comes from and where it goes.',
      ],
    },
  },
  {
    ru: {
      id: 'kids-want-or-dream',
      ageGroup: 'kids',
      title: 'Минутная хотелка или большая мечта?',
      summary: 'Как не спустить всё на жвачку и наклейки у кассы, если копишь на велосипед.',
      minutes: 2,
      quizId: 'quiz-kids-dream',
      body: [
        'Ты уже месяц копишь на велосипед: в копилке 1 200 ₽, а нужно 6 000 ₽. И вдруг у кассы — жвачка за 25 ₽, наклейки за 80 ₽ и блестящая ручка за 60 ₽. Рука тянется к ним сама, и кажется, что на велосипед это никак не повлияет.',
        'Но копилка считает по-другому: каждая такая покупка отрезает от мечты маленький кусочек. Возьми три жвачки и наклейки — и велосипед придёт на месяц позже. Поэтому хотелки называют «минутными»: радость от жвачки длится минуту, а велосипед — всё лето.',
        'Правило «деньги на мечту не трогаем»: отложи деньги на велосипед в отдельную баночку и не бери из неё, пока не накопишь всю сумму. Каждая мелочь из магазина — это минус один маленький шаг к велосипеду.',
        'Попробуй так: перед походом в магазин назови одну вещь, которую копишь, и её цену. А если очень хочется мелочь — запиши её в список «Хочу» и вернись к нему через день. Часто через день уже не хочется.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-kids-dream-weeks',
          title: 'Потяни: за сколько недель накопишь на велосипед',
          minLabel: '50 ₽/нед',
          maxLabel: '400 ₽/нед',
          step: 50,
          format: (value, locale) =>
            locale === 'ru'
              ? `Будешь класть в копилку ${format(value)} ₽ в неделю — на велосипед за 6 000 ₽ уйдёт ${Math.ceil((6000 - 1200) / value)} недель.`
              : `Saving ${format(value)} ₽ a week — the 6,000 ₽ bike takes ${Math.ceil((6000 - 1200) / value)} weeks.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'В копилке уже 1 200 ₽ — это твоя фора. Чем больше кидаешь в неделю, тем быстрее поедешь на велосипеде.'
              : 'You already have 1,200 ₽ in the jar — that is your head start. The more you put in each week, the sooner you ride the bike.',
        },
      ],
    },
    en: {
      id: 'kids-want-or-dream',
      ageGroup: 'kids',
      title: 'A one-minute want or a big dream?',
      summary: 'How not to spend everything on gum and stickers at the checkout when saving for a bike.',
      minutes: 2,
      quizId: 'quiz-kids-dream',
      body: [
        'You have been saving for a bike for a month: 1,200 ₽ in the jar, and you need 6,000 ₽. Then at the checkout — gum for 25 ₽, stickers for 80 ₽ and a shiny pen for 60 ₽. Your hand reaches for them by itself, and it feels like the bike is not affected at all.',
        'But the jar counts differently: every such purchase cuts a little slice off the dream. Take three packs of gum and the stickers, and the bike comes a month later. That is why such things are called “one-minute wants”: the gum makes you happy for a minute, while a bike lasts all summer.',
        'The “dream money stays put” rule: keep the bike money in its own jar and do not take from it until the whole amount is saved. Every little shop treat is one small step away from the bike.',
        'Try this: before going to a shop, name one thing you are saving for and its price. And if you really want a small thing, write it on a “Want” list and come back to it tomorrow. Often tomorrow you do not want it any more.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-kids-dream-weeks',
          title: 'Drag: how many weeks to save for the bike',
          minLabel: '50 ₽/wk',
          maxLabel: '400 ₽/wk',
          step: 50,
          format: (value, locale) =>
            locale === 'ru'
              ? `Будешь класть в копилку ${format(value)} ₽ в неделю — на велосипед за 6 000 ₽ уйдёт ${Math.ceil((6000 - 1200) / value)} недель.`
              : `Saving ${format(value)} ₽ a week — the 6,000 ₽ bike takes ${Math.ceil((6000 - 1200) / value)} weeks.`,
          hint: (locale) =>
            locale === 'ru'
              ? 'В копилке уже 1 200 ₽ — это твоя фора. Чем больше кидаешь в неделю, тем быстрее поедешь на велосипеде.'
              : 'You already have 1,200 ₽ in the jar — that is your head start. The more you put in each week, the sooner you ride the bike.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'kids-three-jars',
      ageGroup: 'kids',
      title: 'Правило трёх баночек',
      summary: 'Делим карманные деньги на три части: на мечту, на мелочи сейчас и на подарки близким.',
      minutes: 2,
      quizId: 'quiz-kids-jars',
      body: [
        'Получил карманные деньги — 300 ₽. Обычно они уходят за два дня, и непонятно, куда. Правило трёх баночек помогает видеть деньги: три баночки (или три конверта) с подписями «На мечту», «На мелочи сейчас» и «На подарки близким».',
        'Самый простой расклад для 300 ₽: 150 ₽ — на мечту, 100 ₽ — на мелочи, 50 ₽ — на подарки. Это не строгие правила: можешь делить 200 / 60 / 40 или 120 / 120 / 60, главное — чтобы во всех баночках было что-то.',
        'Баночка «На мечту» не тратится до самой покупки: велосипед, конструктор, рюкзак. «На мелочи сейчас» — твои деньги на обычные радости: наклейка, мороженое. А «На подарки близким» — небольшие суммы на день рождения мамы, бабушки или друга.',
        'Первый шаг: возьми три баночки, напиши на них названия и разложи следующие карманные деньги сразу, как получишь. Через месяц посмотри, сколько набралось в каждой: так будет видно, что мечта правда растёт.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-kids-jars-sort',
          title: 'Куда какую покупку: в какую баночку?',
          leftLabel: 'На мечту',
          rightLabel: 'На мелочи',
          items: [
            { id: 'j1', label: 'Конструктор, который копишь давно' },
            { id: 'j2', label: 'Наклейка «просто красивая»' },
            { id: 'j3', label: 'Велосипед, о котором мечтаешь' },
            { id: 'j4', label: 'Мороженое после школы' },
          ],
          answers: { j1: 'left', j2: 'right', j3: 'left', j4: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Верно! Большую мечту копим в отдельной баночке, а на маленькие радости берём только из баночки для мелочей.'
              : 'Right! A big dream gets its own jar, and small joys come only from the little-things jar.',
        },
      ],
    },
    en: {
      id: 'kids-three-jars',
      ageGroup: 'kids',
      title: 'The three-jar rule',
      summary: 'Split pocket money into three parts: for a dream, for small things now and for gifts to people you love.',
      minutes: 2,
      quizId: 'quiz-kids-jars',
      body: [
        'You got pocket money — 300 ₽. Usually it disappears in two days, and nobody knows where. The three-jar rule helps you see your money: three jars (or three envelopes) labelled “For my dream”, “For little things now” and “For gifts”.',
        'The simplest split of 300 ₽: 150 ₽ for the dream, 100 ₽ for little things, 50 ₽ for gifts. These are not strict rules: you can do 200 / 60 / 40 or 120 / 120 / 60 — just make sure every jar gets something.',
        'The dream jar is not touched until the purchase: a bike, a building set, a backpack. “For little things now” is your money for everyday joys: a sticker or an ice cream. And “For gifts” holds small amounts for mom’s, grandma’s or a friend’s birthday.',
        'First step: take three jars, write the names on them and put the next pocket money into them as soon as you get it. In a month look at each jar: you will see that the dream really grows.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-kids-jars-sort',
          title: 'Which item goes into which jar?',
          leftLabel: 'For the dream',
          rightLabel: 'For little things',
          items: [
            { id: 'j1', label: 'A building set you have saved for a while' },
            { id: 'j2', label: 'A sticker “just because it is pretty”' },
            { id: 'j3', label: 'The bike you dream about' },
            { id: 'j4', label: 'Ice cream after school' },
          ],
          answers: { j1: 'left', j2: 'right', j3: 'left', j4: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Верно! Большую мечту копим в отдельной баночке, а на маленькие радости берём только из баночки для мелочей.'
              : 'Right! A big dream gets its own jar, and small joys come only from the little-things jar.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'kids-shop-tricks',
      ageGroup: 'kids',
      title: 'Уловки ярких витрин в магазине',
      summary: 'Почему сладости стоят прямо у кассы на уровне глаз и как не попасться на красивую упаковку.',
      minutes: 2,
      quizId: 'quiz-kids-shops',
      body: [
        'В магазине рядом с кассой всегда стоят шоколадки, конфеты и жвачки. Это не случайно: пока взрослый платит и складывает продукты, ты стоишь и смотришь на них — и просишь. Магазин ставит эти полки на уровне глаз ребёнка именно для того, чтобы ты захотел.',
        'Уловка вторая — красивая упаковка. На коробке нарисован конструктор или супергерой, а внутри лежит маленькая модель. Картинка обещает больше, чем то, что внутри, поэтому смотри на цену и на то, что написано на коробке мелким шрифтом.',
        'Правило списка: перед магазином напиши две-три вещи, которые правда нужны, и их цену. У кассы сверяйся со списком: чего в нём нет — то хотелка, а не покупка, и мечту она не приближает.',
        'Первый шаг: перед походом в магазин реши, что ты покупаешь, и назови сумму. Сладости у кассы — не покупка, а ловушка ожидания: если не в списке, значит, и не берём.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-kids-shops-sort',
          title: 'Что в списке, а что ловушка?',
          leftLabel: 'По списку',
          rightLabel: 'Ловушка',
          items: [
            { id: 'sh1', label: 'Хлеб для семьи — из списка' },
            { id: 'sh2', label: 'Шоколадка у кассы «на новенького»' },
            { id: 'sh3', label: 'Молоко, которое просила мама' },
            { id: 'sh4', label: 'Наклейки «скидка 50% только сегодня»' },
          ],
          answers: { sh1: 'left', sh2: 'right', sh3: 'left', sh4: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Точно! Всё, чего нет в списке, — это хотелка из ловушки. Список — твой щит от ярких витрин.'
              : 'Exactly! Anything not on the list is a trap want. The list is your shield against bright shop windows.',
        },
      ],
    },
    en: {
      id: 'kids-shop-tricks',
      ageGroup: 'kids',
      title: 'Tricks of bright shop windows',
      summary: 'Why sweets sit right at the checkout on eye level and how not to fall for a pretty wrapper.',
      minutes: 2,
      quizId: 'quiz-kids-shops',
      body: [
        'Next to the checkout in any shop there are always chocolate bars, sweets and gum. That is not an accident: while a grown-up pays and packs the groceries, you stand and look at them — and ask for them. Shops put these shelves at a child’s eye level exactly to make you want them.',
        'Trick number two is a pretty wrapper. The box shows a building set or a superhero, but inside there is a small model. The picture promises more than the box holds, so look at the price and at the small print on the box.',
        'The list rule: before the shop, write down two or three things you really need and their prices. At the checkout, check the list: whatever is not on it is a want, not a purchase, and it does not bring the dream closer.',
        'First step: before going to a shop, decide what you are buying and name the amount. Sweets at the checkout are not a purchase but a waiting trap: if it is not on the list, it stays on the shelf.',
      ],
      widgets: [
        {
          kind: 'sort',
          id: 'w-kids-shops-sort',
          title: 'On the list or a trap?',
          leftLabel: 'On the list',
          rightLabel: 'A trap',
          items: [
            { id: 'sh1', label: 'Bread for the family — from the list' },
            { id: 'sh2', label: 'A checkout chocolate bar “just for fun”' },
            { id: 'sh3', label: 'Milk mom asked for' },
            { id: 'sh4', label: 'Stickers “50% off today only”' },
          ],
          answers: { sh1: 'left', sh2: 'right', sh3: 'left', sh4: 'right' },
          done: (locale) =>
            locale === 'ru'
              ? 'Точно! Всё, чего нет в списке, — это хотелка из ловушки. Список — твой щит от ярких витрин.'
              : 'Exactly! Anything not on the list is a trap want. The list is your shield against bright shop windows.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'kids-save-fast',
      ageGroup: 'kids',
      title: 'Как копить быстрее без скуки',
      summary: 'Трекер копилки, челлендж «неделя без лишних сладостей» и как помочь дома и заработать.',
      minutes: 2,
      quizId: 'quiz-kids-fast',
      body: [
        'Копить быстро и скучно — «просто не трать» — почти невозможно. Поэтому придумывают хитрость: нарисуй на листе длинную лестницу из десяти ступенек — каждая ступенька это 100 ₽ в копилку. Закрашивай ступеньки после каждого взноса и смотри, как лестница становится цветной.',
        'Челлендж «неделя без лишних сладостей»: выбери одну привычную мелочь — жвачку после школы или шоколадку у кассы — и неделю не покупай. Сэкономленные деньги — в копилку. Так можно набрать 100–300 ₽ за неделю — целый кусочек мечты.',
        'Помощь по дому — тоже способ. Родители могут договориться: не за каждый шаг, а за добрые отдельные дела — вымыть посуду, разобрать шкаф, помочь с тяжёлыми пакетами. Спроси сам, сколько это стоит, и заранее договоритесь с мамой или папой.',
        'Первый шаг: выбери одну идею — лестницу, челлендж или помощь — и начни сегодня. Копить быстрее получается, когда видно движение, а не только цифру на бумажке.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-kids-fast-steps',
          title: 'Потяни: сколько ступенек закрасишь за месяц',
          minLabel: '1 ступ.',
          maxLabel: '7 ступ.',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `${value} ${value === 1 ? 'ступенька' : value < 5 ? 'ступеньки' : 'ступенек'} в неделю — за месяц в копилке ${format(value * 400)} ₽. Это ${value * 4} ступенек к мечте!`
              : `${value} ${value === 1 ? 'step' : 'steps'} a week — that is ${format(value * 400)} ₽ in the jar in a month. ${value * 4} steps toward the dream!`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Каждая закрашенная ступенька — это 100 ₽ к мечте. Лестница растёт, даже когда шаги маленькие.'
              : 'Every coloured step is 100 ₽ toward the dream. The ladder grows even when the steps are small.',
        },
      ],
    },
    en: {
      id: 'kids-save-fast',
      ageGroup: 'kids',
      title: 'How to save faster without getting bored',
      summary: 'A piggy bank tracker, a “week without extra sweets” challenge and helping at home.',
      minutes: 2,
      quizId: 'quiz-kids-fast',
      body: [
        'Saving fast by being bored — “just do not spend” — almost never works. So people use a trick: draw a long ladder of ten steps on a sheet of paper, each step is 100 ₽ into the jar. Colour a step after every top-up and watch the ladder become bright.',
        'The “week without extra sweets” challenge: pick one usual little thing — gum after school or a chocolate bar at the checkout — and skip it for a week. The money you did not spend goes into the jar. That can add 100–300 ₽ a week — a whole piece of the dream.',
        'Helping at home also works. Parents can agree: not for every step, but for special good deeds — washing the dishes, tidying a cupboard, carrying heavy bags. Ask how much that is worth and agree with mom or dad in advance.',
        'First step: pick one idea — the ladder, the challenge or helping — and start today. Saving goes faster when you see movement, not just a number on paper.',
      ],
      widgets: [
        {
          kind: 'slider',
          id: 'w-kids-fast-steps',
          title: 'Drag: how many steps you colour in a month',
          minLabel: '1 step',
          maxLabel: '7 steps',
          step: 1,
          format: (value, locale) =>
            locale === 'ru'
              ? `${value} ${value === 1 ? 'ступенька' : value < 5 ? 'ступеньки' : 'ступенек'} в неделю — за месяц в копилке ${format(value * 400)} ₽. Это ${value * 4} ступенек к мечте!`
              : `${value} ${value === 1 ? 'step' : 'steps'} a week — that is ${format(value * 400)} ₽ in the jar in a month. ${value * 4} steps toward the dream!`,
          hint: (locale) =>
            locale === 'ru'
              ? 'Каждая закрашенная ступенька — это 100 ₽ к мечте. Лестница растёт, даже когда шаги маленькие.'
              : 'Every coloured step is 100 ₽ toward the dream. The ladder grows even when the steps are small.',
        },
      ],
    },
  },
];

export function getLessonText(id: string, locale: Locale) {
  const found = LESSON_TEXTS.find((lesson) => lesson.ru.id === id);
  return found ? found[locale] : undefined;
}

export const LESSONS = LESSON_TEXTS.map((lesson) => lesson.ru);

/** Уроки одной возрастной группы в порядке курса. */
export function lessonsFor(ageGroup: AgeGroup): LessonCopy[] {
  return LESSONS.filter((lesson) => lesson.ageGroup === ageGroup);
}

export function getLesson(id: string, locale: Locale = 'ru') {
  return getLessonText(id, locale);
}
