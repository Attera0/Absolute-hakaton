import type { QuizText } from '@/src/data/types';
import type { Locale } from '@/src/types';

/**
 * Квизы хранят обе локали: id, lessonId и правильные индексы совпадают,
 * поэтому переключение языка не ломает прогресс.
 */
export const QUIZ_TEXTS: QuizText[] = [
  {
    ru: {
      id: 'quiz-cs2',
      lessonId: 'cs2-eco-round',
      title: 'Первая зарплата и импульсы',
      questions: [
        {
          id: 'c1',
          prompt:
            'Пришла зарплата 45 000 ₽, и в первый вечер друзья зовут на концерт за 3 500 ₽. Самый разумный порядок действий:',
          options: [
            'Сначала отложить 5 000 ₽ в запас, потом решать насчёт концерта',
            'Сначала концерт, а запас как-нибудь потом',
            'Потратить всё сразу, вдруг следующей зарплаты не будет',
            'Оформить рассрочку, чтобы не трогать зарплату',],
          correctIndex: 0,
          explanation:
            'Сначала взнос в запас, потом хотелки. Так концерт не превращается в месяц экономии до следующей зарплаты.',
        },
        {
          id: 'c2',
          prompt:
            'К среде от зарплаты осталось 6 000 ₽ на две недели. Какая реакция самая полезная?',
          options: [
            'Занять у друга до следующей зарплаты и не менять привычки',
            'Посчитать, сколько нужно на еду и транспорт, и урезать оставшиеся хотелки',
            'Взять ещё одну рассрочку на подарок',
            'Игнорировать цифры — само как-нибудь решится',],
          correctIndex: 1,
          explanation:
            'Факт и минимальный план на две недели дают контроль. Новый долг только переносит проблему.',
        },
        {
          id: 'c3',
          prompt: 'Почему «в день дохода перевожу 10% в запас» работает лучше, чем «потом что-нибудь отложу»?',
          options: [
            'Потому что сумма автоматически растёт',
            'Потому что банк начисляет за это бонусы',
            'Потому что взнос делается до трат и не зависит от настроения',
            'Потому что так можно тратить больше',],
          correctIndex: 2,
          explanation:
            'Порядок важнее суммы: первый перевод защищает запас от импульсивных покупок «для настроения».',
        },
      ],
    },
    en: {
      id: 'quiz-cs2',
      lessonId: 'cs2-eco-round',
      title: 'First salary and impulses',
      questions: [
        {
          id: 'c1',
          prompt:
            'Your 45,000 ₽ salary just arrived, and tonight friends invite you to a 3,500 ₽ concert. The smartest order of actions:',
          options: [
            'Move 5,000 ₽ into savings first, then decide about the concert',
            'Concert first, savings someday',
            'Spend it all at once — what if the next salary never comes',
            'Take an installment plan so the salary stays untouched',],
          correctIndex: 0,
          explanation:
            'The savings top-up comes first, wants second. That way the concert does not turn into a month of frugal living.',
        },
        {
          id: 'c2',
          prompt:
            'By Wednesday 6,000 ₽ are left to last two weeks. Which reaction is the most useful?',
          options: [
            'Borrow from a friend until payday and change nothing',
            'Calculate food and transport costs and cut the remaining wants',
            'Take one more installment plan for a gift',
            'Ignore the numbers — it will sort itself out',],
          correctIndex: 1,
          explanation:
            'Facts plus a minimal two-week plan give you control. New debt only moves the problem forward.',
        },
        {
          id: 'c3',
          prompt: 'Why does “move 10% into savings on payday” beat “I will save something later”?',
          options: [
            'Because the amount grows automatically',
            'Because banks give bonuses for it',
            'Because the top-up happens before spending and does not depend on mood',
            'Because it lets you spend more',],
          correctIndex: 2,
          explanation:
            'Order matters more than the amount: the early transfer shields savings from “mood” purchases.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-rpg',
      lessonId: 'rpg-grind',
      title: 'Мелкие траты и налог на импульс',
      questions: [
        {
          id: 'r1',
          prompt:
            'Кофе 300 ₽, обед 450 ₽ и такси 280 ₽ каждый день. Почему их так легко не замечать?',
          options: [
            'Потому что они бесплатны со скидкой',
            'Потому что так считает банк',
            'Потому что это не деньги',
            'Потому что каждая трата оценивается отдельно и кажется мелочью',],
          correctIndex: 3,
          explanation:
            'Мозг плохо складывает мелочи. За месяц 12 000–15 000 ₽, но каждая покупка выглядит безобидной.',
        },
        {
          id: 'r2',
          prompt: 'В чём суть челленджа «налог на импульс»?',
          options: [
            'Переводить в цель сумму каждой незапланированной покупки',
            'Запретить себе все покупки на месяц',
            'Платить налог в банк',
            'Покупать только самое дешёвое',],
          correctIndex: 0,
          explanation:
            'Так видно реальную цену привычки: кофе за 300 ₽ обходится в 600 ₽ — 300 на кофе и 300 в копилку.',
        },
        {
          id: 'r3',
          prompt: 'Что сделать в конце недели, чтобы мелкие траты перестали быть незаметными?',
          options: [
            'Удалить историю операций',
            'Открыть выписку и сложить мелкие списания в одну сумму',
            'Завести новую карту',
            'Спросить у друзей, сколько они тратят',],
          correctIndex: 1,
          explanation:
            'Одна цифра за неделю влияет на решения сильнее, чем сорок отдельных списаний по 300 ₽.',
        },
      ],
    },
    en: {
      id: 'quiz-rpg',
      lessonId: 'rpg-grind',
      title: 'Small purchases and the impulse tax',
      questions: [
        {
          id: 'r1',
          prompt:
            'A 300 ₽ coffee, a 450 ₽ lunch and a 280 ₽ taxi every day. Why are they so easy to overlook?',
          options: [
            'Because they are free with a discount',
            'Because the bank says so',
            'Because it is not real money',
            'Because each purchase is judged on its own and looks tiny',],
          correctIndex: 3,
          explanation:
            'Our brains are bad at summing small amounts. A month adds up to 12,000–15,000 ₽, yet each charge looks harmless.',
        },
        {
          id: 'r2',
          prompt: 'What is the core of the “impulse tax” challenge?',
          options: [
            'Move the amount of every unplanned purchase into your goal',
            'Ban all purchases for a month',
            'Pay a tax to the bank',
            'Buy only the cheapest option',],
          correctIndex: 0,
          explanation:
            'It shows the real price of a habit: a 300 ₽ coffee costs 600 ₽ — 300 for coffee and 300 for savings.',
        },
        {
          id: 'r3',
          prompt: 'What should you do at the end of the week so small purchases stop being invisible?',
          options: [
            'Delete your transaction history',
            'Open the statement and add small charges into one sum',
            'Get a new card',
            'Ask friends how much they spend',],
          correctIndex: 1,
          explanation:
            'One weekly figure changes decisions more than forty separate 300 ₽ charges.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-survival',
      lessonId: 'survival-resources',
      title: 'Поездка с друзьями без сюрпризов',
      questions: [
        {
          id: 'v1',
          prompt:
            'Договорились на 5 000 ₽ с человека, а на месте появились доплаты и вышло 7 800 ₽. Что помешало бы сюрпризу?',
          options: [
            'Кредитная карта в кармане',
            'Обещание «потом скинемся»',
            'Заранее зафиксированная сумма и отдельная карта на поездку',
            'Полное доверие тому, кто платит',],
          correctIndex: 2,
          explanation:
            'Лимит до выезда и отдельная карта не дают «команде» незаметно поднять твою сумму.',
        },
        {
          id: 'v2',
          prompt: 'Метод трёх корзин для поездки на выходные — это…',
          options: [
            'Всё на одну карту без плана',
            'Только наличные на еду',
            'Рассрочка на жильё и отказ от обратного билета',
            '70% на дорогу и жильё, 20% на еду, 10% на непредвиденное',],
          correctIndex: 3,
          explanation:
            'Корзина «непредвиденное» почти всегда пригождается: парковка, мангал, обратный билет.',
        },
        {
          id: 'v3',
          prompt: 'До бесплатной доставки не хватает 250 ₽, и приложение предлагает добавить товар. Разумный шаг?',
          options: [
            'Посчитать: лишняя трата больше, чем стоимость доставки, — значит, не добивать корзину',
            'Добавить любой товар, ведь доставка бесплатная',
            'Добавить сразу два товара',
            'Оформить рассрочку на доставку',],
          correctIndex: 0,
          explanation:
            'Доплата 250 ₽ к обычной доставке за 199 ₽ — это минус, а не экономия.',
        },
      ],
    },
    en: {
      id: 'quiz-survival',
      lessonId: 'survival-resources',
      title: 'A trip with friends, no surprises',
      questions: [
        {
          id: 'v1',
          prompt:
            'You agreed on 5,000 ₽ per person, but on site extras pushed it to 7,800 ₽. What would have prevented the surprise?',
          options: [
            'A credit card in your pocket',
            'A promise to “settle up later”',
            'A pre-agreed sum and a separate card for the trip',
            'Full trust in whoever pays',],
          correctIndex: 2,
          explanation:
            'A limit agreed before leaving and a separate card stop “the group” from quietly raising your share.',
        },
        {
          id: 'v2',
          prompt: 'The three-buckets method for a weekend trip is…',
          options: [
            'Everything on one card with no plan',
            'Cash for food only',
            'Installments for lodging and no return ticket',
            '70% travel and lodging, 20% food, 10% unexpected',],
          correctIndex: 3,
          explanation:
            'The “unexpected” bucket almost always comes in handy: parking, a grill, the way back.',
        },
        {
          id: 'v3',
          prompt: 'Free delivery is 250 ₽ away and the app suggests adding an item. The sensible move?',
          options: [
            'Do the math: the extra purchase costs more than delivery, so leave the cart alone',
            'Add any item — delivery is free after all',
            'Add two items at once',
            'Take an installment plan for delivery',],
          correctIndex: 0,
          explanation:
            'Spending 250 ₽ to avoid a 199 ₽ delivery fee is a loss, not a saving.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-series',
      lessonId: 'series-marketers',
      title: 'Скидки, таймеры и правило 24 часов',
      questions: [
        {
          id: 'm1',
          prompt:
            'Кроссовки «минус 70%» за 2 670 ₽, а неделю назад они стоили 3 200 ₽. Что здесь правда?',
          options: [
            'Ты экономишь 6 230 ₽',
            'Ты экономишь 530 ₽ — и только если кроссовки реально нужны',
            'Это бесплатно',
            'Цену завышили честно',],
          correctIndex: 1,
          explanation:
            'Сравнивать нужно с реальной недавней ценой, а не с нарисованной «старой». Экономия — 530 ₽.',
        },
        {
          id: 'm2',
          prompt: 'Правило 24 часов означает:',
          options: [
            'Покупать всё в течение суток',
            'Не тратить больше 24 ₽ в день',
            'Добавил в корзину — вернись завтра и реши спокойно',
            'Покупать только с таймером',],
          correctIndex: 2,
          explanation: 'Пауза на день отделяет настоящую потребность от импульса.',
        },
        {
          id: 'm3',
          prompt: 'Перед распродажей самый эффективный шаг:',
          options: [
            'Сохранить все акции в избранное',
            'Выключить уведомления и не заходить',
            'Спросить у магазина скидку побольше',
            'Записать, что реально нужно, и установить лимит',],
          correctIndex: 3,
          explanation:
            'Список на 3 вещи и лимит защищают лучше, чем сила воли в час «до конца акции».',
        },
      ],
    },
    en: {
      id: 'quiz-series',
      lessonId: 'series-marketers',
      title: 'Discounts, timers and the 24-hour rule',
      questions: [
        {
          id: 'm1',
          prompt:
            'Sneakers are “70% off” at 2,670 ₽, but a week ago they cost 3,200 ₽. What is true here?',
          options: [
            'You save 6,230 ₽',
            'You save 530 ₽ — and only if you really need the sneakers',
            'They are free',
            'The old price was raised honestly',],
          correctIndex: 1,
          explanation:
            'Compare with the real recent price, not with a painted “old” one. The saving is 530 ₽.',
        },
        {
          id: 'm2',
          prompt: 'The 24-hour rule means:',
          options: [
            'Buy everything within a day',
            'Do not spend more than 24 ₽ a day',
            'You added it to the cart — come back tomorrow and decide calmly',
            'Buy only when there is a timer',],
          correctIndex: 2,
          explanation: 'A one-day pause separates a real need from an impulse.',
        },
        {
          id: 'm3',
          prompt: 'The most effective step before a sale:',
          options: [
            'Save every sale to favourites',
            'Mute notifications and never come back',
            'Ask the store for a bigger discount',
            'List what you actually need and set a limit',],
          correctIndex: 3,
          explanation:
            'A list of 3 things and a limit protect you better than willpower in the “last hour” of the sale.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-budget',
      lessonId: 'budget-503020',
      title: 'Проверьте 50 / 30 / 20',
      questions: [
        {
          id: 'b1',
          prompt: 'Корзина «20%» в этой рамке — это в первую очередь…',
          options: [
            'Резерв и понятные цели',
            'Развлечения и доставка',
            'Любые покупки «для настроения»',
            'Комиссия за переводы',],
          correctIndex: 0,
          explanation: '20% — ориентир на запас и цели. Желания живут в другой корзине.',
        },
        {
          id: 'b2',
          prompt: 'Жильё съело больше 50%. Что логичнее сделать в учебном плане?',
          options: [
            'Обнулить запас, чтобы «жить как все»',
            'Взять любой кредит на остаток месяца',
            'Игнорировать цифры до следующей зарплаты',
            'Временно ужать желания и всё равно откладывать хоть 5–10%',],
          correctIndex: 3,
          explanation: 'Рамка гибкая: нужды могут быть выше, но запас не выкидывают в ноль.',
        },
        {
          id: 'b3',
          prompt: 'С чего начать, если таблицы пугают?',
          options: [
            'Сразу купить сложное приложение-бюджет',
            'Записать факт трат за месяц и поставить лимит на одну категорию желаний',
            'Перевести все деньги друзьям «на хранение»',
            'Отключить все уведомления банка',],
          correctIndex: 1,
          explanation: 'Факт + один лимит дают навык. Инструменты — потом.',
        },
      ],
    },
    en: {
      id: 'quiz-budget',
      lessonId: 'budget-503020',
      title: 'Check the 50 / 30 / 20',
      questions: [
        {
          id: 'b1',
          prompt: 'The “20%” bucket in this frame is, first of all…',
          options: [
            'Savings and clear goals',
            'Fun and delivery',
            'Any “mood” purchases',
            'Transfer fees',],
          correctIndex: 0,
          explanation: '20% targets savings and goals. Wants live in another bucket.',
        },
        {
          id: 'b2',
          prompt: 'Housing ate more than 50%. What is smarter in the training plan?',
          options: [
            'Zero out savings to “live like everyone”',
            'Take any loan for the rest of the month',
            'Ignore the numbers until the next paycheck',
            'Temporarily trim wants and still save at least 5–10%',],
          correctIndex: 3,
          explanation: 'The frame is flexible: needs can be higher, but savings never go to zero.',
        },
        {
          id: 'b3',
          prompt: 'Where to start if spreadsheets are scary?',
          options: [
            'Buy a complex budgeting app right away',
            'Write down a month of spending and set a limit on one wants category',
            'Transfer all money to friends “for safekeeping”',
            'Turn off all bank notifications',],
          correctIndex: 1,
          explanation: 'Facts plus one limit build the skill. Tools come later.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-pillow',
      lessonId: 'safety-pillow',
      title: 'Подушка: короткий зачёт',
      questions: [
        {
          id: 'p1',
          prompt: 'Первая разумная ступень подушки для молодого клиента в этом курсе:',
          options: [
            'Сумма «на всякий случай» без расчёта',
            'Сразу шесть зарплат',
            'Один месяц обычных расходов',
            'Всё, что осталось после импульсивных покупок',],
          correctIndex: 2,
          explanation: 'Один месяц — достижимая цель, которую можно превратить в план взносов.',
        },
        {
          id: 'p2',
          prompt: 'Подушку в этом помощнике предлагают собирать…',
          options: [
            'Регулярными откладываниями из учебного сценария доходов',
            'Через подбор кредита',
            'Через покупку конкретных ценных бумаг',
            'Займом у знакомых «под честное слово»',],
          correctIndex: 0,
          explanation: 'Подушка — про доступность денег, не про доходность и не про долг.',
        },
        {
          id: 'p3',
          prompt: 'Зачем отделять подушку от «денег на хотелки»?',
          options: [
            'Чтобы банк начислил больше бонусов',
            'Чтобы скрыть траты',
            'Это не нужно, если есть карта',
            'Чтобы было сложнее потратить запас в стрессе',],
          correctIndex: 3,
          explanation: 'Смысл подушки — не смешивать её с развлечениями.',
        },
      ],
    },
    en: {
      id: 'quiz-pillow',
      lessonId: 'safety-pillow',
      title: 'Pillow: a short test',
      questions: [
        {
          id: 'p1',
          prompt: 'The first sensible pillow step in this course is:',
          options: [
            'A “just in case” amount with no math',
            'Six salaries right away',
            'One month of regular expenses',
            'Whatever is left after impulse buys',],
          correctIndex: 2,
          explanation: 'One month is achievable and turns into a top-up plan.',
        },
        {
          id: 'p2',
          prompt: 'In this assistant the pillow is built…',
          options: [
            'By regular top-ups from the training income scenario',
            'By picking a loan',
            'By buying specific securities',
            'With a loan from friends “on word of honor”',],
          correctIndex: 0,
          explanation: 'The pillow is about availability of money, not returns and not debt.',
        },
        {
          id: 'p3',
          prompt: 'Why keep the pillow away from “wants money”?',
          options: [
            'So the bank grants more bonuses',
            'To hide the spending',
            'Not needed if you have a card',
            'It is harder to spend the stash under stress',],
          correctIndex: 3,
          explanation: 'The point of the pillow is not mixing it with fun.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-subs',
      lessonId: 'subscriptions',
      title: 'Подписки без автопилота',
      questions: [
        {
          id: 's1',
          prompt:
            'Бесплатный пробный период на 7 дней закончился и пришло списание 499 ₽. Что делать заранее?',
          options: [
            'Ничего, это всегда мошенничество',
            'Оформить ещё три пробных периода',
            'Спросить чат, какой банк лучше',
            'Поставить напоминание об отмене на день до конца пробного периода',],
          correctIndex: 3,
          explanation: 'Пробный период — решение с дедлайном. Напоминание в календаре спасает 499 ₽.',
        },
        {
          id: 's2',
          prompt: 'Практичный ритуал раз в месяц:',
          options: [
            'Оформить ещё одну подписку «вдруг пригодится»',
            'Выписать списания и пометить «пользуюсь / не открывал»',
            'Спросить у друзей, что у них оформлено',
            'Игнорировать уведомления',],
          correctIndex: 1,
          explanation: 'Список и пометки превращают автопилот в решение.',
        },
        {
          id: 's3',
          prompt: 'Правило «новая вместо старой» помогает…',
          options: [
            'Удержать желания в лимите',
            'Увеличить число сервисов',
            'Получить инвестиционный совет',
            'Оформить рассрочку',],
          correctIndex: 0,
          explanation: 'Обмен, а не наслоение, держит корзину желаний в рамках.',
        },
      ],
    },
    en: {
      id: 'quiz-subs',
      lessonId: 'subscriptions',
      title: 'Subscriptions without autopilot',
      questions: [
        {
          id: 's1',
          prompt:
            'A free 7-day trial ended and a 499 ₽ charge arrived. What should you have done in advance?',
          options: [
            'Nothing, it is always a scam',
            'Start three more free trials',
            'Ask a chat which bank is best',
            'Set a cancel reminder the day before the trial ends',],
          correctIndex: 3,
          explanation: 'A trial is a decision with a deadline. A calendar reminder saves 499 ₽.',
        },
        {
          id: 's2',
          prompt: 'A practical monthly ritual:',
          options: [
            'Add one more subscription “just in case”',
            'List the charges and mark “use it / never opened it”',
            'Ask friends what they subscribed to',
            'Ignore notifications',],
          correctIndex: 1,
          explanation: 'A list with marks turns autopilot into a decision.',
        },
        {
          id: 's3',
          prompt: 'The “new instead of old” rule helps…',
          options: [
            'Keep wants within the limit',
            'Increase the number of services',
            'Get investment advice',
            'Set up an installment plan',],
          correctIndex: 0,
          explanation: 'Replace, do not stack — that keeps the wants bucket in check.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-card',
      lessonId: 'card-safety',
      title: 'Карта и мошенники',
      questions: [
        {
          id: 'c1',
          prompt: 'Код из СМС можно назвать…',
          options: [
            '«Оператору», который сам написал в мессенджер',
            'Никому: это подтверждение вашей операции',
            'Курьеру, если он торопится',
            'Другу, чтобы «проверить лимит»',],
          correctIndex: 1,
          explanation: 'Коды и CVV не являются темой для разговора с незнакомцами.',
        },
        {
          id: 'c2',
          prompt: 'Ссылка «срочно подтвердите карту» в коротком сообщении — это…',
          options: [
            'Обычная практика любого банка',
            'Повод перейти и ввести пароль',
            'Способ получить кэшбэк',
            'Сигнал не вводить данные и проверить канал, которому вы доверяете сами',],
          correctIndex: 3,
          explanation: 'Официальные сценарии не просят пароль в случайной форме.',
        },
        {
          id: 'c3',
          prompt: 'Карта попала на фото в чате. Что делают сразу?',
          options: [
            'Ждут, «может пронесёт»',
            'Пишут в комментариях «не воруйте»',
            'Блокируют и перевыпускают',
            'Публикуют ещё одно фото крупнее',],
          correctIndex: 2,
          explanation: 'Скорость блокировки важнее неловкости.',
        },
      ],
    },
    en: {
      id: 'quiz-card',
      lessonId: 'card-safety',
      title: 'Cards and scammers',
      questions: [
        {
          id: 'c1',
          prompt: 'An SMS code can be shared with…',
          options: [
            'An “operator” who messaged you first',
            'No one: it confirms your own operation',
            'A courier if he is in a hurry',
            'A friend “to check the limit”',],
          correctIndex: 1,
          explanation: 'Codes and CVV are never a conversation topic with strangers.',
        },
        {
          id: 'c2',
          prompt: 'A “confirm your card urgently” link in a short message is…',
          options: [
            'Normal practice for any bank',
            'A reason to open it and enter your password',
            'A way to get cashback',
            'A signal to enter nothing and check the channel you trust yourself',],
          correctIndex: 3,
          explanation: 'Official flows never ask for your password in a random form.',
        },
        {
          id: 'c3',
          prompt: 'Your card appeared in a photo in a chat. What happens immediately?',
          options: [
            'Wait, “maybe it will pass”',
            'Comment “do not steal”',
            'Block and reissue',
            'Post a bigger photo',],
          correctIndex: 2,
          explanation: 'Blocking speed matters more than awkwardness.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-credit',
      lessonId: 'saving-vs-credit',
      title: 'Долг или запас',
      questions: [
        {
          id: 'k1',
          prompt: 'Рассрочка и кредит в учебной логике — это…',
          options: [
            'Бесплатные деньги банка',
            'Способ увеличить подушку',
            'Перенос траты в будущее, часто с платой за время',
            'Замена цели накопления',],
          correctIndex: 2,
          explanation: 'Долг не создаёт доход, он двигает расход вперёд.',
        },
        {
          id: 'k2',
          prompt: 'Этот помощник может…',
          options: [
            'Подобрать конкретный кредит или карту',
            'Объяснить разницу и помочь плану накопления',
            'Посоветовать акцию к покупке',
            'Посмотреть ваши настоящие счета',],
          correctIndex: 1,
          explanation: 'Продуктовые советы и реальные операции здесь запрещены.',
        },
        {
          id: 'k3',
          prompt: 'Хочется покупку, которой нет в запасе. Учебный вопрос:',
          options: [
            '«Через сколько недель я куплю это из цели?»',
            '«Какой банк одобрит быстрее?»',
            '«Какую бумагу продать?»',
            '«Кому переслать CVV?»',],
          correctIndex: 0,
          explanation: 'Срок из запаса возвращает выбор без рекламной срочности.',
        },
      ],
    },
    en: {
      id: 'quiz-credit',
      lessonId: 'saving-vs-credit',
      title: 'Debt or savings',
      questions: [
        {
          id: 'k1',
          prompt: 'In the training logic, installments and credit are…',
          options: [
            'Free bank money',
            'A way to grow the pillow',
            'A purchase moved into the future, usually with a price for time',
            'A replacement for a savings goal',],
          correctIndex: 2,
          explanation: 'Debt does not create income; it pushes an expense forward.',
        },
        {
          id: 'k2',
          prompt: 'This assistant can…',
          options: [
            'Pick a specific loan or card',
            'Explain the difference and help a savings plan',
            'Recommend a stock to buy',
            'Look at your real accounts',],
          correctIndex: 1,
          explanation: 'Product advice and real operations are banned here.',
        },
        {
          id: 'k3',
          prompt: 'You want something the stash does not cover. The training question:',
          options: [
            '“In how many weeks will I buy it from the goal?”',
            '“Which bank approves faster?”',
            '“Which security should I sell?”',
            '“Whom should I forward the CVV to?”',],
          correctIndex: 0,
          explanation: 'A term from savings restores choice without ad urgency.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-kids-money',
      lessonId: 'kids-money-from',
      title: 'Откуда берутся деньги',
      questions: [
        {
          id: 'km1',
          prompt: 'Мама получает зарплату в конце месяца. Откуда эти деньги?',
          options: [
            'Мама работает, и за работу ей платят',
            'Банкомат их раздаёт всем',
            'Деньги всегда лежат в кармане куртки',
            'Их приносит курьер просто так',],
          correctIndex: 0,
          explanation: 'Сначала работа, потом деньги. Зарплата — это плата за дело, которое человек делает каждый день.',
        },
        {
          id: 'km2',
          prompt: 'Почему банкомат не выдаёт деньги, если на карте их мало?',
          options: [
            'Потому что он сломался',
            'Потому что деньги бывают только в кассе магазина',
            'Потому что банкомат выдаёт деньги с карты, а не сам придумывает их',
            'Потому что нужно подождать и деньги появятся сами',],
          correctIndex: 2,
          explanation: 'Банкомат — как копилка наоборот: он только берёт деньги с карты. Нет на карте — нет и в банкомате.',
        },
        {
          id: 'km3',
          prompt: 'Зачем взрослые дают карманные деньги?',
          options: [
            'Чтобы было на что скучать',
            'Чтобы не разговаривать о деньгах',
            'Чтобы банк получал больше',
            'Чтобы ребёнок сам учился решать, что купить, а что отложить',],
          correctIndex: 3,
          explanation: 'Карманные — это тренер по деньгам. На маленьких суммах ты учишься выбору без больших ошибок.',
        },
      ],
    },
    en: {
      id: 'quiz-kids-money',
      lessonId: 'kids-money-from',
      title: 'Where money comes from',
      questions: [
        {
          id: 'km1',
          prompt: 'Mom gets a salary at the end of the month. Where does that money come from?',
          options: [
            'Mom works, and she is paid for the work',
            'The ATM hands it out to everyone',
            'Money is always in a jacket pocket',
            'A courier brings it for free',],
          correctIndex: 0,
          explanation: 'First the work, then the money. A salary is a payment for the job a person does every day.',
        },
        {
          id: 'km2',
          prompt: 'Why does an ATM not give money when the card has almost none?',
          options: [
            'Because it is broken',
            'Because money only exists at a shop checkout',
            'Because the ATM takes money from a card, it does not invent it',
            'Because you just need to wait and money appears by itself',],
          correctIndex: 2,
          explanation: 'The ATM is like a piggy bank in reverse: it only takes money from the card. Nothing on the card — nothing from the ATM.',
        },
        {
          id: 'km3',
          prompt: 'Why do grown-ups give pocket money?',
          options: [
            'So the child gets bored',
            'So nobody has to talk about money',
            'So the bank earns more',
            'So a child learns what to buy and what to save',],
          correctIndex: 3,
          explanation: 'Pocket money is your money coach. With small amounts you practise choosing without big mistakes.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-kids-dream',
      lessonId: 'kids-want-or-dream',
      title: 'Хотелка и мечта',
      questions: [
        {
          id: 'kd1',
          prompt:
            'Ты копишь на велосипед, и у кассы очень хочется жвачку за 25 ₽ и наклейки. Как поступить разумнее?',
          options: [
            'Купить всё сразу: это же недорого',
            'Попросить у родителей ещё денег на хотелки',
            'Не покупать ничего никогда',
            'Вспомнить про велосипед и отложить деньги в копилку',],
          correctIndex: 3,
          explanation: 'Хотелка отрезает от мечты маленький кусочек. Копилка подсчитывает всё, даже мелочи.',
        },
        {
          id: 'kd2',
          prompt: 'Почему жвачку и наклейки называют «минутными»?',
          options: [
            'Радость от них быстрая, а велосипед будет радовать всё лето',
            'Их можно жевать только одну минуту',
            'Они стоят ровно минуту',
            'Их продают только по минутам',],
          correctIndex: 0,
          explanation: 'Быстрая радость заканчивается за минуту, а большая мечта остаётся с тобой надолго.',
        },
        {
          id: 'kd3',
          prompt: 'Что помогает решать прямо у кассы?',
          options: [
            'Закрыть глаза и протянуть руку',
            'Знать цену мечты и посчитать, на сколько отдалится копилка',
            'Спросить у друга, что он берёт',
            'Взять самое яркое на полке',],
          correctIndex: 1,
          explanation: 'Когда знаешь цену мечты и цену хотелки, выбор становится честным.',
        },
      ],
    },
    en: {
      id: 'quiz-kids-dream',
      lessonId: 'kids-want-or-dream',
      title: 'A want and a dream',
      questions: [
        {
          id: 'kd1',
          prompt:
            'You are saving for a bike, and at the checkout you really want 25 ₽ gum and stickers. What is the smarter move?',
          options: [
            'Buy everything at once, it is cheap',
            'Ask parents for extra money for wants',
            'Never buy anything again',
            'Remember the bike and put the money into the jar',],
          correctIndex: 3,
          explanation: 'A want cuts a little slice off the dream. The jar counts everything, even small change.',
        },
        {
          id: 'kd2',
          prompt: 'Why are gum and stickers called “one-minute wants”?',
          options: [
            'The joy is quick, while a bike makes you happy all summer',
            'You can chew them for only one minute',
            'They cost exactly one minute',
            'They are sold by the minute only',],
          correctIndex: 0,
          explanation: 'Quick joy ends in a minute, while a big dream stays with you for a long time.',
        },
        {
          id: 'kd3',
          prompt: 'What helps you make a decision right at the checkout?',
          options: [
            'Close your eyes and reach out',
            'Know the price of the dream and count how much longer saving takes',
            'Ask a friend what he is buying',
            'Take the brightest thing on the shelf',],
          correctIndex: 1,
          explanation: 'When you know the price of the dream and of the want, the choice becomes honest.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-kids-jars',
      lessonId: 'kids-three-jars',
      title: 'Три баночки',
      questions: [
        {
          id: 'kj1',
          prompt: 'Ты получил 300 ₽ карманных. Как разложить их по правилу трёх баночек?',
          options: [
            'Всё в одну копилку',
            '150 ₽ на мечту, 100 ₽ на мелочи, 50 ₽ на подарки',
            'Сначала всё потратить, потом решать',
            'Спрятать под кровать и забыть',],
          correctIndex: 1,
          explanation: 'Во всех баночках что-то есть: мечта растёт, на мелочи хватает, подарки готовы заранее.',
        },
        {
          id: 'kj2',
          prompt: 'Из какой баночки берут деньги на мороженое сейчас?',
          options: [
            'Из «На мелочи сейчас»',
            'Из «На мечту»',
            'Из «На подарки близким»',
            'Из любой, где больше денег',],
          correctIndex: 0,
          explanation: 'Каждая баночка отвечает за своё: мечту не трогаем, подарки не трогаем, а на мелочи — это и есть их дело.',
        },
        {
          id: 'kj3',
          prompt: 'Зачем нужна баночка «На подарки близким»?',
          options: [
            'Чтобы копить на всё сразу',
            'Чтобы не тратить ничего',
            'Чтобы заранее собрать деньги на подарок маме или другу',
            'Чтобы давать деньги в долг',],
          correctIndex: 2,
          explanation: 'Подарок не должен ломать мечту: небольшая сумма в третьей баночке решает это заранее.',
        },
      ],
    },
    en: {
      id: 'quiz-kids-jars',
      lessonId: 'kids-three-jars',
      title: 'Three jars',
      questions: [
        {
          id: 'kj1',
          prompt: 'You got 300 ₽ of pocket money. How do you split it with the three-jar rule?',
          options: [
            'All into one jar',
            '150 ₽ for the dream, 100 ₽ for little things, 50 ₽ for gifts',
            'Spend it all first, decide later',
            'Hide it under the bed and forget',],
          correctIndex: 1,
          explanation: 'Every jar gets something: the dream grows, little things are covered, gifts are ready in advance.',
        },
        {
          id: 'kj2',
          prompt: 'Which jar pays for ice cream right now?',
          options: [
            'The “For little things now” jar',
            'The “For my dream” jar',
            'The “For gifts” jar',
            'Whichever has the most money',],
          correctIndex: 0,
          explanation: 'Each jar has its job: the dream stays untouched, gifts stay untouched, and little things are exactly that jar’s job.',
        },
        {
          id: 'kj3',
          prompt: 'Why does the “For gifts” jar exist?',
          options: [
            'To save for everything at once',
            'To never spend anything',
            'To collect money in advance for a gift to mom or a friend',
            'To lend money to people',],
          correctIndex: 2,
          explanation: 'A gift should not break the dream: a small amount in the third jar solves it in advance.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-kids-shops',
      lessonId: 'kids-shop-tricks',
      title: 'Уловки магазина',
      questions: [
        {
          id: 'ks1',
          prompt: 'Почему сладости в магазине стоят прямо у кассы?',
          options: [
            'Потому что там холодно и они не портятся',
            'Потому что у кассы больше места',
            'Чтобы ты увидел их, пока стоишь, и попросил купить',
            'Потому что так их проще вытирать',],
          correctIndex: 2,
          explanation: 'Пока взрослый платит, ты смотришь на полку. Это придумано магазином, чтобы продать больше.',
        },
        {
          id: 'ks2',
          prompt: 'На коробке нарисован огромный конструктор, а внутри маленькая фигурка. Что сделать перед покупкой?',
          options: [
            'Купить сразу, картинка красивая',
            'Потрясти коробку и угадать',
            'Попросить у продавца ещё одну коробку',
            'Посмотреть, что написано на коробке мелким шрифтом, и спросить цену',],
          correctIndex: 3,
          explanation: 'Красивая упаковка обещает больше, чем лежит внутри. Мелкий шрифт и цена честнее.',
        },
        {
          id: 'ks3',
          prompt: '«Купи две — третья в подарок». Что это обычно значит?',
          options: [
            'Это уловка, чтобы ты купил больше, чем хотел',
            'Ты получишь три вещи бесплатно',
            'Магазин делает всем скидку на всё',
            'Третью вещь не принесут',],
          correctIndex: 0,
          explanation: 'Слово «подарок» уговаривает взять больше. Считай цену того, что тебе нужно на самом деле.',
        },
      ],
    },
    en: {
      id: 'quiz-kids-shops',
      lessonId: 'kids-shop-tricks',
      title: 'Shop tricks',
      questions: [
        {
          id: 'ks1',
          prompt: 'Why are sweets in a shop placed right at the checkout?',
          options: [
            'Because it is cold there and they do not spoil',
            'Because there is more space at the checkout',
            'So you see them while standing there and ask to buy them',
            'Because they are easier to wipe',],
          correctIndex: 2,
          explanation: 'While a grown-up pays, you look at the shelf. The shop planned it to sell more.',
        },
        {
          id: 'ks2',
          prompt: 'The box shows a huge building set, but inside there is a tiny figure. What to do before buying?',
          options: [
            'Buy it right away, the picture is pretty',
            'Shake the box and guess',
            'Ask the seller for another box',
            'Read the small print on the box and ask the price',],
          correctIndex: 3,
          explanation: 'A pretty wrapper promises more than the box holds. Small print and the price are more honest.',
        },
        {
          id: 'ks3',
          prompt: '“Buy two, get the third as a gift”. What does it usually mean?',
          options: [
            'It is a trick to make you buy more than you wanted',
            'You get three things for free',
            'The shop gives everyone a discount on everything',
            'The third thing will not be given',],
          correctIndex: 0,
          explanation: 'The word “gift” talks you into taking more. Count the price of what you really need.',
        },
      ],
    },
  },
  {
    ru: {
      id: 'quiz-kids-fast',
      lessonId: 'kids-save-fast',
      title: 'Копить быстрее',
      questions: [
        {
          id: 'kf1',
          prompt: 'Что такое трекер копилки?',
          options: [
            'Приложение, которое само копит деньги',
            'Лист с лестницей из ступенек, которые закрашиваешь после взноса',
            'Список покупок для магазина',
            'Новая копилка с замком',],
          correctIndex: 1,
          explanation: 'Лестница показывает движение: видно, сколько ступенек уже закрашено и сколько осталось.',
        },
        {
          id: 'kf2',
          prompt: 'Челлендж «неделя без лишних сладостей» — это…',
          options: [
            'Неделю вообще не есть',
            'Покупать сладости каждый день',
            'Выбрать одну привычную мелочь и неделю её не покупать, а деньги отложить',
            'Отказаться от школьной еды',],
          correctIndex: 2,
          explanation: 'Одна такая мелочь, пропущенная за неделю, — и в копилке уже 100–300 ₽.',
        },
        {
          id: 'kf3',
          prompt: 'Как честно договориться с родителями про помощь по дому?',
          options: [
            'Требовать деньги за каждый шаг',
            'Помогать и молча ждать подарка',
            'Брать деньги без спроса',
            'Заранее обсудить, за какие дела платят и сколько',],
          correctIndex: 3,
          explanation: 'Честный договор — сначала обсудили, потом сделали. Так не бывает споров «а сколько я заработал».',
        },
      ],
    },
    en: {
      id: 'quiz-kids-fast',
      lessonId: 'kids-save-fast',
      title: 'Saving faster',
      questions: [
        {
          id: 'kf1',
          prompt: 'What is a piggy bank tracker?',
          options: [
            'An app that saves money by itself',
            'A sheet with a ladder of steps you colour after each top-up',
            'A shopping list',
            'A new jar with a lock',],
          correctIndex: 1,
          explanation: 'The ladder shows movement: you see how many steps are coloured and how many are left.',
        },
        {
          id: 'kf2',
          prompt: 'The “week without extra sweets” challenge is…',
          options: [
            'Not eating anything for a week',
            'Buy sweets every day',
            'Pick one usual little thing, skip it for a week and save the money',
            'Give up school lunches',],
          correctIndex: 2,
          explanation: 'One small purchase skipped each week — and the jar already holds 100–300 ₽.',
        },
        {
          id: 'kf3',
          prompt: 'How do you agree fairly with parents about helping at home?',
          options: [
            'Demand money for every step',
            'Help and silently wait for a gift',
            'Take money without asking',
            'Discuss in advance which chores pay and how much',],
          correctIndex: 3,
          explanation: 'A fair deal: agree first, then work. That way there are no “how much did I earn” arguments.',
        },
      ],
    },
  },
];

export function getQuizText(id: string, locale: Locale) {
  const found = QUIZ_TEXTS.find((quiz) => quiz.ru.id === id);
  return found ? found[locale] : undefined;
}

export function getQuizTextForLesson(lessonId: string, locale: Locale) {
  const found = QUIZ_TEXTS.find((quiz) => quiz.ru.lessonId === lessonId);
  return found ? found[locale] : undefined;
}

export const QUIZZES = QUIZ_TEXTS.map((quiz) => quiz.ru);
export function getQuiz(id: string, locale: Locale = 'ru') {
  return getQuizText(id, locale);
}
export function getQuizForLesson(lessonId: string, locale: Locale = 'ru') {
  return getQuizTextForLesson(lessonId, locale);
}
