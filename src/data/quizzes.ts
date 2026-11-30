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
            'Зарплата 45 000 ₽, правило — 10% в запас в день дохода. Сколько нужно отложить?',
          options: ['4 500 ₽', '450 ₽', '10 000 ₽', '45 000 ₽'],
          correctIndex: 0,
          explanation: '45 000 × 10% = 4 500 ₽. Это уходит в запас первым действием, ещё до планов на выходные.',
        },
        {
          id: 'c2',
          prompt:
            'При зарплате 45 000 ₽ и взносе 10% через сколько месяцев в запасе будет 18 000 ₽?',
          options: ['10 месяцев', '4 месяца', '1 месяц', '18 месяцев'],
          correctIndex: 1,
          explanation: '4 500 ₽ × 4 месяца = 18 000 ₽. Четвёртый месяц — почти месяц обычных трат этого сценария.',
        },
        {
          id: 'c3',
          prompt:
            'К среде от зарплаты осталось 6 000 ₽ на 14 дней. Сколько это в день на всё?',
          options: ['≈ 1 000 ₽', '≈ 430 ₽', '≈ 200 ₽', '≈ 3 000 ₽'],
          correctIndex: 1,
          explanation: '6 000 ÷ 14 ≈ 430 ₽ в день на еду, транспорт и всё остальное. Цифра в день — лучший план на две недели.',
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
          prompt: 'Salary is 45,000 ₽ and the rule is 10% into savings on payday. How much do you set aside?',
          options: ['4,500 ₽', '450 ₽', '10,000 ₽', '45,000 ₽'],
          correctIndex: 0,
          explanation: '45,000 × 10% = 4,500 ₽. It goes into savings first, before any weekend plans.',
        },
        {
          id: 'c2',
          prompt: 'With a 45,000 ₽ salary and a 10% top-up, in how many months will savings reach 18,000 ₽?',
          options: ['10 months', '4 months', '1 month', '18 months'],
          correctIndex: 1,
          explanation: '4,500 ₽ × 4 months = 18,000 ₽. The fourth month is almost a full month of ordinary spending here.',
        },
        {
          id: 'c3',
          prompt: 'By Wednesday 6,000 ₽ is left for 14 days. How much is that per day for everything?',
          options: ['≈ 1,000 ₽', '≈ 430 ₽', '≈ 200 ₽', '≈ 3,000 ₽'],
          correctIndex: 1,
          explanation: '6,000 ÷ 14 ≈ 430 ₽ a day for food, transport and everything else. A daily figure is the best two-week plan.',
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
          prompt: 'Кофе 300 ₽ каждый рабочий день, 22 дня в месяц. Сколько это за месяц?',
          options: ['6 600 ₽', '3 000 ₽', '660 ₽', '22 000 ₽'],
          correctIndex: 0,
          explanation: '300 × 22 = 6 600 ₽ в месяц. Одна «мелочь» — это больше, чем проездной на месяц.',
        },
        {
          id: 'r2',
          prompt: 'За неделю мелочи на 1 900 ₽. Сколько это примерно в месяц (×4 недели)?',
          options: ['≈ 7 600 ₽', '≈ 1 900 ₽', '≈ 4 000 ₽', '≈ 19 000 ₽'],
          correctIndex: 0,
          explanation: '1 900 × 4 = 7 600 ₽. Недельная цифра, умноженная на четыре, честно показывает масштаб.',
        },
        {
          id: 'r3',
          prompt:
            'Ты включил «налог на импульс»: за неделю импульсов на 1 200 ₽. Сколько всего уйдёт — на покупки и в запас?',
          options: ['1 200 ₽', '2 400 ₽', '2 200 ₽', '600 ₽'],
          correctIndex: 1,
          explanation: '1 200 ₽ на покупки + 1 200 ₽ в запас = 2 400 ₽. Привычка либо сожмётся, либо начнёт финансироваться честно.',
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
          prompt: 'A 300 ₽ coffee every work day, 22 days a month. How much is that a month?',
          options: ['6,600 ₽', '3,000 ₽', '660 ₽', '22,000 ₽'],
          correctIndex: 0,
          explanation: '300 × 22 = 6,600 ₽ a month. One “little thing” is more than a monthly transit pass.',
        },
        {
          id: 'r2',
          prompt: 'Small purchases total 1,900 ₽ a week. What is that roughly a month (×4 weeks)?',
          options: ['≈ 7,600 ₽', '≈ 1,900 ₽', '≈ 4,000 ₽', '≈ 19,000 ₽'],
          correctIndex: 0,
          explanation: '1,900 × 4 = 7,600 ₽. A weekly figure times four honestly shows the scale.',
        },
        {
          id: 'r3',
          prompt:
            'You switched on the “impulse tax”: impulses cost 1,200 ₽ this week. How much leaves in total — for purchases and savings?',
          options: ['1,200 ₽', '2,400 ₽', '2,200 ₽', '600 ₽'],
          correctIndex: 1,
          explanation: '1,200 ₽ for purchases + 1,200 ₽ into savings = 2,400 ₽. The habit either shrinks or starts funding itself honestly.',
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
          prompt: 'Лимит = Транспорт + Жильё + Еда + 10% запаса. Транспорт 1 500 ₽, жильё 3 000 ₽, еда 900 ₽. Каков лимит?',
          options: ['5 940 ₽', '5 400 ₽', '6 500 ₽', '4 500 ₽'],
          correctIndex: 0,
          explanation: '1 500 + 3 000 + 900 = 5 400, плюс 10% (540) = 5 940 ₽. Это верхняя граница на человека.',
        },
        {
          id: 'v2',
          prompt: 'Бронь обещает 5 000 ₽, на месте вышло 7 800 ₽. На сколько тебя превысили?',
          options: ['На 2 800 ₽', 'На 5 800 ₽', 'На 1 300 ₽', 'На 780 ₽'],
          correctIndex: 0,
          explanation: '7 800 − 5 000 = 2 800 ₽ сверх плана. Именно такие суммы прячутся в «потом скинемся».',
        },
        {
          id: 'v3',
          prompt: 'В корзине товаров на 2 100 ₽, до бесплатной доставки не хватает 250 ₽, доставка стоит 199 ₽. Что разумно?',
          options: [
            'Не добивать корзину: доплата 250 ₽ дороже доставки',
            'Добавить товар на 250 ₽ ради «бесплатной» доставки',
            'Добавить два товара по 250 ₽',
            'Оформить ещё один заказ',],
          correctIndex: 0,
          explanation: 'Доплата 250 ₽ против доставки 199 ₽ — минус 51 ₽ и лишний товар. Экономия мнимая.',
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
          prompt: 'Limit = Transport + Lodging + Food + 10% buffer. Transport 1,500 ₽, lodging 3,000 ₽, food 900 ₽. What is the limit?',
          options: ['5,940 ₽', '5,400 ₽', '6,500 ₽', '4,500 ₽'],
          correctIndex: 0,
          explanation: '1,500 + 3,000 + 900 = 5,400, plus 10% (540) = 5,940 ₽. That is the ceiling per person.',
        },
        {
          id: 'v2',
          prompt: 'The booking promised 5,000 ₽, but on site it came to 7,800 ₽. By how much were you pushed over?',
          options: ['By 2,800 ₽', 'By 5,800 ₽', 'By 1,300 ₽', 'By 780 ₽'],
          correctIndex: 0,
          explanation: '7,800 − 5,000 = 2,800 ₽ over plan. Such sums hide inside “we will settle up later”.',
        },
        {
          id: 'v3',
          prompt: 'Your cart holds 2,100 ₽; free delivery is 250 ₽ away and delivery costs 199 ₽. What is sensible?',
          options: [
            'Do not pad the cart: a 250 ₽ extra costs more than delivery',
            'Add a 250 ₽ item for the “free” delivery',
            'Add two 250 ₽ items',
            'Place another order',],
          correctIndex: 0,
          explanation: 'A 250 ₽ top-up against 199 ₽ delivery is minus 51 ₽ plus an extra item. The saving is fake.',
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
          prompt: 'Кроссовки «минус 70%» за 2 670 ₽. Твоя ставка подработки 250 ₽/час. Сколько часов работы они стоят?',
          options: ['≈ 11 часов', '≈ 3 часа', '≈ 27 часов', '≈ 70 часов'],
          correctIndex: 0,
          explanation: '2 670 ÷ 250 ≈ 11 часов. Почти две полные смены — вот честная цена «скидки».',
        },
        {
          id: 'm2',
          prompt: 'Неделю назад кроссовки стоили 3 200 ₽, сейчас «по акции» 2 670 ₽. Какая реальная выгода?',
          options: ['530 ₽', '6 230 ₽', '70%', '2 670 ₽'],
          correctIndex: 0,
          explanation: '3 200 − 2 670 = 530 ₽. «Минус 70%» считает от нарисованной цены 8 900 ₽, а не от реальной.',
        },
        {
          id: 'm3',
          prompt: 'Ты нажал «в корзину» на вещь за 4 000 ₽. Что делает правило 24 часов?',
          options: [
            'Вернись к решению завтра — покупка подождёт',
            'Плати сразу, пока не исчезла',
            'Купи две, чтобы сэкономить',
            'Возьми рассрочку на сутки',],
          correctIndex: 0,
          explanation: 'Сутки отделяют настоящую потребность от импульса: нужная вещь переживёт день, хотелка — нет.',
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
          prompt: 'Sneakers are “70% off” at 2,670 ₽. Your side-gig rate is 250 ₽/hour. How many work hours do they cost?',
          options: ['≈ 11 hours', '≈ 3 hours', '≈ 27 hours', '≈ 70 hours'],
          correctIndex: 0,
          explanation: '2,670 ÷ 250 ≈ 11 hours. Almost two full shifts — that is the honest price of the “discount”.',
        },
        {
          id: 'm2',
          prompt: 'A week ago the sneakers cost 3,200 ₽, now “on sale” for 2,670 ₽. What is the real benefit?',
          options: ['530 ₽', '6,230 ₽', '70%', '2,670 ₽'],
          correctIndex: 0,
          explanation: '3,200 − 2,670 = 530 ₽. “Minus 70%” counts from the painted 8,900 ₽ price, not the real one.',
        },
        {
          id: 'm3',
          prompt: 'You tapped “add to cart” on a 4,000 ₽ item. What does the 24-hour rule say?',
          options: [
            'Come back tomorrow — the purchase will wait',
            'Pay now before it disappears',
            'Buy two to save more',
            'Take a one-day installment plan',],
          correctIndex: 0,
          explanation: 'A day separates a real need from an impulse: a needed thing survives the wait, a want does not.',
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
          prompt: 'Стипендия 8 000 ₽, рамка 50/30/20. Сколько должна получить корзина «Запас»?',
          options: ['1 600 ₽', '400 ₽', '2 400 ₽', '4 000 ₽'],
          correctIndex: 0,
          explanation: '8 000 × 0,20 = 1 600 ₽. Нужды — 4 000 ₽, желания — 2 400 ₽, запас — 1 600 ₽.',
        },
        {
          id: 'b2',
          prompt: 'Доход 20 000 ₽, но нужды съедают 14 000 ₽ (70%). Что делает гибкая версия рамки?',
          options: [
            'Ужать запас до 10%, желания до 20%, остальное — нужды',
            'Обнулить запас совсем',
            'Отказаться от еды и транспорта',
            'Взять кредит на недостающие нужды',],
          correctIndex: 0,
          explanation: 'Рамка гнётся, но не ломается: запас не зануляем, иначе навык копить теряется быстрее, чем возвращается.',
        },
        {
          id: 'b3',
          prompt: 'Желания в этой рамке — 2 400 ₽ в месяц. Каков недельный лимит на одну категорию желаний (×7 ÷ 30)?',
          options: ['≈ 560 ₽', '≈ 240 ₽', '≈ 800 ₽', '≈ 2 400 ₽'],
          correctIndex: 0,
          explanation: '2 400 × 7 ÷ 30 = 560 ₽ в неделю на кафе, игры и мелочи. Лимит работает лучше запрета.',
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
          prompt: 'A scholarship of 8,000 ₽, a 50/30/20 frame. How much goes into the “Savings” bucket?',
          options: ['1,600 ₽', '400 ₽', '2,400 ₽', '4,000 ₽'],
          correctIndex: 0,
          explanation: '8,000 × 0.20 = 1,600 ₽. Needs — 4,000 ₽, wants — 2,400 ₽, savings — 1,600 ₽.',
        },
        {
          id: 'b2',
          prompt: 'Income is 20,000 ₽ but needs eat 14,000 ₽ (70%). What does the flexible frame do?',
          options: [
            'Trim savings to 10%, wants to 20%, the rest is needs',
            'Zero out savings completely',
            'Give up food and transport',
            'Take a loan to cover the needs',],
          correctIndex: 0,
          explanation: 'The frame bends but does not break: savings never hit zero, or the saving habit is lost faster than it returns.',
        },
        {
          id: 'b3',
          prompt: 'Wants in this frame are 2,400 ₽ a month. What is the weekly limit for one wants category (×7 ÷ 30)?',
          options: ['≈ 560 ₽', '≈ 240 ₽', '≈ 800 ₽', '≈ 2,400 ₽'],
          correctIndex: 0,
          explanation: '2,400 × 7 ÷ 30 = 560 ₽ a week for cafés, games and small things. A limit beats a ban.',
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
          prompt: 'Обычные расходы — 30 000 ₽ в месяц. Сколько составляет первая ступень подушки?',
          options: ['30 000 ₽', '180 000 ₽', '5 000 ₽', '100 000 ₽'],
          correctIndex: 0,
          explanation: 'Подушка = Расходы за месяц = 30 000 ₽. Достижимая ступень, а не пугающие «полгода».',
        },
        {
          id: 'p2',
          prompt: 'Подушка 30 000 ₽, взнос 1 000 ₽ в неделю. За сколько недель соберётся первая ступень?',
          options: ['30 недель', '10 недель', '60 недель', '3 недели'],
          correctIndex: 0,
          explanation: '30 000 ÷ 1 000 = 30 недель (≈ 7 месяцев). При 2 000 ₽ в неделю срок ровно вдвое короче — 15 недель.',
        },
        {
          id: 'p3',
          prompt: 'Взнос вырос с 500 ₽ до 1 000 ₽ в неделю. Что произойдёт со сроком сбора подушки 26 000 ₽?',
          options: [
            'Сократится вдвое — с 52 до 26 недель',
            'Не изменится',
            'Вырастет вдвое',
            'Станет больше, чем доход',],
          correctIndex: 0,
          explanation: 'Срок = Подушка ÷ Взнос. Удвоил взнос — вдвое сократил срок: подушка отвечает на скорость.',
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
          prompt: 'Regular expenses are 30,000 ₽ a month. How big is the first pillow step?',
          options: ['30,000 ₽', '180,000 ₽', '5,000 ₽', '100,000 ₽'],
          correctIndex: 0,
          explanation: 'Pillow = One month of expenses = 30,000 ₽. An achievable step, not scary “half a year”.',
        },
        {
          id: 'p2',
          prompt: 'The pillow is 30,000 ₽, the top-up is 1,000 ₽ a week. How many weeks to the first step?',
          options: ['30 weeks', '10 weeks', '60 weeks', '3 weeks'],
          correctIndex: 0,
          explanation: '30,000 ÷ 1,000 = 30 weeks (≈ 7 months). At 2,000 ₽ a week the term halves — 15 weeks.',
        },
        {
          id: 'p3',
          prompt: 'The top-up grows from 500 ₽ to 1,000 ₽ a week. What happens to the term for a 26,000 ₽ pillow?',
          options: [
            'It halves — from 52 to 26 weeks',
            'It stays the same',
            'It doubles',
            'It becomes larger than the income',],
          correctIndex: 0,
          explanation: 'Term = Pillow ÷ Top-up. Double the top-up, halve the term: the pillow responds to speed.',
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
          prompt: 'Пять подписок по 199 ₽ в месяц. Сколько они стоят за год?',
          options: ['11 940 ₽', '995 ₽', '4 975 ₽', '199 ₽'],
          correctIndex: 0,
          explanation: '199 × 5 = 995 ₽ в месяц, × 12 = 11 940 ₽ в год. Каждый сервис — мелочь, сумма — заметная.',
        },
        {
          id: 's2',
          prompt: 'Пробный период 7 дней заканчивается в пятницу. Когда ставить напоминание об отмене?',
          options: [
            'В четверг — за день до списания',
            'В любой день, как получится',
            'После первого списания',
            'Напоминания не нужны',],
          correctIndex: 0,
          explanation: 'Отмена занимает две минуты, забытое автосписание — это уже покупка на 499 ₽.',
        },
        {
          id: 's3',
          prompt: 'У тебя есть музыкальный сервис за 199 ₽, хочется второй за 249 ₽. Что говорит правило замены?',
          options: [
            'Сначала отмени первый, потом оформляй второй',
            'Оформи оба, денег хватит',
            'Оформи второй и забудь про первый',
            'Возьми годовую подписку на оба',],
          correctIndex: 0,
          explanation: 'Новая подписка только вместо старой: иначе 448 ₽ в месяц за одно и то же желание.',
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
          prompt: 'Five subscriptions at 199 ₽ a month. What do they cost a year?',
          options: ['11,940 ₽', '995 ₽', '4,975 ₽', '199 ₽'],
          correctIndex: 0,
          explanation: '199 × 5 = 995 ₽ a month, × 12 = 11,940 ₽ a year. Each service is a trifle, the sum is not.',
        },
        {
          id: 's2',
          prompt: 'A 7-day trial ends on Friday. When do you set the cancellation reminder?',
          options: [
            'Thursday — the day before the charge',
            'Any day, whatever works',
            'After the first charge',
            'No reminders needed',],
          correctIndex: 0,
          explanation: 'Cancelling takes two minutes; a forgotten auto-charge is already a 499 ₽ purchase.',
        },
        {
          id: 's3',
          prompt: 'You have a music service for 199 ₽ and want a second one for 249 ₽. What does the replacement rule say?',
          options: [
            'Cancel the first, then sign up for the second',
            'Sign up for both, money is enough',
            'Sign up for the second and forget the first',
            'Take yearly plans for both',],
          correctIndex: 0,
          explanation: 'A new subscription only replaces the old one: otherwise 448 ₽ a month for the same want.',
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
          prompt: 'Для покупок в незнакомом магазине у тебя запас 5 000 ₽. Какую виртуальную карту оформить?',
          options: ['На 5 000 ₽ — весь запас', 'На 2 000 ₽ — цена покупки', 'На 30 000 ₽ — на всякий', 'Без лимита'],
          correctIndex: 1,
          explanation: 'Лимит карты ≤ запас, который можно потерять. Виртуальная карта на цену покупки закрывает риски.',
        },
        {
          id: 'c2',
          prompt: '«Поддержка» звонит и просит код из СМС «для отмены списания». Признак обмана?',
          options: [
            'Просит код — настоящий банк никогда его не спрашивает',
            'Голос звучит профессионально',
            'Звонок пришёл днём',
            'Номер похож на банковский',],
          correctIndex: 0,
          explanation: 'Просьба назвать код — уже обман, независимо от легенды. Код из СМС не сообщают никому.',
        },
        {
          id: 'c3',
          prompt: 'Карта светилась на фото в чате. Сколько времени есть на блокировку?',
          options: [
            'Немедленно — скорость важнее стыда',
            'До конца недели',
            'После следующей зарплаты',
            'Блокировка не нужна',],
          correctIndex: 0,
          explanation: 'Данные карты в чужих руках — это счёт на минуты. Блокируй и перевыпускай сразу.',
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
          prompt: 'For a purchase in an unfamiliar shop your reserve is 5,000 ₽. Which virtual card do you create?',
          options: ['5,000 ₽ — the whole reserve', '2,000 ₽ — the purchase price', '30,000 ₽ — just in case', 'No limit'],
          correctIndex: 1,
          explanation: 'Card limit ≤ the reserve you can afford to lose. A virtual card sized to the purchase closes the risks.',
        },
        {
          id: 'c2',
          prompt: '“Support” calls and asks for an SMS code “to cancel a charge”. The sign of a scam?',
          options: [
            'They ask for a code — a real bank never does',
            'The voice sounds professional',
            'The call came in daytime',
            'The number looks like a bank one',],
          correctIndex: 0,
          explanation: 'Being asked for the code is already a scam, whatever the story. An SMS code is shared with no one.',
        },
        {
          id: 'c3',
          prompt: 'Your card appeared in a photo in a chat. How much time do you have to block it?',
          options: [
            'Immediately — speed beats embarrassment',
            'Until the end of the week',
            'After the next payday',
            'Blocking is not needed',],
          correctIndex: 0,
          explanation: 'Card details in other hands count in minutes. Block and reissue right away.',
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
          prompt: 'Телефон за 24 000 ₽, в копилке 0 ₽, взнос 1 500 ₽ в неделю. Сколько недель копить без долга?',
          options: ['16 недель', '6 недель', '30 недель', '1 неделю'],
          correctIndex: 0,
          explanation: '(24 000 − 0) ÷ 1 500 = 16 недель. Это спокойный срок вместо долга с платой за время.',
        },
        {
          id: 'k2',
          prompt: 'Уже накоплено 6 000 ₽ из 24 000 ₽, взнос 3 000 ₽ в неделю. Сколько недель осталось?',
          options: ['6 недель', '16 недель', '8 недель', '24 недели'],
          correctIndex: 0,
          explanation: '(24 000 − 6 000) ÷ 3 000 = 6 недель. Чем больше взнос и накопленное, тем короче срок.',
        },
        {
          id: 'k3',
          prompt: 'Срок накопления получился 9 недель, вещь не срочная. Что говорит правило двух недель?',
          options: [
            'Не брать в долг — ставим покупку в план',
            'Взять рассрочку быстрее',
            'Продать что-то из целей',
            'Попросить у друзей в долг',],
          correctIndex: 0,
          explanation: 'Если срок больше двух недель, а вещь не срочная — копим по плану. Долг — только для настоящей необходимости.',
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
          prompt: 'A 24,000 ₽ phone, 0 ₽ saved, top-up 1,500 ₽ a week. How many weeks to save without debt?',
          options: ['16 weeks', '6 weeks', '30 weeks', '1 week'],
          correctIndex: 0,
          explanation: '(24,000 − 0) ÷ 1,500 = 16 weeks. A calm term instead of debt with a price for time.',
        },
        {
          id: 'k2',
          prompt: 'You have saved 6,000 ₽ of 24,000 ₽, top-up 3,000 ₽ a week. How many weeks are left?',
          options: ['6 weeks', '16 weeks', '8 weeks', '24 weeks'],
          correctIndex: 0,
          explanation: '(24,000 − 6,000) ÷ 3,000 = 6 weeks. The bigger the top-up and the savings, the shorter the term.',
        },
        {
          id: 'k3',
          prompt: 'The saving term came out at 9 weeks, and the thing is not urgent. What does the two-week rule say?',
          options: [
            'No debt — put the purchase on the plan',
            'Take an installment plan faster',
            'Sell one of the goals',
            'Borrow from friends',],
          correctIndex: 0,
          explanation: 'If the term is over two weeks and the thing is not urgent — save by plan. Debt is only for genuine need.',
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
          prompt: 'Зарплата приходит 1-го числа. Что было раньше — работа или деньги?',
          options: [
            'Сначала работа, потом деньги',
            'Сначала деньги, потом работа',
            'Ни то, ни другое',
            'Работа и деньги приходят одновременно',],
          correctIndex: 0,
          explanation: 'Зарплата — это плата за работу, которую человек уже сделал. Порядок всегда один: дело, потом деньги.',
        },
        {
          id: 'km2',
          prompt: 'В копилке было 500 ₽, ты положил ещё 200 ₽. Сколько в копилке?',
          options: ['700 ₽', '300 ₽', '500 ₽', '1 000 ₽'],
          correctIndex: 0,
          explanation: '500 + 200 = 700 ₽. Копилка складывает всё, что в неё попадает, — как и карта.',
        },
        {
          id: 'km3',
          prompt: 'Банкомат пишет «недостаточно средств». Почему?',
          options: [
            'На карте не хватает денег — как в пустой копилке',
            'Банкомат сломался',
            'Забыли пароль',
            'Банкомат устал за день',],
          correctIndex: 0,
          explanation: 'Банкомат берёт деньги с карты, а не придумывает сам. Нет денег на карте — нет и в банкомате.',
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
          prompt: 'The salary arrives on the 1st of the month. What came first — work or money?',
          options: [
            'Work first, money after',
            'Money first, work after',
            'Neither',
            'Work and money arrive together',],
          correctIndex: 0,
          explanation: 'A salary is payment for work already done. The order is always the same: the job, then the money.',
        },
        {
          id: 'km2',
          prompt: 'The jar had 500 ₽, you added 200 ₽. How much is in the jar?',
          options: ['700 ₽', '300 ₽', '500 ₽', '1,000 ₽'],
          correctIndex: 0,
          explanation: '500 + 200 = 700 ₽. The jar adds up everything that goes in — just like a card.',
        },
        {
          id: 'km3',
          prompt: 'The ATM says “not enough funds”. Why?',
          options: [
            'The card is short of money — like an empty piggy bank',
            'The ATM is broken',
            'The password is forgotten',
            'The ATM is tired after the day',],
          correctIndex: 0,
          explanation: 'The ATM takes money from a card, it does not invent it. No money on the card — none from the ATM.',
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
          prompt: 'В копилке 1 200 ₽, велосипед стоит 6 000 ₽. Сколько ещё накопить?',
          options: ['4 800 ₽', '6 000 ₽', '1 200 ₽', '7 200 ₽'],
          correctIndex: 0,
          explanation: '6 000 − 1 200 = 4 800 ₽. Копилка уже прошла четверть пути!',
        },
        {
          id: 'kd2',
          prompt: 'Ты кладёшь 300 ₽ в неделю. Через сколько недель накопишь остальные 4 800 ₽?',
          options: ['16 недель', '48 недель', '10 недель', '4 недели'],
          correctIndex: 0,
          explanation: '4 800 ÷ 300 = 16 недель. А если класть 400 ₽ — уже через 12 недель.',
        },
        {
          id: 'kd3',
          prompt: 'Наклейки стоят 300 ₽. Сколько недель копилки они «съедят» при взносе 300 ₽ в неделю?',
          options: ['Одну неделю', 'Три недели', 'Полминуты', 'Ни одной'],
          correctIndex: 0,
          explanation: '300 ₽ наклеек = целая неделя взноса. Решать честнее, когда знаешь цену в неделях копилки.',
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
          prompt: 'The jar has 1,200 ₽, the bike costs 6,000 ₽. How much is left to save?',
          options: ['4,800 ₽', '6,000 ₽', '1,200 ₽', '7,200 ₽'],
          correctIndex: 0,
          explanation: '6,000 − 1,200 = 4,800 ₽. The jar is already a quarter of the way there!',
        },
        {
          id: 'kd2',
          prompt: 'You put in 300 ₽ a week. In how many weeks will you save the remaining 4,800 ₽?',
          options: ['16 weeks', '48 weeks', '10 weeks', '4 weeks'],
          correctIndex: 0,
          explanation: '4,800 ÷ 300 = 16 weeks. And if you put in 400 ₽ — just 12 weeks.',
        },
        {
          id: 'kd3',
          prompt: 'Stickers cost 300 ₽. How many weeks of saving would they “eat” at a 300 ₽ weekly top-up?',
          options: ['One week', 'Three weeks', 'Half a minute', 'None'],
          correctIndex: 0,
          explanation: '300 ₽ of stickers = a whole week of top-ups. It is easier to decide honestly when you know the price in jar weeks.',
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
