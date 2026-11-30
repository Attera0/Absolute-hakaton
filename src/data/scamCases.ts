import type { Localized } from '@/src/types';

/**
 * Один кейс тренажёра «Анти-мошенник»: короткая история + варианты ответа
 * в одно нажатие. `verdict` объясняет, почему вариант безопасен или опасен.
 */
export type ScamCase = {
  id: string;
  tag: Localized;
  prompt: Localized;
  question: Localized;
  options: { id: string; text: Localized; safe: boolean; verdict: Localized }[];
};

/** Что важно запомнить после тренажёра. */
export type ScamRule = { id: string; title: Localized; text: Localized };

/**
 * Кейсы общие для подростков и взрослых: мошенничество не выбирает возраст,
 * а разные истории закрывают главные схемы — от «дешёвых билетов» до кода
 * из СМС. Порядок стабилен, id не меняем.
 */
export const SCAM_CASES: ScamCase[] = [
  {
    id: 'sms-code',
    tag: { ru: 'Код из СМС', en: 'SMS code' },
    prompt: {
      ru: 'Пишет «служба поддержки» банка: «Подозрительный вход в приложение, чтобы остановить его, продиктуйте код из СМС». Ник при этом выглядит как банковский.',
      en: 'A “bank support” account messages you: “Suspicious login to the app — to stop it, dictate the code from your SMS.” The handle looks like the bank’s.',
    },
    question: { ru: 'Что делаешь?', en: 'What do you do?' },
    options: [
      {
        id: 'a',
        text: { ru: 'Диктую код, чтобы быстрее всё остановить', en: 'Dictate the code to stop it faster' },
        safe: false,
        verdict: {
          ru: 'Код из СМС — это ключ от денег. Сотрудник поддержки никогда его не спрашивает: так действуют только мошенники. После диктовки перевод уйдёт уже им.',
          en: 'An SMS code is the key to your money. Support staff never ask for it — only fraudsters do. Once dictated, the transfer goes to them.',
        },
      },
      {
        id: 'b',
        text: { ru: 'Кладу трубку и звоню в банк по номеру с карты', en: 'Hang up and call the bank on the number from the card' },
        safe: true,
        verdict: {
          ru: 'Правильно. Номер берём только с обратной стороны карты или из приложения, а не из чата. Если блокировки не было — там это подтвердят.',
          en: 'Right. Take the number from the back of the card or the app, never from a chat. If there was no block, they will confirm it.',
        },
      },
      {
        id: 'c',
        text: { ru: 'Пишу в ответ «докажите, что вы банк»', en: 'Reply “prove you are the bank”' },
        safe: false,
        verdict: {
          ru: 'Переписка ничего не докажет: мошенник пришлёт скриншот-подделку и продолжит давить на страх. Разговор лучше закончить и перезвонить самому.',
          en: 'A chat proves nothing: the fraudster will send a fake screenshot and keep pushing on fear. End it and call the bank yourself.',
        },
      },
    ],
  },
  {
    id: 'giveaway',
    tag: { ru: 'Розыгрыш в мессенджере', en: 'Chat giveaway' },
    prompt: {
      ru: 'В чате класса пишут: «Розыгрыш 10 подарочных карт по 5 000 ₽. Чтобы участвовать, оплати доставку 199 ₽ по ссылке». Администратор чужой, согласие на участие никто не давал.',
      en: 'A chat posts: “Giveaway of ten 5,000 ₽ gift cards. To join, pay the 199 ₽ shipping via the link.” The admin account is unfamiliar and you never signed up.',
    },
    question: { ru: 'Как реагируешь?', en: 'How do you react?' },
    options: [
      {
        id: 'a',
        text: { ru: 'Плачу 199 ₽ — сумма маленькая', en: 'Pay the 199 ₽ — it is a small amount' },
        safe: false,
        verdict: {
          ru: 'Именно на это и расчёт: «оплати доставку» привязывает карту, и дальше списывают уже крупные суммы. Настоящий розыгрыш ничего не просит заплатить.',
          en: 'That is the trick: “pay shipping” links your card, and bigger charges follow. A real giveaway never charges you to win.',
        },
      },
      {
        id: 'b',
        text: { ru: 'Предлагаю вместо ссылки: «пришлите карту сюда»', en: 'Offer “send the card here instead”' },
        safe: false,
        verdict: {
          ru: 'Мошеннику только этого и надо: код, логин или номер карты — всё это ключи к деньгам. Карты выдают только через официальный сервис магазина.',
          en: 'That is all the fraudster wants: a code, a login or a card number is a key to money. Gift cards only come through the store’s official service.',
        },
      },
      {
        id: 'c',
        text: { ru: 'Не перехожу и предупреждаю чат', en: 'Do not click, and warn the chat' },
        safe: true,
        verdict: {
          ru: 'Верно. Любой розыгрыш с оплатой «доставки» в личке — мошенничество. Предупредить чат стоит: завтра на те же 199 ₽ могут повести всех.',
          en: 'Correct. Any giveaway that takes “shipping” money in a DM is a scam. Warning the chat matters — tomorrow everyone may be dragged into the same 199 ₽.',
        },
      },
    ],
  },
  {
    id: 'ticket-link',
    tag: { ru: 'Билеты с рук', en: 'Resale tickets' },
    prompt: {
      ru: '«Продам два билета на концерт дешевле номинала, пиши в личку». Присылают ссылку вида koncert-bileti.online — в адресе буква «и» вместо «и» сайта площадки. Просят сначала оплатить по ссылке.',
      en: '“Selling two concert tickets below face value, DM me.” They send koncert-bileti.online — the address is off by letters from the venue site. They ask you to pay through the link first.',
    },
    question: { ru: 'Что делаешь?', en: 'What do you do?' },
    options: [
      {
        id: 'a',
        text: { ru: 'Открываю ссылку и оплачиваю, пока не забрали', en: 'Open the link and pay before someone else takes it' },
        safe: false,
        verdict: {
          ru: 'Спешка — инструмент мошенника. Похожая ссылка собирает данные карты и пароль, а билета не будет. Цену ниже рынка обычно дают ровно для спешки.',
          en: 'Urgency is the fraudster’s tool. A look-alike link harvests your card and password, and no ticket appears. A below-market price exists to rush you.',
        },
      },
      {
        id: 'b',
        text: { ru: 'Беру билеты только через официальную площадку', en: 'Buy only through the official ticketing platform' },
        safe: true,
        verdict: {
          ru: 'Правильно. Проверяй адрес посимвольно и покупай там, где есть возврат. Оплата по ссылке из лички — путь, где теряют и деньги, и билеты.',
          en: 'Right. Check the address character by character and buy where refunds exist. Paying through a DM link is how people lose both money and tickets.',
        },
      },
      {
        id: 'c',
        text: { ru: 'Прошу продавца прислать скриншот билета', en: 'Ask the seller for a screenshot of the ticket' },
        safe: false,
        verdict: {
          ru: 'Скриншот — картинка, а не билет: её легко подделать, и по ней в зал не пустят. Персональные данные и деньги при этом уже уйдут продавцу.',
          en: 'A screenshot is a picture, not a ticket: easy to fake and useless at the door. Meanwhile your data and money are already gone.',
        },
      },
    ],
  },
  {
    id: 'easy-money',
    tag: { ru: 'Лёгкий заработок', en: 'Easy money' },
    prompt: {
      ru: 'Реклама: «Заработок 3 000 ₽ в час: просто переводи чужие деньги по номерам карт и получай 5%». Задача простая, по видеосвязи всё объяснят, но номер карты не дают и договора нет.',
      en: 'An ad: “Earn 3,000 ₽ an hour: just move other people’s money between card numbers and keep 5%.” Simple task, explained over a video call — no card of their own, no contract.',
    },
    question: { ru: 'Что правильно?', en: 'What is the right move?' },
    options: [
      {
        id: 'a',
        text: { ru: 'Пробую один раз — посмотрю, что будет', en: 'Try it once to see what happens' },
        safe: false,
        verdict: {
          ru: '«Разовое» перегоняние денег — дропперство: через твой счёт идут украденные деньги. Ты остаёшься крайним, а карты блокируют. Это не заработок, а соучастие.',
          en: 'An “one-off” money transfer is collusion: stolen money flows through your account. You take the blame and your cards get blocked. That is not income, it is a crime.',
        },
      },
      {
        id: 'b',
        text: { ru: 'Отказываюсь и учусь по своим темам', en: 'Decline and keep learning my own topics' },
        safe: true,
        verdict: {
          ru: 'Верно. Настоящая работа — это договор, понятная задача и плата за результат, а не за движение чужих денег по номеру карты.',
          en: 'Correct. Real work means a contract, a clear task and pay for results — not for moving someone else’s money between card numbers.',
        },
      },
      {
        id: 'c',
        text: { ru: 'Спрашиваю, чьи это деньги и какой у них банк', en: 'Ask whose money it is and which bank holds it' },
        safe: false,
        verdict: {
          ru: 'Мошенник ответит в любой формулировке. Правильный вопрос не «чьи деньги», а «почему я», — и ответа, который снимает риск, тут не будет.',
          en: 'The fraudster will answer in any wording. The right question is not “whose money” but “why me” — and there is no safe answer here.',
        },
      },
    ],
  },
  {
    id: 'push-pay',
    tag: { ru: 'Пуши «от» банка', en: 'Bank push notifications' },
    prompt: {
      ru: 'Приходит push: «Вам начислен возврат 2 400 ₽. Подтвердите получение — нажмите «ОК» и введите пароль», а затем просят сфотографировать карту с двух сторон.',
      en: 'A push arrives: “You have a 2,400 ₽ refund. Confirm receipt — tap ‘OK’ and enter your password,” then it asks you to photograph both sides of the card.',
    },
    question: { ru: 'Твои действия?', en: 'Your move?' },
    options: [
      {
        id: 'a',
        text: { ru: 'Открываю официальное приложение банка и проверяю', en: 'Open the official bank app and check there' },
        safe: true,
        verdict: {
          ru: 'Правильно. Настоящие начисления видны в приложении банка, а фотографию карты не просят даже в отделении. Пароль и код — только внутри официального приложения.',
          en: 'Right. Real credits show in the bank app, and nobody asks for a photo of the card, even in a branch. Passwords and codes stay inside the official app.',
        },
      },
      {
        id: 'b',
        text: { ru: 'Ввожу пароль — думаю, это же мой банк', en: 'Enter the password — it is my bank, after all' },
        safe: false,
        verdict: {
          ru: 'Название на экране — не доказательство: подделке достаточно правильно подписаться. Пароль в push-запрос не вводят вообще: банк так не спрашивает.',
          en: 'The name on screen is not proof: a fake only needs to sign correctly. You never type a password into a push prompt — banks do not ask like that.',
        },
      },
      {
        id: 'c',
        text: { ru: 'Фотографирую карту и отправляю вместе с ответом', en: 'Photograph the card and send it back' },
        safe: false,
        verdict: {
          ru: 'Фото карты и код с обратной стороны — прямой доступ к счёту. Даже если просят «для отмены возврата», снимок карты не отправляют никому.',
          en: 'A photo of the card plus the code on the back is direct access to the account. Even “to cancel the refund”, a card photo is never sent anywhere.',
        },
      },
    ],
  },
];

/** Памятка после тренажёра: пять правил, которые ждут до первого перевода. */
export const SCAM_RULES: ScamRule[] = [
  {
    id: 'codes',
    title: { ru: 'Код из СМС', en: 'SMS code' },
    text: {
      ru: 'Никому и никогда, даже «сотруднику банка» и лучшему другу.',
      en: 'Never share it — not with a “bank clerk”, not with a best friend.',
    },
  },
  {
    id: 'links',
    title: { ru: 'Ссылки из чатов', en: 'Links in chats' },
    text: {
      ru: 'Проверяй адрес посимвольно и оплачивай только на официальном сайте.',
      en: 'Check the address letter by letter and pay only on the official site.',
    },
  },
  {
    id: 'pause',
    title: { ru: 'Пауза 24 часа', en: 'A 24-hour pause' },
    text: {
      ru: 'Любая «срочность» от незнакомца — повод отложить решение на завтра.',
      en: 'Any “urgency” from a stranger is a reason to decide tomorrow.',
    },
  },
  {
    id: 'own-call',
    title: { ru: 'Свой звонок', en: 'Your own call' },
    text: {
      ru: 'Переговори с банком по номеру с карты, а не по ссылке из переписки.',
      en: 'Call the bank on the number from your card, not from a chat link.',
    },
  },
  {
    id: 'report',
    title: { ru: 'Предупреди остальных', en: 'Warn the others' },
    text: {
      ru: 'Напиши в чат, что это мошенники: следующая жертва — часто твой сосед.',
      en: 'Tell the chat it is a scam: the next victim is often the person next to you.',
    },
  },
];
