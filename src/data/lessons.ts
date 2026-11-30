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
        'Ситуация: 45 000 ₽ упали на карту в пятницу. Куда они уходят за три дня — решаешь ты.',
        'Приём «сначала заплати себе»: 45 000 × 10% = 4 500 ₽ уходит в запас в первый же вечер, ещё до любых покупок. На жизнь остаётся 40 500 ₽.',
        'Почему это работает: траты растягиваются на то, что осталось. Отложил первым действием — запас растёт даже при тех же тратах. Через четыре месяца 10% превращаются в 18 000 ₽.',
      ],
      simulator: {
        title: 'Симулятор: первая зарплата',
        scene: 'Пятница, на карте 45 000 ₽. Три решения — и смотрим, сколько доживёт до конца месяца.',
        moneyLabel: 'Осталось',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Зарплата на карте. Первое действие?',
            choices: [
              { id: 'c1', label: 'Сразу перевести 4 500 ₽ (10%) в запас', result: '+4 500 ₽ в запасе', note: 'Правило «сначала заплати себе»: траты растягиваются на остаток, а запас уже растёт.', money: 40500, defense: 20 },
              { id: 'c2', label: 'Оставить всё на карте «на всякий случай»', result: '0 ₽ в запасе', note: 'Деньги «на всякий случай» тают быстрее всего: к четвергу запас всё ещё ноль.', money: 45000, defense: 0 },
              { id: 'c3', label: 'Убрать сразу 20 000 ₽ «чтобы не потратить»', result: '+20 000 ₽ в запасе', note: 'Запас — не тюрьма: слишком жёсткий лимит ломается на первой же неделе и ведёт к откату.', money: 25000, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'Суббота: друзья зовут на выезд за город.',
            choices: [
              { id: 'c1', label: 'Ехать с лимитом 2 000 ₽ наличными', result: '−2 000 ₽', note: 'Лимит в кармане работает лучше силы воли: наличные кончились — отдых продолжается без трат.', money: -2000, defense: 0 },
              { id: 'c2', label: 'Ехать без лимита, «по обстоятельствам»', result: '−4 000 ₽', note: '«По обстоятельствам» за один выезд — это 4 000 ₽: топливо, перекус, «скинь за бензин».', money: -4000, defense: -10 },
              { id: 'c3', label: 'Остаться дома и пропустить выезд', result: '0 ₽', note: 'Дешевле всего, но копить отказы нельзя: через месяц звать перестанут. Лимит — лучший баланс.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Воскресенье: маркетплейс кричит «−50% только сегодня!».',
            choices: [
              { id: 'c1', label: 'Пауза 24 часа и повторный заход в корзину', result: '0 ₽', note: 'Правило 24 часов: утром от «скидки» остаётся вопрос «зачем мне это?». Экономия — все 3 500 ₽.', money: 0, defense: 10 },
              { id: 'c2', label: 'Купить на 3 500 ₽ «раз уж скидка»', result: '−3 500 ₽', note: 'Скидка 50% на то, что не было в плане, — это минус 50% твоих денег, а не плюс к выгоде.', money: -3500, defense: -15 },
              { id: 'c3', label: 'Взять мелочь на 990 ₽ «раз уж здесь»', result: '−990 ₽', note: 'Мелочь у кассы работает как крупная покупка: привычка платит за сам факт, а не за сумму.', money: -990, defense: -5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `Осталось ${format(money)} ₽. ${extra === 0 ? 'Лишних трат нет — бюджет под защитой.' : `Лишнего ушло ${format(extra)} ₽ — вот цена импульса.`}`
            : `You have ${format(money)} ₽ left. ${extra === 0 ? 'No wasted money — the budget is protected.' : `${format(extra)} ₽ went to waste — that is the price of an impulse.`}`,
      },
      reward: 'Награда: +25% к защите от импульсивных трат и быстрый совет Казначея про запас в день зарплаты.',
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
        'The situation: 45,000 ₽ land on the card on Friday. Where they go over three days is up to you.',
        'The “pay yourself first” method: 45,000 × 10% = 4,500 ₽ goes into savings the very first evening, before any spending. That leaves 40,500 ₽ for life.',
        'Why it works: spending stretches to what is left. Save first — and the reserve grows even with the same spending. Four months later 10% becomes 18,000 ₽.',
      ],
      simulator: {
        title: 'Simulator: first salary',
        scene: 'Friday, 45,000 ₽ on the card. Three decisions — then we see what survives until the end of the month.',
        moneyLabel: 'Left',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'Salary on the card. First move?',
            choices: [
              { id: 'c1', label: 'Move 4,500 ₽ (10%) into savings right away', result: '+4,500 ₽ saved', note: '“Pay yourself first”: spending stretches to what is left, and the reserve is already growing.', money: 40500, defense: 20 },
              { id: 'c2', label: 'Keep it all on the card “just in case”', result: '0 ₽ saved', note: '“Just in case” money melts fastest: by Thursday the reserve is still zero.', money: 45000, defense: 0 },
              { id: 'c3', label: 'Stash 20,000 ₽ away “so I cannot spend it”', result: '+20,000 ₽ saved', note: 'Savings are not a prison: a too-strict limit breaks in the first week and leads to a rebound.', money: 25000, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'Saturday: friends invite you on a trip out of town.',
            choices: [
              { id: 'c1', label: 'Go with a 2,000 ₽ cash limit', result: '−2,000 ₽', note: 'A cash limit beats willpower: when the cash runs out, the fun continues for free.', money: -2000, defense: 0 },
              { id: 'c2', label: 'Go with no limit, “see how it goes”', result: '−4,000 ₽', note: '“See how it goes” costs 4,000 ₽ per trip: fuel, snacks, “pitch in for gas”.', money: -4000, defense: -10 },
              { id: 'c3', label: 'Stay home and skip the trip', result: '0 ₽', note: 'Cheapest — but you cannot stack refusals: in a month they will stop inviting. A limit is the better balance.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Sunday: the marketplace shouts “−50% today only!”.',
            choices: [
              { id: 'c1', label: 'A 24-hour pause, then re-check the cart', result: '0 ₽', note: 'The 24-hour rule: by morning the “sale” leaves only one question — why do I need this? Savings: all 3,500 ₽.', money: 0, defense: 10 },
              { id: 'c2', label: 'Buy for 3,500 ₽ “since it is on sale”', result: '−3,500 ₽', note: 'A 50% discount on something you never planned to buy is minus 50% of your money, not a gain.', money: -3500, defense: -15 },
              { id: 'c3', label: 'Grab a 990 ₽ trinket “since I am here”', result: '−990 ₽', note: 'A checkout trinket works like a big purchase: the habit pays for the fact itself, not the amount.', money: -990, defense: -5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `Осталось ${format(money)} ₽. ${extra === 0 ? 'Лишних трат нет — бюджет под защитой.' : `Лишнего ушло ${format(extra)} ₽ — вот цена импульса.`}`
            : `You have ${format(money)} ₽ left. ${extra === 0 ? 'No wasted money — the budget is protected.' : `${format(extra)} ₽ went to waste — that is the price of an impulse.`}`,
      },
      reward: 'Reward: +25% protection from impulse buys and a quick Treasurer tip about payday savings.',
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
        'Ситуация: «мелочи» по 300–450 ₽ в день. Каждая кажется пустяком — вместе за месяц это 12 000–15 000 ₽.',
        'Приём «недельный аудит»: раз в неделю складывай мелкие списания одной цифрой. Кофе 300 ₽ в день — это 9 000 ₽ в месяц, в четыре раза дороже проездного.',
        'Правило одной цифры: 2 000 ₽ мелочей за неделю работают сильнее, чем сорок отдельных пуш-уведомлений о списании.',
      ],
      simulator: {
        title: 'Симулятор: неделя мелочей',
        scene: 'Среда, на карте 1 500 ₽ до конца недели. Каждое решение — свой ценник.',
        moneyLabel: 'Осталось',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Утро, лень варить кофе. Кофе с собой — 300 ₽.',
            choices: [
              { id: 'c1', label: 'Кофе из дома в термосе', result: '0 ₽', note: 'Термос окупается за три дня: 300 ₽ в день — это 9 000 ₽ в месяц, дороже проездного в четыре раза.', money: 1500, defense: 10 },
              { id: 'c2', label: 'Купить кофе за 300 ₽ — разово', result: '−300 ₽', note: 'Разово — допустимо. Дорого становится, когда «разово» повторяется 22 дня в месяц: 6 600 ₽.', money: 1200, defense: -5 },
              { id: 'c3', label: 'Кофе + сэндвич «за компанию» — 480 ₽', result: '−480 ₽', note: '«За компанию» — самая дорогая подписка: треть цены всегда добавляется за чужую компанию.', money: 1020, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Вечер, идти пешком 15 минут или такси 280 ₽?',
            choices: [
              { id: 'c1', label: 'Пройтись пешком', result: '0 ₽', note: '15 минут пешком = бесплатная поездка и 280 ₽, которые остались в бюджете.', money: 1500, defense: 5 },
              { id: 'c2', label: 'Такси — «всего один раз»', result: '−280 ₽', note: 'Один раз в день = 8 400 ₽ в месяц. «Всего один раз» — самая частая фраза в убыточных бюджетах.', money: 1220, defense: -10 },
              { id: 'c3', label: 'Такси и «заказать ещё и еду» — 870 ₽', result: '−870 ₽', note: 'Ночная доставка поверх такси — двойной импульс одним нажатием.', money: 630, defense: -15 },
            ],
          },
          {
            id: 's3',
            question: 'Ночь, скроллишь ленту. Ночная доставка — 590 ₽?',
            choices: [
              { id: 'c1', label: 'Закрыть и лечь спать', result: '0 ₽', note: 'Голод ночью — не решение, а сигнал: «поем утром на завтрак». Утром заказ не нужен.', money: 1500, defense: 10 },
              { id: 'c2', label: 'Заказать еду за 590 ₽', result: '−590 ₽', note: 'Ночная доставка — голод + скроллинг = минус 590 ₽. Ни один план не выживает против этой связки.', money: 910, defense: -15 },
              { id: 'c3', label: 'Заказать и оставить чаевые курьеру — 690 ₽', result: '−690 ₽', note: 'Чаевые — не проблема. Проблема — заказ. Чаевые за ненужный заказ — минус 690 ₽.', money: 810, defense: -10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Осталось ${format(money)} ₽ из 1 500 ₽ и ноль импульсов. Так выглядит неделя, после которой цель не двигается назад.`
              : `Осталось ${format(money)} ₽ из 1 500 ₽, на импульсы ушло ${format(extra)} ₽. Одна цифра за неделю работает сильнее сорока отдельных списаний.`
            : extra === 0
              ? `${format(money)} ₽ of 1,500 ₽ left, zero impulses. That is what a week looks like when the goal does not move backwards.`
              : `${format(money)} ₽ of 1,500 ₽ left, ${format(extra)} ₽ went to impulses. One weekly figure beats forty separate charges.`,
      },
      reward: 'Награда: +20% к защите от мелких трат и недельный аудит одним списанием в Казначее.',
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
        'The situation: “tiny” spends of 300–450 ₽ a day. Each feels like nothing — together they add up to 12,000–15,000 ₽ a month.',
        'The weekly audit: once a week, add all small charges into one figure. A 300 ₽ daily coffee is 9,000 ₽ a month — four times a transit pass.',
        'The one-figure rule: 2,000 ₽ of weekly small buys works stronger than forty separate push notifications.',
      ],
      simulator: {
        title: 'Simulator: a week of small buys',
        scene: 'Wednesday, 1,500 ₽ on the card until the end of the week. Every decision has its own price tag.',
        moneyLabel: 'Left',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'Morning, too lazy to brew coffee. A coffee to go — 300 ₽.',
            choices: [
              { id: 'c1', label: 'Coffee from home in a thermos', result: '0 ₽', note: 'A thermos pays off in three days: 300 ₽ a day is 9,000 ₽ a month — four times a transit pass.', money: 1500, defense: 10 },
              { id: 'c2', label: 'Buy a 300 ₽ coffee — just this once', result: '−300 ₽', note: 'Once is fine. It gets expensive when “once” repeats 22 days a month: 6,600 ₽.', money: 1200, defense: -5 },
              { id: 'c3', label: 'Coffee + a sandwich “for company” — 480 ₽', result: '−480 ₽', note: '“For company” is the priciest subscription: a third of the price is always added for someone else’s company.', money: 1020, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Evening: walk 15 minutes or a 280 ₽ taxi?',
            choices: [
              { id: 'c1', label: 'Walk', result: '0 ₽', note: '15 minutes on foot = a free ride and 280 ₽ that stay in the budget.', money: 1500, defense: 5 },
              { id: 'c2', label: 'Taxi — “just this once”', result: '−280 ₽', note: 'Once a day = 8,400 ₽ a month. “Just this once” is the most common phrase in losing budgets.', money: 1220, defense: -10 },
              { id: 'c3', label: 'Taxi + “order some food too” — 870 ₽', result: '−870 ₽', note: 'Late delivery on top of a taxi is a double impulse in one tap.', money: 630, defense: -15 },
            ],
          },
          {
            id: 's3',
            question: 'Night, you are scrolling. Late-night delivery — 590 ₽?',
            choices: [
              { id: 'c1', label: 'Close it and go to sleep', result: '0 ₽', note: 'Night hunger is not a decision but a signal: “I will eat at breakfast”. In the morning the order is gone.', money: 1500, defense: 10 },
              { id: 'c2', label: 'Order food for 590 ₽', result: '−590 ₽', note: 'Late-night delivery = hunger + scrolling = minus 590 ₽. No plan survives that combo.', money: 910, defense: -15 },
              { id: 'c3', label: 'Order and tip the courier — 690 ₽', result: '−690 ₽', note: 'The tip is not the problem. The order is. A tip for an unneeded order is minus 690 ₽.', money: 810, defense: -10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Осталось ${format(money)} ₽ из 1 500 ₽ и ноль импульсов. Так выглядит неделя, после которой цель не двигается назад.`
              : `Осталось ${format(money)} ₽ из 1 500 ₽, на импульсы ушло ${format(extra)} ₽. Одна цифра за неделю работает сильнее сорока отдельных списаний.`
            : extra === 0
              ? `${format(money)} ₽ of 1,500 ₽ left, zero impulses. That is what a week looks like when the goal does not move backwards.`
              : `${format(money)} ₽ of 1,500 ₽ left, ${format(extra)} ₽ went to impulses. One weekly figure beats forty separate charges.`,
      },
      reward: 'Reward: +20% defense against small spends and a one-line weekly audit in the Treasurer.',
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
        'Ситуация: выходные за городом вчетвером. Онлайн — «примерно 5 000 ₽ с человека», на месте всплывают доплаты, и в итоге просят 7 800 ₽.',
        'Приём «лимит до выезда»: до поездки считаем верхнюю границу — дорога + жильё + еда + 10% запаса. Для этой поездки: 1 500 + 3 000 + 900 + 540 ≈ 5 940 ₽.',
        'Правило трёх корзин в поездке: 70% — дорога и жильё, 20% — еда, 10% — непредвиденное и обратный билет.',
      ],
      simulator: {
        title: 'Симулятор: выезд на выходные',
        scene: 'Собрано 6 000 ₽ на поездку. Друзья уже в чате — решение за тобой.',
        moneyLabel: 'Осталось из лимита',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'До выезда: друзья просят доплатить 900 ₽ за вторую ночь.',
            choices: [
              { id: 'c1', label: 'Считать: 5 200 + 900 = 6 100 ₽ — это выше лимита', result: 'лимит цел', note: 'Лимит — это цифра, а не настроение: 6 100 ₽ > 6 000 ₽. Вторая ночь — только если режем статью «еда».', money: 6000, defense: 10 },
              { id: 'c2', label: 'Доплатить — «всего 900 ₽»', result: '−100 ₽ сверху лимита', note: '«Всего 900 ₽» — классика: доплаты приходят по одной, а сумма приходит одна — 6 100 ₽.', money: 5100, defense: -15 },
              { id: 'c3', label: 'Попросить расписать смету по позициям', result: '0 ₽', note: 'Смета по позициям убивает половину «доплат»: обычно это ничейные траты организатора.', money: 6000, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'На месте: «скинь 250 ₽, и будет бесплатная доставка».',
            choices: [
              { id: 'c1', label: 'Отказаться — заказать меньше или в складчину', result: '0 ₽', note: 'Доплата до бесплатной доставки — это минус 250 ₽ ради «выгоды». Порог выгоды выгоден магазину.', money: 6000, defense: 5 },
              { id: 'c2', label: 'Доплатить 250 ₽ ради бесплатной доставки', result: '−250 ₽', note: '«Бесплатная» доставка за доплату — платная. Она просто переименована.', money: 5750, defense: -5 },
              { id: 'c3', label: 'Скооперироваться с друзьями и добрать корзину', result: '−60 ₽ с человека', note: 'Складчина: 250 ₽ на четверых — 63 ₽. Единственный случай, когда порог доставки работает на тебя.', money: 5940, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Вечер второй: все едут в кафе «потом скинемся».',
            choices: [
              { id: 'c1', label: 'Своя позиция: своё блюдо, своя оплата сразу', result: '−700 ₽ по чеку', note: 'Платишь сразу за своё — итог известен до конца вечера: 700 ₽, и никаких «потом».', money: 5300, defense: 0 },
              { id: 'c2', label: '«Потом скинемся» — общий счёт на всех', result: '−1 400 ₽', note: '«Потом скинемся» = платишь за всех и ещё должен. Сумма всегда выше личного чека в 1,5–2 раза.', money: 4600, defense: -15 },
              { id: 'c3', label: 'Не ехать в кафе вообще', result: '0 ₽', note: 'Пропущенный вечер дешевле, но за счёт общения. Свои 700 ₽ с отдельным чеком — разумный баланс.', money: 6000, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Из лимита 6 000 ₽ потрачено ${format(6000 - money)} ₽, лишнего — ноль. Поездка закрыта без долга и без «потом скинемся».`
              : `Из лимита 6 000 ₽ потрачено ${format(6000 - money)} ₽, из них ${format(extra)} ₽ — чужие «давай потом». Доплаты приходят по одной, а сумма приходит одна.`
            : extra === 0
              ? `Of the 6,000 ₽ limit you spent ${format(6000 - money)} ₽, zero wasted. The trip is closed with no debt and no “we will settle up later”.`
              : `Of the 6,000 ₽ limit you spent ${format(6000 - money)} ₽, ${format(extra)} ₽ of it — other people's “later”. Extras arrive one by one, the sum arrives all at once.`,
      },
      reward: 'Награда: +20% к защите от «скинемся потом» и лимит поездки одной формулой у Казначея.',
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
      simulator: {
        title: 'Simulator: the weekend trip',
        scene: 'You have saved 6,000 ₽ for the trip. The friends’ chat is already buzzing — the call is yours.',
        moneyLabel: 'Limit left',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'Before the trip: friends ask to chip in 900 ₽ for a second night.',
            choices: [
              { id: 'c1', label: 'Count it: 5,200 + 900 = 6,100 ₽ — that is over the limit', result: 'limit intact', note: 'A limit is a number, not a mood: 6,100 ₽ > 6,000 ₽. A second night only if you trim the food line.', money: 6000, defense: 10 },
              { id: 'c2', label: 'Pay up — “it is only 900 ₽”', result: '−100 ₽ over the limit', note: '“Only 900 ₽” is a classic: extras arrive one by one, the sum arrives all at once — 6,100 ₽.', money: 5100, defense: -15 },
              { id: 'c3', label: 'Ask for an itemized cost sheet', result: '0 ₽', note: 'An itemized sheet kills half of the “extras”: they are usually the organizer’s no-man’s spends.', money: 6000, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'On site: “add 250 ₽ and delivery is free”.',
            choices: [
              { id: 'c1', label: 'Skip it — order less or split the order', result: '0 ₽', note: 'A top-up for free delivery is minus 250 ₽ for a “benefit”. The threshold benefits the shop, not you.', money: 6000, defense: 5 },
              { id: 'c2', label: 'Add 250 ₽ for the free delivery', result: '−250 ₽', note: '“Free” delivery paid with a top-up is not free. It is just renamed.', money: 5750, defense: -5 },
              { id: 'c3', label: 'Pool money with friends to fill the cart', result: '−60 ₽ each', note: 'Pooling: 250 ₽ split four ways is 63 ₽ each. The one case where the delivery threshold works for you.', money: 5940, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Second evening: everyone goes to a café, “we will settle up later”.',
            choices: [
              { id: 'c1', label: 'Your own dish, your own bill, paid on the spot', result: '−700 ₽ by the receipt', note: 'Pay for your own right away — the total is known before the evening ends: 700 ₽ and no “later”.', money: 5300, defense: 0 },
              { id: 'c2', label: '“Settle up later” — one shared bill', result: '−1,400 ₽', note: '“We will settle up later” = you pay for everyone and still owe. The sum is always 1.5–2× your own bill.', money: 4600, defense: -15 },
              { id: 'c3', label: 'Skip the café altogether', result: '0 ₽', note: 'A skipped evening is cheaper but costs social time. Your own 700 ₽ with a separate bill is the wiser balance.', money: 6000, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Из лимита 6 000 ₽ потрачено ${format(6000 - money)} ₽, лишнего — ноль. Поездка закрыта без долга и без «потом скинемся».`
              : `Из лимита 6 000 ₽ потрачено ${format(6000 - money)} ₽, из них ${format(extra)} ₽ — чужие «давай потом». Доплаты приходят по одной, а сумма приходит одна.`
            : extra === 0
              ? `Of the 6,000 ₽ limit you spent ${format(6000 - money)} ₽, zero wasted. The trip is closed with no debt and no “we will settle up later”.`
              : `Of the 6,000 ₽ limit you spent ${format(6000 - money)} ₽, ${format(extra)} ₽ of it — other people's “later”. Extras arrive one by one, the sum arrives all at once.`,
      },
      reward: 'Reward: +20% defense against “settle up later” and a one-formula trip limit from the Treasurer.',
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
        'Ситуация: кроссовки «8 900 ₽ со скидкой 70%» за 2 670 ₽, на экране тикает таймер. Похоже на победу на 6 230 ₽.',
        'Факт: неделю до акции они стоили 3 200 ₽ — «скидка» нарисована. Настоящая выгода = (старая цена − новая) × 1, если вещь была в списке, × 0, если нет.',
        'Приём «цена в часах»: при подработке 250 ₽/час кроссовки за 2 670 ₽ — это почти 11 часов работы, две полные смены.',
      ],
      simulator: {
        title: 'Симулятор: таймер скидки',
        scene: 'На экране «−70%, осталось 2 штуки, 14:59…». Решай в темпе маркетплейса.',
        moneyLabel: 'Не потрачено',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Таймер тикает. Первое действие?',
            choices: [
              { id: 'c1', label: 'Проверить историю цены — вчера было 3 200 ₽', result: '0 ₽', note: 'История цены вскрывает нарисованную скидку: 70% от выдуманной цены — не выгода.', money: 4000, defense: 20 },
              { id: 'c2', label: 'Купить за 2 670 ₽, пока таймер не кончился', result: '−2 670 ₽', note: 'Реальная выгода = 3 200 − 2 670 = 530 ₽, а не 6 230 ₽. И это если вещь вообще была нужна.', money: 1330, defense: -15 },
              { id: 'c3', label: 'Положить в корзину и вернуться завтра', result: '0 ₽', note: 'Правило 24 часов: настоящая скидка переживёт сутки, импульс — нет.', money: 4000, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'Тебе предлагают «+150 ₽ и год гарантии».',
            choices: [
              { id: 'c1', label: 'Взять гарантию только на вещь из списка', result: '−150 ₽', note: 'Гарантия оправдана, когда покупка запланирована. На импульсе — это просто +150 ₽ к чеку.', money: 3850, defense: 0 },
              { id: 'c2', label: 'Отказаться — гарантия уже есть по закону', result: '0 ₽', note: 'По закону возврат и гарантия есть без «премиум-доплаты». Это чистая экономия 150 ₽.', money: 4000, defense: 5 },
              { id: 'c3', label: 'Взять «пакет защиты» за 490 ₽', result: '−490 ₽', note: '«Пакет защиты» у кассы — самый маржинальный товар магазина: чистый минус.', money: 3510, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'Финальный экран: «добавьте второй за полцены».',
            choices: [
              { id: 'c1', label: 'Второй не нужен — закрыть вкладку', result: '0 ₽', note: 'Второй «за полцены» бесплатен только для магазина: у тебя двойная трата вместо одной.', money: 4000, defense: 10 },
              { id: 'c2', label: 'Взять второй за 1 335 ₽', result: '−1 335 ₽', note: 'Две пары вместо одной — минус 1 335 ₽ и минус 5 часов работы при ставке 250 ₽/час.', money: 2665, defense: -15 },
              { id: 'c3', label: 'Взять второй, если он и правда был в списке', result: '−1 335 ₽', note: 'Единственный честный случай «2 по цене 1,5»: вторая пара реально была нужна и вписывается в лимит.', money: 2665, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Не потрачено ${format(money)} ₽ из 4 000 ₽. Ты не купил ни одну нарисованную скидку — это и есть выигрыш.`
              : `Не потрачено ${format(money)} ₽ из 4 000 ₽, на «скидки» ушло ${format(extra)} ₽. Настоящая выгода — только то, что было в списке.`
            : extra === 0
              ? `${format(money)} ₽ of 4,000 ₽ unspent. You did not buy a single painted discount — that is the win.`
              : `${format(money)} ₽ of 4,000 ₽ unspent, ${format(extra)} ₽ went to “sales”. Real benefit is only what was on your list.`,
      },
      reward: 'Награда: +25% к защите от нарисованных скидок и проверка цены в часах у Казначея.',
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
        'The situation: sneakers “8,900 ₽, 70% off” for 2,670 ₽, a timer ticking on screen. It looks like a 6,230 ₽ win.',
        'The fact: a week before the sale they cost 3,200 ₽ — the discount is painted. Real benefit = (old price − new price) × 1 if the item was on your list, × 0 if not.',
        'The “price in hours” method: at a 250 ₽/hour side gig, 2,670 ₽ sneakers are almost 11 hours of work — two full shifts.',
      ],
      simulator: {
        title: 'Simulator: the discount timer',
        scene: 'On screen: “−70%, only 2 left, 14:59…”. Decide at marketplace speed.',
        moneyLabel: 'Unspent',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'The timer is ticking. First move?',
            choices: [
              { id: 'c1', label: 'Check the price history — yesterday it was 3,200 ₽', result: '0 ₽', note: 'Price history exposes a painted discount: 70% off an invented price is not a benefit.', money: 4000, defense: 20 },
              { id: 'c2', label: 'Buy for 2,670 ₽ before the timer runs out', result: '−2,670 ₽', note: 'The real benefit is 3,200 − 2,670 = 530 ₽, not 6,230 ₽. And only if you needed the item at all.', money: 1330, defense: -15 },
              { id: 'c3', label: 'Add to cart and come back tomorrow', result: '0 ₽', note: 'The 24-hour rule: a real discount survives a day; an impulse does not.', money: 4000, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'They offer “+150 ₽ and a year of warranty”.',
            choices: [
              { id: 'c1', label: 'Take the warranty only for a listed item', result: '−150 ₽', note: 'A warranty makes sense for a planned purchase. On an impulse it is just +150 ₽ on the bill.', money: 3850, defense: 0 },
              { id: 'c2', label: 'Decline — the law already includes a warranty', result: '0 ₽', note: 'Returns and warranty exist by law without the “premium add-on”. A clean 150 ₽ saved.', money: 4000, defense: 5 },
              { id: 'c3', label: 'Take the “protection package” for 490 ₽', result: '−490 ₽', note: 'The checkout “protection package” is the store’s highest-margin product: a pure minus.', money: 3510, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'Final screen: “add a second pair for half price”.',
            choices: [
              { id: 'c1', label: 'No second pair needed — close the tab', result: '0 ₽', note: 'A “half-price” second pair is free only for the store: you get double the spending, not double the value.', money: 4000, defense: 10 },
              { id: 'c2', label: 'Take the second pair for 1,335 ₽', result: '−1,335 ₽', note: 'Two pairs instead of one — minus 1,335 ₽ and minus 5 hours of work at 250 ₽/hour.', money: 2665, defense: -15 },
              { id: 'c3', label: 'Take it only if the second pair was on your list', result: '−1,335 ₽', note: 'The only honest “2 for 1.5” case: the second pair was really needed and fits the limit.', money: 2665, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Не потрачено ${format(money)} ₽ из 4 000 ₽. Ты не купил ни одну нарисованную скидку — это и есть выигрыш.`
              : `Не потрачено ${format(money)} ₽ из 4 000 ₽, на «скидки» ушло ${format(extra)} ₽. Настоящая выгода — только то, что было в списке.`
            : extra === 0
              ? `${format(money)} ₽ of 4,000 ₽ unspent. You did not buy a single painted discount — that is the win.`
              : `${format(money)} ₽ of 4,000 ₽ unspent, ${format(extra)} ₽ went to “sales”. Real benefit is only what was on your list.`,
      },
      reward: 'Reward: +25% defense against painted discounts and the price-in-hours check at the Treasurer.',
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
        'Формула рамки: нужды = доход × 0,50, желания = × 0,30, запас = × 0,20. Для стипендии 8 000 ₽ это 4 000 / 2 400 / 1 600 ₽. Ориентир, а не закон физики.',
        'Если нужды съедают больше 50%, рамку двигают, а не рвут: запас 10%, желания 20%, остальное — нужды. Главное — не занулять запас.',
        'Порядок: сначала факт (куда ушли деньги), потом сдвиг 5–10% в запас. Резкий переход чаще всего откатывается на второй неделе.',
      ],
      simulator: {
        title: 'Симулятор: стипендия 8 000 ₽',
        scene: 'Стипендия 8 000 ₽ на месяц. Разложи её по рамке 50/30/20 — и продержись до конца месяца.',
        moneyLabel: 'Запас на конец месяца',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'День дохода. Сколько уходит в запас?',
            choices: [
              { id: 'c1', label: '1 600 ₽ — по рамке 20%', result: 'запас 1 600 ₽', note: '20% в день дохода — рамка работает сама: на нужды и желания остаются 6 400 ₽.', money: 1600, defense: 20 },
              { id: 'c2', label: '800 ₽ — половина рамки', result: 'запас 800 ₽', note: 'Запас 10% — рабочий минимум. Навык копить сохраняется, рамку потом легко поднять обратно.', money: 800, defense: 10 },
              { id: 'c3', label: '0 ₽ — «отложу, что останется»', result: 'запас 0 ₽', note: '«Что останется» не остаётся никогда: к 20-му числу запас всё ещё ноль.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Нужды вышли дороже: проездной подорожал на 300 ₽.',
            choices: [
              { id: 'c1', label: 'Срезать желания: лимит на кафе ниже на 300 ₽', result: 'рамка цела', note: 'Правильный ход: недостача закрывается из желаний, запас не трогается.', money: 1600, defense: 0 },
              { id: 'c2', label: 'Взять из запаса «один раз»', result: '−300 ₽ из запаса', note: '«Один раз» из запаса — это дыра в рамке: во второй раз она уже не закрылась.', money: 1300, defense: -10 },
              { id: 'c3', label: 'Ужать и нужды, и желания по чуть-чуть', result: '−150 ₽ и там и там', note: 'Тонкая настройка: по 150 ₽ с двух корзин и запас цел. Так рамка живёт годами.', money: 1600, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Желания: за неделю на кафе и игры ушло 900 ₽.',
            choices: [
              { id: 'c1', label: 'Темп в рамках: 560 ₽/нед, продолжай', result: 'рамка цела', note: 'Недельный лимит желаний = 2 400 × 7 ÷ 30 ≈ 560 ₽. Ты в графике.', money: 1600, defense: 0 },
              { id: 'c2', label: 'Взять ещё 340 ₽ из запаса на игру', result: '−340 ₽ из запаса', note: 'Игра за счёт запаса — это цель, которая отодвигается на неделю.', money: 1260, defense: -10 },
              { id: 'c3', label: 'Остановить кафе до конца месяца', result: '+340 ₽ к запасу', note: 'Заморозка одной категории — самый быстрый способ догнать рамку.', money: 1940, defense: 10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? money >= 1600
              ? `Запас на конец месяца — ${format(money)} ₽. Рамка закрыта: 20% отложены, нужды и желания по местам.`
              : `Запас на конец месяца — ${format(money)} ₽ из 1 600 ₽.${extra > 0 ? ` Лишнего ушло ${format(extra)} ₽.` : ''} Рамку двигают, а не рвут.`
            : money >= 1600
              ? `The month-end reserve is ${format(money)} ₽. The frame is closed: 20% saved, needs and wants in place.`
              : `The month-end reserve is ${format(money)} ₽ of 1,600 ₽.${extra > 0 ? ` ${format(extra)} ₽ leaked.` : ''} You bend the frame, not break it.`,
      },
      reward: 'Награда: +25% к защите бюджета и автораздел 50/30/20 в карточке цели.',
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
        'The frame formula: needs = income × 0.50, wants = × 0.30, savings = × 0.20. For an 8,000 ₽ scholarship that is 4,000 / 2,400 / 1,600 ₽. A guide, not a law of physics.',
        'If needs eat more than 50%, bend the frame instead of breaking it: savings 10%, wants 20%, the rest — needs. The point is never zeroing savings.',
        'The order: fact first (where the money went), then shift 5–10% into savings. A harsh cut usually rolls back in week two.',
      ],
      simulator: {
        title: 'Simulator: the 8,000 ₽ scholarship',
        scene: '8,000 ₽ for the month. Split it by the 50/30/20 frame — and make it to the end of the month.',
        moneyLabel: 'Month-end reserve',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'Payday. How much goes into savings?',
            choices: [
              { id: 'c1', label: '1,600 ₽ — the frame’s 20%', result: 'reserve 1,600 ₽', note: '20% on payday and the frame runs itself: 6,400 ₽ left for needs and wants.', money: 1600, defense: 20 },
              { id: 'c2', label: '800 ₽ — half of the frame', result: 'reserve 800 ₽', note: 'A 10% reserve is the working minimum. The habit survives, and the frame can climb back later.', money: 800, defense: 10 },
              { id: 'c3', label: '0 ₽ — “I will save what is left”', result: 'reserve 0 ₽', note: '“What is left” never is: by the 20th the reserve is still zero.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Needs got pricier: the transit pass went up by 300 ₽.',
            choices: [
              { id: 'c1', label: 'Trim wants: café limit down by 300 ₽', result: 'frame intact', note: 'The right move: cover the gap from wants, never from the reserve.', money: 1600, defense: 0 },
              { id: 'c2', label: 'Take from the reserve “just once”', result: '−300 ₽ from the reserve', note: '“Just once” from the reserve is a hole in the frame: the second time it no longer closes.', money: 1300, defense: -10 },
              { id: 'c3', label: 'Trim needs and wants a little each', result: '−150 ₽ from each', note: 'Fine tuning: 150 ₽ off two buckets and the reserve is intact. That is how frames live for years.', money: 1600, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Wants: cafés and games took 900 ₽ in a week.',
            choices: [
              { id: 'c1', label: 'Pace is fine: 560 ₽/week, keep going', result: 'frame intact', note: 'The weekly wants limit = 2,400 × 7 ÷ 30 ≈ 560 ₽. You are on schedule.', money: 1600, defense: 0 },
              { id: 'c2', label: 'Take another 340 ₽ from the reserve for a game', result: '−340 ₽ from the reserve', note: 'A game paid from the reserve is a goal pushed back a week.', money: 1260, defense: -10 },
              { id: 'c3', label: 'Freeze cafés until the end of the month', result: '+340 ₽ to the reserve', note: 'Freezing one category is the fastest way to catch up with the frame.', money: 1940, defense: 10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? money >= 1600
              ? `Запас на конец месяца — ${format(money)} ₽. Рамка закрыта: 20% отложены, нужды и желания по местам.`
              : `Запас на конец месяца — ${format(money)} ₽ из 1 600 ₽.${extra > 0 ? ` Лишнего ушло ${format(extra)} ₽.` : ''} Рамку двигают, а не рвут.`
            : money >= 1600
              ? `The month-end reserve is ${format(money)} ₽. The frame is closed: 20% saved, needs and wants in place.`
              : `The month-end reserve is ${format(money)} ₽ of 1,600 ₽.${extra > 0 ? ` ${format(extra)} ₽ leaked.` : ''} You bend the frame, not break it.`,
      },
      reward: 'Reward: +25% budget defense and the auto 50/30/20 split on the goal card.',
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
        'Подушка — деньги не для хотелок, а для беды: болезнь, пауза в подработке, сломанный телефон.',
        'Формула первой ступени: подушка = расходы за месяц. В этом сценарии — 30 000 ₽. Скорость: при взносе 1 000 ₽ в неделю это 30 недель, при 2 000 ₽ — 15.',
        'Подушка живёт там, где доступна в любой день: не кредит и не рискованные инструменты. Недоступная подушка — не подушка.',
      ],
      simulator: {
        title: 'Симулятор: собрать подушку',
        scene: 'Расходы 30 000 ₽ в месяц, подушка пустая. Сколько недель понадобится — зависит от твоих решений.',
        moneyLabel: 'В подушке',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Доход пришёл. Сколько уходит в подушку?',
            choices: [
              { id: 'c1', label: 'Автоперевод 2 000 ₽ в день зарплаты', result: '+2 000 ₽', note: 'Автоперевод срабатывает до того, как деньги увидят траты: 15 недель вместо 30.', money: 2000, defense: 20 },
              { id: 'c2', label: '1 000 ₽ вручную «когда вспомню»', result: '+1 000 ₽', note: 'Вручную — это когда вспомнишь: за квартал «когда вспомню» теряет около половины взносов.', money: 1000, defense: 10 },
              { id: 'c3', label: 'Переводить «остатки» в конце месяца', result: '+0–300 ₽', note: 'У «остатков» есть конкурент — конец месяца. Побеждает не подушка.', money: 300, defense: -5 },
            ],
          },
          {
            id: 's2',
            question: 'Телефон упал экраном вниз: ремонт 6 000 ₽.',
            choices: [
              { id: 'c1', label: 'Оплатить из подушки и вернуть долг подушке', result: '−6 000 ₽ и возврат', note: 'Подушка для того и существует: закрыл Repair — вернул взносами. Это её работа, а не провал.', money: 14000, defense: 10 },
              { id: 'c2', label: 'Оплатить из подушки и забыть о возврате', result: '−6 000 ₽', note: 'Подушка без возврата — просто потраченные деньги. Возврат — половина навыка.', money: 14000, defense: 0 },
              { id: 'c3', label: 'Взять рассрочку на ремонт', result: '0 ₽, но долг 6 000 ₽', note: 'Рассрочка на 6 000 ₽ — не катастрофа, но подушка тем временем так и не растёт.', money: 2000, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'Друг предлагает «приумножить» подушку в сомнительной схеме.',
            choices: [
              { id: 'c1', label: 'Отказаться: подушка не инвестиция', result: 'подушка цела', note: 'Задача подушки — доступность, а не доходность. 30 000 ₽ под рукой важнее +10% на бумаге.', money: 20000, defense: 15 },
              { id: 'c2', label: 'Рискнуть половиной — 10 000 ₽', result: '−10 000 ₽ под риском', note: 'Половина подушки в схеме = подушка без половины. Беда не спрашивает, где лежат деньги.', money: 10000, defense: -10 },
              { id: 'c3', label: 'Рискнуть всей суммой', result: 'подушки нет', note: 'Подушка в схеме — это не подушка: в день беды денег нет.', money: 0, defense: -20 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В подушке ${format(money)} ₽ из 30 000 ₽ первой ступени. ${extra === 0 ? 'Подушка доступна в любой день — это и есть защита.' : `Под риском ${format(extra)} ₽: недоступная подушка — не подушка.`}`
            : `The pillow holds ${format(money)} ₽ of the 30,000 ₽ first step. ${extra === 0 ? 'Available any day — that is what protection means.' : `${format(extra)} ₽ at risk: an unavailable pillow is not a pillow.`}`,
      },
      reward: 'Награда: +20% к защите от внезапных трат и недельный взнос в подушку у Казначея.',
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
        'The pillow is money for trouble, not wants: illness, a pause in a side gig, a broken phone.',
        'The first-step formula: pillow = one month of expenses — 30,000 ₽ here. Speed: 1,000 ₽ a week means 30 weeks; 2,000 ₽ — 15.',
        'The pillow lives where it is available any day: no credit, no risky instruments. An unavailable pillow is not a pillow.',
      ],
      simulator: {
        title: 'Simulator: build the pillow',
        scene: 'Expenses are 30,000 ₽ a month, the pillow is empty. How many weeks it takes is up to your decisions.',
        moneyLabel: 'In the pillow',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'Income arrived. How much goes to the pillow?',
            choices: [
              { id: 'c1', label: 'Auto-transfer 2,000 ₽ on payday', result: '+2,000 ₽', note: 'The auto-transfer fires before spending sees the money: 15 weeks instead of 30.', money: 2000, defense: 20 },
              { id: 'c2', label: '1,000 ₽ manually “when I remember”', result: '+1,000 ₽', note: 'Manual means “when I remember”: in a quarter, “when I remember” loses about half the top-ups.', money: 1000, defense: 10 },
              { id: 'c3', label: 'Transfer “leftovers” at month-end', result: '+0–300 ₽', note: '“Leftovers” have a competitor — the end of the month. The pillow rarely wins.', money: 300, defense: -5 },
            ],
          },
          {
            id: 's2',
            question: 'The phone fell screen-down: a 6,000 ₽ repair.',
            choices: [
              { id: 'c1', label: 'Pay from the pillow and refill it', result: '−6,000 ₽, then refill', note: 'This is exactly what the pillow is for: cover the repair, refill by top-ups. Its job, not a failure.', money: 14000, defense: 10 },
              { id: 'c2', label: 'Pay from the pillow and never refill', result: '−6,000 ₽', note: 'A pillow without refills is just spent money. Refilling is half the skill.', money: 14000, defense: 0 },
              { id: 'c3', label: 'Take an instalment for the repair', result: '0 ₽, but 6,000 ₽ debt', note: 'An instalment for 6,000 ₽ is not a disaster — but meanwhile the pillow is not growing.', money: 2000, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'A friend offers to “grow” the pillow in a shady scheme.',
            choices: [
              { id: 'c1', label: 'Decline: the pillow is not an investment', result: 'pillow intact', note: 'The pillow’s job is availability, not returns. 30,000 ₽ at hand beats +10% on paper.', money: 20000, defense: 15 },
              { id: 'c2', label: 'Risk half of it — 10,000 ₽', result: '−10,000 ₽ at risk', note: 'Half the pillow in a scheme = a pillow missing its half. Trouble does not ask where the money is.', money: 10000, defense: -10 },
              { id: 'c3', label: 'Risk the whole amount', result: 'no pillow', note: 'A pillow inside a scheme is not a pillow: on the day of trouble there is no money.', money: 0, defense: -20 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В подушке ${format(money)} ₽ из 30 000 ₽ первой ступени. ${extra === 0 ? 'Подушка доступна в любой день — это и есть защита.' : `Под риском ${format(extra)} ₽: недоступная подушка — не подушка.`}`
            : `The pillow holds ${format(money)} ₽ of the 30,000 ₽ first step. ${extra === 0 ? 'Available any day — that is what protection means.' : `${format(extra)} ₽ at risk: an unavailable pillow is not a pillow.`}`,
      },
      reward: 'Reward: +20% defense against sudden expenses and a weekly pillow top-up at the Treasurer.',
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
        'Подписка — решение, которое повторяется каждый месяц, даже если «оформить» нажимали один раз.',
        'Формула нагрузки: год = цена в месяц × 12. Пять сервисов по 199 ₽ — это 995 ₽ в месяц и почти 12 000 ₽ в год.',
        'Два правила: новая подписка — только вместо старой; напоминание об отмене — за день до конца пробного периода.',
      ],
      simulator: {
        title: 'Симулятор: ловушка подписок',
        scene: 'Бесплатный пробный период 7 дней. Что случится дальше — зависит от одного решения.',
        moneyLabel: 'Не списано за год',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Оформляешь пробный период. Что делаешь сразу?',
            choices: [
              { id: 'c1', label: 'Ставлю напоминание на день до списания', result: '0 ₽', note: 'Напоминание за день — отмена занимает две минуты. 0 ₽ за сервис, который нужен был на неделю.', money: 11940, defense: 20 },
              { id: 'c2', label: 'Записываю «потом отменю» в заметки', result: '−499 ₽', note: '«Потом отменю» — самая дорогая заметка: первый автосписательный день наступает тихо.', money: 11441, defense: -5 },
              { id: 'c3', label: 'Ничего: сервис сам напомнит', result: '−499 ₽', note: 'Сервису невыгодно напоминать. Это делает твоё календарь, а не их письмо.', money: 11441, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Через месяц: хочется второй музыкальный сервис за 249 ₽.',
            choices: [
              { id: 'c1', label: 'Отменить первый, оформить второй', result: 'замена, +50 ₽/мес', note: 'Правило замены: новый сервис только вместо старого. Разница — всего 50 ₽.', money: 11640, defense: 5 },
              { id: 'c2', label: 'Оформить оба — «денег хватит»', result: '−448 ₽/мес', note: 'Два сервиса за одно желание — 448 ₽ в месяц. Через год это 5 376 ₽.', money: 9864, defense: -10 },
              { id: 'c3', label: 'Подождать неделю и проверить, нужен ли', result: '0 ₽', note: 'Неделя паузы: если сервис не понадобился ни разу — он и не нужен.', money: 11940, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'Годовая подписка: «−40% если платишь сразу за год».',
            choices: [
              { id: 'c1', label: 'Считаю: пользуюсь ли я им вообще 12 месяцев', result: '0 ₽', note: 'Годовая подписка выгодна, только если ты точно ею пользуешься весь год. Иначе это предоплата за воздух.', money: 11940, defense: 10 },
              { id: 'c2', label: 'Платить за год — «так дешевле»', result: '−1 432 ₽ сразу', note: '«Так дешевле» = 1 432 ₽ заморожено. Если сервис надоест через два месяца — деньги не вернут.', money: 10508, defense: -10 },
              { id: 'c3', label: 'Взять год только для сервиса, что в списке', result: '−1 432 ₽, план', note: 'Единственный рабочий случай: сервис был в списке нужного, годовая цена дешевле помесячной.', money: 10508, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `За год не списано ${format(money)} ₽. ${extra === 0 ? 'Все подписки — по решению, ни одного автосписания.' : `Автосписания съели ${format(extra)} ₽ — это цена «потом отменю».`}`
            : `${format(money)} ₽ stayed uncharged over the year. ${extra === 0 ? 'Every subscription is by decision, zero auto-charges.' : `Auto-charges ate ${format(extra)} ₽ — the price of “I will cancel later”.`}`,
      },
      reward: 'Награда: +20% к защите от автосписаний и ревизия подписок одной кнопкой у Казначея.',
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
        'A subscription is a decision that repeats every month, even if “subscribe” was tapped once.',
        'The load formula: year = monthly price × 12. Five services at 199 ₽ are 995 ₽ a month and almost 12,000 ₽ a year.',
        'Two rules: a new subscription only in place of an old one; a cancellation reminder the day before the trial ends.',
      ],
      simulator: {
        title: 'Simulator: the subscription trap',
        scene: 'A free 7-day trial. What happens next depends on one decision.',
        moneyLabel: 'Uncharged in a year',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'You sign up for the trial. What do you do right away?',
            choices: [
              { id: 'c1', label: 'Set a reminder for the day before the charge', result: '0 ₽', note: 'A reminder a day ahead: cancelling takes two minutes. 0 ₽ for a service you needed for a week.', money: 11940, defense: 20 },
              { id: 'c2', label: 'Note “cancel later” in my notes app', result: '−499 ₽', note: '“Cancel later” is the priciest note: the first auto-charge day arrives quietly.', money: 11441, defense: -5 },
              { id: 'c3', label: 'Nothing: the service will remind me', result: '−499 ₽', note: 'The service gains nothing by reminding you. That is your calendar’s job, not their email.', money: 11441, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'A month later: you want a second music service, 249 ₽.',
            choices: [
              { id: 'c1', label: 'Cancel the first, subscribe to the second', result: 'swap, +50 ₽/mo', note: 'The replacement rule: a new service only in place of an old one. The difference is just 50 ₽.', money: 11640, defense: 5 },
              { id: 'c2', label: 'Subscribe to both — “money is enough”', result: '−448 ₽/mo', note: 'Two services for one want — 448 ₽ a month. Over a year that is 5,376 ₽.', money: 9864, defense: -10 },
              { id: 'c3', label: 'Wait a week and check if it is needed', result: '0 ₽', note: 'A one-week pause: if you never opened it — you do not need it.', money: 11940, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'An annual plan: “−40% if you pay for a year now”.',
            choices: [
              { id: 'c1', label: 'Count first: do I even use it for 12 months?', result: '0 ₽', note: 'An annual plan pays off only if you truly use it all year. Otherwise it is prepayment for air.', money: 11940, defense: 10 },
              { id: 'c2', label: 'Pay for the year — “it is cheaper”', result: '−1,432 ₽ upfront', note: '“Cheaper” = 1,432 ₽ frozen. If you quit in two months, no refund.', money: 10508, defense: -10 },
              { id: 'c3', label: 'A year only for a service on my list', result: '−1,432 ₽, planned', note: 'The one working case: the service was on your needs list and the annual price beats monthly.', money: 10508, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `За год не списано ${format(money)} ₽. ${extra === 0 ? 'Все подписки — по решению, ни одного автосписания.' : `Автосписания съели ${format(extra)} ₽ — это цена «потом отменю».`}`
            : `${format(money)} ₽ stayed uncharged over the year. ${extra === 0 ? 'Every subscription is by decision, zero auto-charges.' : `Auto-charges ate ${format(extra)} ₽ — the price of “I will cancel later”.`}`,
      },
      reward: 'Reward: +20% defense against auto-charges and a one-tap subscription audit at the Treasurer.',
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
        'Код из СМС, CVV и полный номер карты не сообщают никому — ни «службе безопасности», ни «курьеру». У настоящего банка эти данные уже есть.',
        'Формула безопасной покупки: лимит карты на день ≤ запас, который не жалко потерять. Для незнакомых мест — виртуальная карта ровно на сумму покупки.',
        'Проверка за 10 секунд: «действуй сейчас» + просьба кода = не банк, а спешка. Спешка — главный признак обмана.',
      ],
      simulator: {
        title: 'Симулятор: звонок из «банка»',
        scene: 'Телефон звонит: «Служба безопасности». На карте 12 000 ₽. У тебя 10 секунд на каждое решение.',
        moneyLabel: 'Деньги на карте',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: '«У вас подозрительная операция, назовите код из СМС».',
            choices: [
              { id: 'c1', label: 'Положить трубку и позвонить в банк самому', result: '12 000 ₽ целы', note: 'Единственный безопасный канал — номер с обратной стороны карты. Никогда не «входящий» звонок.', money: 12000, defense: 25 },
              { id: 'c2', label: 'Продиктовать код «службе безопасности»', result: '−12 000 ₽', note: 'Код из СМС — это подпись под переводом. Настоящий банк никогда не попросит его голосом.', money: 0, defense: -25 },
              { id: 'c3', label: 'Спросить имя и «перезвоню позже»', result: '12 000 ₽ целы', note: 'Мягкий выход: мошенники не любят пауз. Своё имя они скажут, банк — нет.', money: 12000, defense: 15 },
            ],
          },
          {
            id: 's2',
            question: 'СМС: «Вы выиграли кешбэк 3 000 ₽, перейдите по ссылке».',
            choices: [
              { id: 'c1', label: 'Удалить СМС, не открывать ссылку', result: '0 ₽ потерь', note: 'Кешбэк, о котором ты не просил, — это не подарок, а наживка. Ссылка ведёт на фейк.', money: 12000, defense: 10 },
              { id: 'c2', label: 'Открыть ссылку и ввести данные карты', result: '−9 000 ₽', note: 'Фейковая страница «банка» списывает всё, что может. Первое списание — 9 000 ₽.', money: 3000, defense: -25 },
              { id: 'c3', label: 'Проверить кешбэк в приложении банка', result: '0 ₽ потерь', note: 'Всё настоящее — в приложении. В СМС ничего настоящего не живёт.', money: 12000, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'Друг в мессенджере: «скинь 2 000 ₽, карта заблокировалась, потом верну».',
            choices: [
              { id: 'c1', label: 'Позвонить другу голосом и проверить', result: 'проверено', note: 'Голос решает: аккаунт могли взломать. Настоящий друг подтвердит за 30 секунд.', money: 12000, defense: 10 },
              { id: 'c2', label: 'Перевести 2 000 ₽ сразу', result: '−2 000 ₽', note: 'Взломанные аккаунты пишут всем одновременно. «Потом верну» приходит только в сценарии мошенника.', money: 10000, defense: -20 },
              { id: 'c3', label: 'Виртуальная карта на 2 000 ₽ для таких случаев', result: 'лимит сработал', note: 'Даже если это обман — потеряешь ровно 2 000 ₽, не больше. Виртуальная карта — щит для сомнительных переводов.', money: 10000, defense: 15 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `На карте ${format(money)} ₽ — все 12 000 ₽ целы. Спешка — главный признак обмана, пауза — главное оружие.`
              : `На карте ${format(money)} ₽ из 12 000 ₽. Потеряно ${format(extra)} ₽: код и ссылка не имеют цвета «срочно».`
            : extra === 0
              ? `${format(money)} ₽ on the card — all 12,000 ₽ intact. Urgency is the main sign of a scam; a pause is your best weapon.`
              : `${format(money)} ₽ of 12,000 ₽ on the card. Lost ${format(extra)} ₽: a code and a link never come in an urgent colour.`,
      },
      reward: 'Награда: +25% к защите от мошенников и чек-лист «звонок из банка» у Казначея.',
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
        'Never share an SMS code, the CVV or the full card number: not with a “security service”, not with a “courier”. Your real bank already has this data.',
        'The safe-purchase formula: daily card limit ≤ the reserve you can afford to lose. For unfamiliar places, a virtual card for exactly the purchase amount.',
        'The 10-second check: “act now” + a request for a code = not the bank, but urgency. Urgency itself is the main sign of a scam.',
      ],
      simulator: {
        title: 'Simulator: a call “from the bank”',
        scene: 'The phone rings: “Security service”. 12,000 ₽ on the card. Ten seconds per decision.',
        moneyLabel: 'Money on the card',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: '“A suspicious operation — read out the SMS code.”',
            choices: [
              { id: 'c1', label: 'Hang up and call the bank yourself', result: '12,000 ₽ intact', note: 'The only safe channel is the number on the back of the card — never an incoming call.', money: 12000, defense: 25 },
              { id: 'c2', label: 'Read the code to the “security service”', result: '−12,000 ₽', note: 'An SMS code is a signature under a transfer. A real bank will never ask for it by voice.', money: 0, defense: -25 },
              { id: 'c3', label: 'Ask for their name and “I will call back”', result: '12,000 ₽ intact', note: 'A soft exit: scammers hate pauses. Their name they will say; the bank would not ask.', money: 12000, defense: 15 },
            ],
          },
          {
            id: 's2',
            question: 'An SMS: “You won a 3,000 ₽ cashback, follow the link”.',
            choices: [
              { id: 'c1', label: 'Delete the SMS, never open the link', result: '0 ₽ lost', note: 'Cashback you never asked for is not a gift but bait. The link leads to a fake.', money: 12000, defense: 10 },
              { id: 'c2', label: 'Open the link and enter card details', result: '−9,000 ₽', note: 'A fake “bank page” takes everything it can. The first charge: 9,000 ₽.', money: 3000, defense: -25 },
              { id: 'c3', label: 'Check cashback in the bank app', result: '0 ₽ lost', note: 'Everything real lives in the app. Nothing real lives in an SMS.', money: 12000, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'A friend in a messenger: “send 2,000 ₽, my card is blocked, I will pay you back”.',
            choices: [
              { id: 'c1', label: 'Call the friend by voice and check', result: 'verified', note: 'Voice decides: the account may be hacked. A real friend confirms it in 30 seconds.', money: 12000, defense: 10 },
              { id: 'c2', label: 'Send 2,000 ₽ right away', result: '−2,000 ₽', note: 'Hacked accounts write to everyone at once. “I will pay you back” arrives only in the scam script.', money: 10000, defense: -20 },
              { id: 'c3', label: 'A 2,000 ₽ virtual card for such cases', result: 'limit worked', note: 'Even if it is a scam, you lose exactly 2,000 ₽ — no more. A virtual card is a shield for doubtful transfers.', money: 10000, defense: 15 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `На карте ${format(money)} ₽ — все 12 000 ₽ целы. Спешка — главный признак обмана, пауза — главное оружие.`
              : `На карте ${format(money)} ₽ из 12 000 ₽. Потеряно ${format(extra)} ₽: код и ссылка не имеют цвета «срочно».`
            : extra === 0
              ? `${format(money)} ₽ on the card — all 12,000 ₽ intact. Urgency is the main sign of a scam; a pause is your best weapon.`
              : `${format(money)} ₽ of 12,000 ₽ on the card. Lost ${format(extra)} ₽: a code and a link never come in an urgent colour.`,
      },
      reward: 'Reward: +25% defense against scammers and a “bank call” checklist at the Treasurer.',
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
        'Кредит и рассрочка — не «волшебные деньги», а перенос траты в будущее плюс плата за время. В долг вещь становится дороже.',
        'Формула срока: недель = (цена − накоплено) ÷ взнос в неделю. Телефон за 24 000 ₽ при 1 500 ₽ в неделю — 16 недель без долга.',
        'Правило двух недель: срок накопления больше двух недель, а вещь не срочная — значит, вещь идёт в план, а не в долг.',
      ],
      simulator: {
        title: 'Симулятор: телефон за 24 000 ₽',
        scene: 'Телефон разбился. В магазине — рассрочка «0-0-12», в копилке 6 000 ₽. Решай последовательно.',
        moneyLabel: 'Свободно от долга',
        defenseLabel: 'Защита бюджета',
        decisions: [
          {
            id: 's1',
            question: 'Менеджер: «Оформим рассрочку — пользуйтесь сегодня».',
            choices: [
              { id: 'c1', label: 'Старый телефон ещё работает — копить 16 недель', result: 'долг 0 ₽', note: '16 недель × 1 500 ₽ = 24 000 ₽. Вещь та же, но без платежей в будущее.', money: 6000, defense: 20 },
              { id: 'c2', label: 'Взять рассрочку «0-0-12» на 24 000 ₽', result: 'долг 24 000 ₽', note: '«0-0-12» — это 2 000 ₽ каждый месяц уже год: цена телефона не изменилась, а свобода — да.', money: 6000, defense: -15 },
              { id: 'c3', label: 'Взять подешевле за 12 000 ₽ без долга', result: 'долг 0 ₽, замена куплена', note: 'Разумный ход: звонит и звонит. Разницу 12 000 ₽ — в копилку на желаемый.', money: 6000, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'Взнос 1 500 ₽ в неделю. Смогу не пропустить?',
            choices: [
              { id: 'c1', label: 'Автоперевод в день подработки', result: 'график цел', note: 'Автоперевод в день дохода — 16 недель проходят незаметно.', money: 6000, defense: 10 },
              { id: 'c2', label: 'Вручную «как будет время»', result: 'риск сдвига', note: 'Каждый пропуск двигает срок на неделю: 16 недель легко превращаются в 20.', money: 6000, defense: 0 },
              { id: 'c3', label: 'Взнос 3 000 ₽, но только в удачные недели', result: 'график шаткий', note: 'Двойной взнос «в удачные недели» красив, но неделя без взноса откатывает план.', money: 6000, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Через 8 недель: реклама «кредит на 100 000 ₽ наличными».',
            choices: [
              { id: 'c1', label: 'Закрыть рекламу: план важнее наличных', result: 'план цел', note: 'Кредит «на всякий случай» — это минус к будущему за деньги, которые ещё не нужны.', money: 18000, defense: 10 },
              { id: 'c2', label: 'Оформить и «разобраться потом»', result: 'долг 100 000 ₽', note: '«Потом разобраться» — самая дорогая фраза: 100 000 ₽ чужих превращаются в 130 000 ₽ своих.', money: 18000, defense: -25 },
              { id: 'c3', label: 'Обсудить со специалистом банка, если правда нужно', result: 'решение отложено', note: 'Правильный канал: личный визит, а не реклама. Пока срок не пришёл — план копит.', money: 18000, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Свободно от долга: ${format(money)} ₽ накоплено, телефон куплен своими. Накопление идёт в твою сторону.`
              : `Свободно от долга: ${format(money)} ₽, долг ${format(extra)} ₽. Вещь та же, но платить за неё — целый год.`
            : extra === 0
              ? `Debt-free: ${format(money)} ₽ saved, the phone bought with your own money. Saving works in your favour.`
              : `Debt-free: ${format(money)} ₽, in debt ${format(extra)} ₽. The same thing, but paying for it takes a year.`,
      },
      reward: 'Награда: +20% к защите от долгов и калькулятор срока накопления у Казначея.',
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
        'Credit and instalments are not “magic money”: they move a purchase into the future and add a price for time. On debt, a thing gets more expensive.',
        'The saving-term formula: weeks = (price − saved) ÷ weekly top-up. A 24,000 ₽ phone at 1,500 ₽ a week is 16 weeks without debt.',
        'The two-week rule: if saving takes longer than two weeks and the thing is not urgent — it goes on the plan, not into debt.',
      ],
      simulator: {
        title: 'Simulator: the 24,000 ₽ phone',
        scene: 'The phone is broken. The store offers “0-0-12” instalments; the jar holds 6,000 ₽. Decide in order.',
        moneyLabel: 'Debt-free money',
        defenseLabel: 'Budget defense',
        decisions: [
          {
            id: 's1',
            question: 'The manager: “Let us set up instalments — use it today”.',
            choices: [
              { id: 'c1', label: 'The old phone still works — save for 16 weeks', result: 'debt 0 ₽', note: '16 weeks × 1,500 ₽ = 24,000 ₽. Same thing, no future payments.', money: 6000, defense: 20 },
              { id: 'c2', label: 'Take the “0-0-12” instalment for 24,000 ₽', result: 'debt 24,000 ₽', note: '“0-0-12” is 2,000 ₽ every month for a year: the phone costs the same, your freedom does not.', money: 6000, defense: -15 },
              { id: 'c3', label: 'Buy a cheaper one for 12,000 ₽ debt-free', result: 'debt 0 ₽, replaced', note: 'A sensible move: it rings and it works. The 12,000 ₽ difference goes toward the dream phone.', money: 6000, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'A 1,500 ₽ weekly top-up. Can you keep it going?',
            choices: [
              { id: 'c1', label: 'Auto-transfer on side-gig day', result: 'plan intact', note: 'Auto-transfer on income day — 16 weeks pass almost unnoticed.', money: 6000, defense: 10 },
              { id: 'c2', label: 'Manually, “when I have time”', result: 'slippage risk', note: 'Every missed week moves the term: 16 weeks easily become 20.', money: 6000, defense: 0 },
              { id: 'c3', label: '3,000 ₽ top-ups, but only in good weeks', result: 'wobbly plan', note: 'Double top-ups “in good weeks” look nice, but one skipped week rolls the plan back.', money: 6000, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Eight weeks in: an ad for “a 100,000 ₽ cash loan”.',
            choices: [
              { id: 'c1', label: 'Close the ad: the plan beats spare cash', result: 'plan intact', note: 'A loan “just in case” is a minus for the future for money you do not even need yet.', money: 18000, defense: 10 },
              { id: 'c2', label: 'Take it and “sort it out later”', result: 'debt 100,000 ₽', note: '“Sort it out later” is the priciest phrase: 100,000 ₽ borrowed becomes 130,000 ₽ repaid.', money: 18000, defense: -25 },
              { id: 'c3', label: 'Discuss with a bank specialist if truly needed', result: 'decision deferred', note: 'The right channel: an in-person visit, not an ad. Until then the plan keeps saving.', money: 18000, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? extra === 0
              ? `Свободно от долга: ${format(money)} ₽ накоплено, телефон куплен своими. Накопление идёт в твою сторону.`
              : `Свободно от долга: ${format(money)} ₽, долг ${format(extra)} ₽. Вещь та же, но платить за неё — целый год.`
            : extra === 0
              ? `Debt-free: ${format(money)} ₽ saved, the phone bought with your own money. Saving works in your favour.`
              : `Debt-free: ${format(money)} ₽, in debt ${format(extra)} ₽. The same thing, but paying for it takes a year.`,
      },
      reward: 'Reward: +20% defense against debt and a saving-term calculator at the Treasurer.',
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
        'Сначала работа — потом деньги. Взрослым платят за дело, которое нужно людям: лечат, строят, готовят.',
        'Карманные — твоя часть: их дают, чтобы ты сам решал, что купить, а что отложить.',
        'Банкомат ничего не создаёт: он отдаёт то, что лежит на карте. «Недостаточно средств» — это не поломка, это правда.',
      ],
      simulator: {
        title: 'Симулятор: карманные 300 ₽',
        scene: 'Тебе дали 300 ₽ на месяц. Посмотри, сколько останется в копилке.',
        moneyLabel: 'В копилке',
        defenseLabel: 'Запас на радость',
        decisions: [
          {
            id: 's1',
            question: 'Получил 300 ₽. Что делаешь первым?',
            choices: [
              { id: 'c1', label: 'Кладу 100 ₽ в копилку сразу', result: '+100 ₽', note: 'Первым делом — в копилку. На мелочи остаётся 200 ₽, и их хватает на всё.', money: 100, defense: 20 },
              { id: 'c2', label: 'Потратить всё и отложить, что останется', result: '0 ₽', note: '«Что останется» не остаётся никогда — деньги уходят на жвачку и наклейки.', money: 0, defense: 0 },
              { id: 'c3', label: 'Отложить все 300 ₽', result: '+300 ₽', note: 'Ура копилке, но без мелочей в этот месяц грустно. Лучше — часть в копилку.', money: 300, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'В магазине: жвачка 25 ₽ и наклейки 80 ₽.',
            choices: [
              { id: 'c1', label: 'Взять только наклейки', result: '−80 ₽', note: 'Копилка зажимается на 80 ₽ — это один маленький шаг к велосипеду.', money: 20, defense: 0 },
              { id: 'c2', label: 'Ничего не брать, деньги в копилку', result: '+105 ₽', note: 'Копилка растёт на 105 ₽ — мечта ближе на пятую часть велосипеда.', money: 205, defense: 10 },
              { id: 'c3', label: 'Взять обе вещи', result: '−105 ₽', note: '105 ₽ ушли на минутную радость. Так велосипед приходит позже на пару дней.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Бабушка дала ещё 100 ₽ «на что хочешь».',
            choices: [
              { id: 'c1', label: 'Половину — в копилку на велосипед', result: '+50 ₽', note: 'Рост без отказа от радости: 50 ₽ в копилку, 50 ₽ — на мороженое.', money: 255, defense: 10 },
              { id: 'c2', label: 'Всё на велосипед', result: '+100 ₽', note: 'Велосипед ближе на 100 ₽. Мелочи подождут — отличный выбор.', money: 305, defense: 15 },
              { id: 'c3', label: 'Всё на наклейки и сладости', result: '−100 ₽', note: 'Быстро ушло — быстро кончилось. Копилка осталась на месте.', money: 0, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В копилке ${format(money)} ₽ из 300 ₽. ${extra === 0 ? 'Ни одной траты на минутную радость — велосипед стал чуть ближе.' : `На мелкие радости ушло ${format(extra)} ₽ — это тоже можно, если сразу откладывать часть.`}`
            : `${format(money)} ₽ of 300 ₽ in the piggy bank. ${extra === 0 ? 'No spend on a one-minute joy — the bike is a little closer.' : `${format(extra)} ₽ went to small joys — fine, as long as you save a part right away.`}`,
      },
      reward: 'Награда: +10 к запасу на радость и подсказка про копилку у Казначея.',
    },
    en: {
      id: 'kids-money-from',
      ageGroup: 'kids',
      title: 'Where money comes from',
      summary: 'Parents at work, pocket money and an ATM that is not endless — explained simply.',
      minutes: 2,
      quizId: 'quiz-kids-money',
      body: [
        'First work — then money. Grown-ups are paid for things people need: treating, building, cooking.',
        'Pocket money is your part: you get it to decide yourself what to buy and what to save.',
        'An ATM creates nothing: it gives out what is on the card. “Not enough funds” is not a breakdown — it is the truth.',
      ],
      simulator: {
        title: 'Simulator: your 300 ₽ pocket money',
        scene: 'You got 300 ₽ for the month. See how much lands in the piggy bank.',
        moneyLabel: 'In the piggy bank',
        defenseLabel: 'Joy reserve',
        decisions: [
          {
            id: 's1',
            question: 'You got 300 ₽. What do you do first?',
            choices: [
              { id: 'c1', label: 'Put 100 ₽ into the piggy bank right away', result: '+100 ₽', note: 'First things first — into the jar. 200 ₽ left for small joys is plenty.', money: 100, defense: 20 },
              { id: 'c2', label: 'Spend it all, save whatever is left', result: '0 ₽', note: '“Whatever is left” never is — it goes to gum and stickers.', money: 0, defense: 0 },
              { id: 'c3', label: 'Save all 300 ₽', result: '+300 ₽', note: 'Yay for the jar — but a month with zero small joys is sad. A part in the jar works better.', money: 300, defense: 5 },
            ],
          },
          {
            id: 's2',
            question: 'In the shop: gum for 25 ₽ and stickers for 80 ₽.',
            choices: [
              { id: 'c1', label: 'Take only the stickers', result: '−80 ₽', note: 'The jar shrinks by 80 ₽ — one small step away from the bike.', money: 20, defense: 0 },
              { id: 'c2', label: 'Buy nothing, money into the jar', result: '+105 ₽', note: 'The jar grows by 105 ₽ — one fifth of the bike closer.', money: 205, defense: 10 },
              { id: 'c3', label: 'Take both', result: '−105 ₽', note: '105 ₽ went to a one-minute joy. The bike arrives a couple of days later.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Grandma gives another 100 ₽ “for whatever you want”.',
            choices: [
              { id: 'c1', label: 'Half into the bike jar', result: '+50 ₽', note: 'Growth without giving up joy: 50 ₽ into the jar, 50 ₽ for ice cream.', money: 255, defense: 10 },
              { id: 'c2', label: 'All of it toward the bike', result: '+100 ₽', note: 'The bike is 100 ₽ closer. The small things can wait — a great choice.', money: 305, defense: 15 },
              { id: 'c3', label: 'All on stickers and sweets', result: '−100 ₽', note: 'Quickly received — quickly gone. The jar stayed in place.', money: 0, defense: 0 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В копилке ${format(money)} ₽ из 300 ₽. ${extra === 0 ? 'Ни одной траты на минутную радость — велосипед стал чуть ближе.' : `На мелкие радости ушло ${format(extra)} ₽ — это тоже можно, если сразу откладывать часть.`}`
            : `${format(money)} ₽ of 300 ₽ in the piggy bank. ${extra === 0 ? 'No spend on a one-minute joy — the bike is a little closer.' : `${format(extra)} ₽ went to small joys — fine, as long as you save a part right away.`}`,
      },
      reward: 'Reward: +10 to the joy reserve and a piggy-bank tip from the Treasurer.',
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
        'Ситуация: в копилке 1 200 ₽, велосипед стоит 6 000 ₽. У кассы жвачка 25 ₽, наклейки 80 ₽ и ручка 60 ₽.',
        'Каждая мелочь отрезает кусочек мечты. Правило: деньги на мечту лежат отдельно и не трогаются до покупки.',
        'Если хочется — запиши покупку в список и вернись завтра. Часто завтра хочется уже не так.',
      ],
      simulator: {
        title: 'Симулятор: велосипед за 6 000 ₽',
        scene: 'До велосипеда не хватает 4 800 ₽. У кассы три маленьких выбора.',
        moneyLabel: 'До мечты осталось',
        defenseLabel: 'Защита мечты',
        decisions: [
          {
            id: 's1',
            question: 'Жвачка 25 ₽ прямо у кассы.',
            choices: [
              { id: 'c1', label: 'Не брать, 25 ₽ остаются мечте', result: '+25 ₽ к мечте', note: 'Маленькая сумма каждый день превращается в большой шаг.', money: 25, defense: 10 },
              { id: 'c2', label: 'Взять жвачку', result: '−25 ₽', note: 'Радость минутная, а 25 ₽ уже не едут к велосипеду.', money: 0, defense: -5 },
              { id: 'c3', label: 'Взять жвачку и наклейки — 105 ₽', result: '−105 ₽', note: 'Две минуты у кассы — минус 105 ₽ из маршрута к велосипеду.', money: -105, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Есть 200 ₽ карманных. Сколько отложить?',
            choices: [
              { id: 'c1', label: '100 ₽ в мечту, 100 ₽ на радость', result: '+100 ₽', note: 'Половина на мечту — честный баланс: копилка растёт, радость остаётся.', money: 100, defense: 10 },
              { id: 'c2', label: 'Все 200 ₽ в мечту', result: '+200 ₽', note: 'Быстрее — отлично, если ты не сорвёшься на следующей покупке.', money: 200, defense: 15 },
              { id: 'c3', label: 'Все 200 ₽ потратить', result: '0 ₽', note: 'Велосипед отодвинулся ещё на одну неделю.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'На следующий день список «Хочу» всё ещё нужен?',
            choices: [
              { id: 'c1', label: 'Нет, желание прошло — деньги в копилку', result: '+80 ₽', note: 'Пауза 24 часа сработала: 80 ₽ остаются у мечты.', money: 80, defense: 10 },
              { id: 'c2', label: 'Купить наклейки за 80 ₽', result: '−80 ₽', note: 'Если хотелка прожила сутки — покупку можно планировать из отдельной корзины.', money: 0, defense: 0 },
              { id: 'c3', label: 'Добавить ручку за 60 ₽', result: '−140 ₽', note: 'Одна покупка потянула вторую: список магазина сильнее списка мечты.', money: -140, defense: -10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `К мечте добавлено ${format(money)} ₽. ${extra === 0 ? 'Мечта защищена: импульсы не забрали ни рубля.' : `Импульсы унесли ${format(extra)} ₽ — вернись к списку завтра.`}`
            : `${format(money)} ₽ added to the dream. ${extra === 0 ? 'Dream protected: impulses took nothing.' : `${format(extra)} ₽ went to impulses — return to the list tomorrow.`}`,
      },
      reward: 'Награда: +10 к защите мечты и правило паузы 24 часа у Казначея.',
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
        'The situation: 1,200 ₽ in the jar, the bike costs 6,000 ₽. At the checkout: gum 25 ₽, stickers 80 ₽ and a pen 60 ₽.',
        'Every little thing cuts a slice off the dream. The rule: dream money sits separately and is not touched until the purchase.',
        'If you want something — write it on a list and come back tomorrow. Often tomorrow the want is weaker.',
      ],
      simulator: {
        title: 'Simulator: the 6,000 ₽ bike',
        scene: 'The bike is 4,800 ₽ away. Three small choices at the checkout.',
        moneyLabel: 'To the dream',
        defenseLabel: 'Dream defense',
        decisions: [
          {
            id: 's1',
            question: 'Gum for 25 ₽ right at the checkout.',
            choices: [
              { id: 'c1', label: 'Skip it — 25 ₽ stay with the dream', result: '+25 ₽ to the dream', note: 'A small sum every day becomes a big step.', money: 25, defense: 10 },
              { id: 'c2', label: 'Take the gum', result: '−25 ₽', note: 'A minute of joy, and the 25 ₽ no longer ride toward the bike.', money: 0, defense: -5 },
              { id: 'c3', label: 'Take gum and stickers — 105 ₽', result: '−105 ₽', note: 'Two minutes at the checkout — minus 105 ₽ from the bike route.', money: -105, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'You have 200 ₽ of pocket money. How much to save?',
            choices: [
              { id: 'c1', label: '100 ₽ to the dream, 100 ₽ for joy', result: '+100 ₽', note: 'Half to the dream is an honest balance: the jar grows, the joy stays.', money: 100, defense: 10 },
              { id: 'c2', label: 'All 200 ₽ to the dream', result: '+200 ₽', note: 'Faster — great, as long as you do not snap at the next purchase.', money: 200, defense: 15 },
              { id: 'c3', label: 'Spend all 200 ₽', result: '0 ₽', note: 'The bike moved away by another week.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's3',
            question: 'Next day: is the “Want” list still needed?',
            choices: [
              { id: 'c1', label: 'No, the want passed — money to the jar', result: '+80 ₽', note: 'The 24-hour pause worked: 80 ₽ stay with the dream.', money: 80, defense: 10 },
              { id: 'c2', label: 'Buy the 80 ₽ stickers', result: '−80 ₽', note: 'If the want survived a day — plan the purchase from its own bucket.', money: 0, defense: 0 },
              { id: 'c3', label: 'Add the 60 ₽ pen', result: '−140 ₽', note: 'One purchase pulled in a second: the shop list beat the dream list.', money: -140, defense: -10 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `К мечте добавлено ${format(money)} ₽. ${extra === 0 ? 'Мечта защищена: импульсы не забрали ни рубля.' : `Импульсы унесли ${format(extra)} ₽ — вернись к списку завтра.`}`
            : `${format(money)} ₽ added to the dream. ${extra === 0 ? 'Dream protected: impulses took nothing.' : `${format(extra)} ₽ went to impulses — return to the list tomorrow.`}`,
      },
      reward: 'Reward: +10 to dream defense and the 24-hour pause rule at the Treasurer.',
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
        'Три баночки: «На мечту», «На мелочи сейчас» и «На подарки». Простая раскладка для 300 ₽: 150 / 100 / 50.',
        'Баночка мечты не трогается до самой покупки. Мелочи — на обычные радости. Подарки — на дни рождения близких.',
        'Разложи деньги сразу, как получил. Через месяц в баночках будет видно, что мечта правда растёт.',
      ],
      simulator: {
        title: 'Симулятор: разложи 300 ₽',
        scene: 'Карманные 300 ₽ и три баночки. Куда сколько — решаешь ты.',
        moneyLabel: 'В баночке мечты',
        defenseLabel: 'Защита мечты',
        decisions: [
          {
            id: 's1',
            question: 'Первый расклад карманных.',
            choices: [
              { id: 'c1', label: '150 мечта / 100 мелочи / 50 подарки', result: 'мечта +150 ₽', note: 'Классическая раскладка: всем баночкам досталось, и мечта растёт быстрее всего.', money: 150, defense: 15 },
              { id: 'c2', label: '200 мечта / 60 мелочи / 40 подарки', result: 'мечта +200 ₽', note: 'Мечте — больше: подойдёт, если покупка скоро.', money: 200, defense: 20 },
              { id: 'c3', label: 'Всё в мелочи', result: 'мечта +0 ₽', note: 'Мечта без баночки не растёт: через месяц её часть останется нулём.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'Друг зовёт в кино — 150 ₽.',
            choices: [
              { id: 'c1', label: 'Взять из баночки мелочей', result: 'мелочи −150 ₽', note: 'Для этого она и существует: кино — обычная радость, мечта не тронута.', money: 150, defense: 0 },
              { id: 'c2', label: 'Взять из баночки мечты «потом верну»', result: 'мечта −150 ₽', note: '«Потом верну» из баночки мечты забывает вернуться чаще всего.', money: 0, defense: -15 },
              { id: 'c3', label: 'Пропустить кино и сохранить план', result: 'мечта +150 ₽', note: 'Пропуск ради мечты — тоже решение. Но не превращай его в привычку.', money: 150, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Скоро день рождения мамы. Откуда взять подарок?',
            choices: [
              { id: 'c1', label: 'Из баночки подарков — как и планировали', result: 'подарок готов', note: 'Баночка подарков существует именно для этого дня.', money: 150, defense: 10 },
              { id: 'c2', label: 'Из баночки мечты — подарок важнее', result: 'мечта −100 ₽', note: 'Подарок важный, но баночка подарков существует именно для него.', money: 50, defense: -5 },
              { id: 'c3', label: 'Сделать подарок своими руками', result: 'мечта цела', note: 'Подарок своими руками часто ценнее — и все баночки целы.', money: 150, defense: 15 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В баночке мечты ${format(money)} ₽ из 300 ₽. ${extra === 0 ? 'Все три баночки на месте — мечта растёт.' : `Мечта потеряла ${format(extra)} ₽ — баночки работают, когда их не смешивают.`}`
            : `${format(money)} ₽ of 300 ₽ in the dream jar. ${extra === 0 ? 'All three jars intact — the dream is growing.' : `The dream lost ${format(extra)} ₽ — jars work when they are not mixed.`}`,
      },
      reward: 'Награда: +10 к защите мечты и своя раскладка баночек у Казначея.',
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
        'Three jars: “For my dream”, “For little things now”, “For gifts”. A simple split of 300 ₽: 150 / 100 / 50.',
        'The dream jar is not touched until the purchase. Little things — for everyday joys. Gifts — for birthdays of people you love.',
        'Split the money as soon as you get it. In a month the jars will show that the dream really grows.',
      ],
      simulator: {
        title: 'Simulator: split your 300 ₽',
        scene: '300 ₽ of pocket money and three jars. What goes where is up to you.',
        moneyLabel: 'In the dream jar',
        defenseLabel: 'Dream defense',
        decisions: [
          {
            id: 's1',
            question: 'The first split of your pocket money.',
            choices: [
              { id: 'c1', label: '150 dream / 100 little things / 50 gifts', result: 'dream +150 ₽', note: 'The classic split: every jar gets something, and the dream grows fastest.', money: 150, defense: 15 },
              { id: 'c2', label: '200 dream / 60 little things / 40 gifts', result: 'dream +200 ₽', note: 'More to the dream: a good move if the purchase is close.', money: 200, defense: 20 },
              { id: 'c3', label: 'Everything into little things', result: 'dream +0 ₽', note: 'A dream without a jar does not grow: in a month its part is still zero.', money: 0, defense: -10 },
            ],
          },
          {
            id: 's2',
            question: 'A friend invites you to the cinema — 150 ₽.',
            choices: [
              { id: 'c1', label: 'Take from the little-things jar', result: 'little things −150 ₽', note: 'That is what the jar is for: cinema is an everyday joy, the dream is untouched.', money: 150, defense: 0 },
              { id: 'c2', label: 'Take from the dream jar “I will return it”', result: 'dream −150 ₽', note: '“I will return it” from the dream jar is forgotten more often than not.', money: 0, defense: -15 },
              { id: 'c3', label: 'Skip the cinema and keep the plan', result: 'dream +150 ₽', note: 'Skipping for the dream is a decision too. Just do not make it a habit.', money: 150, defense: 5 },
            ],
          },
          {
            id: 's3',
            question: 'Mom’s birthday is coming. Where does the gift come from?',
            choices: [
              { id: 'c1', label: 'From the gifts jar — as planned', result: 'gift ready', note: 'The gifts jar exists exactly for this day.', money: 150, defense: 10 },
              { id: 'c2', label: 'From the dream jar — the gift matters more', result: 'dream −100 ₽', note: 'The gift matters, but the gifts jar exists precisely for it.', money: 50, defense: -5 },
              { id: 'c3', label: 'Make the gift with your own hands', result: 'dream intact', note: 'A handmade gift is often worth more — and every jar stays intact.', money: 150, defense: 15 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В баночке мечты ${format(money)} ₽ из 300 ₽. ${extra === 0 ? 'Все три баночки на месте — мечта растёт.' : `Мечта потеряла ${format(extra)} ₽ — баночки работают, когда их не смешивают.`}`
            : `${format(money)} ₽ of 300 ₽ in the dream jar. ${extra === 0 ? 'All three jars intact — the dream is growing.' : `The dream lost ${format(extra)} ₽ — jars work when they are not mixed.`}`,
      },
      reward: 'Reward: +10 to dream defense and your own jar split at the Treasurer.',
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
        'Полки у кассы стоят на уровне глаз ребёнка не случайно: магазин хочет, чтобы ты попросил сладость.',
        'Красивая упаковка обещает больше, чем внутри. Смотри на цену и мелкий шрифт, а не на картинку.',
        'Список из 2–3 покупок — твой щит: чего в списке нет, то и не берём.',
      ],
      simulator: {
        title: 'Симулятор: у кассы',
        scene: 'Список от мамы: хлеб и молоко. У кассы ждут яркие ловушки.',
        moneyLabel: 'Список закрыт',
        defenseLabel: 'Защита от витрин',
        decisions: [
          {
            id: 's1',
            question: 'У кассы: шоколадка за 90 ₽ «на новенького».',
            choices: [
              { id: 'c1', label: 'Её нет в списке — не брать', result: '0 ₽', note: 'Сладость у кассы — ловушка ожидания. Список сильнее витрины.', money: 100, defense: 15 },
              { id: 'c2', label: 'Взять шоколадку', result: '−90 ₽', note: 'Очередь придумана, чтобы рука тянулась сама. 90 ₽ уже не в списке.', money: 10, defense: -10 },
              { id: 'c3', label: 'Взять две — «вторая по акции»', result: '−170 ₽', note: 'Вторая по акции — это всё равно две лишние покупки из одной ловушки.', money: 20, defense: -15 },
            ],
          },
          {
            id: 's2',
            question: 'Рядом наклейки: «скидка 50% только сегодня».',
            choices: [
              { id: 'c1', label: 'Свериться со списком: наклеек там нет', result: '0 ₽', note: '«Только сегодня» будет снова завтра. Список — твой щит.', money: 100, defense: 10 },
              { id: 'c2', label: 'Взять наклейки за 60 ₽', result: '−60 ₽', note: 'Скидка на то, чего нет в списке, — не выгода, а ловушка.', money: 40, defense: -5 },
              { id: 'c3', label: 'Записать в список «Хочу» на завтра', result: '0 ₽', note: 'Записал — и отпустило. Завтра захочется уже не так сильно.', money: 100, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'Коробка с супергероем — внутри маленькая моделька.',
            choices: [
              { id: 'c1', label: 'Прочитать мелкий шрифт и цену', result: '0 ₽', note: 'Картинка обещает больше, чем внутри. Цена и мелкий шрифт говорят правду.', money: 100, defense: 10 },
              { id: 'c2', label: 'Купить коробку за 250 ₽', result: '−250 ₽', note: 'Внутри оказалась моделька за 50 ₽. Разницу забирает красивая картинка.', money: -150, defense: -15 },
              { id: 'c3', label: 'Спросить у взрослого, честна ли цена', result: '0 ₽', note: 'Взрослый помогает сравнить: иногда честная цена есть, а иногда — только картинка.', money: 100, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `Список закрыт, сэкономлено ${format(money)} ₽. ${extra === 0 ? 'Ни одна витрина не забрала ни рубля — список победил.' : `Витрины забрали ${format(extra)} ₽ — в следующий раз сверяйся со списком.`}`
            : `The list is done, ${format(money)} ₽ saved. ${extra === 0 ? 'No bright shelf took a single ruble — the list won.' : `The shelves took ${format(extra)} ₽ — check the list next time.`}`,
      },
      reward: 'Награда: +10 к защите от витрин и свой список покупок у Казначея.',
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
        'Checkout shelves sit at a child’s eye level on purpose: the shop wants you to ask for a sweet.',
        'A pretty wrapper promises more than the box holds. Look at the price and the small print, not the picture.',
        'A list of 2–3 items is your shield: if it is not on the list, it stays on the shelf.',
      ],
      simulator: {
        title: 'Simulator: at the checkout',
        scene: 'Mom’s list: bread and milk. Bright traps are waiting at the checkout.',
        moneyLabel: 'List done',
        defenseLabel: 'Shelf defense',
        decisions: [
          {
            id: 's1',
            question: 'At the checkout: a chocolate bar for 90 ₽ “as a treat”.',
            choices: [
              { id: 'c1', label: 'It is not on the list — skip it', result: '0 ₽', note: 'Checkout sweets are a waiting trap. The list beats the shelf.', money: 100, defense: 15 },
              { id: 'c2', label: 'Take the chocolate bar', result: '−90 ₽', note: 'The queue exists so your hand reaches by itself. 90 ₽ is already off-list.', money: 10, defense: -10 },
              { id: 'c3', label: 'Take two — “the second is on sale”', result: '−170 ₽', note: 'A sale second one is still two extra purchases from one trap.', money: 20, defense: -15 },
            ],
          },
          {
            id: 's2',
            question: 'Nearby stickers: “50% off today only”.',
            choices: [
              { id: 'c1', label: 'Check the list: no stickers on it', result: '0 ₽', note: '“Today only” will come again tomorrow. The list is your shield.', money: 100, defense: 10 },
              { id: 'c2', label: 'Buy the 60 ₽ stickers', result: '−60 ₽', note: 'A discount on something not on the list is not a benefit but a trap.', money: 40, defense: -5 },
              { id: 'c3', label: 'Write it on tomorrow’s “Want” list', result: '0 ₽', note: 'Written down — and released. Tomorrow the want is weaker.', money: 100, defense: 10 },
            ],
          },
          {
            id: 's3',
            question: 'A superhero box — inside there is a tiny model.',
            choices: [
              { id: 'c1', label: 'Read the small print and the price', result: '0 ₽', note: 'The picture promises more than the box holds. Price and small print tell the truth.', money: 100, defense: 10 },
              { id: 'c2', label: 'Buy the box for 250 ₽', result: '−250 ₽', note: 'Inside was a 50 ₽ model. The pretty picture keeps the difference.', money: -150, defense: -15 },
              { id: 'c3', label: 'Ask a grown-up if the price is fair', result: '0 ₽', note: 'A grown-up helps compare: sometimes the price is honest, sometimes it is only the picture.', money: 100, defense: 5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `Список закрыт, сэкономлено ${format(money)} ₽. ${extra === 0 ? 'Ни одна витрина не забрала ни рубля — список победил.' : `Витрины забрали ${format(extra)} ₽ — в следующий раз сверяйся со списком.`}`
            : `The list is done, ${format(money)} ₽ saved. ${extra === 0 ? 'No bright shelf took a single ruble — the list won.' : `The shelves took ${format(extra)} ₽ — check the list next time.`}`,
      },
      reward: 'Reward: +10 to shelf defense and your own shopping list at the Treasurer.',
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
        'Скучное «просто не трать» не работает. Лестница из 10 ступенек по 100 ₽ — видно движение, и копить веселее.',
        'Челлендж «неделя без лишних сладостей»: одна привычная мелочь — и 100–300 ₽ за неделю в копилке.',
        'Помощь по дому — за отдельные добрые дела, о цене договорись с родителями заранее.',
      ],
      simulator: {
        title: 'Симулятор: неделя челленджа',
        scene: 'Ты выбрал челлендж «неделя без лишних сладостей». Копилка пустая. Проведи неделю.',
        moneyLabel: 'В копилке',
        defenseLabel: 'Сила привычки',
        decisions: [
          {
            id: 's1',
            question: 'Понедельник. С чего начинаешь челлендж?',
            choices: [
              { id: 'c1', label: 'Нарисовать лестницу из 10 ступенек', result: 'старт взят', note: 'Лестница превращает копилку в игру с видимым прогрессом: каждую ступеньку закрашиваешь.', money: 0, defense: 15 },
              { id: 'c2', label: 'Просто «не тратить» без плана', result: 'без плана', note: '«Просто не тратить» ломается во вторник: нет видимого прогресса — нет мотивации.', money: 0, defense: 0 },
              { id: 'c3', label: 'Сказать всем друзьям про челлендж', result: 'старт взят', note: 'Публичное обещание держит крепче: друзья спросят, как дела у лестницы.', money: 0, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'Среда: после школы хочется жвачку за 30 ₽.',
            choices: [
              { id: 'c1', label: 'Не брать: 30 ₽ летят в копилку', result: '+30 ₽', note: 'Сэкономленное — сразу в копилку: связь «выдержал — получил» видна в тот же день.', money: 30, defense: 10 },
              { id: 'c2', label: 'Купить: «одна жвачка не считается»', result: '−30 ₽', note: '«Одна не считается» — так челлендж заканчивается в среду.', money: 0, defense: -10 },
              { id: 'c3', label: 'Купить и вернуть 30 ₽ из карманных', result: '0 ₽', note: 'Честный вариант, но навык не качается: челлендж — про паузу, а не про возврат.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Воскресенье: неделя прошла. Что дальше?',
            choices: [
              { id: 'c1', label: 'Закрасить ступеньку и начать новую неделю', result: '+100 ₽', note: 'Закрашенная ступенька — лучшая мотивация: за 10 недель копилка вырастет на 1 000 ₽.', money: 100, defense: 15 },
              { id: 'c2', label: 'Закончить челлендж — «и так нормально»', result: '+70 ₽', note: 'Неделя дала 70 ₽ — уже хорошо. Но лестница в 10 ступенек закрашена на одну.', money: 70, defense: 0 },
              { id: 'c3', label: 'Потратить сэкономленное на награду', result: '−70 ₽', note: 'Награда заслужена, но лучше 10% — награда, 90% — в копилку.', money: 0, defense: -5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В копилке ${format(money)} ₽ за одну неделю челленджа. ${extra === 0 ? 'Лестница растёт — мечта ближе с каждой ступенькой.' : `Мелочи забрали ${format(extra)} ₽ — на следующей неделе начни с лестницы.`}`
            : `В копилке ${format(money)} ₽ за одну неделю челленджа. ${extra === 0 ? 'Лестница растёт — мечта ближе с каждой ступенькой.' : `Мелочи забрали ${format(extra)} ₽ — на следующей неделе начни с лестницы.`}`,
      },
      reward: 'Награда: +10 к силе привычки и трекер-лесенка в копилке у Казначея.',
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
        'The boring “just do not spend” does not work. A ladder of 10 steps of 100 ₽ shows progress — saving gets fun.',
        'The “week without extra sweets” challenge: drop one usual little thing — 100–300 ₽ a week lands in the jar.',
        'Help at home — for separate good deeds; agree on the price with your parents in advance.',
      ],
      simulator: {
        title: 'Simulator: one challenge week',
        scene: 'You picked the “week without extra sweets” challenge. The jar is empty. Run the week.',
        moneyLabel: 'In the jar',
        defenseLabel: 'Habit power',
        decisions: [
          {
            id: 's1',
            question: 'Monday. How do you start the challenge?',
            choices: [
              { id: 'c1', label: 'Draw a ladder of 10 steps', result: 'started', note: 'The ladder turns saving into a game with visible progress: you colour one step at a time.', money: 0, defense: 15 },
              { id: 'c2', label: 'Just “do not spend” with no plan', result: 'no plan', note: '“Just do not spend” breaks on Tuesday: no visible progress — no motivation.', money: 0, defense: 0 },
              { id: 'c3', label: 'Tell all your friends about the challenge', result: 'started', note: 'A public promise holds stronger: friends will ask how the ladder is doing.', money: 0, defense: 10 },
            ],
          },
          {
            id: 's2',
            question: 'Wednesday: after school you want a 30 ₽ gum.',
            choices: [
              { id: 'c1', label: 'Skip it: 30 ₽ fly into the jar', result: '+30 ₽', note: 'Saved money goes straight into the jar: the “held out — got it” link is visible the same day.', money: 30, defense: 10 },
              { id: 'c2', label: 'Buy it: “one gum does not count”', result: '−30 ₽', note: '“One does not count” — and the challenge ends on Wednesday.', money: 0, defense: -10 },
              { id: 'c3', label: 'Buy it and return 30 ₽ from pocket money', result: '0 ₽', note: 'An honest option, but the skill stays weak: the challenge is about the pause, not the refund.', money: 0, defense: 0 },
            ],
          },
          {
            id: 's3',
            question: 'Sunday: the week is over. What is next?',
            choices: [
              { id: 'c1', label: 'Colour the step and start a new week', result: '+100 ₽', note: 'A coloured step is the best motivation: in 10 weeks the jar grows by 1,000 ₽.', money: 100, defense: 15 },
              { id: 'c2', label: 'End the challenge — “this is fine”', result: '+70 ₽', note: 'The week gave 70 ₽ — already good. But the 10-step ladder has one step coloured.', money: 70, defense: 0 },
              { id: 'c3', label: 'Spend the savings on a reward', result: '−70 ₽', note: 'A reward is deserved, but better 10% for the reward, 90% into the jar.', money: 0, defense: -5 },
            ],
          },
        ],
        verdict: (money, extra, locale) =>
          locale === 'ru'
            ? `В копилке ${format(money)} ₽ за одну неделю челленджа. ${extra === 0 ? 'Лестница растёт — мечта ближе с каждой ступенькой.' : `Мелочи забрали ${format(extra)} ₽ — на следующей неделе начни с лестницы.`}`
            : `В копилке ${format(money)} ₽ за одну неделю челленджа. ${extra === 0 ? 'Лестница растёт — мечта ближе с каждой ступенькой.' : `Мелочи забрали ${format(extra)} ₽ — на следующей неделе начни с лестницы.`}`,
      },
      reward: 'Reward: +10 to habit power and a ladder tracker for the jar at the Treasurer.',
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
