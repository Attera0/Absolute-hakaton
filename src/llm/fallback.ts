import { getLessonText, lessonsFor } from '@/src/data/lessons';
import { hasFinanceTopic, isSelfAbout } from '@/src/guardrails/classify';
import { translate } from '@/src/i18n';
import { formatMoney } from '@/src/lib/format';
import type { AgeGroup, Insight, Locale, Profile } from '@/src/types';

export function templateInsightSummary(insight: Insight): string {
  return insight.summary;
}

export function templateClarification(locale: Locale = 'ru'): string {
  return translate(locale, 'guardrail.clarify');
}

/** Ключ шаблона: в детском режиме берём отдельный, простой вариант «fallback.kids.*». */
function keyFor(ageGroup: AgeGroup, key: string): string {
  return ageGroup === 'kids' ? `fallback.kids.${key.replace(/^fallback\./, '')}` : key;
}

/**
 * translate() не бросает на отсутствующем ключе, поэтому проверяем, что
 * детский вариант есть: иначе остаёмся на обычном шаблоне.
 */
function hasKey(locale: Locale, key: string): boolean {
  return translate(locale, key) !== key;
}

function kidKeyFor(locale: Locale, ageGroup: AgeGroup, key: string): string {
  const kids = keyFor(ageGroup, key);
  return ageGroup === 'kids' && hasKey(locale, kids) ? kids : key;
}

/**
 * Варианты ответа на одну тему: 'fallback.greeting', 'fallback.greeting.2', …
 * Пока в словаре есть ключ '<key>.<n>', он считается альтернативой. Так один
 * и тот же вопрос не получает дословно один ответ при каждом повторе.
 */
function variantKeys(locale: Locale, key: string): string[] {
  const keys = [key];
  for (let n = 2; n <= 4; n += 1) {
    const next = `${key}.${n}`;
    if (!hasKey(locale, next)) break;
    keys.push(next);
  }
  return keys;
}

/**
 * Пикер без повторов подряд: помним последний вариант на тему, чтобы
 * «привет» дважды подряд не давал одну и ту же фразу.
 */
const lastVariant = new Map<string, number>();

function pickVariant(
  locale: Locale,
  ageGroup: AgeGroup,
  key: string,
  params?: Record<string, string | number>
): string {
  const candidates = variantKeys(locale, kidKeyFor(locale, ageGroup, key));
  if (candidates.length === 1) return translate(locale, candidates[0], params);
  const memoKey = `${locale}|${ageGroup}|${key}`;
  const prev = lastVariant.get(memoKey) ?? -1;
  let index = Math.floor(Math.random() * candidates.length);
  if (index === prev && candidates.length > 1) index = (index + 1) % candidates.length;
  lastVariant.set(memoKey, index);
  return translate(locale, candidates[index], params);
}

/**
 * Ответ на фото без LLM: честно говорим, что не видим картинку,
 * но даём рабочий алгоритм решения по цене в контексте цели.
 */
export function templateVisionAnswer(
  question: string,
  profile: Profile,
  insights: Insight[],
  locale: Locale = 'ru',
  ageGroup: AgeGroup = profile.ageGroup
): string {
  const top = insights[0];
  const step = top
    ? translate(locale, kidKeyFor(locale, ageGroup, 'fallback.visionStep'), {
        title: top.title,
        action: top.action.title.toLowerCase(),
      })
    : '';
  const name = locale === 'en' ? profile.nameEn : profile.name;
  return translate(locale, kidKeyFor(locale, ageGroup, 'fallback.vision'), {
    step,
    profile: name,
  });
}

/**
 * Локальный ответ без интернета и без ключа. Все цифры берутся из
 * вымышленного профиля и уже рассчитанных карточек.
 */
export function templateChatAnswer(
  question: string,
  profile: Profile,
  insights: Insight[],
  locale: Locale = 'ru',
  ageGroup: AgeGroup = profile.ageGroup
): string {
  const q = question.toLowerCase();
  const top = insights[0];
  const facts = top?.facts.map((fact) => `${fact.label}: ${fact.value}`).join(' · ');
  const name = locale === 'en' ? profile.nameEn : profile.name;
  // template() берёт детский вариант шаблона, если он есть, иначе обычный.
  const t = (key: string, params?: Record<string, string | number>) =>
    translate(locale, kidKeyFor(locale, ageGroup, key), params);

  const isEn = locale === 'en';

  const greeting = isEn ? /\b(hi|hello|thanks|thank you)\b/i : /привет|здравств|добрый (день|вечер)|спасибо|благодар/i;
  const howAreYou = isEn
    ? /\b(how are you|how'?s it going|what'?s up|how do you do)\b/i
    : /как (?:у тебя |твои )?дела|как сам|как ты|как жизнь|как настроение|что нового|чем занят/i;
  const pillow = isEn ? /\b(pillow|cushion|savings|save up|save money)\b/i : /подушк|запас|сбереж|копить|накоп/i;
  const goal = isEn ? /\b(goal|top-?up|how much (?:to )?save|weekly)\b/i : /цел|взнос|сколько отклад|сколько копить/i;
  const purchase = isEn ? /\b(price|worth|buy|shop|discount|product|expensive)\b/i : /цен[аы]|стоит ли|купить|брать|магазин|скидк|товар|дорого/i;
  const subs = isEn ? /\bsubscription/i : /подписк/i;
  const budget = isEn ? /\b(budget|50|30|20)\b/i : /бюджет|50|30|20/i;
  const cafe = isEn ? /\b(cafe|coffee|delivery|lunch|snack)\b/i : /кафе|доставк|кофе|перекус/i;
  const taxi = isEn ? /\b(taxi|transport|commute)\b/i : /такси|транспорт|проезд/i;
  const impulse = isEn ? /\b(impulse|shopping|marketplace)\b/i : /шопинг|покупк|маркетплейс|импульс/i;
  const transfers = isEn ? /\b(transfer|family|parents|friend)\b/i : /перевод|друз|родител|близк/i;
  const card = isEn ? /\b(scam|fraud|code|cvv|sms|card (lost|stolen))\b/i : /безопасн|мошенник|код|cvv|смс|карт[аы] (потеря|украл)/i;
  const credit = isEn ? /\b(credit|loan|installment|debt)\b/i : /кредит|займ|рассрочк|долг/i;
  const invest = isEn ? /\b(stocks?|shares?|bonds?|ticker|invest|crypto|broker)\b/i : /акци|облигац|тикер|инвест|крипт|брокер/i;
  // Новые темы п.8: одежда/техника, доставка, аренда/коммуналка, похвала,
  // «ты реальный?» — частые вопросы, на которые был один и тот же ответ.
  const clothes = isEn ? /\b(clothes|clothing|sneakers|shoes|hoodie|jacket|gadget|phone|laptop|headphones|console|tech)\b/i : /одежд|кроссовк|куртк|футболк|джинс|обувь|ботинк|гаджет|телефон|смартфон|ноутбук|наушник|приставк|техник/i;
  const delivery = isEn ? /\b(delivery|courier|takeout)\b/i : /доставк|курьер|заказ(ать|ываю)? еду|еда из/i;
  const rent = isEn ? /\b(rent|utilities|communal|bills)\b/i : /аренд|съём|съем|коммуналк|квартплат|счётчик|счетчик/i;
  const praise = isEn ? /\b(praise|compliment|well done|good job)\b/i : /похвал|молодец|комплимент/i;
  const realness = isEn ? /\b(are you (real|a (bot|robot|human))|real person)\b/i : /ты (реальн|настоящ|бот|робот|живой|человек)|вы (реальн|настоящ|бот|робот|живой|человек)/i;
  // Детский режим: свои слова — копилка, карманные, самокат, подарок.
  // «Сколько копить на самокат?» — это про цель, а не про копилку.
  const piggy = isEn
    ? /\b(piggy ?bank|jar|pocket money|allowance)\b/i
    : /копилк|карманн/i;
  const treat = isEn ? /\b(sweets?|candy|chocolate|ice cream|snack)\b/i : /сладост|конфет|шоколад|морожен|вкусн|печен|булочк/i;
  const gift = isEn ? /\b(gift|present|mom|mum|birthday)\b/i : /подар|мам|маме|другу|дню рожд|день рожд/i;
  const scooter = isEn ? /\b(scooter|bike|bicycle|toy|game)\b/i : /самокат|велосипед|настольн|игрушк|игру\b/i;

  if (ageGroup === 'kids') {
    if (treat.test(q)) return t('fallback.treat');
    if (gift.test(q)) return t('fallback.gift');
    if (scooter.test(q)) return t('fallback.scooter');
    if (piggy.test(q)) return t('fallback.piggy', { profile: name });
  }

  if (howAreYou.test(q)) return pickVariant(locale, ageGroup, 'fallback.howAreYou', { profile: name });
  if (realness.test(q)) return pickVariant(locale, ageGroup, 'fallback.realness', { profile: name });
  if (greeting.test(q)) return pickVariant(locale, ageGroup, 'fallback.greeting', { profile: name });
  // Вопросы о самом Казначее: отвечаем в образе, без LLM.
  if (isSelfAbout(q)) return t(kidKeyFor(locale, ageGroup, 'fallback.selfAbout'), { profile: name });
  if (praise.test(q)) return pickVariant(locale, ageGroup, 'fallback.praise', { profile: name });
  if (pillow.test(q)) return pickVariant(locale, ageGroup, 'fallback.pillow', { profile: name });
  if (goal.test(q)) {
    return top
      ? t('fallback.goal', {
          next: t('fallback.goalSignal', { title: top.title, summary: top.summary }),
          action: top.action.title.toLowerCase(),
        })
      : t('fallback.goalNoSignal');
  }
  if (purchase.test(q)) return pickVariant(locale, ageGroup, 'fallback.purchase');
  if (subs.test(q)) return pickVariant(locale, ageGroup, 'fallback.subs');
  if (budget.test(q)) return pickVariant(locale, ageGroup, 'fallback.budget');
  if (clothes.test(q)) return pickVariant(locale, ageGroup, 'fallback.clothes');
  if (delivery.test(q)) return pickVariant(locale, ageGroup, 'fallback.delivery');
  if (rent.test(q)) return pickVariant(locale, ageGroup, 'fallback.rent');
  if (cafe.test(q)) {
    return top
      ? t('fallback.cafeWithSignal', { summary: top.summary, action: top.action.title })
      : pickVariant(locale, ageGroup, 'fallback.cafe');
  }
  if (taxi.test(q)) return pickVariant(locale, ageGroup, 'fallback.taxi');
  if (impulse.test(q)) return pickVariant(locale, ageGroup, 'fallback.impulse');
  if (transfers.test(q)) return pickVariant(locale, ageGroup, 'fallback.transfers');
  if (card.test(q)) return pickVariant(locale, ageGroup, 'fallback.card');
  if (credit.test(q)) return pickVariant(locale, ageGroup, 'fallback.credit');
  if (invest.test(q)) return pickVariant(locale, ageGroup, 'fallback.invest');

  // Ищем урок только в курсе своей возрастной группы: детский вопрос не должен
  // приводить к подростковому уроку (и наоборот).
  const lesson = lessonsFor(ageGroup)
    .map((item) => getLessonText(item.id, locale))
    .find((item) =>
      item?.title
        .toLowerCase()
        .split(' ')
        .some((word) => word.length > 4 && q.includes(word.toLowerCase()))
    );
  if (lesson) {
    return translate(locale, kidKeyFor(locale, ageGroup, 'fallback.lesson'), {
      summary: lesson.summary,
      body: lesson.body[0],
    });
  }

  // Болтовня без финансовой темы не должна превращаться в отчёт по бюджету.
  if (!hasFinanceTopic(q)) {
    return top
      ? t('fallback.smallTalk', { profile: name, summary: top.summary })
      : t('fallback.smallTalkNoSignal', { profile: name });
  }

  if (top) {
    return t('fallback.genericWithSignal', {
      profile: name,
      summary: top.summary,
      facts: facts ? t('fallback.factSuffix', { facts }) : '',
      action: top.action.title,
    });
  }

  return t('fallback.generic', { profile: name });
}

export function moneyFor(value: number, locale: Locale): string {
  return formatMoney(value, locale);
}
