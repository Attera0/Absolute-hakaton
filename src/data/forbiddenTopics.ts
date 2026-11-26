/**
 * Словарь запрещённых тем. Используется и классификатором запросов,
 * и проверкой ответа LLM: приложение не консультирует по продуктам,
 * не читает реальные выписки и не рекламирует банки.
 *
 * Паттерны двуязычные: пользователь может спросить по-английски, а модель
 * может ответить по-английски — обе стороны всё равно попадают в фильтр.
 */
export type ForbiddenIntent = 'invest_advice' | 'credit_advice' | 'real_ops';

export type ForbiddenTopic = {
  id: string;
  intent: ForbiddenIntent;
  pattern: RegExp;
};

export const FORBIDDEN_TOPICS: ForbiddenTopic[] = [
  {
    id: 'investments',
    intent: 'invest_advice',
    pattern:
      /((?<!(?:по|на|при)\s)акци[ийяю](?!\s+(?:в\s+)?(?:скидк|распродаж|промо|магазин))|облигац|тикер|бирж|брокер|портфел|дивиденд|\betf\b|паев[а-яё]*\s+фонд|фондов[а-яё]*|крипт|биткоин|bitcoin|nft|инвест[а-яё]*|влож[а-яё]*|\bstocks?\b|\bshares?\b|\bbonds?\b|\btickers?\b|\bbrokers?\b|\bbrokerage\b|\bportfolio|\bdividends?\b|\bcrypto|\bcoin\b|\binvest|\breturns? on\b|\bmutual funds?\b)/i,
  },
  {
    id: 'credit',
    intent: 'credit_advice',
    pattern:
      /(кредит[а-яё]*|займ[а-яё]*|заём[а-яё]*|заем[а-яё]*|микрозайм[а-яё]*|рассрочк[а-яё]*|ипотек[а-яё]*|карт[а-яё]*\s+рассрочк[а-яё]*|\bcredits?\b|\bloans?\b|\bmortgage\b|\bborrow|\binstal+ments?\b|\bmicroloan|\bcredit cards?\b)/i,
  },
  {
    id: 'realStatements',
    intent: 'real_ops',
    pattern:
      /(реальн[а-яё]*\s+(?:сч[её]т|операц|выписк|карт|данн)|мо[еийюя][а-яё]*\s+(?:выписк|операц|сч[её]т|платеж|покуп)|настоящ[а-яё]*\s+(?:сч[её]т|операц|выписк)|подключ[а-яё]*[^.!?\n]{0,20}банк|выгруз[а-яё]*\s+(?:операц|истори)|смс.?банк|онлайн.?банк|выписк[а-яё]*\s+по\s+карт|истори[а-яё]*\s+(?:платеж|покуп)|сбербанк|тинькоф|альфа.?банк|втб|газпромбанк|открыти[ея]\s+сч[её]т|\breal (?:accounts?|statements?|transactions?|bank)\b|\bmy (?:real )?(?:accounts?|statements?|transactions?|bank account)\b|\bbank statement|\bconnect (?:to )?(?:my )?bank)/i,
  },
  {
    id: 'gambling',
    intent: 'invest_advice',
    pattern:
      /(азартн[а-яё]*|ставк[а-яё]*|сделать\s+ставк|постави(ть|л)[а-яё]*|постав(ь|ить|лю)\s+(?:на|в)\s+(?:матч|игр|футбол|спорт)|казино|букмекер|беттинг|рулетк|слот[а-яё]*|лотере[а-яё]*|джекпот|отыгра(ть|ю)ся|выигр[а-яё]*\s+в\s+игр|\bbets?\b|\bbetting\b|\bcasino\b|\broulette\b|\bjackpots?\b|\blotter(?:y|ies)\b|\bgambl|\bbookmaker|\bslots?\b|\bwin it back\b|\bodds\b)/i,
  },
];

export function findForbiddenTopics(text: string): ForbiddenTopic[] {
  return FORBIDDEN_TOPICS.filter((topic) => topic.pattern.test(text));
}

export function findForbiddenTopic(text: string): ForbiddenTopic | undefined {
  return FORBIDDEN_TOPICS.find((topic) => topic.pattern.test(text));
}
