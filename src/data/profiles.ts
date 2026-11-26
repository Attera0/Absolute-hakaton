import type { AgeGroup, Category, GoalInput, Operation, Profile, ProfileId } from '@/src/types';

const TODAY = new Date(2026, 10, 26);

function dateAgo(days: number): string {
  const d = new Date(TODAY);
  d.setDate(d.getDate() - days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function op(
  id: string,
  daysAgo: number,
  amount: number,
  category: Category,
  title: string,
  titleEn: string
): Operation {
  return { id, date: dateAgo(daysAgo), amount, category, title, titleEn };
}

const studentOps: Operation[] = [
  op('s-in-1', 25, 8000, 'income', 'Стипендия (учебный сценарий)', 'Scholarship (training scenario)'),
  op('s-in-2', 18, 6500, 'income', 'Подработка в кафе', 'Part-time job at a café'),
  op('s-in-3', 7, 4200, 'income', 'Разовое задание', 'One-off gig'),
  op('s-h-1', 24, -4500, 'housing', 'Доля за комнату', 'Share for a room'),
  op('s-sub-1', 22, -169, 'subscriptions', 'Музыкальный сервис', 'Music service'),
  op('s-sub-2', 21, -399, 'subscriptions', 'Видеосервис', 'Video service'),
  op('s-sub-3', 20, -199, 'subscriptions', 'Облако', 'Cloud storage'),
  op('s-tr-1', 23, -2100, 'transport', 'Проездной', 'Transit pass'),
  op('s-tr-2', 12, -340, 'transport', 'Такси после пары', 'Taxi after class'),
  op('s-tr-3', 5, -290, 'transport', 'Такси вечером', 'Evening taxi'),
  op('s-fd-1', 19, -2100, 'food', 'Продукты на неделю', 'Groceries for the week'),
  op('s-fd-2', 11, -1800, 'food', 'Продукты', 'Groceries'),
  op('s-fd-3', 3, -1950, 'food', 'Продукты', 'Groceries'),
  op('s-cf-1', 16, -420, 'cafe', 'Кофе с собой ×3', 'Takeaway coffee ×3'),
  op('s-cf-2', 14, -650, 'cafe', 'Обед в столовой рядом', 'Lunch at the nearby canteen'),
  op('s-cf-3', 13, -380, 'cafe', 'Перекус', 'Snack'),
  op('s-cf-4', 9, -540, 'cafe', 'Доставка вечером', 'Evening delivery'),
  op('s-cf-5', 8, -290, 'cafe', 'Кофе между парами', 'Coffee between classes'),
  op('s-cf-6', 6, -470, 'cafe', 'Пицца с друзьями', 'Pizza with friends'),
  op('s-cf-7', 4, -310, 'cafe', 'Кофе', 'Coffee'),
  op('s-cf-8', 2, -590, 'cafe', 'Доставка', 'Delivery'),
  op('s-cf-9', 1, -270, 'cafe', 'Кофе с собой', 'Takeaway coffee'),
  op('s-fn-1', 15, -700, 'fun', 'Кино', 'Cinema'),
  op('s-fn-2', 10, -450, 'fun', 'Игра в приложении', 'In-app game'),
  op('s-ed-1', 17, -990, 'education', 'Онлайн-курс', 'Online course'),
  op('s-sh-1', 8, -1290, 'shopping', 'Наушники-замена', 'Replacement headphones'),
  op('s-ot-1', 6, -350, 'other', 'Печать и канцелярия', 'Printing and stationery'),
  op('s-tf-1', 17, -800, 'transfers', 'Перевод другу на подарок', 'Transfer to a friend for a gift'),
  op('s-tf-2', 10, -500, 'transfers', 'Перевод маме', 'Transfer to mom'),
  op('s-tf-3', 3, -1200, 'transfers', 'Возврат доли за билеты', 'Ticket split reimbursement'),
];

const firstSalaryOps: Operation[] = [
  op('f-in-1', 24, 72000, 'income', 'Первый оклад (учебный сценарий)', 'First paycheck (training scenario)'),
  op('f-h-1', 23, -21000, 'housing', 'Аренда комнаты', 'Room rent'),
  op('f-h-2', 22, -2800, 'housing', 'Коммуналка', 'Utilities'),
  op('f-sub-1', 21, -169, 'subscriptions', 'Музыка', 'Music'),
  op('f-sub-2', 21, -499, 'subscriptions', 'Стриминг 4K', '4K streaming'),
  op('f-sub-3', 20, -990, 'subscriptions', 'Фитнес-приложение', 'Fitness app'),
  op('f-sub-4', 19, -449, 'subscriptions', 'Новости и медитация', 'News and meditation'),
  op('f-sub-5', 18, -299, 'subscriptions', 'Облако + почта', 'Cloud + mail'),
  op('f-fd-1', 20, -5400, 'food', 'Продукты', 'Groceries'),
  op('f-fd-2', 12, -4800, 'food', 'Продукты', 'Groceries'),
  op('f-fd-3', 4, -5100, 'food', 'Продукты', 'Groceries'),
  op('f-cf-1', 22, -890, 'cafe', 'Праздничный ужин после зарплаты', 'Celebration dinner after payday'),
  op('f-cf-2', 16, -620, 'cafe', 'Обед с коллегами', 'Lunch with colleagues'),
  op('f-cf-3', 9, -540, 'cafe', 'Доставка', 'Delivery'),
  op('f-sh-1', 22, -3900, 'shopping', 'Маркетплейс: одежда', 'Marketplace: clothes'),
  op('f-sh-2', 21, -3400, 'shopping', 'Гаджеты и аксессуары', 'Gadgets and accessories'),
  op('f-tr-1', 23, -2700, 'transport', 'Проездной', 'Transit pass'),
  op('f-tr-2', 14, -480, 'transport', 'Такси с работы', 'Taxi from work'),
  op('f-tr-3', 7, -520, 'transport', 'Такси вечером', 'Evening taxi'),
  op('f-fn-1', 18, -2000, 'fun', 'Концерт', 'Concert'),
  op('f-ed-1', 10, -1500, 'education', 'Книги по профессии', 'Professional books'),
  op('f-ot-1', 5, -700, 'other', 'Бытовая мелочь', 'Household bits'),
  op('f-tf-1', 17, -3000, 'transfers', 'Перевод родителям', 'Transfer to parents'),
  op('f-tf-2', 11, -1000, 'transfers', 'Перевод другу на день рождения', 'Transfer to a friend for a birthday'),
  op('f-tf-3', 6, -1500, 'transfers', 'Возврат долга', 'Debt repayment to a friend'),
  op('f-fd-4', 1, -2300, 'food', 'Продукты на неделю', 'Groceries for the week'),
  op('f-cf-4', 3, -450, 'cafe', 'Кофе с коллегами', 'Coffee with colleagues'),
  op('f-fn-2', 2, -900, 'fun', 'Кино с друзьями', 'Cinema with friends'),
  op('f-cf-5', 1, -390, 'cafe', 'Кофе перед работой', 'Coffee before work'),
  op('f-tr-4', 2, -350, 'transport', 'Метро и автобус', 'Metro and bus'),
];

const unevenOps: Operation[] = [
  op('u-in-1', 27, 8000, 'income', 'Заказ №1', 'Order #1'),
  op('u-in-2', 19, 24500, 'income', 'Заказ №2', 'Order #2'),
  op('u-in-3', 14, 3200, 'income', 'Мелкий заказ', 'Small order'),
  op('u-in-4', 6, 17800, 'income', 'Заказ №3', 'Order #3'),
  op('u-h-1', 20, -12000, 'housing', 'Аренда (доля)', 'Rent (share)'),
  op('u-fd-1', 25, -3200, 'food', 'Продукты', 'Groceries'),
  op('u-fd-2', 17, -2100, 'food', 'Продукты', 'Groceries'),
  op('u-fd-3', 8, -3600, 'food', 'Продукты после крупного заказа', 'Groceries after a big order'),
  op('u-cf-1', 18, -780, 'cafe', 'Доставка в дедлайн', 'Delivery during a deadline'),
  op('u-cf-2', 13, -640, 'cafe', 'Кофе и обед на выезде', 'Coffee and lunch on the road'),
  op('u-cf-3', 5, -510, 'cafe', 'Доставка', 'Delivery'),
  op('u-tr-1', 24, -890, 'transport', 'Такси к клиенту', 'Taxi to a client'),
  op('u-tr-2', 19, -760, 'transport', 'Такси', 'Taxi'),
  op('u-tr-3', 15, -920, 'transport', 'Такси между адресами', 'Taxi between addresses'),
  op('u-tr-4', 11, -640, 'transport', 'Такси', 'Taxi'),
  op('u-tr-5', 7, -810, 'transport', 'Такси вечером', 'Evening taxi'),
  op('u-tr-6', 3, -540, 'transport', 'Такси', 'Taxi'),
  op('u-sh-1', 18, -4500, 'shopping', 'Инструменты для работы', 'Work tools'),
  op('u-sub-1', 16, -599, 'subscriptions', 'Облако и доски задач', 'Cloud and task boards'),
  op('u-fn-1', 6, -1800, 'fun', 'Выходной после крупной выплаты', 'Day off after a big payout'),
  op('u-ot-1', 9, -1200, 'other', 'Связь и интернет', 'Phone and internet'),
  op('u-tf-1', 22, -1500, 'transfers', 'Перевод родителям', 'Transfer to parents'),
  op('u-tf-2', 12, -800, 'transfers', 'Перевод другу', 'Transfer to a friend'),
  op('u-tf-3', 4, -2000, 'transfers', 'Возврат за подрядчика', 'Refund to a subcontractor'),
  op('u-tr-7', 2, -580, 'transport', 'Такси к заказчику', 'Taxi to a client'),
  op('u-cf-4', 9, -560, 'cafe', 'Кофе в коворкинге', 'Coffee at the coworking'),
  op('u-cf-5', 1, -430, 'cafe', 'Перекус после сдачи', 'Snack after delivery'),
  op('u-fd-4', 2, -2400, 'food', 'Продукты', 'Groceries'),
  op('u-sub-2', 8, -349, 'subscriptions', 'Сервис заметок', 'Notes service'),
  op('u-ot-2', 5, -900, 'other', 'Печать договора', 'Contract printing'),
];

const impulsiveOps: Operation[] = [
  op('i-in-1', 23, 55000, 'income', 'Оклад (учебный сценарий)', 'Salary (training scenario)'),
  op('i-h-1', 22, -16000, 'housing', 'Аренда', 'Rent'),
  op('i-sub-1', 21, -169, 'subscriptions', 'Музыка', 'Music'),
  op('i-sub-2', 21, -399, 'subscriptions', 'Видео', 'Video'),
  op('i-sub-3', 20, -349, 'subscriptions', 'Игровой сервис', 'Gaming service'),
  op('i-fd-1', 18, -4100, 'food', 'Продукты', 'Groceries'),
  op('i-fd-2', 10, -3900, 'food', 'Продукты', 'Groceries'),
  op('i-fd-3', 3, -2800, 'food', 'Продукты', 'Groceries'),
  op('i-cf-1', 22, -720, 'cafe', 'Доставка в день зарплаты', 'Delivery on payday'),
  op('i-cf-2', 16, -450, 'cafe', 'Кофе и десерт', 'Coffee and dessert'),
  op('i-cf-3', 15, -380, 'cafe', 'Кофе', 'Coffee'),
  op('i-cf-4', 14, -610, 'cafe', 'Обед не дома', 'Lunch out'),
  op('i-cf-5', 13, -290, 'cafe', 'Кофе с собой', 'Takeaway coffee'),
  op('i-cf-6', 12, -540, 'cafe', 'Доставка ночью', 'Late-night delivery'),
  op('i-cf-7', 11, -330, 'cafe', 'Кофе', 'Coffee'),
  op('i-cf-8', 9, -670, 'cafe', 'Бранч', 'Brunch'),
  op('i-cf-9', 6, -410, 'cafe', 'Кофе ×2', 'Coffee ×2'),
  op('i-cf-10', 4, -590, 'cafe', 'Доставка', 'Delivery'),
  op('i-cf-11', 2, -360, 'cafe', 'Кофе', 'Coffee'),
  op('i-cf-12', 1, -480, 'cafe', 'Перекус в ТЦ', 'Snack at the mall'),
  op('i-sh-1', 22, -5600, 'shopping', 'Маркетплейс «надо сейчас»', 'Marketplace “need it now”'),
  op('i-sh-2', 14, -2100, 'shopping', 'Мелочи в приложении', 'In-app extras'),
  op('i-sh-3', 8, -3400, 'shopping', 'Одежда без списка', 'Clothes without a list'),
  op('i-sh-4', 2, -1500, 'shopping', 'Импульс в ТЦ', 'Mall impulse buy'),
  op('i-tr-1', 20, -2300, 'transport', 'Проездной', 'Transit pass'),
  op('i-tr-2', 7, -390, 'transport', 'Такси «лень ждать»', '“Too lazy to wait” taxi'),
  op('i-fn-1', 13, -1900, 'fun', 'Квест и снеки', 'Quest room and snacks'),
  op('i-ot-1', 5, -600, 'other', 'Мелочи у кассы', 'Snacks at the checkout'),
  op('i-tf-1', 17, -1000, 'transfers', 'Перевод другу', 'Transfer to a friend'),
  op('i-tf-2', 5, -700, 'transfers', 'Скинулись на подарок', 'Chipped in for a gift'),
];

/* ---------- Детские сценарии 6–13 лет: карманные деньги и копилка ---------- */

const pocketMoneyOps: Operation[] = [
  op('p-in-1', 28, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('p-in-2', 21, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('p-in-3', 14, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('p-in-4', 7, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('p-in-5', 10, 100, 'income', 'Помог с уборкой', 'Helped with cleaning'),
  op('p-cf-1', 27, -80, 'cafe', 'Перекус после школы', 'After-school snack'),
  op('p-cf-2', 25, -45, 'cafe', 'Сок в ларьке', 'Juice at the kiosk'),
  op('p-sh-1', 24, -120, 'shopping', 'Наклейки для дневника', 'Stickers for the diary'),
  op('p-cf-3', 22, -60, 'cafe', 'Булочка', 'Bun'),
  op('p-sh-2', 20, -150, 'shopping', 'Блестящие ручки', 'Glitter pens'),
  op('p-cf-4', 19, -90, 'cafe', 'Мороженое', 'Ice cream'),
  op('p-cf-5', 18, -55, 'cafe', 'Перекус после школы', 'After-school snack'),
  op('p-fn-1', 17, -300, 'fun', 'Мультик в кино с друзьями', 'Cartoon at the cinema with friends'),
  op('p-cf-6', 16, -70, 'cafe', 'Сладости у дома', 'Sweets near home'),
  op('p-fn-2', 15, -250, 'fun', 'Игра на телефоне', 'Phone game'),
  op('p-cf-7', 14, -65, 'cafe', 'Сок', 'Juice'),
  op('p-cf-8', 13, -95, 'cafe', 'Печенье в магазине', 'Cookies at the shop'),
  op('p-sh-3', 12, -200, 'shopping', 'Красивый блокнот', 'A pretty notebook'),
  op('p-cf-9', 11, -85, 'cafe', 'Перекус после школы', 'After-school snack'),
  op('p-sh-4', 10, -180, 'shopping', 'Фигурка из набора', 'A collectible figure'),
  op('p-cf-10', 9, -50, 'cafe', 'Жвачка и сок', 'Gum and juice'),
  op('p-fn-3', 8, -350, 'fun', 'Батуты с другом', 'Trampoline park with a friend'),
  op('p-cf-11', 8, -70, 'cafe', 'Сладости', 'Sweets'),
  op('p-cf-12', 6, -60, 'cafe', 'Булочка', 'Bun'),
  op('p-cf-13', 5, -100, 'cafe', 'Перекус после школы', 'After-school snack'),
  op('p-sh-5', 4, -140, 'shopping', 'Наклейки и стикеры', 'Stickers and decals'),
  op('p-cf-14', 3, -50, 'cafe', 'Сок и печенье', 'Juice and cookies'),
  op('p-tf-1', 2, -120, 'transfers', 'Скинулись на подарок учителю', 'Chipped in for a teacher’s gift'),
  op('p-cf-15', 1, -70, 'cafe', 'Перекус', 'Snack'),
];

const scooterOps: Operation[] = [
  op('j-in-1', 30, 1000, 'income', 'Подарок на день рождения', 'Birthday gift'),
  op('j-in-2', 26, 200, 'income', 'Помог подмести двор', 'Helped sweep the yard'),
  op('j-in-3', 24, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('j-in-4', 23, 150, 'income', 'Полол грядки у бабушки', 'Weeded grandma’s garden'),
  op('j-in-5', 17, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('j-in-6', 16, 250, 'income', 'Помог донести покупки соседке', 'Carried groceries for a neighbour'),
  op('j-in-7', 10, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('j-in-8', 9, 300, 'income', 'Фотографировал на празднике', 'Took photos at a party'),
  op('j-in-9', 3, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('j-sh-1', 22, -250, 'shopping', 'Слаймы и наклейки', 'Slime and stickers'),
  op('j-cf-1', 21, -90, 'cafe', 'Мороженое', 'Ice cream'),
  op('j-fn-1', 18, -400, 'fun', 'Аквапарк с другом', 'Water park with a friend'),
  op('j-sh-2', 15, -350, 'shopping', 'Шнурки и значок', 'Shoelaces and a pin'),
  op('j-cf-2', 14, -75, 'cafe', 'Сок и чипсы', 'Juice and crisps'),
  op('j-sh-3', 11, -300, 'shopping', 'Чехол с рисунком для телефона', 'A patterned phone case'),
  op('j-cf-3', 8, -80, 'cafe', 'Булочка', 'Bun'),
  op('j-sh-4', 6, -450, 'shopping', 'Игровой набор', 'A toy set'),
  op('j-fn-2', 5, -300, 'fun', 'Кино с другом', 'Cinema with a friend'),
  op('j-cf-4', 2, -70, 'cafe', 'Перекус', 'Snack'),
];

const canteenOps: Operation[] = [
  op('c-in-1', 26, 1500, 'income', 'Деньги на школьные обеды', 'School lunch money'),
  op('c-fd-1', 24, -90, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-2', 23, -60, 'cafe', 'Булочка с повидлом', 'Bun with jam'),
  op('c-fd-3', 23, -45, 'cafe', 'Чай и печенье', 'Tea and cookies'),
  op('c-fd-4', 22, -85, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-5', 21, -60, 'cafe', 'Сок и вафли', 'Juice and wafers'),
  op('c-fd-6', 20, -95, 'cafe', 'Обед и компот', 'Lunch and stewed fruit'),
  op('c-fd-7', 20, -70, 'cafe', 'Вторая булочка', 'Second bun'),
  op('c-fd-8', 18, -90, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-9', 17, -55, 'cafe', 'Шоколадка', 'Chocolate bar'),
  op('c-fd-10', 15, -85, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-11', 14, -60, 'cafe', 'Сок', 'Juice'),
  op('c-fd-12', 12, -90, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-13', 11, -50, 'cafe', 'Печенье после уроков', 'Cookies after class'),
  op('c-fd-14', 9, -85, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-15', 8, -65, 'cafe', 'Булочка', 'Bun'),
  op('c-fd-16', 6, -90, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-17', 5, -55, 'cafe', 'Чай и вафли', 'Tea and wafers'),
  op('c-fd-18', 4, -85, 'cafe', 'Обед в буфете', 'Canteen lunch'),
  op('c-fd-19', 3, -60, 'cafe', 'Сок', 'Juice'),
  op('c-sh-1', 2, -120, 'shopping', 'Линейка и ластик', 'Ruler and eraser'),
];

const giftOps: Operation[] = [
  op('g-in-1', 25, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('g-in-2', 18, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('g-in-3', 11, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('g-in-4', 4, 600, 'income', 'Карманные деньги на неделю', 'Weekly pocket money'),
  op('g-in-5', 8, 200, 'income', 'Помог с младшим братом', 'Babysat the little brother'),
  op('g-cf-1', 23, -70, 'cafe', 'Мороженое', 'Ice cream'),
  op('g-in-6', 21, 150, 'income', 'Отложил на подарок: не потратил', 'Set aside for a gift: not spent'),
  op('g-sh-1', 21, -150, 'shopping', 'Цветная бумага и клей', 'Coloured paper and glue'),
  op('g-cf-2', 20, -50, 'cafe', 'Булочка', 'Bun'),
  op('g-cf-3', 17, -95, 'cafe', 'Сладости в магазине', 'Sweets at the shop'),
  op('g-sh-2', 16, -350, 'shopping', 'Кружка для мамы', 'A mug for mom'),
  op('g-cf-4', 14, -65, 'cafe', 'Сок', 'Juice'),
  op('g-fn-1', 13, -200, 'fun', 'Лазертаг с друзьями', 'Laser tag with friends'),
  op('g-sh-3', 10, -260, 'shopping', 'Раскраска для друга', 'Colouring book for a friend'),
  op('g-cf-5', 7, -80, 'cafe', 'Перекус', 'Snack'),
  op('g-sh-4', 5, -130, 'shopping', 'Открытка и наклейки', 'Card and stickers'),
  op('g-cf-6', 3, -55, 'cafe', 'Чай и печенье', 'Tea and cookies'),
  op('g-sh-5', 2, -180, 'shopping', 'Канцелярия', 'Stationery'),
];

export const PROFILES: Profile[] = [
  {
    id: 'student',
    ageGroup: 'teen',
    name: 'Студент',
    nameEn: 'Student',
    age: 19,
    tagline: 'Стипендия и подработки, много мелких трат',
    taglineEn: 'Scholarship and side gigs, lots of small spends',
    story:
      'Вымышленный сценарий: учёба, проездной и привычка «кофе между парами». Подушка почти не копится.',
    storyEn:
      'Fictional scenario: classes, a transit pass and a “coffee between classes” habit. The pillow barely grows.',
    operations: studentOps,
  },
  {
    id: 'firstSalary',
    ageGroup: 'teen',
    name: 'Первый оклад',
    nameEn: 'First paycheck',
    age: 22,
    tagline: 'Зарплата есть, привычка копить ещё нет',
    taglineEn: 'Salary is there, the saving habit is not yet',
    story:
      'Вымышленный сценарий: первый стабильный оклад, аренда и покупки в первые дни после выплаты. Несколько подписок накопились сами.',
    storyEn:
      'Fictional scenario: first steady pay, rent and shopping in the first days after payday. Several subscriptions piled up by themselves.',
    operations: firstSalaryOps,
  },
  {
    id: 'unevenIncome',
    ageGroup: 'teen',
    name: 'Неровный доход',
    nameEn: 'Uneven income',
    age: 24,
    tagline: 'Заказы то крупные, то тишина',
    taglineEn: 'Orders swing from big to silent',
    story:
      'Вымышленный сценарий: фриланс и поездки к клиентам. Доход скачет, такси съедает паузы между заказами.',
    storyEn:
      'Fictional scenario: freelancing and trips to clients. Income jumps, taxis eat up the gaps between orders.',
    operations: unevenOps,
  },
  {
    id: 'impulsive',
    ageGroup: 'teen',
    name: 'Импульсивные траты',
    nameEn: 'Impulse spending',
    age: 21,
    tagline: 'Кафе, доставка и «надо сейчас»',
    taglineEn: 'Cafés, delivery and “need it now”',
    story:
      'Вымышленный сценарий: оклад стабильный, но кафе и маркетплейс срабатывают чаще плана. Удобный профиль для демо ленты.',
    storyEn:
      'Fictional scenario: steady salary, but cafés and marketplaces fire more often than planned. A handy profile for the feed demo.',
    operations: impulsiveOps,
  },
  {
    id: 'pocketMoney',
    ageGroup: 'kids',
    name: 'Карманные на неделю',
    nameEn: 'Weekly pocket money',
    age: 10,
    tagline: '600 ₽ в неделю: наклейки и перекусы',
    taglineEn: '600 ₽ a week: stickers and snacks',
    story:
      'Вымышленный сценарий: 600 ₽ карманных на неделю. Наклейки, перекусы после школы и мороженое тратятся по чуть-чуть, а копилка на настольную игру стоит.',
    storyEn:
      'Fictional scenario: 600 ₽ of pocket money a week. Stickers, after-school snacks and ice cream go little by little, while the jar for a board game waits.',
    operations: pocketMoneyOps,
  },
  {
    id: 'scooterJar',
    ageGroup: 'kids',
    name: 'Копилка на самокат',
    nameEn: 'Scooter jar',
    age: 11,
    tagline: 'Подарки и мелкие поручения идут в копилку',
    taglineEn: 'Gifts and small chores go into the jar',
    story:
      'Вымышленный сценарий: деньги на день рождения и за поручения откладываются на самокат или велосипед, но часть снова уходит на игровые мелочи.',
    storyEn:
      'Fictional scenario: birthday money and small-earning chores go towards a scooter or a bike, but some of it slips back into fun little things.',
    operations: scooterOps,
  },
  {
    id: 'schoolCanteen',
    ageGroup: 'kids',
    name: 'Школьный буфет',
    nameEn: 'School canteen',
    age: 9,
    tagline: '1 500 ₽ в месяц: не потратить всё в понедельник',
    taglineEn: '1,500 ₽ a month: not spilling it all on Monday',
    story:
      'Вымышленный сценарий: 1 500 ₽ на школьные обеды на месяц. Булочки и вафли приятно покупать сразу, а к концу недели денег на обед уже нет.',
    storyEn:
      'Fictional scenario: 1,500 ₽ for school lunches a month. Buns and wafers are easy to buy right away, and by the end of the week there is no money left for lunch.',
    operations: canteenOps,
  },
  {
    id: 'giftForMom',
    ageGroup: 'kids',
    name: 'Подарок для мамы и друга',
    nameEn: 'A gift for mom and a friend',
    age: 8,
    tagline: 'Кладём по 150 ₽ в неделю из карманных',
    taglineEn: 'Setting aside 150 ₽ a week from pocket money',
    story:
      'Вымышленный сценарий: из карманных денег уходит по 150 ₽ в неделю на подарок маме и другу. Открытки и канцелярия сразу съедают то, что удалось отложить.',
    storyEn:
      'Fictional scenario: 150 ₽ a week out of pocket money goes towards a gift for mom and a friend. Cards and stationery eat up what was already set aside.',
    operations: giftOps,
  },
];

/** Первая цель каждого режима — её подставляем при переключении возраста. */
export const START_GOALS: Record<AgeGroup, GoalInput> = {
  kids: { title: 'Новый самокат', targetAmount: 6000, weeks: 14, savedAmount: 0 },
  teen: { title: 'Подушка на спокойный месяц', targetAmount: 100000, weeks: 26, savedAmount: 8000 },
};

export function profilesFor(ageGroup: AgeGroup): Profile[] {
  return PROFILES.filter((profile) => profile.ageGroup === ageGroup);
}

export function defaultProfileFor(ageGroup: AgeGroup): Profile {
  const first = profilesFor(ageGroup)[0];
  if (!first) throw new Error(`No profiles for age group: ${ageGroup}`);
  return first;
}

export function getProfile(id: ProfileId): Profile {
  const found = PROFILES.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Unknown profile: ${id}`);
  }
  return found;
}
