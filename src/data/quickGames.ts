import type { AgeGroup, Localized } from '@/src/types';

/**
 * Вопрос блица «Правда или миф»: короткое утверждение о деньгах, кэшбэке,
 * скидках и накоплениях. `truth` — правда ли утверждение, `note` — одна
 * строка пояснения, которая показывается сразу после ответа.
 */
export type MythQuestion = {
  id: string;
  text: Localized;
  truth: boolean;
  note: Localized;
};

/**
 * Утверждения по возрастам: у детей — бытовые покупки и копилка,
 * у старших — карты, кэшбэк, подписки и кредиты. Порядок стабилен,
 * берём всегда первые 6 (раунд на 30 секунд).
 */
export const MYTH_QUESTIONS: Record<AgeGroup, MythQuestion[]> = {
  kids: [
    {
      id: 'kids-price-per-unit',
      text: {
        ru: 'Большая упаковка всегда выгоднее маленькой.',
        en: 'A bigger pack is always better value than a small one.',
      },
      truth: false,
      note: {
        ru: 'Не всегда: считай цену за литр или за 100 г. Большая пачка бывает дороже за единицу.',
        en: 'Not always: check the price per litre or per 100 g. A big pack can cost more per unit.',
      },
    },
    {
      id: 'kids-sale-price',
      text: {
        ru: '«Скидка 50%» значит, что вещь нужна тебе прямо сейчас.',
        en: '“50% off” means you need the item right now.',
      },
      truth: false,
      note: {
        ru: 'Скидка только снижает цену. Нужна ли вещь — решает не скидка, а твой список покупок.',
        en: 'A discount only lowers the price. Whether you need it is decided by your shopping list, not the sign.',
      },
    },
    {
      id: 'kids-pocket-wallet',
      text: {
        ru: 'Если деньги в кошельке, они заканчиваются быстрее.',
        en: 'Money in a wallet runs out faster.',
      },
      truth: true,
      note: {
        ru: 'Так и есть: наличные видно и легко тратить. Часть карманных лучше сразу класть в копилку.',
        en: 'True: cash is visible and easy to spend. Put part of your pocket money into the piggy bank right away.',
      },
    },
    {
      id: 'kids-save-first',
      text: {
        ru: 'Копить легче, если откладывать сразу при получении денег.',
        en: 'Saving is easier when you set money aside the moment you get it.',
      },
      truth: true,
      note: {
        ru: 'Да: отложенное в начале не съедается мелочами. «Потом отложу» обычно не наступает.',
        en: 'Yes: money saved first does not get eaten by small stuff. “I will save later” rarely happens.',
      },
    },
    {
      id: 'kids-coin-count',
      text: {
        ru: 'Мелкие траты по 30–50 ₽ почти не влияют на копилку.',
        en: 'Small spends of 30–50 ₽ barely affect your savings.',
      },
      truth: false,
      note: {
        ru: 'Влияют: три жвачки в день — это почти 3 000 ₽ в месяц, полкопилки на велосипед.',
        en: 'They do: three sweets a day is almost 3,000 ₽ a month — half the piggy bank for a bike.',
      },
    },
    {
      id: 'kids-free-promo',
      text: {
        ru: 'Бесплатный подарок в магазине не стоит ничего.',
        en: 'A free gift in a shop costs nothing at all.',
      },
      truth: false,
      note: {
        ru: 'Подарок обычно вкладывают в цену. Сравни цену набора с обычной покупкой.',
        en: 'Gifts are usually built into the price. Compare the bundle price with the regular purchase.',
      },
    },
  ],
  teen: [
    {
      id: 'teen-cashback-types',
      text: {
        ru: 'Кэшбэк за категорию начисляют по всем покупкам без ограничений.',
        en: 'Category cashback is paid on every purchase with no limits.',
      },
      truth: false,
      note: {
        ru: 'Миф: у категории есть лимит и срок. Сверху сверх лимита кэшбэк не капает.',
        en: 'Myth: a category has a cap and dates. Above the cap no cashback accrues.',
      },
    },
    {
      id: 'teen-price-per-unit',
      text: {
        ru: 'Цена за литр показывает выгоду точнее, чем цена пачки.',
        en: 'Price per litre shows value more accurately than the pack price.',
      },
      truth: true,
      note: {
        ru: 'Правда: 900 мл за 115 ₽ — это 128 ₽ за литр, а 1,2 л за 149 ₽ — 124 ₽. Второй дешевле.',
        en: 'True: 900 ml for 115 ₽ is 128 ₽ per litre, 1.2 l for 149 ₽ is 124 ₽. The second is cheaper.',
      },
    },
    {
      id: 'teen-annual-subscription',
      text: {
        ru: 'Годовая подписка со скидкой всегда выгоднее помесячной.',
        en: 'A discounted yearly subscription is always better than monthly.',
      },
      truth: false,
      note: {
        ru: 'Выгоднее, только если пользуешься весь год. Месяц за 399 ₽ × 12 = 4 788 ₽, год — 3 588 ₽.',
        en: 'Only if you use it all year. Monthly at 399 ₽ × 12 = 4,788 ₽, yearly is 3,588 ₽.',
      },
    },
    {
      id: 'teen-hidden-fees',
      text: {
        ru: 'Если итоговая сумма при оплате выше цены на ценнике, это повод разобраться.',
        en: 'If the total at checkout is higher than the shelf price, it is worth checking.',
      },
      truth: true,
      note: {
        ru: 'Да: доставка, сервисный сбор и «страховка» добавляются в конце. Смотри итог до оплаты.',
        en: 'Yes: delivery, service fees and “insurance” are added at the end. Check the total before paying.',
      },
    },
    {
      id: 'teen-credit-limit',
      text: {
        ru: 'Одобренный кредитный лимит — это уже твои деньги.',
        en: 'An approved credit limit is already your money.',
      },
      truth: false,
      note: {
        ru: 'Миф: лимит — это долг с процентами. Пользуешься им — платишь сверху.',
        en: 'Myth: a limit is a debt with interest. Use it and you pay extra.',
      },
    },
    {
      id: 'teen-autopay',
      text: {
        ru: 'Подписки с автоплатежом списываются, даже если ты ими не пользуешься.',
        en: 'Subscription autopayments are charged even if you do not use the service.',
      },
      truth: true,
      note: {
        ru: 'Да: списание идёт по дате, а не по факту просмотра. Раз в месяц проверяй автоплатежи.',
        en: 'Yes: it charges on the date, not on use. Check your autopayments once a month.',
      },
    },
  ],
};

/** Сколько утверждений показываем за раунд. */
export const MYTH_ROUND_SIZE = 6;
/** Сколько секунд длится раунд блица. */
export const MYTH_ROUND_SECONDS = 30;

/**
 * Раунд «Битва ценников»: два варианта покупки, у каждого своя цена
 * за единицу. `save` — сколько рублей экономит более выгодный вариант
 * по сравнению с дорогим (при покупке одинакового объёма).
 */
export type PriceVariant = {
  id: string;
  label: Localized;
  /** Цена в рублях за вариант. */
  price: number;
  /** Что покупаем: «900 мл», «12 месяцев», «1,2 кг». */
  amount: Localized;
  /** Цена за единицу, уже посчитанная. */
  unit: Localized;
  /** Числовой смысл для объяснения (мл, кг, месяцев). */
  units: number;
  /** Насколько вариант выгоднее за единицу (ниже = выгоднее). */
  perUnit: number;
};

export type PriceBattleRound = {
  id: string;
  title: Localized;
  /** Пояснение после выбора: как считали и сколько сэкономил. */
  explain: Localized;
  variants: [PriceVariant, PriceVariant];
  /** id выгодного варианта. */
  best: string;
};

export const PRICE_BATTLES: PriceBattleRound[] = [
  {
    id: 'juice',
    title: { ru: 'Сок на неделю', en: 'Juice for the week' },
    explain: {
      ru: '900 мл за 115 ₽ — это 127,8 ₽ за литр, а 1,2 л за 149 ₽ — 124,2 ₽. На литре вторая пачка дешевле, и за весь объём экономишь 15 ₽.',
      en: '900 ml for 115 ₽ is 127.8 ₽ per litre, 1.2 l for 149 ₽ is 124.2 ₽. Per litre the second is cheaper, saving 15 ₽ on the whole purchase.',
    },
    variants: [
      {
        id: 'a',
        label: { ru: 'Сок 900 мл', en: 'Juice 900 ml' },
        price: 115,
        amount: { ru: '900 мл', en: '900 ml' },
        unit: { ru: '127,8 ₽ за литр', en: '127.8 ₽ per litre' },
        units: 0.9,
        perUnit: 115 / 0.9,
      },
      {
        id: 'b',
        label: { ru: 'Сок 1,2 л', en: 'Juice 1.2 l' },
        price: 149,
        amount: { ru: '1,2 л', en: '1.2 l' },
        unit: { ru: '124,2 ₽ за литр', en: '124.2 ₽ per litre' },
        units: 1.2,
        perUnit: 149 / 1.2,
      },
    ],
    best: 'b',
  },
  {
    id: 'subscription',
    title: { ru: 'Подписка на видео', en: 'Video subscription' },
    explain: {
      ru: 'Месяц за 399 ₽ — это 399 ₽ в месяц. Год за 3 588 ₽ — это 299 ₽ в месяц. За год экономишь 1 200 ₽, если подписка нужна все 12 месяцев.',
      en: 'Monthly at 399 ₽ is 399 ₽ a month. A year for 3,588 ₽ is 299 ₽ a month. That saves 1,200 ₽ over the year if you need it all 12 months.',
    },
    variants: [
      {
        id: 'a',
        label: { ru: 'Оплата каждый месяц', en: 'Pay monthly' },
        price: 399,
        amount: { ru: '1 месяц', en: '1 month' },
        unit: { ru: '399 ₽ за месяц', en: '399 ₽ per month' },
        units: 1,
        perUnit: 399,
      },
      {
        id: 'b',
        label: { ru: 'Годовая подписка', en: 'Yearly subscription' },
        price: 3588,
        amount: { ru: '12 месяцев', en: '12 months' },
        unit: { ru: '299 ₽ за месяц', en: '299 ₽ per month' },
        units: 12,
        perUnit: 3588 / 12,
      },
    ],
    best: 'b',
  },
  {
    id: 'rice',
    title: { ru: 'Рис дома', en: 'Rice at home' },
    explain: {
      ru: '1 кг за 120 ₽ — это 120 ₽ за кг. 5 кг за 540 ₽ — это 108 ₽ за кг. На пяти килограммах экономишь 60 ₽, если рис не испортится.',
      en: '1 kg for 120 ₽ is 120 ₽ per kg. 5 kg for 540 ₽ is 108 ₽ per kg. That saves 60 ₽ across five kilos if the rice does not go bad.',
    },
    variants: [
      {
        id: 'a',
        label: { ru: 'Рис 1 кг', en: 'Rice 1 kg' },
        price: 120,
        amount: { ru: '1 кг', en: '1 kg' },
        unit: { ru: '120 ₽ за кг', en: '120 ₽ per kg' },
        units: 1,
        perUnit: 120,
      },
      {
        id: 'b',
        label: { ru: 'Рис 5 кг', en: 'Rice 5 kg' },
        price: 540,
        amount: { ru: '5 кг', en: '5 kg' },
        unit: { ru: '108 ₽ за кг', en: '108 ₽ per kg' },
        units: 5,
        perUnit: 540 / 5,
      },
    ],
    best: 'b',
  },
  {
    id: 'coffee',
    title: { ru: 'Кофе в кафе', en: 'Coffee to go' },
    explain: {
      ru: 'Стакан за 190 ₽ — это 190 ₽ за порцию. Упаковка зёрен на 20 чашек за 1 200 ₽ — это 60 ₽ за чашку. 20 стаканов в кафе стоят 3 800 ₽.',
      en: 'A cup at 190 ₽ is 190 ₽ per serving. A 1,200 ₽ bean pack making 20 cups is 60 ₽ a cup. Twenty café cups cost 3,800 ₽.',
    },
    variants: [
      {
        id: 'a',
        label: { ru: 'Стакан в кафе', en: 'Cup at the café' },
        price: 190,
        amount: { ru: '1 порция', en: '1 serving' },
        unit: { ru: '190 ₽ за чашку', en: '190 ₽ per cup' },
        units: 1,
        perUnit: 190,
      },
      {
        id: 'b',
        label: { ru: 'Зёрна на 20 чашек', en: 'Beans for 20 cups' },
        price: 1200,
        amount: { ru: '20 чашек', en: '20 cups' },
        unit: { ru: '60 ₽ за чашку', en: '60 ₽ per cup' },
        units: 20,
        perUnit: 1200 / 20,
      },
    ],
    best: 'b',
  },
  {
    id: 'socks',
    title: { ru: 'Носки на сезон', en: 'Socks for the season' },
    explain: {
      ru: 'Пара за 350 ₽ — это 350 ₽ за пару. Набор из трёх пар за 780 ₽ — это 260 ₽ за пару. На трёх парах экономишь 270 ₽.',
      en: 'A single pair at 350 ₽ is 350 ₽ per pair. A three-pair set at 780 ₽ is 260 ₽ per pair. That saves 270 ₽ across three pairs.',
    },
    variants: [
      {
        id: 'a',
        label: { ru: 'Пара носков', en: 'One pair of socks' },
        price: 350,
        amount: { ru: '1 пара', en: '1 pair' },
        unit: { ru: '350 ₽ за пару', en: '350 ₽ per pair' },
        units: 1,
        perUnit: 350,
      },
      {
        id: 'b',
        label: { ru: 'Набор из 3 пар', en: 'Set of 3 pairs' },
        price: 780,
        amount: { ru: '3 пары', en: '3 pairs' },
        unit: { ru: '260 ₽ за пару', en: '260 ₽ per pair' },
        units: 3,
        perUnit: 780 / 3,
      },
    ],
    best: 'b',
  },
];
