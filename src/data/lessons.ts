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
export const LESSON_TEXTS: LessonText[] = [
  {
    ru: {
      id: 'cs2-eco-round',
      title: 'Первая зарплата: три дня спустя',
      summary:
        'Пришло 45 000 ₽ в пятницу, а к среде на карте 6 000 ₽. Разбираем, куда утекли деньги.',
      minutes: 3,
      quizId: 'quiz-cs2',
      ageGroup: 'teen',
      body: [
        'Пятница, 18:00. На карту падает первая зарплата — 45 000 ₽. В субботу поездка с друзьями на выходные: 4 000 ₽. В маркетплейсе «скидка 50% только сегодня» — ещё 3 500 ₽. Доставка еды ночью после клуба — 1 200 ₽. К среде остаётся 6 000 ₽ на две недели.',
        'Так бывает не потому, что человек плохой с деньгами, а потому, что деньги приходят одной большой суммой — и ощущаются «бесконечными» первые дни. Дальше начинается режим выживания до следующей зарплаты.',
        'Решение простое и скучное: в день зарплаты первым делом отложи запас — сразу 5 000 ₽ в отдельную цель. Это не про запрет на поездки с друзьями, а про то, чтобы выходные не стоили месяца экономии.',
        'Челлендж на неделю: на следующий день после дохода переведи в запас хотя бы 10% суммы и только потом планируй траты. Через четыре месяца это уже 20 000 ₽ — целая подушка на месяц обычной жизни.',
      ],
    },
    en: {
      id: 'cs2-eco-round',
      title: 'First salary: three days later',
      summary:
        '45,000 ₽ landed on Friday, and by Wednesday the card shows 6,000 ₽. Where did it go?',
      minutes: 3,
      quizId: 'quiz-cs2',
      ageGroup: 'teen',
      body: [
        'Friday, 6 p.m. The first salary lands: 45,000 ₽. Saturday is a weekend trip with friends: 4,000 ₽. The marketplace offers “50% off today only”: another 3,500 ₽. A late-night food delivery after the party: 1,200 ₽. By Wednesday 6,000 ₽ have to last two weeks.',
        'It does not happen because someone is bad with money. It happens because income arrives as one big sum and feels endless for the first few days. Then a bare-bones stretch starts until the next payday.',
        'The fix is simple and boring: on payday, first move savings aside — 5,000 ₽ into a separate goal right away. It is not a ban on trips with friends, it is a way to stop a weekend from costing a month of frugal living.',
        'Weekly challenge: the day after income arrives, move at least 10% into savings and only then plan your spending. Four months later that is 20,000 ₽ — a full month of ordinary life set aside.',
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
        'Утро: кофе с собой 300 ₽. Обед в доставке 450 ₽. Вечером такси, потому что лень идти 15 минут, — 280 ₽. Каждая трата кажется мелочью, которую не жалко. За месяц таких «мелочей» набегает 12 000–15 000 ₽.',
        'Мозг плохо складывает мелкие суммы: каждая покупка оценивается отдельно и кажется безобидной. Крупная покупка вызывает сомнения, а 300 ₽ — почти ничего, поэтому их и не замечают.',
        'Челлендж «налог на импульс»: каждый раз, когда хочется купить что-то незапланированное, переведи сумму этой покупки в цель. Купил кофе за 300 ₽ — отправь 300 ₽ в копилку. Через неделю видно реальную цену привычки.',
        'И второе правило: раз в неделю открой выписку и посчитай мелкие траты одной суммой. Одна цифра за неделю, например 3 000 ₽, влияет на решения сильнее, чем сорок отдельных списаний.',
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
        'Our brains are bad at summing small amounts: each purchase is judged on its own and looks harmless. A big purchase raises doubts, but 300 ₽ is almost nothing, so it slips by unnoticed.',
        'The “impulse tax” challenge: every time you want something unplanned, move that amount into your goal. Bought a 300 ₽ coffee — send 300 ₽ to savings. Within a week you see the real price of the habit.',
        'And rule two: once a week open your statement and add up small purchases into one figure. A single number for the week, say 3,000 ₽, changes decisions more than forty separate charges.',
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
        'Так работает размытость чужих решений. Когда тратит «команда», ты один не чувствуешь сумму и спокойно соглашаешься на любую доплату. Это не жадность, а потеря контроля, и она стоит дороже самой поездки.',
        'Спасает заранее зафиксированная сумма: до выезда договоритесь о лимите, например 6 000 ₽ на человека, и положите эту сумму на отдельную карту. Всё, что выше, — только по общему решению и по кошельку каждого.',
        'Челлендж «метод трёх корзин» для поездки: 70% — дорога и жильё, 20% — еда, 10% — запас на непредвиденное и обратный билет. Корзина «непредвиденное» почти всегда пригождается.',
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
        'That is how blurry group decisions work. When “the team” pays, you never feel the sum yourself and agree to every extra. It is not greed, it is loss of control — and it costs more than the trip itself.',
        'A pre-agreed sum fixes it: before leaving, set a limit, say 6,000 ₽ per person, and put exactly that on a separate card. Anything above is only by a shared decision and within each person’s budget.',
        'The “three buckets” method for a trip: 70% for travel and lodging, 20% for food, 10% for the unexpected and the way back. The “unexpected” bucket always comes in handy.',
      ],
    },
  },
  {
    ru: {
      id: 'series-marketers',
      title: 'Скидка 70%, которой не существует',
      summary:
        'Распродажа, таймер и «осталось 2 штуки»: как маркетинговые обещания превращают хотелку в долг.',
      minutes: 3,
      quizId: 'quiz-series',
      ageGroup: 'teen',
      body: [
        'Кроссовки стоили 8 900 ₽, сейчас «минус 70%» — 2 670 ₽, и на экране тикает таймер. Кажется, что ты уже выиграл 6 230 ₽. На самом деле за неделю до акции цена была 3 200 ₽, и этих кроссовок тебе не было нужно.',
        'Иллюзия выгоды работает так: мозг сравнивает не с реальной ценой, а с нарисованной «старой» ценой и с ощущением упущенной выгоды. Таймер и надпись «осталось 2 штуки» только усиливают спешку.',
        'Правило 24 часов: нажал «в корзину» — не плати, а вернись к покупке на следующий день. Если вещь всё ещё нужна, купи спокойно. Если забыл про неё — только что сэкономил полную цену.',
        'Второе правило: перед распродажей запиши, что реально нужно, и с каким лимитом. Список на 3 вещи и лимит 4 000 ₽ защищают лучше, чем сила воли в час «до конца акции».',
      ],
    },
    en: {
      id: 'series-marketers',
      title: 'A 70% discount that does not exist',
      summary:
        'A sale, a timer and “only 2 left”: how marketing promises turn a want into a loss.',
      minutes: 3,
      quizId: 'quiz-series',
      ageGroup: 'teen',
      body: [
        'The sneakers cost 8,900 ₽, now “70% off” makes them 2,670 ₽, and a timer is ticking on screen. It feels like you already won 6,230 ₽. In reality, a week before the sale they cost 3,200 ₽ — and you did not need them.',
        'The illusion of a bargain works like this: the brain compares not with the real price, but with a painted “old” price and the fear of missing out. A timer and “only 2 left” only speed up the decision.',
        'The 24-hour rule: you tapped “add to cart” — do not pay, come back tomorrow. If the thing is still needed, buy it calmly. If you forgot about it, you just saved the full price.',
        'Rule two: before a sale, list what you actually need and set a limit. A list of 3 things and a 4,000 ₽ cap protect you better than willpower in the “last hour” of the sale.',
      ],
    },
  },
  {
    ru: {
      id: 'budget-503020',
      title: 'Бюджет 50 / 30 / 20',
      summary: 'Простая рамка на три корзины: нужды, желания и запас — без таблиц на 100 строк.',
      minutes: 3,
      quizId: 'quiz-budget',
      ageGroup: 'teen',
      body: [
        'Раздели доход на три корзины: около 50% на нужды (жильё, еда, транспорт), 30% на желания, 20% в запас и цели. Это ориентир, а не закон физики.',
        'Если жильё съедает больше 50%, не закрывай запас в ноль. Ужми желания на 5–10% — так ты не теряешь навык копить.',
        'Сначала посмотри факт: куда деньги ушли в сценарии за месяц. Потом двигай 5–10% в запас, а не сразу 20%.',
        'Маленькое действие: выбери одну категорию желаний и поставь ей лимит на неделю. Лимит работает лучше запрета «вообще ничего».',
      ],
    },
    en: {
      id: 'budget-503020',
      title: 'The 50 / 30 / 20 budget',
      summary: 'A simple three-bucket frame: needs, wants and savings — no 100-row spreadsheets.',
      minutes: 3,
      quizId: 'quiz-budget',
      ageGroup: 'teen',
      body: [
        'Split income into three buckets: about 50% for needs (housing, food, transport), 30% for wants, 20% for savings and goals. It is a guide, not a law of physics.',
        'If housing eats more than 50%, do not zero out savings. Trim wants by 5–10% — that keeps the saving habit alive.',
        'Look at the facts first: where the money went in the scenario this month. Then move 5–10% into savings, not 20% at once.',
        'A small action: pick one wants category and set a weekly limit. A limit works better than banning everything.',
      ],
    },
  },
  {
    ru: {
      id: 'safety-pillow',
      title: 'Подушка безопасности',
      summary:
        'Резерв в коде означает запас денег на месяц обычных трат — это твой чекпоинт, чтобы не паниковать, когда доход просел.',
      minutes: 3,
      quizId: 'quiz-pillow',
      ageGroup: 'teen',
      body: [
        'Подушка — деньги, которые не тратят на хотелки. Их задача — пережить болезнь, паузу в подработке или сломанный телефон.',
        'Первая ступень для молодого человека: один месяц обычных расходов. Не идеальные «полгода», а достижимый круг.',
        'Подушку не собирают кредитом и не кладут в рискованные инструменты: цель — доступность, а не доходность.',
        'Практика: сразу после дохода переводить маленькую сумму в цель. Это уже привычка, а не банковский продукт.',
      ],
    },
    en: {
      id: 'safety-pillow',
      title: 'Safety pillow',
      summary:
        'One month of regular spending is your checkpoint so you do not panic when income drops.',
      minutes: 3,
      quizId: 'quiz-pillow',
      ageGroup: 'teen',
      body: [
        'The pillow is money you never spend on wants. Its job is to survive illness, a pause in a side gig or a broken phone.',
        'The first step for a young person: one month of regular expenses. Not the ideal “six months”, but an achievable circle.',
        'The pillow is not built with credit and does not go into risky instruments: availability matters, not returns.',
        'In practice: right after income arrives, move a small amount into the goal. That is a habit, not a bank product.',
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
        'Подписка — это решение каждый месяц заново, даже если ты нажал «оформить» один раз. Бесплатный пробный период на 7 дней почти всегда заканчивается автосписанием на 499 ₽, о котором никто не напоминает.',
        'Раз в месяц выпиши все списания с пометкой «пользуюсь / не открывал». Вторую группу отключают без драмы.',
        'Дубли (два музыкальных сервиса, облако «на всякий случай») почти никогда не окупаются привычкой.',
        'Правило: новая подписка только вместо старой, а напоминание об отмене пробного периода ставь в календарь на день до конца бесплатных дней.',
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
        'A subscription is a decision you make again each month, even if you tapped “subscribe” once. A free 7-day trial almost always ends with an automatic 499 ₽ charge nobody reminds you about.',
        'Once a month, list every charge and mark it “use it / never opened it”. The second group gets cancelled without drama.',
        'Duplicates (two music services, a “just in case” cloud) almost never pay off through real use.',
        'Rule: a new subscription only replaces an old one, and set a calendar reminder to cancel a trial on the day before the free days end.',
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
        'Код из СМС, CVV и полный номер карты не сообщают никому: ни «службе безопасности», ни «курьеру», ни «другу для проверки».',
        'Официальные уведомления банка не просят перейти по короткой ссылке и ввести пароль в сторонней форме.',
        'Для покупок в незнакомых местах удобнее отдельный лимит или виртуальная карта — это привычка, а не продукт.',
        'Если карта светилась на фото или в чате — блокируй и перевыпускай. Скорость важнее стыда.',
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
        'Never share an SMS code, the CVV or the full card number: not with a “security service”, not with a “courier”, not with a “friend checking the limit”.',
        'Real bank notifications do not ask you to open a short link and type your password into a third-party form.',
        'For purchases in unfamiliar places a separate limit or a virtual card is handy — a habit, not a product.',
        'If your card showed up in a photo or a chat — block and reissue it. Speed matters more than embarrassment.',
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
        'Кредит и рассрочка — не «волшебные деньги», а перенос траты в будущее плюс плата за время.',
        'Этот помощник не подбирает кредитные продукты и не сравнивает банки. Он объясняет логику: сначала цель и срок, потом решение.',
        'Если хочется вещь, которой нет в подушке, задай вопрос: «через сколько недель я куплю её из запаса?» Часто ответ спокойнее рекламы.',
        'Долг обсуждают со специалистом банка лично. Здесь мы тренируем навык копить и считать, а не оформлять.',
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
        'Credit and installments are not “magic money”: they move a purchase into the future and add a price for time.',
        'This assistant does not pick credit products and does not compare banks. It explains the logic: goal and term first, decision second.',
        'If you want something the pillow does not cover, ask: “how many weeks until I buy it from savings?” The answer is usually calmer than the ad.',
        'Talk about debt with a bank specialist in person. Here we train counting and saving, not signing.',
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
        'Вопрос перед кассой: «Если я куплю это сейчас, на сколько отдалится моя мечта?» Например, шоколадка за 100 ₽ — это два дня, а набор наклеек за 300 ₽ — неделя копилки. Может, и не страшно, но решать лучше, когда ты знаешь цену.',
        'Попробуй так: перед походом в магазин назови одну вещь, которую копишь, и её цену. А если очень хочется мелочь — запиши её в список «Хочу» и вернись к нему через день. Часто через день уже не хочется.',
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
        'A question before the checkout: “If I buy this now, how much longer will my dream take?” For example, a 100 ₽ chocolate bar is two more days, and a 300 ₽ sticker pack is a whole week of saving. Maybe that is fine, but it is better to decide when you know the price.',
        'Try this: before going to a shop, name one thing you are saving for and its price. And if you really want a small thing, write it on a “Want” list and come back to it tomorrow. Often tomorrow you do not want it any more.',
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
        'Третья уловка — слово «скидка». «Скидка 50% только сегодня» обычно значит, что вчера цена была выше, а товар просто поменял ценник. Спроси себя: «Мне это нужно или просто хочется по акции?»',
        'Первый шаг: перед походом в магазин реши, что ты покупаешь, и назови сумму. Сладости у кассы — не покупка, а ловушка ожидания: если не в списке, значит, и не берём.',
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
        'Trick number three is the word “sale”. “50% off today only” usually means the price was higher yesterday and the tag was simply swapped. Ask yourself: “Do I need it, or do I just want it because of the sale?”',
        'First step: before going to a shop, decide what you are buying and name the amount. Sweets at the checkout are not a purchase but a waiting trap: if it is not on the list, it stays on the shelf.',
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
