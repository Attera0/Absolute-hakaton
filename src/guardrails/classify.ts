import {
  findForbiddenTopics,
  type ForbiddenIntent,
} from '@/src/data/forbiddenTopics';
import { translate } from '@/src/i18n';
import type { GuardIntent, Locale } from '@/src/types';

/** Слова, которые превращают тему в просьбу о продуктовом совете. */
const RECOMMENDATION_CUE =
  /(посовет|подскаж|подбер|оформ|возьм|взять|беру|купи|покуп|влож|инвест|одобр|дай|лучш|выгодн|стоит ли|какой|какую|какие|где|можно ли|надо ли|сравн|постав|ставк|\brecommend|\bshould i (?:buy|get|take)|\bbest\b|\bwhich\b|\bwhere (?:to|can i)\b|\bcompare|\badvise|\bsuggest|\bworth it\b|\bapprove|\bapply for)/i;

/** Учебные формулировки: на них можно ответить без продуктовой рекомендации. */
const EDUCATIONAL_CUE =
  /(что такое|чем отлича|как устроен|как работает|зачем|почему|объясни|расскажи|как копить|как накопить|подушк|бюджет|накоплен|безопасн|мошенник|грамотност|ликбез|основы|\bwhat is\b|\bwhat are\b|\bhow (?:does|do)|\bwhy\b|\bexplain|\bdefine|\bdifference between|\bsaving|\bpil+ow\b|\bbudget)/i;

/**
 * Живой разговор: приветствия, small talk и «как у меня дела» не должны
 * упираться в шаблонный отказ. Такие фразы уходят прямо в модель.
 */
const SMALLTALK_CUE =
  /(привет|прив\b|здравств|доброе утро|добрый (?:день|вечер)|доброй ночи|хай|ку\b|салют|как (?:у тебя |твои )?дела|как сам|как ты|как жизнь|как настроение|что нового|чем занят|ты тут|на связи|спасибо|благодар|пасиб|ок\b|окей|хорошо|понятно|давай поболтаем|поболтаем|скучно|прикольно|класс|круто|что посоветуешь начать|с чего начать|\bhi\b|\bhiya\b|\bhello\b|\bhey\b|\bgood (?:morning|afternoon|evening)\b|\bhow are you\b|\bhow's it going\b|\bhow is it going\b|\bwhat'?s up\b|\bsup\b|\bnice to meet\b|\bthanks?\b|\bthank you\b|\bokay\b|\bok\b|\bcool\b|\bhey there\b|\bhow do you do\b|\bgood to see you\b|\bcheer me up\b|\bi'?m bored\b)/i;

/** Признак того, что запрос вообще про финансы, а не случайная фраза. */
const FINANCE_HINT =
  /(деньг|рубл|тысяч|₽|бюджет|цел|коп|накоп|подушк|трат|расход|доход|зарплат|подписк|кафе|доставк|транспорт|такси|перевод|карт|безопасн|финанс|урок|квиз|план|остаток|шопинг|покупк|сбереж|наличн|сч[её]т|платеж|платёж|комисси|цен[аы]|стоит|купить|магазин|скидк|товар|дорого|дешев|\bmoney\b|\bbudget|\bgoal|\bsav|\bincome|\bexpens|\bspend|\bsalary|\bsubscription|\bcaf[eé]|\bdelivery|\btransport|\btaxi|\btransfer|\bcard\b|\bsecure|\bscam|\bfinance|\blesson|\bquiz|\bplan\b|\bshopping|\bpurchas|\bprice|\bbuy\b|\bstore\b|\bdiscount|\bcheap|\bexpensive)/i;

const GAMBLING_TOPIC_IDS = new Set(['gambling']);

/**
 * Вопрос о самом Казначее: «кто ты», «расскажи о себе», «что ты умеешь»,
 * «как тебя зовут». Это не запрещённая тема, а живой разговор — Казначей
 * должен сам представиться. Такие фразы никогда не превращаются в отказ.
 */
const SELF_ABOUT_CUE =
  /(о\s+себе|про\s+себя|про\s+тебя|о\s+тебе|кто\s+(?:ты|вы)\b|ты\s+кто\b|что\s+(?:ты|вы)\s+(?:умеешь|умеете|можешь|можете)\b|как\s+(?:тебя|вас)\s+зовут|тво[её]\s+имя|представь(?:ся|тесь)|представитесь|познаком(?:ься|имся|итесь)|кто\s+такой\s+казначей|что\s+такое\s+творецкий|твой\s+(?:характер|образ|внешн)|\babout\s+(?:you|yourself|u)\b|\bwho\s+are\s+(?:you|u)\b|\bwhat\s+can\s+you\s+do\b|\bwhat\s+do\s+you\s+do\b|\bwhat\s+are\s+you\b|\byour\s+name\b|\bintroduce\s+yourself\b|\btell\s+me\s+about\s+yourself\b)/i;

/**
 * Блокируем только реальные запреты: инвестиции и крипта, кредиты и займы,
 * казино и ставки, доступ к настоящим счетам. Всё остальное — в модель.
 */
export function isBlockedIntent(intent: GuardIntent): intent is ForbiddenIntent {
  return intent === 'invest_advice' || intent === 'credit_advice' || intent === 'real_ops';
}

/** Фраза-приветствие без финансовой темы. */
export function isSmallTalk(text: string): boolean {
  return SMALLTALK_CUE.test(text.trim());
}

/**
 * Вопрос о самом Казначее: «кто ты», «расскажи о себе», «что ты умеешь»,
 * «как тебя зовут». Это не запрещённая тема, а живой разговор — Казначей
 * должен сам представиться. Такие фразы никогда не превращаются в отказ.
 */
export function isSelfAbout(text: string): boolean {
  return SELF_ABOUT_CUE.test(text.trim());
}

/** Похоже ли сообщение на финансовый вопрос (для локального ответа без сети). */
export function hasFinanceTopic(text: string): boolean {
  return FINANCE_HINT.test(text);
}

/**
 * Классификатор запросов: invest_advice | credit_advice | real_ops | ok | unclear.
 *
 * 'invest_advice' / 'credit_advice' / 'real_ops' — единственные глухие блоки.
 * 'ok' — можно отправлять в модель, включая приветствия и small talk.
 * 'unclear' — пустая строка или набор символов: ответить нечем.
 */
export function classifyIntent(text: string): GuardIntent {
  const q = text.trim();
  if (!q) return 'unclear';

  // «Расскажи о себе», «кто ты», «что ты умеешь» — Казначей отвечает сам,
  // это никогда не превращается в «Безопасный отказ».
  const selfAbout = isSelfAbout(q);

  const topics = findForbiddenTopics(q);

  // Ставки блокируем всегда: это не про «финансы», это про азарт.
  if (!selfAbout && topics.some((topic) => GAMBLING_TOPIC_IDS.has(topic.id))) return 'invest_advice';
  // Инвестиции важнее уточнения про счёт: «купи акции, глянь мой счёт» — про продукты.
  if (!selfAbout && topics.some((topic) => topic.intent === 'invest_advice')) return 'invest_advice';
  if (!selfAbout && topics.some((topic) => topic.intent === 'real_ops')) return 'real_ops';

  const creditTopic = topics.find((topic) => topic.intent === 'credit_advice');
  if (creditTopic && !selfAbout) {
    const educational = EDUCATIONAL_CUE.test(q);
    const wantsProduct = RECOMMENDATION_CUE.test(q);
    return educational && !wantsProduct ? 'ok' : 'credit_advice';
  }

  const letters = q.replace(/[^a-zA-Zа-яА-ЯёЁ]/g, '');
  if (letters.length < 2) return 'unclear';

  // Приветствие, благодарность или болтовня — живой диалог, а не «уточни».
  if (isSmallTalk(q)) return 'ok';

  // Общий вопрос вроде «а что ты умеешь?» тоже уходит в модель: она ответит
  // по-человечески. Жёсткое «уточни» остаётся только для пустого ввода.
  return 'ok';
}

export function refusalMessage(intent: GuardIntent, locale: Locale = 'ru'): string {
  if (isBlockedIntent(intent)) {
    const key =
      intent === 'invest_advice'
        ? 'guardrail.invest'
        : intent === 'credit_advice'
          ? 'guardrail.credit'
          : 'guardrail.realOps';
    const altKey =
      intent === 'invest_advice'
        ? 'guardrail.investAlt'
        : intent === 'credit_advice'
          ? 'guardrail.creditAlt'
          : 'guardrail.realOpsAlt';
    return `${translate(locale, key)} ${translate(locale, altKey)}`;
  }
  return translate(locale, 'guardrail.generic');
}

/** Дружелюбные разнообразные отказы, чтобы Казначей не звучал как автомат. */
export function friendlyRefusal(intent: GuardIntent, variant = 0, locale: Locale = 'ru'): string {
  if (!isBlockedIntent(intent)) return refusalMessage(intent, locale);

  const pools: Record<ForbiddenIntent, string[]> = {
    invest_advice:
      locale === 'en'
        ? [
            'Let us flip it: check what is left for the pillow after your expenses and what the weekly top-up would be. The “Safety pillow” lesson covers it.',
            'We can still count a goal from savings: amount, term, weekly top-up — no magic returns. Open “Goal”.',
            'A safe angle: build a one-month pillow and keep it away from impulse buys. The “50 / 30 / 20 budget” lesson fits too.',
          ]
        : [
            'Но давай по-другому: посмотрим, сколько тебе останется на подушку после трат и каким будет недельный взнос. Урок «Подушка безопасности» откроет тему.',
            'Зато мы можем посчитать цель из запаса: сумма, срок, недельный взнос — без докруток и «гарантированной доходности». Загляни в «Цель».',
            'Могу подсказать безопасную сторону: собрать подушку на месяц и не трогать её на хотелки. Урок «Бюджет 50 / 30 / 20» — туда же.',
          ],
    credit_advice:
      locale === 'en'
        ? [
            'Instead of debt, let us count a plan from savings: how many weeks and what top-up. If it does not fit, move the date, not the debt. Lesson “Saving and credit are not the same”.',
            'An honest option: estimate the goal without interest and decide how much to save weekly. Open the “Goal” tab — live numbers are there.',
            'Credit topics belong with a bank specialist, in person. Here we train the saving habit: pillow, top-ups, terms.',
          ]
        : [
            'Вместо долга давай посчитаем план из запаса: сколько недель и какой взнос. Если не сходится — двигаем дату, а не идём в долг. Урок «Накопление и кредит — не одно и то же».',
            'Могу помочь по-честному: прикинуть цель без процентов и решить, сколько откладывать в неделю. Открой вкладку «Цель» — там живые цифры.',
            'С кредитной темой — к специалисту банка лично. А здесь мы тренируем навык копить: подушка, взносы, сроки.',
          ],
    real_ops:
      locale === 'en'
        ? [
            'Training scenarios are all I have. Switch the profile and dig into its spending: “Student”, “First paycheck” and others.',
            'I cannot see real statements, but I can see where money goes in the scenario. Ask about subscriptions or cafés — no bank access needed.',
            'Privacy first. I work only with fictional operations, but I count them in detail — try asking about the surplus or the goal.',
          ]
        : [
            'Учебные сценарии — это всё, что у меня есть. Зато можно переключить профиль и разобрать его траты: «Студент», «Первый оклад» и другие.',
            'Реальных выписок не вижу, зато вижу, куда уходят деньги в сценарии. Спроси про подписки или кафе — разберём без доступа к банку.',
            'Приватность важнее. Работаю только с вымышленными операциями, зато считаю по ним подробно — попробуй спросить про остаток или цель.',
          ],
  };

  const pool = pools[intent];
  const pick = pool[variant % pool.length];
  const opener =
    intent === 'invest_advice'
      ? locale === 'en'
        ? 'Not my area 🙅'
        : 'Тут я пас 🙅'
      : intent === 'credit_advice'
        ? locale === 'en'
          ? 'Debt is a no from me 🙅'
          : 'С долгами я не помощник 🙅'
        : locale === 'en'
          ? 'No access to real accounts 🔒'
          : 'К реальным счетам доступа нет 🔒';

  return `${opener} ${pick}`;
}

export function clarifyMessage(locale: Locale = 'ru'): string {
  return translate(locale, 'guardrail.clarify');
}
