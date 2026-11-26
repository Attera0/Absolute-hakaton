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

  if (howAreYou.test(q)) return t('fallback.howAreYou', { profile: name });
  if (greeting.test(q)) return t('fallback.greeting', { profile: name });
  // Вопросы о самом Казначее: отвечаем в образе, без LLM.
  if (isSelfAbout(q)) return t(kidKeyFor(locale, ageGroup, 'fallback.selfAbout'), { profile: name });
  if (pillow.test(q)) return t('fallback.pillow', { profile: name });
  if (goal.test(q)) {
    return top
      ? t('fallback.goal', {
          next: t('fallback.goalSignal', { title: top.title, summary: top.summary }),
          action: top.action.title.toLowerCase(),
        })
      : t('fallback.goalNoSignal');
  }
  if (purchase.test(q)) return t('fallback.purchase');
  if (subs.test(q)) return t('fallback.subs');
  if (budget.test(q)) return t('fallback.budget');
  if (cafe.test(q)) {
    return top
      ? t('fallback.cafeWithSignal', { summary: top.summary, action: top.action.title })
      : t('fallback.cafe');
  }
  if (taxi.test(q)) return t('fallback.taxi');
  if (impulse.test(q)) return t('fallback.impulse');
  if (transfers.test(q)) return t('fallback.transfers');
  if (card.test(q)) return t('fallback.card');
  if (credit.test(q)) return t('fallback.credit');
  if (invest.test(q)) return t('fallback.invest');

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
