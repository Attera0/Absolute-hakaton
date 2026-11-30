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
 * у старших — карты, кэшбэк, подписки и кредиты. За раунд берём случайные
 * шесть: банк больше раунда, чтобы повторные дуэли не повторялись.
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
    {
      id: 'kids-piggy-visible',
      text: {
        ru: 'Копилка с окошком помогает накопить лучше, чем коробка без окошка.',
        en: 'A piggy bank with a window helps you save better than a closed box.',
      },
      truth: true,
      note: {
        ru: 'Да: когда рост накопления видно, откладывать хочется дальше. Прозрачная банка — тоже копилка.',
        en: 'True: seeing progress makes you want to keep going. A clear jar works as a piggy bank too.',
      },
    },
    {
      id: 'kids-birthday-plan',
      text: {
        ru: 'Подаренные на праздник деньги разумно разделить: часть сразу в копилку.',
        en: 'Money received as a gift is best split: part goes straight into savings.',
      },
      truth: true,
      note: {
        ru: 'Да: «сначала отложи, потом трать» работает лучше, чем «потрачу, что останется — отложу».',
        en: 'Yes: "save first, then spend" beats "spend and save whatever is left".',
      },
    },
    {
      id: 'kids-expensive-better',
      text: {
        ru: 'Самая дорогая вещь в магазине всегда самая качественная.',
        en: 'The most expensive item in a shop is always the best quality.',
      },
      truth: false,
      note: {
        ru: 'Миф: цена складывается и из бренда, и из упаковки. Качество проверяют отзывами и составом.',
        en: 'Myth: price also includes the brand and packaging. Check quality through reviews and materials.',
      },
    },
    {
      id: 'kids-wish-list',
      text: {
        ru: 'Список желаний помогает не покупать всё подряд.',
        en: 'A wish list helps you avoid buying everything you see.',
      },
      truth: true,
      note: {
        ru: 'Да: вещь полежит в списке пару недель — и станет ясно, нужна она или это было минутное «хочу».',
        en: 'Yes: let an item sit on the list for a couple of weeks — then you see if you truly want it.',
      },
    },
    {
      id: 'kids-lunch-budget',
      text: {
        ru: 'Если в понедельник потратить все карманные, к пятнице их не останется.',
        en: 'If you spend all your pocket money on Monday, none is left by Friday.',
      },
      truth: true,
      note: {
        ru: 'Да: деньги нужно распределять на всю неделю. Делите сумму на пять дней — и недели хватит.',
        en: 'Yes: money has to last the whole week. Split it across five days and it will.',
      },
    },
    {
      id: 'kids-counting-change',
      text: {
        ru: 'Умение быстро считать сдачу помогает не ошибиться в магазине.',
        en: 'Being able to count your change quickly helps you avoid mistakes at the till.',
      },
      truth: true,
      note: {
        ru: 'Да: посчитай сдачу до кассы — так легко заметить ошибку или лишнюю позицию в чеке.',
        en: 'Yes: count the change before the till — wrong amounts and extra items are easy to spot.',
      },
    },
    {
      id: 'kids-two-jars',
      text: {
        ru: 'Две копилки — «на цель» и «на мелочи» — помогают не потратить накопленное.',
        en: 'Two jars — "for the goal" and "for small stuff" — keep savings safe.',
      },
      truth: true,
      note: {
        ru: 'Да: пока у денег есть место, тратить цель на мелочи не хочется. Разделяй — и копится легче.',
        en: 'Yes: when money has its place, you do not raid the goal jar. Splitting makes saving easier.',
      },
    },
    {
      id: 'kids-sale-urgency',
      text: {
        ru: 'Если скидка «только сегодня», покупать надо немедленно.',
        en: 'If a sale is "today only", you must buy right away.',
      },
      truth: false,
      note: {
        ru: 'Миф: спешка — приём продавца. Если вещь не в твоём списке, «сегодня» можно спокойно пропустить.',
        en: 'Myth: urgency is a sales trick. If the item is not on your list, skipping "today" is fine.',
      },
    },
    {
      id: 'kids-unknown-charges',
      text: {
        ru: 'Строка в чеке, которую ты не понимаешь, — повод спросить у взрослых.',
        en: 'A line on a receipt you do not understand is worth asking an adult about.',
      },
      truth: true,
      note: {
        ru: 'Да: в чеке бывает лишнее — подписки, сервисные сборы. Разобраться — это не стыдно, а правильно.',
        en: 'Yes: receipts can hide extras — subscriptions, service fees. Asking is the right move.',
      },
    },
    {
      id: 'kids-money-tree',
      text: {
        ru: 'Деньги можно напечатать дома на принтере.',
        en: 'You can print real money at home on a printer.',
      },
      truth: false,
      note: {
        ru: 'Миф: у настоящих купюр есть защита, а за подделку наказывают. Деньги создают только банки.',
        en: 'Myth: real banknotes have security features, and counterfeiting is a crime. Only banks issue money.',
      },
    },
    {
      id: 'kids-small-change-jar',
      text: {
        ru: 'Сдача в мелких монетах бесполезна — её можно просто выбросить.',
        en: 'Small coins are useless — you might as well throw them away.',
      },
      truth: false,
      note: {
        ru: 'Миф: мелочь складывается в заметные суммы. Банка за месяц может собрать больше 500 ₽.',
        en: 'Myth: small coins add up to real money. A jar can gather more than 500 ₽ in a month.',
      },
    },
    {
      id: 'kids-pack-weight',
      text: {
        ru: 'Две пачки печенья по 100 г стоят дешевле, чем одна по 250 г, если за килограмм первая дороже.',
        en: 'Two 100 g packs of cookies are cheaper than one 250 g pack only if the small one costs less per kilo.',
      },
      truth: false,
      note: {
        ru: 'Спутано нарочно: сравнивай цену за килограмм, а не цену пачки. Большая пачка за килограмм часто дешевле.',
        en: 'Deliberately confusing: compare price per kilo, not per pack. The big pack is often cheaper per kilo.',
      },
    },
    {
      id: 'kids-save-goal-date',
      text: {
        ru: 'Если знать цену мечты, копить на неё проще.',
        en: 'Saving for a dream is easier when you know its exact price.',
      },
      truth: true,
      note: {
        ru: 'Да: «велосипед — 12 000 ₽» превращается в понятный план: сколько откладывать и как долго.',
        en: 'Yes: "a bike is 12,000 ₽" turns into a clear plan: how much to set aside and for how long.',
      },
    },
    {
      id: 'kids-impulse-after-school',
      text: {
        ru: 'Магазины кладут сладости у кассы нарочно — чтобы купить под настроение.',
        en: 'Shops put sweets by the checkout on purpose — so you buy them on a whim.',
      },
      truth: true,
      note: {
        ru: 'Да: это называется импульсивная покупка. Правило простое: у кассы — только то, что в списке.',
        en: 'Yes: it is called an impulse buy. The rule: at the checkout, only what is on your list.',
      },
    },
    {
      id: 'kids-borrow-account',
      text: {
        ru: 'Долг другу можно «простить себе» и не возвращать.',
        en: 'A debt to a friend can be "forgiven" and never repaid.',
      },
      truth: false,
      note: {
        ru: 'Миф: долг остаётся долгом. Возвращают вовремя — доверия больше, чем денег.',
        en: 'Myth: a debt stays a debt. Repaying on time earns more than money — trust.',
      },
    },
    {
      id: 'kids-weekly-limit',
      text: {
        ru: 'Записывать траты за неделю полезно — видно, куда утекают деньги.',
        en: 'Writing down what you spend in a week is useful — you see where money leaks.',
      },
      truth: true,
      note: {
        ru: 'Да: три дня записей часто удивляют: закуски и мелочи съедают больше, чем кажется.',
        en: 'Yes: three days of notes often surprise you — snacks and small buys eat more than expected.',
      },
    },
    {
      id: 'kids-money-find',
      text: {
        ru: 'Найденные на улице деньги надо сразу потратить — «это подарок судьбы».',
        en: 'Money found on the street should be spent right away — "it is a gift from fate".',
      },
      truth: false,
      note: {
        ru: 'Миф: чужое — не твоё. Нашёл сумму, на которую можно купить что-то существенное, — попробуй вернуть.',
        en: 'Myth: what you found is not yours. If it is a serious amount, try to return it.',
      },
    },
    {
      id: 'kids-weekly-100',
      text: {
        ru: 'Если откладывать по 100 ₽ в неделю, за год накопится больше 5 000 ₽.',
        en: 'Putting aside 100 ₽ a week adds up to more than 5,000 ₽ in a year.',
      },
      truth: true,
      note: {
        ru: 'Да: 52 недели × 100 ₽ = 5 200 ₽. Маленькие суммы на длинной дистанции — большие суммы.',
        en: 'Yes: 52 weeks × 100 ₽ = 5,200 ₽. Small amounts over a long run become big ones.',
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
    {
      id: 'teen-trial-trap',
      text: {
        ru: 'Пробный период «бесплатно, потом 399 ₽/мес» не потребует денег, если забыть отменить.',
        en: 'A "free, then 399 ₽/mo" trial will not charge you if you forget to cancel.',
      },
      truth: false,
      note: {
        ru: 'Миф: платёж спишется автоматически в первый день после триала. Ставь напоминание отменить заранее.',
        en: 'Myth: the charge happens automatically the day after the trial. Set a reminder to cancel ahead.',
      },
    },
    {
      id: 'teen-minimum-payment',
      text: {
        ru: 'Минимальный платёж по кредитке закрывает долг — достаточно платить только его.',
        en: 'The minimum payment on a credit card clears the debt — paying just that is enough.',
      },
      truth: false,
      note: {
        ru: 'Миф: минимум гасит проценты и крохи долга, тело долга живёт и обрастает процентами годами.',
        en: 'Myth: the minimum covers interest and a crumb of the debt — the rest keeps growing for years.',
      },
    },
    {
      id: 'teen-installment-free',
      text: {
        ru: 'Рассрочка «0%» всегда бесплатна — переплаты нет ни при каких условиях.',
        en: 'A "0%" instalment plan is always free — there is never any extra cost.',
      },
      truth: false,
      note: {
        ru: 'Миф: «бесплатность» может прятаться в завышенной цене товара или платном обслуживании. Сравни итог.',
        en: 'Myth: the "free" part can hide in an inflated price or a paid service fee. Compare the total.',
      },
    },
    {
      id: 'teen-emergency-fund',
      text: {
        ru: 'Подушка безопасности на 2–4 недели трат — разумный первый финансовый запас.',
        en: 'An emergency fund covering 2–4 weeks of spending is a sensible first reserve.',
      },
      truth: true,
      note: {
        ru: 'Да: подушка спасает от кредитов на мелкие неожиданности. Начни хотя бы с одной недели трат.',
        en: 'Yes: a cushion keeps small surprises off your credit card. Start with even one week of spending.',
      },
    },
    {
      id: 'teen-student-income',
      text: {
        ru: 'Подработка во время учёбы мешает учиться, и от неё лучше отказаться.',
        en: 'A part-time job while studying always hurts your studies and should be avoided.',
      },
      truth: false,
      note: {
        ru: 'Миф: несколько часов в неделю учат планировать время и дают свои деньги. Важен разумный баланс.',
        en: 'Myth: a few hours a week teach time planning and give you your own money. Balance is what matters.',
      },
    },
    {
      id: 'teen-price-tracker',
      text: {
        ru: 'Отследить цену товара пару недель перед покупкой — рабочий способ не переплатить.',
        en: 'Tracking an item\'s price for a couple of weeks before buying really prevents overpaying.',
      },
      truth: true,
      note: {
        ru: 'Да: «скидка» иногда выше обычной цены. История цен показывает настоящую разницу.',
        en: 'Yes: some "sales" beat the regular price. Price history shows the true difference.',
      },
    },
    {
      id: 'teen-split-bill',
      text: {
        ru: 'Если друзья делят счёт в кафе, «забыть» про свою часть — это нормально.',
        en: 'When friends split a café bill, "forgetting" your share is fine.',
      },
      truth: false,
      note: {
        ru: 'Миф: чужие деньги — чужой бюджет. Долг возвращают сразу, дружба дороже пары сотен.',
        en: 'Myth: other people\'s money is their budget. Pay your share promptly — friendship is worth more.',
      },
    },
    {
      id: 'teen-scam-urgency',
      text: {
        ru: 'Если звонят «из банка» и торопят перевести деньги — скорее всего, это мошенники.',
        en: 'If callers "from the bank" rush you into transferring money, it is most likely a scam.',
      },
      truth: true,
      note: {
        ru: 'Да: банк никогда не просит перевод «на безопасный счёт». Спешка и тайна — главные признаки обмана.',
        en: 'Yes: a real bank never asks to move money to a "safe account". Urgency plus secrecy equals fraud.',
      },
    },
    {
      id: 'teen-card-pin',
      text: {
        ru: 'PIN-код можно продиктовать «сотруднику банка», если он звонит сам.',
        en: 'It is fine to say your PIN to a "bank employee" if they called you first.',
      },
      truth: false,
      note: {
        ru: 'Миф: настоящий сотрудник не спросит ни PIN, ни код из СМС. Их знает только владелец карты.',
        en: 'Myth: a real employee never asks for a PIN or an SMS code. Only the cardholder knows them.',
      },
    },
    {
      id: 'teen-grocery-list',
      text: {
        ru: 'Список покупок перед походом в магазин экономит деньги.',
        en: 'A shopping list made before a store trip saves money.',
      },
      truth: true,
      note: {
        ru: 'Да: список держит фокус на нужном. По данным исследований, он заметно снижает спонтанные траты.',
        en: 'Yes: a list keeps you focused. Studies show it clearly cuts impulse purchases.',
      },
    },
    {
      id: 'teen-salary-card',
      text: {
        ru: 'Зарплатная карта — единственное место, где можно хранить накопления.',
        en: 'Your salary card is the only place you should keep savings.',
      },
      truth: false,
      note: {
        ru: 'Миф: на зарплатной карте деньги «под рукой» и легко тратятся. Накоплениям отводят отдельный счёт.',
        en: 'Myth: money on a salary card is easy to spend. Savings deserve a separate account.',
      },
    },
    {
      id: 'teen-bonus-spend',
      text: {
        ru: 'Неожиданную премию разумно разделить: часть — на цель, часть — на себя.',
        en: 'An unexpected bonus is best split: part for the goal, part for yourself.',
      },
      truth: true,
      note: {
        ru: 'Да: правило «и копить приятно, и радость есть». Например, половина в накопления, половина — на награду.',
        en: 'Yes: saving feels good and so does a treat. Half to savings, half as a reward, for example.',
      },
    },
    {
      id: 'teen-free-shipping',
      text: {
        ru: 'Докупать товары «до бесплатной доставки» всегда выгодно.',
        en: 'Adding items to reach "free shipping" is always a good deal.',
      },
      truth: false,
      note: {
        ru: 'Миф: ненужная вещь ради доставки — это минус деньги, а не плюс. Считай итог корзины, а не скидку.',
        en: 'Myth: an unneeded item to unlock delivery costs money, not saves it. Compare the cart total.',
      },
    },
    {
      id: 'teen-loud-brand',
      text: {
        ru: 'Реклама обещает выгоду, поэтому всё, что в ней сказано, — правда.',
        en: 'Ads promise benefits, so whatever they say must be true.',
      },
      truth: false,
      note: {
        ru: 'Миф: задача рекламы — продать. Условия «выгоды» читай в договоре и на этикетке, а не в ролике.',
        en: 'Myth: ads exist to sell. Read the terms in the contract and on the label, not in the video.',
      },
    },
    {
      id: 'teen-track-spending',
      text: {
        ru: 'Приложение банка показывает, куда уходят деньги, — это помогает скорректировать траты.',
        en: 'A banking app shows where your money goes — that helps you adjust your spending.',
      },
      truth: true,
      note: {
        ru: 'Да: аналитика по категориям делает лишнее очевидным. Посмотри свой топ-3 расходов за месяц.',
        en: 'Yes: category analytics make overspending obvious. Check your top three spending categories.',
      },
    },
    {
      id: 'teen-p2p-guarantee',
      text: {
        ru: 'Перевод по номеру телефона незнакомому продавцу защищает покупателя.',
        en: 'A phone-number transfer to an unknown seller protects the buyer.',
      },
      truth: false,
      note: {
        ru: 'Миф: обычный перевод не возвращает деньги. Покупай через оплату с защитой или безопасную сделку.',
        en: 'Myth: a plain transfer cannot be reversed. Pay through channels with buyer protection.',
      },
    },
    {
      id: 'teen-goal-name',
      text: {
        ru: 'Накопление, у которого есть имя («на ноутбук»), собрать легче, чем абстрактное «откладываю».',
        en: 'A savings pot with a name ("for a laptop") is easier to build than a vague "I save".',
      },
      truth: true,
      note: {
        ru: 'Да: конкретная цель держит мотивацию и позволяет считать прогресс: осталось 3 000 из 30 000 ₽.',
        en: 'Yes: a named goal keeps motivation up and progress measurable: 3,000 of 30,000 ₽ left.',
      },
    },
    {
      id: 'teen-phone-insurance',
      text: {
        ru: 'Доп. гарантия на телефон в момент оплаты всегда окупается.',
        en: 'Extra gadget insurance offered at checkout is always worth it.',
      },
      truth: false,
      note: {
        ru: 'Миф: базовая гарантия производителя уже действует. Сравни цену доп. пакета с вероятным ремонтом.',
        en: 'Myth: the basic manufacturer warranty already applies. Compare the add-on price with a likely repair.',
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
