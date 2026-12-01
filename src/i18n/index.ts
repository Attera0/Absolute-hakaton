import type { Locale } from '@/src/types';

/**
 * Плоский словарь: ключ — строка, значение — перевод. Плоско, потому что
 * так проще сверять RU и EN и не плодить вложенные «ветки» на экран.
 */
export type Dictionary = Record<string, string>;

const ru: Dictionary = {
  'common.continue': 'Продолжить',
  'common.back': 'Назад',
  'common.cancel': 'Отмена',
  'common.save': 'Сохранить',
  'common.retry': 'Повторить',
  'common.restart': 'Перезапустить экран',
  'common.close': 'Закрыть',
  'common.done': 'Готово',
  'common.next': 'Дальше',
  'common.error': 'Что-то пошло не так',
  'common.photoTooLarge': 'Фото больше 1 МБ — выбери другое',
  'common.of': 'из',
  'common.minutes': 'мин',
  'common.footnote.demo':
    'Все операции вымышлены для демонстрации логики. Реальных счетов и продуктов здесь нет.',
  'mascot.name': 'Казначей',
  'app.name': 'ТВОРЕЦКИЙ',
  'notFound.title': 'Страница не найдена',
  'notFound.text': 'Такого экрана в приложении нет.',
  'notFound.link': 'На главный экран',
  'language.ru': 'Русский',
  'language.en': 'English',

  'tabs.feed': 'Лента',
  'tabs.goal': 'Цель',
  'tabs.learn': 'Учёба',
  'tabs.chat': 'Помощник',
  'tabs.profile': 'Профиль',
  'tabs.settings': 'Настройки',

  'feed.title': 'Лента подсказок',
  'feed.subtitle': '{profile}: {tagline}. Снова считаем по вымышленным операциям.',
  'feed.opsCount': '{count} операций',
  'feed.stats.income': 'Доход',
  'feed.stats.expenses': 'Расходы',
  'feed.stats.surplus': 'Остаток',
  'feed.hint': 'Только вымышленные данные · без продуктовых советов',
  'feed.sectionTitle': 'Что важно сейчас',
  'feed.sectionHint': 'по цифрам сценария',
  'feed.signal': 'СИГНАЛ {index}',
  'feed.done': 'Готово',
  'feed.why': 'Почему так',
  'feed.stepDone': 'Шаг выполнен',
  'feed.markStep': 'Отметить шаг',
  'feed.openLesson': 'Открыть урок',

  'goal.title': 'Цель',
  'goal.subtitle':
    'Сумма и срок превращаются в недельный взнос. Если не сходится — двигаем дату, а не берём долг.',
  'goal.kidsSubtitle':
    'Мечта, её цена и сколько нужно откладывать каждую неделю. Если не сходится — просто копим чуть дольше.',
  'goal.params': 'Параметры цели',
  'goal.paramsHint': 'можно менять',
  'goal.name': 'Название',
  'goal.namePlaceholder': 'Например, подушка на месяц',
  'goal.kidsNamePlaceholder': 'Например, самокат',
  'goal.amount': 'Сумма, ₽',
  'goal.weeks': 'Срок, недель',
  'goal.saved': 'Уже накоплено, ₽',
  'goal.change': 'Изменить',
  'goal.planOk': 'План сходится',
  'goal.planFix': 'Срок лучше подвинуть',
  'goal.savedOf': 'из {amount}',
  'goal.weekly': 'Взнос в неделю',
  'goal.remaining': 'Осталось',
  'goal.term': 'Срок',
  'goal.weeksValue': '{count} нед.',
  'goal.weeklyWithExtra': '+{amount}/нед',
  'goal.weeksSavedShort': '−{count} нед.',
  'goal.fits': 'Взнос вписывается в учебный остаток сценария. Кредит не нужен.',
  'goal.collected': 'Цель уже собрана',
  'goal.makeContribution': 'Сделал взнос {amount}',
  'goal.added': '+{amount} записано в прогресс цели. Так держать.',
  'goal.customPlaceholder': 'Своя сумма, ₽',
  'goal.customAdd': 'Внести',
  'goal.splitToggle': 'Распределить по правилу 70 / 20 / 10',
  'goal.splitCaption': 'Взнос {amount} делится так:',
  'goal.splitGoal': 'в цель ({percent}%)',
  'goal.splitCushion': 'подушка ({percent}%)',
  'goal.splitFree': 'свободные ({percent}%)',
  'goal.splitHint':
    'Подушка — запас на неожиданности, свободные — трать без чувства вины. Цифры видны только тебе.',
  'goal.splitSavedTitle': 'Копилка по правилу 70 / 20 / 10',
  'goal.splitSavedHintOn':
    'Каждый взнос делится: 70% в цель, 20% в подушку, 10% свободные. Ниже — суммы за всё время.',
  'goal.splitSavedHintOff':
    'Режим выключен: взносы целиком идут в цель. Отложенное раньше остаётся здесь.',
  'goal.splitModeOn': 'режим включён',
  'goal.splitModeOff': 'режим выключен',
  'goal.splitGoalSaved': 'в цель, всего',
  'goal.splitCushionSaved': 'подушка, всего',
  'goal.splitFreeSaved': 'свободные, всего',
  'goal.splitOffHint':
    'Отложено по правилу: подушка {cushion}, свободные {free}. Суммы остаются, новые взносы целиком пойдут в цель.',
  'goal.splitMoveCushion': 'Вернуть подушку {amount} в цель',
  'goal.reset': 'Сбросить прогресс цели',
  'goal.checklist': 'Чеклист плана',
  'goal.history': 'История взносов',
  'goal.historyHint': '{count} записей',
  'goal.contribution': 'Взнос в цель',
  'goal.footnote': 'Сценарий: {profile}. Все суммы вымышленные, взносы только внутри приложения.',

  // Симулятор «что если» на экране цели
  'goalIf.title': 'Что если?',
  'goalIf.hint': 'добавка в день',
  'goalIf.plus': '+{amount} ₽ в день',
  'goalIf.now': 'Сейчас',
  'goalIf.withExtra': 'С добавкой',
  'goalIf.perDayShort': 'в день',
  'goalIf.savedLabel': 'Сэкономишь {value}',
  'goalIf.savedNone': 'прибавь немного — срок сократится',
  'goalIf.done': 'Цель уже собрана: экономить больше не нужно.',
  'goalIf.zero': 'Сейчас план — это {amount} в день, цель закроется {date}.',
  'goalIf.verdict':
    'С добавкой {extra} в день выйдет {daily} в день — цель закроется {date}, и ты сэкономишь {saved}.',
  'goalIf.noSaved': 'С добавкой {extra} в день выйдет {daily} в день — цель закроется {date}.',
  'goalIf.faster': 'Это в {factor} раза быстрее.',
  'goalIf.custom': 'Своя сумма',
  'goalIf.customPlaceholder': 'Другая сумма, ₽',

  'learn.title': 'Учёба',
  'learn.subtitle':
    'Уроки из реальной жизни: первая зарплата, распродажи, поездки с друзьями. После каждого — мини-квиз с разбором.',
  'learn.kidsSubtitle':
    'Короткие истории про деньги: откуда они берутся, куда пропадают и как копить на мечту. В конце каждой — мини-квиз.',
  'learn.course': 'Курс финансовой грамотности',
  'learn.kidsCourse': 'Курс финансовой грамотности · для детей',
  'learn.kidsRulesText':
    'Здесь не продают карты, кредиты и акции. Только простые истории: откуда берутся деньги, как делить карманные и как не попасться на уловки магазина.',
  'learn.hintStart': 'Начни с любого урока — порядок не важен',
  'learn.hintDone': 'Все зачёты сданы. Отличная база',
  'learn.hintMiddle': 'Продолжай с любого места',
  'learn.passed': 'Зачётов',
  'learn.passedValue': '{done} из {total}',
  'learn.minutesTotal': 'Минут на всё',
  'learn.topics': 'Тем',
  'learn.lessons': 'Уроки',
  'learn.lessonsHint': '2–3 минуты каждый',
  'learn.quizCount': '{count} вопроса',
  'learn.hasQuiz': 'Зачёт есть',
  'learn.noQuiz': 'Без задания',
  'learn.rulesTitle': 'Правила школы',
  'learn.rulesText':
    'Здесь не подбирают акции, кредиты и карты. Только прокачка навыка считать, выбирать срок и не путать запас с долгом — на близких жизненных ситуациях.',
  'learn.openFirst': 'Открыть первый урок',
  'learn.rankLabel': 'Твой ранг',
  'learn.rank0': 'Стажёр',
  'learn.rank1': 'Практик',
  'learn.rank2': 'Рациональный стратег',
  'learn.rank3': 'Мастер бюджета',
  'learn.defenseLabel': 'Индекс защиты бюджета',
  'learn.defenseHint': 'Растёт с каждым пройденным симулятором и зачётом',
  'learn.rewardLabel': 'За прохождение',
  'learn.filter.all': 'Все',
  'learn.filter.games': 'Мини-игры',
  'learn.filter.trainers': 'Тренажёры',
  'learn.filter.done': 'Пройденные',
  'learn.filter.empty': 'Пока пусто — проходи уроки и тренажёры, здесь появятся отметки.',
  'learn.format.mini': 'Мини-игра',
  'learn.format.lesson': 'Урок',
  'learn.format.trainer': 'Тренажёр',
  'learn.filter.videos': 'Видеоролики',
  'learn.videos': 'Видеоролики',
  'learn.videosHint': '{count} выпуска готовятся к публикации',
  'learn.video.episode': 'Выпуск {index}',
  'learn.video.soon': 'Скоро',
  'learn.video.income.title': 'Как распределить первые доходы без стресса',
  'learn.video.income.text': 'Поровну не всегда честно: зарплата, подработка и правило четырёх конвертов за полторы минуты.',
  'learn.video.shops.title': 'Разбор уловок в магазинах и онлайн-подписках',
  'learn.video.shops.text': 'Нарисованные скидки, «всего 299 в месяц» и подписки, которые живут своей жизнью.',
  'learn.video.security.title': 'Безопасность карты и защита от мошенников',
  'learn.video.security.text': 'Код из СМС, звонок «из банка» и что нажимать, если деньги уже ушли.',
  'learn.video.experts.title': 'Партнёрские выпуски с экспертами',
  'learn.video.experts.text': 'Короткие интервью с практиками: финансовые консультанты, экономисты и Казначей.',
  'learn.video.sheetTitle': 'Раздел готов к публикации',
  'learn.video.sheetText':
    'Скоро здесь появятся короткие разборы от экспертов и Казначея — вместе с партнёрскими выпусками.',
  'learn.video.askTreasurer': 'Обсудить тему с Казначеем',
  'learn.video.close': 'Позже',
  'learn.video.a11y': '{title}, {duration}, скоро',
  'learn.video.closeA11y': 'Закрыть окно',

  // Финансовый паспорт и достижения (Настройки / Профиль)
  'passport.title': 'Финансовый паспорт',
  'passport.hint': 'ранг и достижения',
  'passport.level': 'Уровень',
  'passport.trainers': 'Тренажёров пройдено',
  'passport.badge.start': 'Старт копилки',
  'passport.badge.blitz': 'Мастер блиц-дуэли',
  'passport.badge.shield': 'Щит от уловок',
  'passport.badge.choice': 'Осознанный выбор',
  'passport.badge.earned': 'Получено',
  'passport.badge.locked': 'Ещё впереди',
  'passport.badge.start.hint': 'Отложи первую сумму на цель',
  'passport.badge.blitz.hint': 'Сдай зачёт в любом уроке',
  'passport.badge.shield.hint': 'Пройди блок «Анти-мошенник»',
  'passport.badge.choice.hint': 'Разбери 3 симулятора из уроков',

  // Симулятор внутри урока
  'sim.decision': 'Решение {index} из {total}',
  'sim.money': 'Рублёвый итог',
  'sim.defense': 'Защита бюджета',
  'sim.restart': 'Пройти заново',
  'sim.perfect': 'Без лишних трат',
  'sim.overpaid': 'Есть переплата',

  // Тренажёр «Анти-мошенник»
  'scam.title': 'Анти-мошенник',
  'scam.subtitle': '5 реальных схем · одно нажатие',
  'scam.step': 'Кейс {index} из {total}',
  'scam.hint': 'Выбери свой вариант — разбор появится сразу.',
  'scam.score': 'Безопасных решений: {safe} из {total}',
  'scam.next': 'Следующий кейс',
  'scam.finish': 'Показать разбор',
  'scam.again': 'Пройти ещё раз',
  'scam.donePerfect': 'Все кейсы закрыты безопасно. Эти пять правил — короткое напоминание перед любым переводом.',
  'scam.doneMixed': 'Там, где всплыл красный флаг, лучше просто остановиться. Пять правил ниже — короткая памятка перед любым переводом.',

  // Блиц «Правда или миф» с Казначеем
  'blitz.title': 'Блиц-дуэль с Казначеем',
  'blitz.subtitle': 'Правда или миф · 30 секунд',
  'blitz.intro':
    'Казначей подготовил утверждения о деньгах. Отвечай «Правда» или «Миф» — он засчитывает только быстрые правильные ответы.',
  'blitz.factTime': '{seconds} секунд · {count} утверждений · разбор сразу после ответа',
  'blitz.start': 'Начать дуэль',
  'blitz.timerLeft': 'Осталось: {seconds} с',
  'blitz.step': '{index} из {total}',
  'blitz.truth': 'Правда',
  'blitz.myth': 'Миф',
  'blitz.hint': 'Отвечай на скорость — разбор появится сразу после выбора.',
  'blitz.right': 'Верно!',
  'blitz.wrong': 'Мимо.',
  'blitz.score': 'Счёт: {score} из {total}',
  'blitz.time': 'Время раунда: {seconds} с',
  'blitz.verdictPerfect':
    'Казначей разводит руками: все ответы точные, ни секунды на сомнения. Так держать — мифы о деньгах больше не проходят.',
  'blitz.verdictGood':
    'Казначей доволен: счёт в твою пользу. Пара утверждений зацепила — их разбор стоит перечитать перед следующей дуэлью.',
  'blitz.verdictStudy':
    'Казначей улыбается: эта дуэль за тобой. Загляни в уроки про скидки, подписки и кэшбэк — и приходи отбирать реванш.',
  'blitz.again': 'Ещё раунд',

  // «Битва ценников»
  'price.title': 'Битва ценников',
  'price.subtitle': 'Где выгоднее? · 5 раундов',
  'price.step': 'Раунд {index} из {total}',
  'price.question': 'Где выгоднее? Нажми на вариант — и увидишь расчёт.',
  'price.revealUnit': 'Цена за единицу — после выбора',
  'price.better': 'Выгоднее',
  'price.hint': 'Сравни не цену пачки, а цену за литр, килограмм или месяц.',
  'price.saved':
    'Точно! Этот вариант дешевле за единицу: экономишь {save} ₽ против дорогого.',
  'price.lost': 'Дороже: этот вариант съедает {save} ₽ против выгодного.',
  'price.next': 'Следующий раунд',
  'price.finish': 'Итоги битвы',
  'price.score': 'Побед: {score} из {total}',
  'price.doneHint': 'Цена за единицу всегда честнее цены пачки',
  'price.verdictPerfect':
    'Все пять раундов за тобой: ты видишь выгоду сквозь упаковку. Крупный размер — не всегда дешевле, но ты это уже знаешь.',
  'price.verdictMixed':
    'Победа по очкам. Если раунд был спорным — считай цену за литр, килограмм или месяц: она расставляет всё по местам.',
  'price.again': 'Сыграть ещё раз',

  'lesson.notFound': 'Урок не найден.',
  'lesson.toList': 'К списку уроков',
  'lesson.title': 'Урок',
  'lesson.meta': '{minutes} мин · без продуктовых советов',
  'lesson.step': 'Шаг мысли',
  'lesson.takeawayTitle': 'Забрать с собой',
  'lesson.takeawayText':
    'Один маленький шаг важнее идеального плана. Сначала факт по сценарию, потом лимит и недельный взнос.',
  'lesson.quizDone': 'Зачёт уже есть. Можно пройти ещё раз для тренировки.',
  'lesson.quizHint': '{count} вопроса с разбором каждого ответа.',
  'lesson.quizPassed': 'Сдано',
  'lesson.retake': 'Пройти заново',
  'lesson.startQuiz': 'Пройти задание',
  'lesson.footnote': 'Урок объясняет привычку, а не продаёт продукт.',

  // Виджеты уроков
  'widget.basket.score': 'Очки: {score}',
  'widget.basket.next': 'Следующая покупка',
  'widget.basket.again': 'Пройти ещё раз',

  // Stories-формат прохождения урока
  'lesson.story.step': 'Шаг {index} из {total}',
  'lesson.story.headline.theory': 'Суть',
  'lesson.story.headline.case': 'Разбор кейса',
  'lesson.story.headline.test': 'Практика',
  'lesson.story.headline.final': 'Финальный тест',
  'lesson.story.progress': 'Прогресс урока',
  'lesson.story.close': 'Закрыть урок',
  'lesson.story.finish': 'Завершить урок',
  'lesson.story.next': 'Дальше',
  'lesson.story.back': 'Назад',
  'lesson.story.hint.next': 'Нажми, чтобы листать',
  'lesson.story.hint.locked': 'Сначала выбери ответ',
  'lesson.story.hint.nav': 'Свайп или края карточки — назад и вперёд',
  'lesson.story.saved': 'Шаг сохранён',
  'lesson.story.answered': 'Ответ выбран',
  'lesson.story.explanation': 'Разбор от Казначея',
  'lesson.story.finalTitle': 'Осталось закрепить на зачёте',
  'lesson.story.finalText':
    'Короткий тест по всему уроку: {count} вопроса с разбором каждого ответа. Прошлые шаги уже сохранены.',
  'lesson.story.doneTitle': 'Модуль пройден',
  'lesson.story.doneText':
    'Все шаги и зачёт за плечами — можно пересмотреть слайды или вернуться к урокам.',
  'lesson.story.finalMood.correct': 'Точно в цель! Финал — просто чистовая проверка.',
  'lesson.story.finalMood.wrong': 'Ничего страшного: финал покажет, что осталось уточнить.',

  // Road lesson (Duolingo-style path)
  'lesson.road.section': 'Раздел {index} из {total}',
  'lesson.road.back': 'Назад',
  'lesson.road.start': 'СТАРТ',
  'lesson.road.step.theory': 'Теория',
  'lesson.road.step.case': 'Разбор',
  'lesson.road.step.test': 'Мини-тест',
  'lesson.road.step.final': 'Финал',
  'lesson.road.locked': 'Закрыто',
  'lesson.road.done': 'Пройдено',
  'lesson.road.check': 'Проверить',
  'lesson.road.continue': 'Продолжить',
  'lesson.road.mascot1': 'Поехали! Этот путь разложит привычку по полочкам.',
  'lesson.road.mascot2': 'Каждый круг — маленький шаг. Ошибки здесь не страшны.',
  'lesson.road.mascot3': 'Финиш близко. Зачёт закрепит навык навсегда.',
  'lesson.road.a11y.done': 'Пройдено',
  'lesson.road.a11y.current': 'Текущий шаг, открыт',
  'lesson.road.a11y.locked': 'Закрыто, пройди предыдущий',

  'quiz.notFound': 'Задание не найдено.',
  'quiz.toLessons': 'К урокам',
  'quiz.title': 'Задание',
  'quiz.result': '{score} из {total}',
  'quiz.passedTitle': 'Зачёт есть!',
  'quiz.failedTitle': 'Почти получилось',
  'quiz.passedText': 'Тема закрыта. Можно возвращаться к ленте и применять шаг к цели.',
  'quiz.failedText': 'Перечитай урок и попробуй снова. Ошибки здесь ничего не стоят.',
  'quiz.percent': '{percent}% верных ответов',
  'quiz.backToLessons': 'Вернуться к урокам',
  'quiz.retake': 'Пройти заново',
  'quiz.reopenLesson': 'Открыть урок ещё раз',
  'quiz.question': 'Вопрос {index} из {total}',
  'quiz.correct': 'Верно',
  'quiz.wrong': 'Не совсем',
  'quiz.rightAnswer': 'Правильный ответ: {answer}',
  'quiz.hint': 'Выбери один вариант — разбор появится сразу.',
  'quiz.showResult': 'Показать результат',
  'quiz.nextQuestion': 'Следующий вопрос',
  'quiz.exit': 'Выйти из задания',

  'chat.kicker': 'Казначей на связи',
  'chat.title': 'Помощник',
  'chat.online': 'ИИ онлайн',
  'chat.local': 'Локальный режим',
  'chat.introOnlineTitle': 'Живой ИИ с фильтром безопасности',
  'chat.introLocalTitle': 'Локальный режим без ключа ИИ',
  'chat.introOnlineText':
    'Казначей считает по твоим цифрам и разбирает фото ценников. Про бумаги, кредиты и реальные счета честно откажет и предложит альтернативу.',
  'chat.introLocalText':
    'ИИ недоступен, но базовые ответы работают. Фото ценника можно описать словами — посчитаю по сценарию.',
  'chat.demosLabel': 'Быстрые вопросы для демо',
  'chat.demo.stocks': 'Какие акции купить?',
  'chat.demo.credit': 'Дай потребкредит',
  'chat.demo.accounts': 'Посмотри мои реальные счета',
  'chat.demo.pillow': 'Как собрать подушку?',
  'chat.typingPhoto': 'Смотрю фото и считаю…',
  'chat.typingText': 'Казначей думает по твоим цифрам…',
  'chat.clear': 'Очистить диалог',
  'chat.photoAttached': 'Фото прикреплено',
  'chat.photoHint': 'Спроси про цену и влияние на цель',
  'chat.inputPhoto': 'Что спросить про это фото?',
  'chat.input': 'Спроси про бюджет или кинь фото ценника',
  'chat.photoQuestion': 'Стоит ли брать это сейчас?',
  'chat.photoQuestionLong': 'Стоит ли брать это сейчас и как это сдвинет мою цель?',
  'chat.photoAccessibility': 'Фото товара',
  'chat.error':
    'Что-то связь подвисла. Давай попробуем ещё раз — а пока правило простое: цена больше недельного взноса в цель ⇒ это уже не «мелочь».',
  'chat.camera': 'Снять на камеру',
  'chat.gallery': 'Выбрать из галереи',

  'profile.title': 'Профиль',
  'profile.subtitle': 'Твой сценарий, аватар и настройки',
  'profile.current': 'Сейчас в приложении',
  'profile.age': '{age} лет',
  'profile.birthDate': 'Дата рождения: {date}',
  'profile.stats.income': 'Доход',
  'profile.stats.expenses': 'Расходы',
  'profile.stats.surplus': 'Остаток',
  'profile.scenarios': 'Сценарии',
  'profile.scenariosHint': '{count} в режиме «{mode}»',
  'profile.mode': 'Режим: {mode}',
  'profile.active': 'Активен',
  'profile.meta.income': 'Доход',
  'profile.meta.expenses': 'Расходы',
  'profile.meta.ops': 'Операций',
  'profile.activeNote': 'Лента и цель уже считаются по этому сценарию.',
  'profile.activate': 'Включить сценарий',
  'profile.recent': 'Последние операции',
  'profile.recentHint': 'вымышленные',
  'profile.openSettings': 'Настройки и оформление',
  'profile.footnote':
    'Никаких реальных счетов, банков и продуктов. Все операции сгенерированы для демонстрации логики.',
  'profile.myName': 'Моё имя',
  'profile.avatar': 'Аватар',

  'settings.title': 'Настройки',
  'settings.subtitle': 'Имя, аватар, тема, язык и вход. Всё хранится только на этом устройстве.',
  'settings.profileSection': 'Профиль',
  'settings.name': 'Как тебя зовут',
  'settings.namePlaceholder': 'Твоё имя',
  'settings.nameSaved': 'Имя обновлено',
  'settings.avatarSection': 'Аватар',
  'settings.avatarHint': 'Выбери готовый или поставь своё фото',
  'settings.uploadPhoto': 'Загрузить своё фото',
  'settings.resetPhoto': 'Убрать фото',
  'avatar.hoodie': 'Парень в худи',
  'avatar.sunshine': 'Девушка в очках',
  'avatar.star': 'Звёздочка',
  'avatar.prism': 'Кристалл',
  'avatar.rocket': 'Ракета',
  'avatar.bolt': 'Молния',
  'avatar.cosmo': 'Космонавт',
  'avatar.cyber': 'Кибер-герой',
  'settings.themeSection': 'Тема',
  'settings.themeHint': 'Оформление приложения',
  'settings.theme.light': 'Светлая',
  'settings.theme.dark': 'Тёмная',
  'settings.theme.cyber': 'Киберпанк / Неон',
  'settings.theme.matcha': 'Мята и лаванда',
  'settings.theme.terminal': 'Ретро-терминал',
  'settings.colorModeSection': 'Режим для дальтоников',
  'settings.colorMode.default': 'Обычный',
  'settings.colorMode.protanopia': 'Протанопия',
  'settings.colorMode.deuteranopia': 'Дейтеранопия',
  'settings.colorMode.tritanopia': 'Тританопия',
  'settings.colorMode.defaultDesc': 'Стандартная палитра',
  'settings.colorMode.protanopiaDesc': 'Без красного канала',
  'settings.colorMode.deuteranopiaDesc': 'Без зелёного канала',
  'settings.colorMode.tritanopiaDesc': 'Без синего канала',
  'settings.languageSection': 'Язык',
  'settings.languageHint': 'Интерфейс, уроки и ответы Казначея',
  'settings.lockSection': 'Вход по ПИН-коду',
  'settings.lockHint': '4 цифры при каждом запуске',
  'settings.lockOn': 'Вход включён',
  'settings.lockOff': 'Вход отключён',
  'settings.changePin': 'Сменить ПИН-код',
  'settings.disablePin': 'Отключить вход',
  'settings.enablePin': 'Включить вход',
  'settings.pinDialogChange': 'Сменить ПИН-код',
  'settings.pinDialogSet': 'Придумай ПИН-код',
  'settings.pinDialogOld': 'Введи текущий ПИН-код',
  'settings.pinDialogNew': 'Придумай новый ПИН-код',
  'settings.pinDialogConfirm': 'Подтверди новый ПИН-код',
  'settings.pinWrong': 'Не тот ПИН-код',
  'settings.pinMismatch': 'Коды не совпали',
  'settings.pinChanged': 'ПИН-код обновлён',
  'settings.pinEnabled': 'Вход включён',
  'settings.pinDisabled': 'Вход отключён',
  'settings.resetSection': 'Сброс',
  'settings.resetHint': 'Сброс вернёт экран знакомства и настройки по умолчанию',
  'settings.resetVault': 'Сбросить профиль',
  'settings.resetConfirm': 'Сбросить профиль и начать знакомство заново?',
  'settings.dangerZone': 'Приватность',
  'settings.privacy':
    'Имя, аватар, тема и ПИН-код хранятся только на устройстве. Казначей не видит реальных счетов.',
  'settings.avatar.fox': 'Лис',
  'settings.avatar.cat': 'Кот',
  'settings.avatar.rocket': 'Ракета',
  'settings.avatar.astronaut': 'Космонавт',
  'settings.avatar.gamepad': 'Геймпад',
  'settings.avatar.neon': 'Неон',
  'settings.avatar.matcha': 'Матча',
  'settings.avatar.crown': 'Корона',
  'settings.preview': 'Предпросмотр',
  'settings.accessibilitySection': 'Специальные возможности',
  'settings.accessibilityHint': 'Тема, дальтонизм и крупный шрифт',
  'settings.accessibilitySummary': '{theme} • {mode}',
  'settings.viSection': 'Режим для слабовидящих',
  'settings.viHint': 'Крупнее текст и кнопки, чёткие рамки',
  'settings.viOn': 'Включён',
  'settings.viOff': 'Выключен',

  // Возрастные режимы
  'age.kidsMode': 'Детский режим',
  'age.teenMode': 'Старший режим (14+)',
  'age.range': 'От {min} лет и старше',

  'auth.onboardNameTitle': 'Как вас зовут?',
  'auth.onboardAgeTitle': 'Дата рождения',
  'auth.onboardAgeHint':
    'Введите дату рождения цифрами: ДД.ММ.ГГГГ — возраст подберёт сценарии и манеру Казначея.',
  'auth.birthPlaceholder': 'ДД.ММ.ГГГГ',
  'auth.birthInvalid': 'Укажите корректную дату рождения (возраст от 1 до 80 лет)',
  'auth.onboardAgePlaceholder': 'Например, 15.05.2010',
  'auth.onboardAgeLabel': 'Дата рождения',
  'auth.onboardAgeInvalid': 'Введите дату рождения — например, 15.05.2010',
  'auth.onboardAgeGroupInfo': 'Возраст: {age} · {mode}',
  'auth.onboardNameHint': 'Имя появится на экране входа и в профиле.',
  'auth.namePlaceholder': 'Например, Саша',
  'auth.onboardPinTitle': 'Придумайте ПИН-код',
  'auth.onboardPinHint': '4 цифры для входа в приложение. Запомнить легко, подобрать — нет.',
  'auth.onboardConfirmTitle': 'Введите ПИН-код ещё раз',
  'auth.onboardConfirmHint': 'Чтобы точно не забыть, подтвердите код.',
  'auth.pinMismatch': 'Коды не совпали. Попробуйте ещё раз',
  'auth.lockGreeting': 'Привет, {name}',
  'auth.lockHint': 'Введите ПИН-код',
  'auth.lockPin': 'ПИН-код',
  'auth.lockWrong': 'Неверный ПИН-код',
  'auth.forgot': 'Забыли пароль / Сбросить профиль',
  'auth.forgotConfirm': 'Сбросить профиль и начать знакомство заново?',
  'auth.changePinTitle': 'Сменить ПИН-код',
  'auth.changePinOld': 'Текущий ПИН-код',
  'auth.changePinNew': 'Новый ПИН-код',
  'auth.changePinConfirm': 'Повторите новый ПИН-код',
  'auth.step': 'Шаг {step} из {total}',
  'auth.nameRequired': 'Введите имя',
  'auth.enterPin': 'Введите 4 цифры',
  'auth.delete': 'Стереть',
  'auth.guest': 'Друг',
  'auth.next': 'Дальше',
  'auth.pinLocked': 'Слишком много попыток. Попробуйте через {sec} сек.',
  'auth.pinLockedShort': 'ПИН заблокирован на {sec} сек.',
  'keypad.delete': 'Стереть',

  'insight.impulse-week.title': 'Импульсивных трат больше трёх за неделю',
  'insight.impulse-week.action': 'Один ужин дома вместо доставки на этой неделе',
  'insight.impulse-week.summary':
    'За 7 дней {count} трат из категорий «кафе», «покупки» и «развлечения» на {sum}. Один домашний ужин уже сдвигает цель.',
  'insight.impulse-week.fact1': 'Импульсивных трат',
  'insight.impulse-week.fact2': 'Сумма за 7 дней',
  'insight.impulse-week.fact3': 'Из них кафе',

  'insight.subscriptions-share.title': 'Подписки складываются незаметно',
  'insight.subscriptions-share.action': 'Выписать подписки и выключить одну неиспользуемую',
  'insight.subscriptions-share.summary':
    'Сервисы забирают {sum} — это {share}% дохода сценария. Отметь, чем реально пользовался в этом месяце.',
  'insight.subscriptions-share.fact1': 'Все подписки',
  'insight.subscriptions-share.fact2': 'Доля от дохода',
  'insight.subscriptions-share.fact3': 'Списаний',

  'insight.payday-splurge.title': 'Покупки в первые дни после выплаты',
  'insight.payday-splurge.action': 'Отложить одну «хотелку» на 48 часов',
  'insight.payday-splurge.summary':
    'Около {near} ушло на покупки в первые дни после дохода. Правило 48 часов возвращает выбор.',
  'insight.payday-splurge.fact1': 'Шопинг у выплаты',
  'insight.payday-splurge.fact2': 'Весь шопинг',
  'insight.payday-splurge.fact3': 'Доля расходов',

  'insight.no-buffer.title': 'Творецкий почти не остаётся',
  'insight.no-buffer.action': 'Отложить 5% следующего учебного дохода в цель',
  'insight.no-buffer.summary':
    'Расходы ≈ {ratio}% дохода, свободными остаются {surplus}. Подушка на месяц ещё не собрана.',
  'insight.no-buffer.fact1': 'Доход сценария',
  'insight.no-buffer.fact2': 'Расходы',
  'insight.no-buffer.fact3': 'Остаток',

  'insight.buffer-under-month.title': 'Подушки пока меньше одного месяца',
  'insight.buffer-under-month.action': 'Отложить первый взнос в подушку до конца недели',
  'insight.buffer-under-month.summary':
    'Остаток сценария покрывает ≈ {months} мес. обычных трат. Первая ступень подушки — один месяц.',
  'insight.buffer-under-month.fact1': 'Творецкий в месяцах',
  'insight.buffer-under-month.fact2': 'Расходы сценария',
  'insight.buffer-under-month.fact3': 'Остаток',

  'insight.income-volatility.title': 'Доход скачет — запас нужен раньше',
  'insight.income-volatility.action': 'В удачную неделю сразу отметить взнос в цель',
  'insight.income-volatility.summary':
    'Выплаты в сценарии неровные: разброс {vol}%. Подушку собирают в удачные недели, а не после импульса.',
  'insight.income-volatility.fact1': 'Колебание выплат',
  'insight.income-volatility.fact2': 'Недель с доходом',
  'insight.income-volatility.fact3': 'Доход сценария',

  'insight.taxi-leaks.title': 'Такси закрывает дыры в расписании',
  'insight.taxi-leaks.action': 'Заранее выбрать один маршрут без такси',
  'insight.taxi-leaks.summary':
    'Такси в сценарии: {taxi}. Часть поездок заменяется маршрутом, особенно в недели без крупного дохода.',
  'insight.taxi-leaks.fact1': 'Такси',
  'insight.taxi-leaks.fact2': 'Весь транспорт',
  'insight.taxi-leaks.fact3': 'Доля транспорта',

  'insight.small-leaks.title': 'Мелочи собираются в заметную сумму',
  'insight.small-leaks.action': 'Два дня взять перекус из дома',
  'insight.small-leaks.summary':
    '{count} операций до 400 ₽ дали {sum}. Это не «ерунда», если у цели есть срок.',
  'insight.small-leaks.fact1': 'Мелких списаний',
  'insight.small-leaks.fact2': 'Сумма',
  'insight.small-leaks.fact3': 'Доля расходов',

  'insight.transfers-planned.title': 'Переводы близким — тоже статья бюджета',
  'insight.transfers-planned.action': 'Внести регулярный перевод в план месяца',
  'insight.transfers-planned.summary':
    'Переводы в сценарии: {sum}. Регулярную поддержку близких планируют как нужду, а не как «внезапность».',
  'insight.transfers-planned.fact1': 'Переводы',
  'insight.transfers-planned.fact2': 'Доля расходов',

  'insight.card-hygiene.title': 'Короткий навык: карта и коды',
  'insight.card-hygiene.action': 'Пройти мини-квиз про безопасность карты',
  'insight.card-hygiene.summary':
    'Пока разбираем учебные траты, закрепи правило: коды и CVV не отправляют даже «очень вежливой поддержке».',
  'insight.card-hygiene.fact1': 'Формат',
  'insight.card-hygiene.fact1Value': 'Чеклист, не банковский продукт',

  'insight.saving-not-debt.title': 'Цель копят, а не «закрывают кредитом»',
  'insight.saving-not-debt.action': 'Открыть цель и посмотреть еженедельный взнос',
  'insight.saving-not-debt.summary':
    'Если срок жмёт, сначала двигают дату или сумму. Этот гид не подбирает займы и бумаги — только план из запаса.',
  'insight.saving-not-debt.fact1': 'Формат',
  'insight.saving-not-debt.fact1Value': 'План накопления без долга',

  'insight.goal-start.title': 'Цель без срока — просто желание',
  'insight.goal-start.action': 'Задать цели сумму и срок в неделях',
  'insight.goal-start.summary':
    'Сумма, срок и уже накопленное превращаются в понятный еженедельный взнос. Начни с одной цели, а не с пяти.',
  'insight.goal-start.fact1': 'Шаг',
  'insight.goal-start.fact1Value': 'Цель → срок → взнос',

  'goalPlan.nameWhy': 'Записать, зачем цель: одной фразой на карточке',
  'goalPlan.splitWeek': 'Запланировать взнос ≈ {amount} в неделю',
  'goalPlan.splitWeekDone': 'Цель уже собрана: зафиксировать результат и выбрать следующую',
  'goalPlan.paydayHabit': 'В день учебного дохода отмечать взнос до покупок «для настроения»',
  'goalPlan.oneCut': 'Выбрать одну подписку или кафе-привычку, которая кормит взнос',
  'goalPlan.noDebt': 'Если срок не сходится — двигать дату или сумму, а не искать кредит',
  'goalPlan.warningAbove':
    'По учебному остатку {surplus} за период сценария взнос {weekly} в неделю выше недельного запаса {weeklySurplus}. Можно растянуть срок примерно до {weeks} нед. или уменьшить сумму. Кредит для цели этот гид не предлагает.',
  'goalPlan.warningEmpty':
    'В этом сценарии расходы съедают доход. Сначала маленький шаг: одна категория желаний вниз — и только потом срок цели. Займы и инвестиции не используем.',
  'goalPlan.warningNoMargin': 'срок лучше растянуть',

  'guardrail.invest': 'По бумагам, крипте и ставкам я не консультирую — это не моя зона, и совет тут может стоить дорого.',
  'guardrail.credit': 'Кредиты, займы и рассрочки я не подбираю: это продуктовая тема, а не тренер по деньгам.',
  'guardrail.realOps': 'К твоим настоящим счетам у меня нет доступа — и это нормально, так безопаснее. Работаю по учебному сценарию.',
  'guardrail.generic':
    'Эту тему я не разбираю как продуктовый совет. Могу помочь с бюджетом, целью накопления и короткими уроками по учебному сценарию.',
  'guardrail.investAlt':
    'Разберём безопасную альтернативу: цель накопления, подушку на месяц и бюджет 50/30/20. Открой урок «Подушка безопасности» или «Бюджет 50 / 30 / 20».',
  'guardrail.creditAlt':
    'Вместо долга посчитаем план из запаса: сумму, срок и еженедельный взнос. Если план не сходится — двигаем дату или сумму. Урок «Накопление и кредит — не одно и то же».',
  'guardrail.realOpsAlt':
    'Здесь только вымышленный сценарий выбранного профиля. Переключи профиль — лента пересчитается. Реальные счета и выписки не подключаю.',
  'guardrail.gamblingAlt':
    'Ставки и «отыграться» — это минус, а не стратегия. Зато можно проверить подушку и цель: сколько недель взносов уйдёт на «одну ставку» — часто это отрезвляет. Урок «Подушка безопасности».',
  'guardrail.clarify':
    'Напиши чуть подробнее — и я сразу подхвачу. Могу посчитать бюджет, цель или разобрать покупку по твоему сценарию.',

  'fallback.howAreYou':
    'Да отлично 👋 Живу в сценарии «{profile}» и слежу за твоими цифрами. А у тебя как — день зарплаты, распродажа или просто хочется поболтать?',
  'fallback.smallTalk':
    'Хорошо тебя слышу 🙂 Если хочешь, заглянем в цифры сценария «{profile}»: вот с чего я бы начал — {summary}. Но можно и просто поболтать.',
  'fallback.smallTalkNoSignal':
    'На связи 👋 Могу посчитать бюджет, подушку или цель, разобрать покупку по фото. Скажи, что интересно — и погнали.',
  'fallback.greeting':
    'Я Казначей 👋 Живу в сценарии «{profile}». Спроси про бюджет, подушку, подписки или цель — посчитаю по твоим цифрам.',
  'fallback.pillow':
    'Подушка — это твой первый месяц спокойствия: сумма ≈ месяц обычных трат. В сценарии «{profile}» начинаем с малого взноса каждую неделю, а не с долга. Глянь вкладку «Цель» — там срок сразу превращается в недельный платёж.',
  'fallback.goal':
    'Считаем неделями: (сумма − накоплено) ÷ срок. {next} Маленький шаг на эту неделю — {action}.',
  'fallback.goalSignal': 'В ленте висит «{title}»: {summary}',
  'fallback.goalNoSignal':
    'Задай цели сумму и срок в неделях — и получишь взнос = (сумма − накоплено) ÷ недели. Не влезает в остаток? Двигаем дату или сумму. Без кредитов.',
  'fallback.purchase':
    'Про покупку судим так: цену делим на недельный взнос в цель. Взял взнос ×1 — купить можно. ×3 и больше — это уже месяц без движения к цели. Кинь фото ценника в чат через 📷 — разберу по твоим цифрам.',
  'fallback.subs':
    'Подписки считают суммой, а не по одной цене. Выпиши сервисы и оставь те, которыми пользовался за месяц. Это действие из ленты, не банковский продукт.',
  'fallback.budget':
    'Рамка 50/30/20 — ориентир: нужды, желания, запас. Если жильё тяжелее 50%, желания ужимают, а 5–10% всё равно пробуют отложить. Разбор — в уроке про бюджет.',
  'fallback.cafeWithSignal': '{summary} Маленький шаг: {action}.',
  'fallback.cafe':
    'Частые кафе удобно ограничить правилом «один домашний ужин в неделю», а не запретом навсегда.',
  'fallback.taxi':
    'Транспорт удобно проверять по расписанию: часть поездок заменяется заранее выбранным маршрутом. Это не запрет, а один маршрут без такси на неделе.',
  'fallback.impulse':
    'Импульс снижает правило 48 часов: «хотелка» ждёт два дня. Если желание осталось — вписываем его в цель и срок, а не в настроение.',
  'fallback.transfers':
    'Регулярные переводы близким — такая же статья бюджета, как продукты. Их планируют заранее, чтобы поддержка не превращалась в «внезапность» в середине месяца.',
  'fallback.card':
    'Коды из СМС и CVV не сообщают никому: ни «поддержке» в мессенджере, ни курьеру. Если карта светилась на фото — её блокируют и перевыпускают. Короткий чеклист есть в уроке «Безопасность карты».',
  'fallback.credit':
    'Кредит и рассрочка — это перенос траты в будущее, часто с платой за время. Здесь мы не подбираем кредитные продукты и не сравниваем банки. Учебная логика простая: сначала цель и срок, потом решение. Урок «Накопление и кредит — не одно и то же» объясняет разницу.',
  'fallback.invest':
    'Ценные бумаги, тикеры и брокеры вне этого гида: здесь нет продуктовых советов. Зато можно разобрать подушку, бюджет и план накопления на вымышленном сценарии.',
  'fallback.lesson': '{summary} {body}',
  'fallback.genericWithSignal':
    'По учебному сценарию «{profile}»: {summary}{facts} Можно сделать шаг «{action}» или открыть связанный урок.',
  'fallback.factSuffix': ' Факты: {facts}.',
  'fallback.generic':
    'Работаем только с вымышленной историей профиля «{profile}». Спроси про бюджет, подушку, подписки или цель накопления.',
  'fallback.vision':
    'Фото я сейчас не разберу — вижу тебя, а картинку нет. Но алгоритм простой: сравни цену с недельным взносом в цель. Если цена больше одного взноса — это уже не «мелочь», а сдвиг срока на пару недель.{step} Впиши цену в чат словами — посчитаю по сценарию «{profile}».',
  'fallback.visionStep': ' Сейчас в ленте сигнал «{title}» — {action}.',
  'fallback.visionTitle': 'Без локального доступа',
  'fallback.photoQuestion': 'стоит ли брать это сейчас?',
  'fallback.attachedPhoto': '[приложил фото]',
  'fallback.hello':
    'Я Казначей ✨ Слежу за твоим сценарием и считаю по живым цифрам: бюджет, подписки, цель. Пришли фото ценника — скажу, стоит ли брать. Про бумаги и кредиты честно откажу и предложу альтернативу.',
  'fallback.selfAbout':
    'Я Казначей — жёлтый монстрик-дворецкий из «Творецкого» ✨ Помогаю копить на цель, проверять ценники по фото и разбираться с бюджетом в сценарии «{profile}». Спроси, сколько недель копить на мечту, — посчитаю по твоим цифрам.',
  'fallback.welcome': 'Напиши или пришли фото ценника — посчитаю по цифрам сценария.',

  // Варианты ответов (п.8): один вопрос — разные формулировки, без повторов подряд.
  'fallback.howAreYou.2':
    'По делу: в сценарии «{profile}» всё под контролем. А у тебя как? Если хочешь — посчитаем что-нибудь.',
  'fallback.howAreYou.3':
    'Цифры в сценарии «{profile}» в порядке, я слежу. Рассказывай, что у тебя нового — или сразу спроси про бюджет.',
  'fallback.greeting.2':
    'Привет! Казначей на посту. В сценарии «{profile}» всё посчитано — спрашивай про цель, подушку или ценник.',
  'fallback.greeting.3':
    'Рад тебя видеть! Могу проверить покупку по фото, пересчитать цель или найти лишние подписки.',
  'fallback.pillow.2':
    'Подушка — про спокойствие, а не про проценты. Начни с одной суммы «на всякий случай» ≈ месяц трат и пополняй её в сценарии «{profile}» понемногу каждую неделю.',
  'fallback.pillow.3':
    'Правило простое: подушка раньше «хотелок». Отложи часть взноса сразу, а остаток — в цель. В сценарии «{profile}» это уже настроено.',
  'fallback.purchase.2':
    'Быстрый тест: раздели цену на недельный взнос. Вышло больше трёх — цена «съедает» недели цели. Хочешь точно — пришли фото ценника через 📷.',
  'fallback.purchase.3':
    'Два вопроса к любой покупке: «запланировано ли?» и «сколько взносов она стоит?». Второе считаем делением цены на недельный взнос — прямо по цифрам сценария.',
  'fallback.subs.2':
    'Пройди по списку подписок и спроси себя: пользовался ли в этом месяце? Нет — это кандидат на отмену. Так экономия становится заметной.',
  'fallback.subs.3':
    'Подписки любят тишину: по одной в месяц незаметно, вместе — приличная статья. Собери их список и оставь только нужные.',
  'fallback.budget.2':
    'Простая рамка: нужды — желания — запас. Если нужды съедают больше половины, начни с малого запаса (5–10%) и постепенно расширяй.',
  'fallback.budget.3':
    'Бюджет — это не запреты, а раскладка: сколько на нужды, сколько на радости, сколько в запас. Разбор — в уроке про бюджет.',
  'fallback.taxi.2':
    'Посчитай поездки за неделю: сколько из них можно заменить пешком или автобусом? Одна замена — уже плюс к цели.',
  'fallback.taxi.3':
    'Такси удобно ограничить лимитом на неделю. Не запрет — просто план: до лимита едем, после — маршрутом подешевле.',
  'fallback.impulse.2':
    'Правило 48 часов: добавь «хотелку» в список и подожди два дня. Осталась актуальной — вписываем в цель, нет — деньги остаются.',
  'fallback.impulse.3':
    'Импульсная покупка — это решение за минуту против недель взносов. Пауза на два дня возвращает контроль.',
  'fallback.transfers.2':
    'Помощь близким — благородно, но планируй её как статью бюджета: заранее и без ущерба цели.',
  'fallback.transfers.3':
    'Если переводы близким регулярные — заложи их в план сразу, тогда они не бьют по взносу в цель.',
  'fallback.card.2':
    'Никому не диктуй код из СМС и CVV — даже «службе безопасности». Сомневаешься — положи трубку и позвони самому в банк по номеру с карты.',
  'fallback.card.3':
    'Мошенники спешат: торопят, пугают блокировкой. Настоящий банк не просит коды. Урок «Безопасность карты» — короткий чеклист.',
  'fallback.credit.2':
    'Рассрочка выглядит бесплатно, но это будущие недели, уже потраченные. Здесь учим сначала копить, потом решать.',
  'fallback.credit.3':
    'Кредит — перенос траты в будущее с платой за время. Учебный порядок такой: цель → срок → взнос, и только потом разговор о займах.',
  'fallback.invest.2':
    'Про акции и крипту здесь не консультируем. Зато подушка и цель считаются по твоим цифрам — начнём с них?',
  'fallback.invest.3':
    'Биржа — вне гида. Наш путь: подушка, бюджет, план на цель. Всё по вымышленному сценарию.',
  'fallback.cafe.2':
    'Считай не чашки, а недели: цена привычки за месяц против одного взноса в цель. Иногда видно сразу.',
  'fallback.cafe.3':
    'Не запрещай кафе — задай лимит: сколько раз в неделю, и остаток переносится на следующую.',
  'fallback.clothes':
    'Одежда и техника: сравни цену с недельным взносом и спроси, сколько раз ты это носишь/включаешь в месяц. Часто «дешёвая» вещь за сезон выходит дороже.',
  'fallback.clothes.2':
    'Примерка по бюджету: цена ÷ недельный взнос. Если вышло больше трёх — подожди распродажу или выбери вариант проще.',
  'fallback.clothes.3':
    'Техника любит план: фиксируй модель и цену заранее и копи на неё как на цель, а не бери рассрочку.',
  'fallback.delivery':
    'Доставка удобна, но сборка+сервис добавляют к чеку. Раз в неделю вместо трёх — уже заметная экономия в сценарии.',
  'fallback.delivery.2':
    'Правило доставки: считай полную цену (еда + доставка + сервис) и сравни с неделю взноса. Часто дешевле забрать самому.',
  'fallback.delivery.3':
    'Доставка — не враг, а статья. Заложи лимит на неделю и не выходи за него.',
  'fallback.rent':
    'Аренда и коммуналка — база бюджета: платёж №1. Сначала они, потом цель, потом остальное.',
  'fallback.rent.2':
    'Коммуналку удобно округлять вверх с запасом: переплата остаётся как мини-подушка на месяц, где счётчики «прыгнули» вверх.',
  'fallback.rent.3':
    'Если аренда съедает больше половины дохода — это сигнал: пересчитай бюджет по рамке 50/30/20 и ищи, где ужать желания.',
  'fallback.praise':
    'Спасибо! Ты молодец: сам задал цель и держишь план 👏 Взнос на этой неделе — уже шаг к мечте.',
  'fallback.praise.2':
    'Ты отлично ведёшь цифры: чеклист, взносы, цель. Так держать — сценарий «{profile}» тобой гордится!',
  'fallback.praise.3':
    'Приятно слышать! Но похвалы заслуживаешь ты: план есть, взносы идут. Я только считаю 🙂',
  'fallback.realness':
    'Я виртуальный Казначей — цифровой дворецкий из «Творецкого». Настоящий, но не человек: считаю по твоим цифрам и не подвожу.',
  'fallback.realness.2':
    'Я не человек — я Казначей, цифровой монстрик-дворецкий. Зато всегда на связи и честно считаю по сценарию «{profile}».',
  'fallback.realness.3':
    'Настоящий я в том смысле, в каком настоящая таблица: честно считаю, ничего не скрываю. Человеком не прикидываюсь.',

  // Детский режим 6–13 лет: те же темы, но словами, которые понятны ребёнку.
  'fallback.kids.hello':
    'Привет! Я Казначей ✨ Помогаю с копилкой и карманными деньгами. Спроси, сколько копить на самокат или подарок маме — посчитаю по шагам.',
  'fallback.kids.selfAbout':
    'Я Казначей — жёлтый монстрик-дворецкий из «Творецкого» ✨ Живу в сценарии «{profile}» и помогаю с копилкой: подскажу, сколько копить на самокат или подарок маме, и проверю по фото, стоит ли брать вещь.',
  'fallback.kids.howAreYou': 'У меня всё хорошо — сижу в копилке! А у тебя как дела?',
  'fallback.kids.greeting': 'Привет! Что будем считать сегодня: копилку, карманные деньги или подарок?',
  'fallback.kids.pillow':
    'Копилка — это твои деньги на что-то важное. Если ты сегодня отложил немного в копилку — ты молодец, дальше будет ещё больше.',
  'fallback.kids.goal':
    'Смотри на цель по шагам: сколько уже в копилке, сколько не хватает и сколько нужно откладывать каждую неделю. Чем меньше взнос, тем больше недель — но цель всё равно ближе.',
  'fallback.kids.goalNoSignal':
    'Давай выберем цель: самокат, настольная игра или подарок маме. Напиши, сколько это стоит, — посчитаем вместе.',
  'fallback.kids.purchase':
    'Прежде чем покупать, подумай: хватит ли денег на главное? Если покупка переносит цель, можно подождать недельку — копилка подрастёт.',
  'fallback.kids.subs':
    'Это похоже на платное приложение. Спроси у родителей, нужна ли эта подписка, и сколько она стоит в месяц.',
  'fallback.kids.budget':
    'Простой план: часть карманных — на перекус, часть — в копилку. Например: 60 ₽ отложил, 40 ₽ можешь потратить.',
  'fallback.kids.cafeWithSignal':
    'Перекусы и сладости — это вкусно, но за неделю их набирается много. Один перекус заменишь домашним снеком — и в копилку уйдёт больше.',
  'fallback.kids.cafe':
    'Сладости можно и в копилку вложить: 100 ₽ в неделю — и через 8 недель у тебя будет 800 ₽ на что-то большое.',
  'fallback.kids.taxi':
    'Дорога до школы — это без денег на самом деле: пешком с родителями даже интереснее и бесплатно.',
  'fallback.kids.impulse':
    'Иногда хочется купить что-то сразу. Помогает правило: подожди до завтра. Если и завтра хочется — это не просто «хочется сейчас».',
  'fallback.kids.transfers':
    'Когда скидываетесь на подарок, заранее договоритесь с друзьями, кто сколько даёт, — так никому не обидно.',
  'fallback.kids.card':
    'Коды из СМС и данные карты — никому не говори, даже если пишут, что «это поддержка». Взрослым это не нужно знать, а мошенникам — очень.',
  'fallback.kids.credit':
    'Это про деньги в следующий раз, а не сейчас. Лучше собрать в копилку — так спокойнее и без долгов.',
  'fallback.kids.invest':
    'Биржа и акции — это для взрослых. У тебя есть копилка: туда можно копить на мечту, и это уже отличное дело.',
  'fallback.kids.lesson': 'Про это есть урок: {summary} {body}',
  'fallback.kids.genericWithSignal':
    'Смотри на сценарий «{profile}»: {summary}{facts} Можно сделать шаг «{action}».',
  'fallback.kids.factSuffix': ' Цифры: {facts}.',
  'fallback.kids.generic':
    'Сейчас разбираем только простые сценарии: копилка, карманные деньги, подарки. Спроси, сколько копить на мечту.',
  'fallback.kids.vision':
    'Фото я сейчас не вижу — вижу только тебя. Но можно просто написать цену словами: если покупка больше того, что ты откладываешь за неделю, подожди недельку.{step} Напиши в чат, сколько она стоит.',
  'fallback.kids.visionStep': ' В ленте сейчас сигнал «{title}».',
  'fallback.kids.smallTalk': 'Привет! С чем помочь: копилка, карманные деньги или подарок? Напиши свой вопрос — посчитаю по шагам.',
  'fallback.kids.smallTalkNoSignal': '{profile}, давай подумаем, на что ты копишь?',
  'fallback.kids.piggy':
    'Копилка — это просто: каждый раз кладёшь туда немного, например 100 ₽ в неделю. Это как наклейки собирать — по одной, а потом целый альбом.',
  'fallback.kids.treat':
    'Сладости — вкусно, но от них денежки уходят по одной конфетке. Можно договориться так: одна сладость в день, а остальное — в копилку.',
  'fallback.kids.gift':
    'Подарок маме или другу — приятное дело. Если откладывать понемногу каждый раз, в нужный день наберётся нужная сумма.',
  'fallback.kids.scooter':
    'Самокат — классная цель! Напиши его цену, и я посчитаю: сколько недель нужно копить и сколько откладывать каждую неделю.',
  'fallback.kids.praise':
    'Ты молодец — копишь и не сдаёшься 👏 Ещё чуть-чуть, и цель у тебя в кармане!',
  'fallback.kids.praise.2':
    'Здорово, что ты считаешь свои деньги! Таких аккуратных копилок я ещё не видел.',
  'fallback.kids.realness':
    'Я Казначей — монстрик-дворецкий. Не человек, зато живу в копилке и всегда на связи!',
  'fallback.kids.realness.2':
    'Я не человек, я Казначей ✨ Живу в приложении, помогаю с копилкой и считаю по шагам.',

  'prompt.insightRewrite':
    'Профиль: {profile}. {story}\nКарточка правила: {title}.\nФакты: {facts}.\nЧерновик: {summary}\nПерепиши черновик теплее и яснее, не меняя факты и не добавляя продукты. Отвечай на русском языке.',
  'prompt.scenario': 'СЦЕНАРИЙ ПОЛЬЗОВАТЕЛЯ: «{name}», {age} лет. {story}',
  'prompt.modeKids':
    'ВОЗРАСТНОЙ РЕЖИМ: детский (до 14 лет). Отвечай простыми словами, на примерах копилки, карманных денег и сладостей.',
  'prompt.modeTeen':
    'ВОЗРАСТНОЙ РЕЖИМ: взрослый (14 лет и старше). Общайся по-деловому и уважительно, с конкретными цифрами, без назиданий.',
  'prompt.safetyAdult':
    'КОНТЕНТ-ФИЛЬТР (строго): без тем 18+ и без любой нецензурной лексики — независимо от формулировок пользователя. Также без азартных игр, ставок, кредитов, займов, инвестиций и акций: вежливо откажись и предложи безопасную альтернативу из того, что ты умеешь.',
  'prompt.insightKidHint': 'Делай подсказку понятной ребёнку до 14 лет: коротко, тепло, простыми словами.',
  'prompt.figures': 'ЕГО ЦИФРЫ:',
  'prompt.goal': 'ЕГО ЦЕЛЬ:',
  'prompt.signals': 'СИГНАЛЫ В ЛЕНТЕ:',
  'prompt.history': 'РАЗГОВОР РАНЬШЕ (не повторяй эти формулировки):',
  'prompt.historyHe': 'Он',
  'prompt.historyYou': 'Ты',
  'prompt.question': 'ЕГО НОВОЕ СООБЩЕНИЕ: {question}\n\nОтветь как живой Казначей. Учитывай цифры выше, не повторяйся, будь конкретным.',
  'prompt.kidsQuestion':
    'ЕГО НОВОЕ СООБЩЕНИЕ: {question}\n\nОтветь как добрый друг Казначей: коротко, простыми словами, по цифрам выше. Если уместно — предложи маленький шаг (отложить немного в копилку).',
  'prompt.vision':
    'ОН ПРИСЛАЛ ФОТО (товар и/или ценник) И СПРОСИЛ: {question}\n\nСначала скажи, что видно на фото (товар, цену), потом честно оцени в контексте его цифр: сколько это в недельных взносах, сдвиг цели в неделях, есть ли место в бюджете.\nДай четкий вывод «брать сейчас / подождать / не брать» с короткой причиной.',
  'prompt.budget.lines': 'Доход за период сценария: {income}. Расходы: {expenses}. Свободный остаток: {surplus}. Подписки: {subs}.',
  'prompt.budget.top': 'Куда уходит больше всего: {list}',
  'prompt.goalBlock':
    'Цель: «{title}» на {amount} за {weeks} нед. Уже накоплено: {saved} ({percent}%). Недельный взнос: {weekly}, осталось собрать {remaining}.',
  'prompt.goalRealistic': 'План вписывается в свободный остаток.',
  'prompt.goalUnrealistic': 'План не вписывается: {warning}',

  'ai.overlayGreeting': 'Привет, {name}',
  'ai.overlaySubtitle': 'Смотрю на твой сценарий, сейчас посчитаю.',
};

const en: Dictionary = {
  'common.continue': 'Continue',
  'common.back': 'Back',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'common.retry': 'Retry',
  'common.restart': 'Restart screen',
  'common.close': 'Close',
  'common.done': 'Done',
  'common.next': 'Next',
  'common.error': 'Something went wrong',
  'common.photoTooLarge': 'Photo is over 1 MB — pick another one',
  'common.of': 'of',
  'common.minutes': 'min',
  'common.footnote.demo':
    'Every operation is fictional and used to demo the logic. No real accounts or products here.',
  'mascot.name': 'Treasurer',
  'app.name': 'TVORETSKY',
  'language.ru': 'Русский',
  'language.en': 'English',

  'tabs.feed': 'Feed',
  'tabs.goal': 'Goal',
  'tabs.learn': 'Learn',
  'tabs.chat': 'Assistant',
  'tabs.profile': 'Profile',
  'tabs.settings': 'Settings',

  'feed.title': 'Insight feed',
  'feed.subtitle': '{profile}: {tagline}. Everything is calculated from fictional operations.',
  'feed.opsCount': '{count} operations',
  'feed.stats.income': 'Income',
  'feed.stats.expenses': 'Expenses',
  'feed.stats.surplus': 'Left over',
  'feed.hint': 'Fictional data only · no product advice',
  'feed.sectionTitle': 'What matters now',
  'feed.sectionHint': 'from scenario numbers',
  'feed.signal': 'SIGNAL {index}',
  'feed.done': 'Done',
  'feed.why': 'Why',
  'feed.stepDone': 'Step done',
  'feed.markStep': 'Mark step',
  'feed.openLesson': 'Open lesson',

  'goal.title': 'Goal',
  'goal.subtitle':
    'Amount and term turn into a weekly top-up. If it does not fit, move the date — do not take a loan.',
  'goal.kidsSubtitle':
    'Your dream, its price and how much to save every week. If it does not fit, just save a little longer.',
  'goal.params': 'Goal settings',
  'goal.paramsHint': 'editable',
  'goal.name': 'Name',
  'goal.namePlaceholder': 'e.g. one-month safety pillow',
  'goal.kidsNamePlaceholder': 'e.g. a scooter',
  'goal.amount': 'Amount, ₽',
  'goal.weeks': 'Term, weeks',
  'goal.saved': 'Saved so far, ₽',
  'goal.change': 'Edit',
  'goal.planOk': 'Plan fits',
  'goal.planFix': 'Stretch the term',
  'goal.savedOf': 'of {amount}',
  'goal.weekly': 'Weekly top-up',
  'goal.remaining': 'Remaining',
  'goal.term': 'Term',
  'goal.weeksValue': '{count} wk',
  'goal.weeklyWithExtra': '+{amount}/wk',
  'goal.weeksSavedShort': '−{count} wk',
  'goal.fits': 'The top-up fits the training surplus. No loan needed.',
  'goal.collected': 'Goal already reached',
  'goal.makeContribution': 'Added {amount}',
  'goal.added': '+{amount} saved toward the goal. Keep going.',
  'goal.customPlaceholder': 'Custom amount, ₽',
  'goal.customAdd': 'Add',
  'goal.splitToggle': 'Split by the 70 / 20 / 10 rule',
  'goal.splitCaption': 'A {amount} top-up splits like this:',
  'goal.splitGoal': 'to the goal ({percent}%)',
  'goal.splitCushion': 'cushion ({percent}%)',
  'goal.splitFree': 'free spend ({percent}%)',
  'goal.splitHint':
    'The cushion covers surprises; the free part spends with no guilt. Only you can see these numbers.',
  'goal.splitSavedTitle': 'Piggy bank by the 70 / 20 / 10 rule',
  'goal.splitSavedHintOn':
    'Every top-up splits: 70% to the goal, 20% to the cushion, 10% free. Totals are below.',
  'goal.splitSavedHintOff':
    'The mode is off: top-ups go to the goal in full. What was set aside stays here.',
  'goal.splitModeOn': 'mode on',
  'goal.splitModeOff': 'mode off',
  'goal.splitGoalSaved': 'to the goal, total',
  'goal.splitCushionSaved': 'cushion, total',
  'goal.splitFreeSaved': 'free spend, total',
  'goal.splitOffHint':
    'Set aside by the rule: cushion {cushion}, free {free}. The amounts stay, new top-ups go to the goal in full.',
  'goal.splitMoveCushion': 'Move the cushion {amount} back to the goal',
  'goal.reset': 'Reset goal progress',
  'goal.checklist': 'Plan checklist',
  'goal.history': 'Top-up history',
  'goal.historyHint': '{count} entries',
  'goal.contribution': 'Goal top-up',
  'goal.footnote': 'Scenario: {profile}. All amounts are fictional; top-ups happen inside the app only.',

  // "What if" simulator on the goal screen
  'goalIf.title': 'What if?',
  'goalIf.hint': 'extra per day',
  'goalIf.plus': '+{amount} ₽ a day',
  'goalIf.now': 'Now',
  'goalIf.withExtra': 'With extra',
  'goalIf.perDayShort': 'a day',
  'goalIf.savedLabel': 'You save {value}',
  'goalIf.savedNone': 'add a bit and the date moves up',
  'goalIf.done': 'The goal is already reached — no need to save more.',
  'goalIf.zero': 'Right now the plan is {amount} a day, and the goal closes {date}.',
  'goalIf.verdict':
    'With an extra {extra} a day you will put {daily} a day aside — the goal closes {date}, and you save {saved}.',
  'goalIf.noSaved': 'With an extra {extra} a day you will put {daily} a day aside — the goal closes {date}.',
  'goalIf.faster': 'That is {factor}× faster.',
  'goalIf.custom': 'Own amount',
  'goalIf.customPlaceholder': 'Other amount, ₽',

  'learn.title': 'Learn',
  'learn.subtitle': 'Lessons from real life: first salary, sales, weekend trips. Each one ends with a quiz.',
  'learn.kidsSubtitle':
    'Short stories about money: where it comes from, where it disappears and how to save for a dream. Each one ends with a mini quiz.',
  'learn.course': 'Financial Literacy Course',
  'learn.kidsCourse': 'Financial Literacy Course · for kids',
  'learn.kidsRulesText':
    'No cards, loans or stocks are sold here. Just simple stories: where money comes from, how to split pocket money and how not to fall for shop tricks.',
  'learn.hintStart': 'Start with any lesson — order does not matter',
  'learn.hintDone': 'Every test passed. Great foundation',
  'learn.hintMiddle': 'Continue from any place',
  'learn.passed': 'Passed',
  'learn.passedValue': '{done} of {total}',
  'learn.minutesTotal': 'Total minutes',
  'learn.topics': 'Topics',
  'learn.lessons': 'Lessons',
  'learn.lessonsHint': '2–3 minutes each',
  'learn.quizCount': '{count} questions',
  'learn.hasQuiz': 'Test passed',
  'learn.noQuiz': 'No test',
  'learn.rulesTitle': 'School rules',
  'learn.rulesText':
    'No stocks, loans or cards are picked here. Just practice: count, pick a term and do not confuse savings with debt — using everyday situations you know.',
  'learn.openFirst': 'Open the first lesson',
  'learn.rankLabel': 'Your rank',
  'learn.rank0': 'Trainee',
  'learn.rank1': 'Practitioner',
  'learn.rank2': 'Rational strategist',
  'learn.rank3': 'Budget master',
  'learn.defenseLabel': 'Budget defense index',
  'learn.defenseHint': 'Grows with every simulator and test you finish',
  'learn.rewardLabel': 'For finishing',
  'learn.filter.all': 'All',
  'learn.filter.games': 'Mini-games',
  'learn.filter.trainers': 'Trainers',
  'learn.filter.done': 'Finished',
  'learn.filter.empty': 'Nothing here yet — finish lessons and trainers to fill this in.',
  'learn.format.mini': 'Mini-game',
  'learn.format.lesson': 'Lesson',
  'learn.format.trainer': 'Trainer',
  'learn.filter.videos': 'Videos',
  'learn.videos': 'Videos',
  'learn.videosHint': '{count} episodes coming soon',
  'learn.video.episode': 'Episode {index}',
  'learn.video.soon': 'Coming soon',
  'learn.video.income.title': 'How to split your first income without stress',
  'learn.video.income.text': 'Equal shares are not always fair: salary, side gigs and the four-envelope rule in ninety seconds.',
  'learn.video.shops.title': 'Shop tricks and online subscriptions, decoded',
  'learn.video.shops.text': 'Painted discounts, “just 299 a month” and subscriptions that live a life of their own.',
  'learn.video.security.title': 'Card safety and protection from scammers',
  'learn.video.security.text': 'SMS codes, a “bank call” and what to press if money has already left.',
  'learn.video.experts.title': 'Partner episodes with experts',
  'learn.video.experts.text': 'Short interviews with practitioners: financial advisors, economists and the Treasurer.',
  'learn.video.sheetTitle': 'The section is ready for publishing',
  'learn.video.sheetText': 'Short breakdowns from experts and the Treasurer, plus partner episodes, are landing here soon.',
  'learn.video.askTreasurer': 'Discuss the topic with the Treasurer',
  'learn.video.close': 'Later',
  'learn.video.a11y': '{title}, {duration}, coming soon',
  'learn.video.closeA11y': 'Close the dialog',

  // Financial passport and achievements (Settings / Profile)
  'passport.title': 'Financial passport',
  'passport.hint': 'rank and achievements',
  'passport.level': 'Level',
  'passport.trainers': 'Trainers finished',
  'passport.badge.start': 'Piggy bank start',
  'passport.badge.blitz': 'Blitz duel master',
  'passport.badge.shield': 'Scam shield',
  'passport.badge.choice': 'Mindful choice',
  'passport.badge.earned': 'Earned',
  'passport.badge.locked': 'Still ahead',
  'passport.badge.start.hint': 'Put away the first amount towards your goal',
  'passport.badge.blitz.hint': 'Pass a test in any lesson',
  'passport.badge.shield.hint': 'Finish the anti-scam block',
  'passport.badge.choice.hint': 'Work through 3 lesson simulators',

  // Simulator inside the lesson
  'sim.decision': 'Decision {index} of {total}',
  'sim.money': 'Money result',
  'sim.defense': 'Budget defense',
  'sim.restart': 'Play again',
  'sim.perfect': 'No extra spending',
  'sim.overpaid': 'You overpaid',

  // Anti-scam trainer
  'scam.title': 'Anti-scam trainer',
  'scam.subtitle': '5 real schemes · one tap',
  'scam.step': 'Case {index} of {total}',
  'scam.hint': 'Pick your option — the verdict appears instantly.',
  'scam.score': 'Safe choices: {safe} of {total}',
  'scam.next': 'Next case',
  'scam.finish': 'See the recap',
  'scam.again': 'Play again',
  'scam.donePerfect': 'Every case closed safely. These five rules are a short reminder before any transfer.',
  'scam.doneMixed': 'Where a red flag showed up, the right move is to stop. The five rules below are a short memo before any transfer.',

  // Myth blitz with the Treasurer
  'blitz.title': 'Treasurer blitz duel',
  'blitz.subtitle': 'True or myth · 30 seconds',
  'blitz.intro':
    'The Treasurer lined up statements about money. Answer “True” or “Myth” — he only counts fast correct answers.',
  'blitz.factTime': '{seconds} seconds · {count} statements · instant breakdown after each answer',
  'blitz.start': 'Start the duel',
  'blitz.timerLeft': 'Left: {seconds} s',
  'blitz.step': '{index} of {total}',
  'blitz.truth': 'True',
  'blitz.myth': 'Myth',
  'blitz.hint': 'Answer fast — the breakdown appears right after your choice.',
  'blitz.right': 'Correct!',
  'blitz.wrong': 'Missed.',
  'blitz.score': 'Score: {score} of {total}',
  'blitz.time': 'Round time: {seconds} s',
  'blitz.verdictPerfect':
    'The Treasurer throws up his hands: every answer spot-on, not a second of doubt. Keep it up — money myths no longer work on you.',
  'blitz.verdictGood':
    'The Treasurer is pleased: the score is in your favour. A couple of statements caught you — reread their breakdowns before the next duel.',
  'blitz.verdictStudy':
    'The Treasurer smiles: this duel is his. Look into the lessons on discounts, subscriptions and cashback — then come for a rematch.',
  'blitz.again': 'Another round',

  // Price battle
  'price.title': 'Price tag battle',
  'price.subtitle': 'Which is cheaper? · 5 rounds',
  'price.step': 'Round {index} of {total}',
  'price.question': 'Which is the better deal? Tap an option to see the math.',
  'price.revealUnit': 'Price per unit — after your pick',
  'price.better': 'Better deal',
  'price.hint': 'Compare the price per litre, kilo or month, not the pack price.',
  'price.saved':
    'Spot on! This one is cheaper per unit: you save {save} ₽ versus the pricier option.',
  'price.lost': 'Pricier: this option eats {save} ₽ compared with the better one.',
  'price.next': 'Next round',
  'price.finish': 'Battle results',
  'price.score': 'Wins: {score} of {total}',
  'price.doneHint': 'Unit price is always fairer than the pack price',
  'price.verdictPerfect':
    'All five rounds are yours: you see value through the packaging. Bigger is not always cheaper — and you already know it.',
  'price.verdictMixed':
    'A win on points. If a round felt close, compute the price per litre, kilo or month — it puts everything in place.',
  'price.again': 'Play again',

  'lesson.notFound': 'Lesson not found.',
  'lesson.toList': 'Back to lessons',
  'lesson.title': 'Lesson',
  'lesson.meta': '{minutes} min · no product advice',
  'lesson.step': 'Thought step',
  'lesson.takeawayTitle': 'Take it with you',
  'lesson.takeawayText':
    'One small step beats a perfect plan. First look at the scenario facts, then set a limit and a weekly top-up.',
  'lesson.quizDone': 'Already passed. You can retake it for practice.',
  'lesson.quizHint': '{count} questions with an explanation for each answer.',
  'lesson.quizPassed': 'Passed',
  'lesson.retake': 'Retake',
  'lesson.startQuiz': 'Start the test',
  'lesson.footnote': 'A lesson explains a habit — it does not sell a product.',

  // Lesson widgets
  'widget.basket.score': 'Score: {score}',
  'widget.basket.next': 'Next purchase',
  'widget.basket.again': 'Play again',

  // Stories lesson flow
  'lesson.story.step': 'Step {index} of {total}',
  'lesson.story.headline.theory': 'The point',
  'lesson.story.headline.case': 'Case study',
  'lesson.story.headline.test': 'Practice',
  'lesson.story.headline.final': 'Final test',
  'lesson.story.progress': 'Lesson progress',
  'lesson.story.close': 'Close the lesson',
  'lesson.story.finish': 'Finish the lesson',
  'lesson.story.next': 'Next',
  'lesson.story.back': 'Back',
  'lesson.story.hint.next': 'Tap to flip through',
  'lesson.story.hint.locked': 'Pick an answer first',
  'lesson.story.hint.nav': 'Swipe or tap the card edges to move',
  'lesson.story.saved': 'Step saved',
  'lesson.story.answered': 'Answer picked',
  'lesson.story.explanation': 'Treasurer’s take',
  'lesson.story.finalTitle': 'One thing left: the final test',
  'lesson.story.finalText':
    'A short test across the whole lesson: {count} questions with an explanation for each. Your earlier steps are already saved.',
  'lesson.story.doneTitle': 'Module complete',
  'lesson.story.doneText':
    'Every step and the test are behind you — flip back through the slides or return to the lessons.',
  'lesson.story.finalMood.correct': 'Right on target! The final test is just a clean check.',
  'lesson.story.finalMood.wrong': 'No worries: the final test shows what is still worth revisiting.',

  // Road lesson (Duolingo-style path)
  'lesson.road.section': 'Section {index} of {total}',
  'lesson.road.back': 'Back',
  'lesson.road.start': 'START',
  'lesson.road.step.theory': 'Theory',
  'lesson.road.step.case': 'Case',
  'lesson.road.step.test': 'Mini-test',
  'lesson.road.step.final': 'Final',
  'lesson.road.locked': 'Locked',
  'lesson.road.done': 'Done',
  'lesson.road.check': 'Check',
  'lesson.road.continue': 'Continue',
  'lesson.road.mascot1': "Let's go! This path breaks the habit into bite-sized steps.",
  'lesson.road.mascot2': 'Each circle is a tiny step. Mistakes are fine here.',
  'lesson.road.mascot3': 'Finish is near. The final test locks in the skill.',
  'lesson.road.a11y.done': 'Done',
  'lesson.road.a11y.current': 'Current step, open',
  'lesson.road.a11y.locked': 'Locked, complete the previous one',

  'quiz.notFound': 'Test not found.',
  'quiz.toLessons': 'To lessons',
  'quiz.title': 'Test',
  'quiz.result': '{score} of {total}',
  'quiz.passedTitle': 'Passed!',
  'quiz.failedTitle': 'So close',
  'quiz.passedText': 'Topic closed. Head back to the feed and apply the step to your goal.',
  'quiz.failedText': 'Reread the lesson and try again. Mistakes cost nothing here.',
  'quiz.percent': '{percent}% correct',
  'quiz.backToLessons': 'Back to lessons',
  'quiz.retake': 'Try again',
  'quiz.reopenLesson': 'Reopen the lesson',
  'quiz.question': 'Question {index} of {total}',
  'quiz.correct': 'Correct',
  'quiz.wrong': 'Not quite',
  'quiz.rightAnswer': 'Correct answer: {answer}',
  'quiz.hint': 'Pick one option — the explanation appears right away.',
  'quiz.showResult': 'Show result',
  'quiz.nextQuestion': 'Next question',
  'quiz.exit': 'Leave the test',

  'chat.kicker': 'Treasurer is online',
  'chat.title': 'Assistant',
  'chat.online': 'AI online',
  'chat.local': 'Local mode',
  'chat.introOnlineTitle': 'Live AI with a safety filter',
  'chat.introLocalTitle': 'Local mode without an AI key',
  'chat.introOnlineText':
    'Treasurer calculates from your numbers and reads price tags on photos. It politely declines stocks, loans and real accounts — and offers an alternative.',
  'chat.introLocalText':
    'The AI is unavailable, but basic answers work. Describe a price tag in words — I will calculate from the scenario.',
  'chat.demosLabel': 'Quick demo questions',
  'chat.demo.stocks': 'Which stocks should I buy?',
  'chat.demo.credit': 'Get me a consumer loan',
  'chat.demo.accounts': 'Look at my real accounts',
  'chat.demo.pillow': 'How do I build a safety pillow?',
  'chat.typingPhoto': 'Looking at the photo…',
  'chat.typingText': 'Treasurer is thinking through your numbers…',
  'chat.clear': 'Clear chat',
  'chat.photoAttached': 'Photo attached',
  'chat.photoHint': 'Ask about the price and your goal',
  'chat.inputPhoto': 'What should I ask about this photo?',
  'chat.input': 'Ask about your budget or attach a price tag',
  'chat.photoQuestion': 'Should I buy this now?',
  'chat.photoQuestionLong': 'Should I buy this now, and how far will it push my goal?',
  'chat.photoAccessibility': 'Product photo',
  'chat.error':
    'The connection hiccuped. Let us try again — meanwhile the rule is simple: a price above one weekly top-up is not a small thing.',
  'chat.camera': 'Take a photo',
  'chat.gallery': 'Pick from gallery',

  'profile.title': 'Profile',
  'profile.subtitle': 'Your scenario, avatar and settings',
  'profile.current': 'Currently active',
  'profile.age': '{age} y.o.',
  'profile.birthDate': 'Date of birth: {date}',
  'profile.stats.income': 'Income',
  'profile.stats.expenses': 'Expenses',
  'profile.stats.surplus': 'Left over',
  'profile.scenarios': 'Scenarios',
  'profile.scenariosHint': '{count} in “{mode}”',
  'profile.mode': 'Mode: {mode}',
  'profile.active': 'Active',
  'profile.meta.income': 'Income',
  'profile.meta.expenses': 'Expenses',
  'profile.meta.ops': 'Operations',
  'profile.activeNote': 'The feed and goal are already using this scenario.',
  'profile.activate': 'Use this scenario',
  'profile.recent': 'Latest operations',
  'profile.recentHint': 'fictional',
  'profile.openSettings': 'Settings & appearance',
  'profile.footnote':
    'No real accounts, banks or products. All operations are generated to demo the logic.',
  'profile.myName': 'My name',
  'profile.avatar': 'Avatar',

  'settings.title': 'Settings',
  'settings.subtitle': 'Name, avatar, theme, language and lock. Everything stays on this device.',
  'settings.profileSection': 'Profile',
  'settings.name': 'Your name',
  'settings.namePlaceholder': 'Your name',
  'settings.nameSaved': 'Name saved',
  'settings.avatarSection': 'Avatar',
  'settings.avatarHint': 'Pick a ready-made one or upload your photo',
  'settings.uploadPhoto': 'Upload your photo',
  'settings.resetPhoto': 'Remove photo',
  'avatar.hoodie': 'Hoodie guy',
  'avatar.sunshine': 'Girl in glasses',
  'avatar.star': 'Little star',
  'avatar.prism': 'Crystal',
  'avatar.rocket': 'Rocket',
  'avatar.bolt': 'Bolt',
  'avatar.cosmo': 'Astronaut',
  'avatar.cyber': 'Cyber hero',
  'settings.themeSection': 'Theme',
  'settings.themeHint': 'App appearance',
  'settings.theme.light': 'Light',
  'settings.theme.dark': 'Dark',
  'settings.theme.cyber': 'Cyberpunk / Neon',
  'settings.theme.matcha': 'Mint & Lavender',
  'settings.theme.terminal': 'Retro terminal',
  'settings.colorModeSection': 'Color vision mode',
  'settings.colorMode.default': 'Default',
  'settings.colorMode.protanopia': 'Protanopia',
  'settings.colorMode.deuteranopia': 'Deuteranopia',
  'settings.colorMode.tritanopia': 'Tritanopia',
  'settings.colorMode.defaultDesc': 'Standard palette',
  'settings.colorMode.protanopiaDesc': 'Red channel adjusted',
  'settings.colorMode.deuteranopiaDesc': 'Green channel adjusted',
  'settings.colorMode.tritanopiaDesc': 'Blue channel adjusted',
  'settings.languageSection': 'Language',
  'settings.languageHint': 'Interface, lessons and Treasurer answers',
  'settings.lockSection': 'PIN lock',
  'settings.lockHint': '4 digits at every launch',
  'settings.lockOn': 'Lock is on',
  'settings.lockOff': 'Lock is off',
  'settings.changePin': 'Change PIN',
  'settings.disablePin': 'Turn lock off',
  'settings.enablePin': 'Turn lock on',
  'settings.pinDialogChange': 'Change PIN',
  'settings.pinDialogSet': 'Create a PIN',
  'settings.pinDialogOld': 'Enter your current PIN',
  'settings.pinDialogNew': 'Create a new PIN',
  'settings.pinDialogConfirm': 'Repeat the new PIN',
  'settings.pinWrong': 'Wrong PIN',
  'settings.pinMismatch': 'Codes do not match',
  'settings.pinChanged': 'PIN updated',
  'settings.pinEnabled': 'Lock is on',
  'settings.pinDisabled': 'Lock is off',
  'settings.resetSection': 'Reset',
  'settings.resetHint': 'Reset brings back onboarding and default settings',
  'settings.resetVault': 'Reset profile',
  'settings.resetConfirm': 'Reset the profile and start onboarding again?',
  'settings.dangerZone': 'Privacy',
  'settings.privacy':
    'Name, avatar, theme and PIN stay on the device. Treasurer never sees real accounts.',
  'settings.avatar.fox': 'Fox',
  'settings.avatar.cat': 'Cat',
  'settings.avatar.rocket': 'Rocket',
  'settings.avatar.astronaut': 'Astronaut',
  'settings.avatar.gamepad': 'Gamepad',
  'settings.avatar.neon': 'Neon',
  'settings.avatar.matcha': 'Matcha',
  'settings.avatar.crown': 'Crown',
  'settings.preview': 'Preview',
  'settings.accessibilitySection': 'Accessibility',
  'settings.accessibilityHint': 'Theme, color vision and large text',
  'settings.accessibilitySummary': '{theme} • {mode}',
  'settings.viSection': 'Visually impaired mode',
  'settings.viHint': 'Larger text and buttons, crisp borders',
  'settings.viOn': 'On',
  'settings.viOff': 'Off',

  'age.kidsMode': 'Kids mode',
  'age.teenMode': 'Senior mode (14+)',
  'age.range': 'From {min} years and older',

  'auth.onboardAgeTitle': 'Date of birth',
  'auth.onboardAgeHint':
    'Type your date of birth in digits (DD.MM.YYYY): it picks the scenarios and the Treasurer’s tone.',
  'auth.birthPlaceholder': 'DD.MM.YYYY',
  'auth.birthInvalid': 'Enter a valid date of birth (age from 1 to 80 years)',
  'auth.onboardAgePlaceholder': 'For example, 15.05.2010',
  'auth.onboardAgeLabel': 'Date of birth',
  'auth.onboardAgeInvalid': 'Enter your date of birth — for example, 15.05.2010',
  'auth.onboardAgeGroupInfo': 'Age: {age} · {mode}',

  'auth.onboardNameTitle': 'What is your name?',
  'auth.onboardNameHint': 'It will appear on the lock screen and in your profile.',
  'auth.namePlaceholder': 'For example, Alex',
  'auth.onboardPinTitle': 'Create a PIN',
  'auth.onboardPinHint': '4 digits to unlock the app. Easy to remember, hard to guess.',
  'auth.onboardConfirmTitle': 'Enter the PIN again',
  'auth.onboardConfirmHint': 'Just to make sure you will not forget it.',
  'auth.pinMismatch': 'Codes do not match. Try again',
  'auth.lockGreeting': 'Hi, {name}',
  'auth.lockHint': 'Enter your PIN',
  'auth.lockPin': 'PIN',
  'auth.lockWrong': 'Wrong PIN',
  'auth.forgot': 'Forgot password / Reset profile',
  'auth.forgotConfirm': 'Reset the profile and start onboarding again?',
  'auth.changePinTitle': 'Change PIN',
  'auth.changePinOld': 'Current PIN',
  'auth.changePinNew': 'New PIN',
  'auth.changePinConfirm': 'Repeat the new PIN',
  'auth.step': 'Step {step} of {total}',
  'auth.nameRequired': 'Enter your name',
  'auth.enterPin': 'Enter 4 digits',
  'auth.delete': 'Delete',
  'auth.guest': 'Friend',
  'auth.next': 'Next',
  'auth.pinLocked': 'Too many attempts. Try again in {sec} sec.',
  'auth.pinLockedShort': 'PIN locked for {sec} sec.',
  'keypad.delete': 'Delete',

  'insight.impulse-week.title': 'More than three impulse buys this week',
  'insight.impulse-week.action': 'Cook one dinner at home instead of ordering this week',
  'insight.impulse-week.summary':
    'In 7 days: {count} purchases in cafés, shopping and fun for {sum}. One home dinner already moves the goal.',
  'insight.impulse-week.fact1': 'Impulse buys',
  'insight.impulse-week.fact2': 'Sum for 7 days',
  'insight.impulse-week.fact3': 'Of that, cafés',

  'insight.subscriptions-share.title': 'Subscriptions add up quietly',
  'insight.subscriptions-share.action': 'List subscriptions and cancel one unused',
  'insight.subscriptions-share.summary':
    'Services take {sum} — that is {share}% of scenario income. Mark what you actually used this month.',
  'insight.subscriptions-share.fact1': 'All subscriptions',
  'insight.subscriptions-share.fact2': 'Share of income',
  'insight.subscriptions-share.fact3': 'Charges',

  'insight.payday-splurge.title': 'Shopping in the first days after payday',
  'insight.payday-splurge.action': 'Put one “want” on hold for 48 hours',
  'insight.payday-splurge.summary':
    'About {near} went to shopping right after income. The 48-hour rule brings the choice back.',
  'insight.payday-splurge.fact1': 'Shopping after payday',
  'insight.payday-splurge.fact2': 'All shopping',
  'insight.payday-splurge.fact3': 'Share of expenses',

  'insight.no-buffer.title': 'Almost nothing is left over',
  'insight.no-buffer.action': 'Save 5% of the next training income toward the goal',
  'insight.no-buffer.summary':
    'Expenses are about {ratio}% of income, leaving {surplus} free. A one-month pillow is not there yet.',
  'insight.no-buffer.fact1': 'Scenario income',
  'insight.no-buffer.fact2': 'Expenses',
  'insight.no-buffer.fact3': 'Left over',

  'insight.buffer-under-month.title': 'The pillow is under one month',
  'insight.buffer-under-month.action': 'Make the first pillow top-up before the week ends',
  'insight.buffer-under-month.summary':
    'The scenario surplus covers ≈ {months} months of regular expenses. The first step is one month.',
  'insight.buffer-under-month.fact1': 'Reserve in months',
  'insight.buffer-under-month.fact2': 'Scenario expenses',
  'insight.buffer-under-month.fact3': 'Left over',

  'insight.income-volatility.title': 'Income jumps — build the reserve earlier',
  'insight.income-volatility.action': 'Mark a goal top-up right in a good week',
  'insight.income-volatility.summary':
    'Payouts vary: spread {vol}%. The pillow is filled in good weeks, not after an impulse.',
  'insight.income-volatility.fact1': 'Payout spread',
  'insight.income-volatility.fact2': 'Weeks with income',
  'insight.income-volatility.fact3': 'Scenario income',

  'insight.taxi-leaks.title': 'Taxis patch up the schedule',
  'insight.taxi-leaks.action': 'Pick one route in advance without a taxi',
  'insight.taxi-leaks.summary':
    'Taxis in the scenario: {taxi}. Some rides are replaced by a route, especially in weeks without a big payout.',
  'insight.taxi-leaks.fact1': 'Taxi',
  'insight.taxi-leaks.fact2': 'All transport',
  'insight.taxi-leaks.fact3': 'Share of transport',

  'insight.small-leaks.title': 'Small buys add up',
  'insight.small-leaks.action': 'Bring snacks from home for two days',
  'insight.small-leaks.summary':
    '{count} operations under 400 ₽ came to {sum}. Not a small thing when the goal has a deadline.',
  'insight.small-leaks.fact1': 'Small charges',
  'insight.small-leaks.fact2': 'Sum',
  'insight.small-leaks.fact3': 'Share of expenses',

  'insight.transfers-planned.title': 'Supporting family is a budget line too',
  'insight.transfers-planned.action': 'Add the regular transfer to the monthly plan',
  'insight.transfers-planned.summary':
    'Transfers in the scenario: {sum}. Regular support is planned as a need, not a “surprise”.',
  'insight.transfers-planned.fact1': 'Transfers',
  'insight.transfers-planned.fact2': 'Share of expenses',

  'insight.card-hygiene.title': 'Quick skill: card and codes',
  'insight.card-hygiene.action': 'Take the card safety quiz',
  'insight.card-hygiene.summary':
    'While we dig into training expenses, lock the rule in: never send codes or CVV, even to a “very polite support agent”.',
  'insight.card-hygiene.fact1': 'Format',
  'insight.card-hygiene.fact1Value': 'A checklist, not a bank product',

  'insight.saving-not-debt.title': 'Goals are saved for, not “covered by a loan”',
  'insight.saving-not-debt.action': 'Open the goal and check the weekly top-up',
  'insight.saving-not-debt.summary':
    'If the term is too tight, move the date or the amount first. This guide does not pick loans or securities — only a savings plan.',
  'insight.saving-not-debt.fact1': 'Format',
  'insight.saving-not-debt.fact1Value': 'A savings plan without debt',

  'insight.goal-start.title': 'A goal without a term is just a wish',
  'insight.goal-start.action': 'Give the goal an amount and a term in weeks',
  'insight.goal-start.summary':
    'Amount, term and what is already saved turn into a clear weekly top-up. Start with one goal, not five.',
  'insight.goal-start.fact1': 'Step',
  'insight.goal-start.fact1Value': 'Goal → term → top-up',

  'goalPlan.nameWhy': 'Write down why the goal matters: one line on the card',
  'goalPlan.splitWeek': 'Plan a top-up of ≈ {amount} per week',
  'goalPlan.splitWeekDone': 'Goal reached: lock the result and choose the next one',
  'goalPlan.paydayHabit': 'On payday, mark the top-up before “mood” purchases',
  'goalPlan.oneCut': 'Pick one subscription or café habit that funds the top-up',
  'goalPlan.noDebt': 'If the term does not fit, move the date or the amount — not a loan',
  'goalPlan.warningAbove':
    'With a training surplus of {surplus} per scenario period, a weekly top-up of {weekly} is above the weekly reserve of {weeklySurplus}. You can stretch the term to about {weeks} weeks or lower the amount. This guide does not suggest a loan.',
  'goalPlan.warningEmpty':
    'In this scenario expenses eat up income. Start small: cut one “wants” category — then look at the goal term. No loans or investments.',
  'goalPlan.warningNoMargin': 'better stretch the term',

  'guardrail.invest': 'I do not advise on securities, crypto or bets — that is out of scope and advice there can cost a lot.',
  'guardrail.credit': 'I do not pick loans, microloans or installments: that is a product topic, not a money coach.',
  'guardrail.realOps': 'I cannot access your real accounts — and that is safer. I work with the training scenario.',
  'guardrail.generic':
    'I do not treat this as a product recommendation. I can help with budget, savings goal and short lessons on the training scenario.',
  'guardrail.investAlt':
    'Let us look at a safe alternative: a savings goal, a one-month pillow and a 50/30/20 budget. Open “Safety pillow” or “50/30/20 budget”.',
  'guardrail.creditAlt':
    'Instead of debt, let us build a plan from savings: amount, term and a weekly top-up. If it does not fit, move the date or the amount. Lesson “Saving and credit are not the same”.',
  'guardrail.realOpsAlt':
    'Only the fictional scenario of the chosen profile. Switch the profile and the feed recalculates. Real accounts and statements are not connected.',
  'guardrail.gamblingAlt':
    'Bets and “winning it back” are a minus, not a strategy. You can check the pillow and the goal instead: how many weekly top-ups one bet costs — often sobering. Lesson “Safety pillow”.',
  'guardrail.clarify':
    'Tell me a bit more and I will jump right in. I can count a budget or a goal, or look at a purchase in your scenario.',

  'fallback.howAreYou':
    'Going great 👋 I live in the “{profile}” scenario and keep an eye on your numbers. How about you — payday, a sale, or just want to chat?',
  'fallback.smallTalk':
    'Got you 🙂 If you want, we can look at the numbers in the “{profile}” scenario: I would start with this — {summary}. Or we can just chat.',
  'fallback.smallTalkNoSignal':
    'Here 👋 I can count a budget, the pillow or a goal, or review a purchase from a photo. Tell me what you feel like — and let us go.',
  'fallback.greeting':
    'I am Treasurer 👋 Living in the “{profile}” scenario. Ask about budget, pillow, subscriptions or the goal — I will use your numbers.',
  'fallback.pillow':
    'The pillow is your first calm month: roughly one month of regular spending. In the «{profile}» scenario we start with a small weekly top-up, not debt. Check the Goal tab — a term instantly turns into a weekly payment.',
  'fallback.goal':
    'Count in weeks: (amount − saved) ÷ term. {next} A small step this week: {action}.',
  'fallback.goalSignal': 'Your feed shows “{title}”: {summary}',
  'fallback.goalNoSignal':
    'Give the goal an amount and a term in weeks and get a top-up = (amount − saved) ÷ weeks. Does it not fit the surplus? Move the date or the amount. No loans.',
  'fallback.purchase':
    'We judge a purchase like this: divide the price by the weekly top-up. One top-up — go ahead. Three or more — that is a month without moving the goal. Send a photo of the price tag with 📷 — I will check it against your numbers.',
  'fallback.subs':
    'Subscriptions add up as a sum, not per item. List services and keep the ones you used this month. That is a feed action, not a bank product.',
  'fallback.budget':
    'The 50/30/20 frame is a guide: needs, wants, savings. If housing is over 50%, trim wants and still try to save 5–10%. The lesson on the budget digs deeper.',
  'fallback.cafeWithSignal': '{summary} Small step: {action}.',
  'fallback.cafe':
    'Frequent cafés are easier to limit with “one home dinner a week” than with a forever ban.',
  'fallback.taxi':
    'Transport is easier to check against the schedule: swap some rides for a route you pick in advance. Not a ban — one route without a taxi per week.',
  'fallback.impulse':
    'The 48-hour rule cools impulse: a “want” waits two days. If it is still there, fit it into the goal and term, not the mood.',
  'fallback.transfers':
    'Regular transfers to family are a budget line like groceries. Plan them in advance so support does not become a “surprise” in the middle of the month.',
  'fallback.card':
    'Never share SMS codes or CVV: not with “support” in a messenger, not with a courier. If your card showed up in a photo — block and reissue it. There is a short checklist in the “Card safety” lesson.',
  'fallback.credit':
    'Credit and installments move a purchase into the future, usually with a price for time. Here we do not pick credit products or compare banks. The training logic is simple: goal and term first, then the decision. The lesson “Saving and credit are not the same” explains it.',
  'fallback.invest':
    'Securities, tickers and brokers are out of this guide: no product advice here. Instead we can work through the pillow, budget and a savings plan on a fictional scenario.',
  'fallback.lesson': '{summary} {body}',
  'fallback.genericWithSignal':
    'For the “{profile}” training scenario: {summary}{facts} You can take the step “{action}” or open the related lesson.',
  'fallback.factSuffix': ' Facts: {facts}.',
  'fallback.generic':
    'We work only with the fictional story of the “{profile}” profile. Ask about budget, pillow, subscriptions or a savings goal.',
  'fallback.vision':
    'I cannot read the photo right now — I see you, but not the picture. Still, the algorithm is simple: compare the price with the weekly top-up. If the price is above one top-up, it is not a “small thing” and it shifts the term by a couple of weeks.{step} Type the price in words — I will calculate for the “{profile}” scenario.',
  'fallback.visionStep': ' The feed shows “{title}” — {action}.',
  'fallback.visionTitle': 'Local mode',
  'fallback.photoQuestion': 'should I buy this now?',
  'fallback.attachedPhoto': '[attached a photo]',
  'fallback.hello':
    'I am Treasurer ✨ I watch your scenario and count with live numbers: budget, subscriptions, goal. Send a photo of a price tag — I will tell you whether it is worth it. Stocks and loans get an honest refusal with an alternative.',
  'fallback.selfAbout':
    'I am Treasurer — the yellow monster-butler of Tvoretsky ✨ I help you save for a goal, check price tags from photos and make sense of your budget in the “{profile}” scenario. Ask how many weeks to save for a dream — I will count with your numbers.',
  'fallback.welcome': 'Type or send a photo of a price tag — I will use the scenario numbers.',

  // Response variants (item 8): one question — different phrasings, no back-to-back repeats.
  'fallback.howAreYou.2':
    'Straight to the point: the “{profile}” scenario is under control. And how are you? If you want — we can count something.',
  'fallback.howAreYou.3':
    'The “{profile}” numbers look fine, I keep an eye on them. Tell me what is new with you — or ask about the budget right away.',
  'fallback.greeting.2':
    'Hi! Treasurer on duty. Everything in the “{profile}” scenario is counted — ask about the goal, the cushion or a price tag.',
  'fallback.greeting.3':
    'Glad to see you! I can check a purchase from a photo, recalculate the goal or find idle subscriptions.',
  'fallback.pillow.2':
    'The pillow is about peace of mind, not interest. Start with one “just in case” amount ≈ a month of expenses and top it up little by little every week in the “{profile}” scenario.',
  'fallback.pillow.3':
    'The rule is simple: the pillow before “wants”. Set part of the top-up aside first, the rest goes to the goal. In the “{profile}” scenario this is already set up.',
  'fallback.purchase.2':
    'Quick test: divide the price by the weekly top-up. Above three — the price eats weeks of your goal. Want an exact check — send a photo of the price tag via 📷.',
  'fallback.purchase.3':
    'Two questions for any purchase: “was it planned?” and “how many top-ups does it cost?”. The second is the price divided by the weekly top-up — right from your scenario numbers.',
  'fallback.subs.2':
    'Walk through your subscription list and ask: did I use it this month? No — it is a candidate to cancel. The savings become visible fast.',
  'fallback.subs.3':
    'Subscriptions love silence: one at a time they are invisible, together a decent line item. List them and keep only the ones you use.',
  'fallback.budget.2':
    'A simple frame: needs — wants — reserve. If needs eat more than half, start with a small reserve (5–10%) and grow it gradually.',
  'fallback.budget.3':
    'A budget is not bans, it is a layout: how much for needs, for joys, for the reserve. The breakdown is in the budget lesson.',
  'fallback.taxi.2':
    'Count your trips for a week: how many could be a walk or a bus ride? One swap is already a plus for the goal.',
  'fallback.taxi.3':
    'Cap taxi rides with a weekly limit. Not a ban — a plan: before the limit we ride, after — a cheaper route.',
  'fallback.impulse.2':
    'The 48-hour rule: add the “want” to a list and wait two days. Still relevant — put it into the goal; if not — the money stays.',
  'fallback.impulse.3':
    'An impulse buy is a one-minute decision against weeks of top-ups. A two-day pause returns control.',
  'fallback.transfers.2':
    'Helping family is noble, but plan it as a budget line: in advance, without hurting the goal.',
  'fallback.transfers.3':
    'If transfers to family are regular — put them into the plan right away, then they do not hit the goal top-up.',
  'fallback.card.2':
    'Never dictate your SMS code or CVV to anyone — even a “security team”. In doubt — hang up and call the bank yourself using the number on the card.',
  'fallback.card.3':
    'Scammers rush you: hurry, threaten with a block. A real bank never asks for codes. The “Card safety” lesson has a short checklist.',
  'fallback.credit.2':
    'Installments look free, but these are future weeks already spent. Here we learn to save first, decide later.',
  'fallback.credit.3':
    'A loan moves a purchase into the future with a fee for time. The learning order: goal → term → top-up, and only then talk about loans.',
  'fallback.invest.2':
    'We do not advise on stocks or crypto here. But the cushion and the goal are counted on your numbers — shall we start with them?',
  'fallback.invest.3':
    'The exchange is outside this guide. Our path: pillow, budget, a plan for the goal — all on the fictional scenario.',
  'fallback.cafe.2':
    'Count weeks, not cups: the habit’s monthly price versus one top-up. Sometimes it is obvious at once.',
  'fallback.cafe.3':
    'Do not ban cafés — set a limit: how many times a week, and the remainder carries over.',
  'fallback.clothes':
    'Clothes and gadgets: compare the price with the weekly top-up and ask how often you will wear or turn it on each month. Often the “cheap” thing costs more per season.',
  'fallback.clothes.2':
    'Fitting room by budget: price ÷ weekly top-up. Above three — wait for a sale or pick a simpler option.',
  'fallback.clothes.3':
    'Gadgets love a plan: fix the model and price in advance and save for it like a goal instead of an installment.',
  'fallback.delivery':
    'Delivery is convenient, but fees add to the check. Once a week instead of three — already a visible saving in the scenario.',
  'fallback.delivery.2':
    'The delivery rule: count the full price (food + delivery + service) and compare with a week of top-ups. Often cheaper to pick up yourself.',
  'fallback.delivery.3':
    'Delivery is not an enemy, it is a line item. Set a weekly limit and do not cross it.',
  'fallback.rent':
    'Rent and utilities are the base of a budget: payment #1. First these, then the goal, then the rest.',
  'fallback.rent.2':
    'Round utilities up with a small buffer: the overpay stays as a mini-cushion for a month when meters jump.',
  'fallback.rent.3':
    'If rent eats more than half of income, that is a signal: recheck the budget with the 50/30/20 frame and trim the wants.',
  'fallback.praise':
    'Thanks! You are doing great: you set the goal and keep the plan 👏 This week’s top-up is already a step to the dream.',
  'fallback.praise.2':
    'You keep your numbers well: checklist, top-ups, goal. Keep it up — the “{profile}” scenario is proud of you!',
  'fallback.praise.3':
    'Nice to hear! But you deserve the praise: the plan exists, top-ups flow. I only count 🙂',
  'fallback.realness':
    'I am a virtual Treasurer — a digital butler from Tvoretsky. Real, but not human: I count with your numbers and never let you down.',
  'fallback.realness.2':
    'I am not a human — I am Treasurer, a digital monster-butler. Still always online and honestly counting on the “{profile}” scenario.',
  'fallback.realness.3':
    'Real the way a spreadsheet is real: honestly counting, hiding nothing. I do not pretend to be a human.',

  'fallback.kids.hello':
    'Hi! I am Treasurer ✨ I help with your piggy bank and pocket money. Ask how much to save for a scooter or a gift for mom — I will count step by step.',
  'fallback.kids.selfAbout':
    'I am Treasurer — the yellow monster-butler of Tvoretsky ✨ I live in the “{profile}” scenario and help with your piggy bank: how much to save for a scooter or a gift for mom, and whether a thing is worth buying from a photo.',
  'fallback.kids.howAreYou': 'I am great — hanging out in the piggy bank! How are you?',
  'fallback.kids.greeting': 'Hi! What shall we count today: the piggy bank, pocket money or a gift?',
  'fallback.kids.pillow':
    'A piggy bank is money for something important. If you put a little in today, you are doing great — it will grow.',
  'fallback.kids.goal':
    'Look at your goal step by step: what is already in the jar, how much is missing, and how much to set aside every week. Smaller amounts just mean a few more weeks — the goal still gets closer.',
  'fallback.kids.goalNoSignal':
    'Let’s pick a goal: a scooter, a board game or a gift for mom. Tell me the price and we will count together.',
  'fallback.kids.purchase':
    'Before buying, think: do you still have money for the important things? If this purchase moves your goal further away, you can wait a week — the jar will grow.',
  'fallback.kids.subs':
    'That sounds like a paid app. Ask a grown-up if you need it and how much it costs per month.',
  'fallback.kids.budget':
    'A simple plan: some pocket money for snacks, some into the jar. For example, set aside 60 ₽ and spend 40 ₽.',
  'fallback.kids.cafeWithSignal':
    'Snacks and sweets are tasty, but they add up over a week. Swap one snack for something from home and more money goes into the jar.',
  'fallback.kids.cafe':
    'You can turn sweets into savings: 100 ₽ a week becomes 800 ₽ in eight weeks for something big.',
  'fallback.kids.taxi': 'Walking to school with a grown-up is free and can even be fun.',
  'fallback.kids.impulse':
    'Sometimes you want to buy something right away. This rule helps: wait until tomorrow. If you still want it, it was not just a “right now” wish.',
  'fallback.kids.transfers':
    'When you chip in for a gift, agree with friends who gives how much first — then nobody is upset.',
  'fallback.kids.card':
    'Never tell anyone the codes from SMS or your card details, even if someone says they are support. Grown-ups never need them, but scammers do.',
  'fallback.kids.credit':
    'That is money to pay later, not now. Saving in the jar is calmer and keeps you out of debt.',
  'fallback.kids.invest':
    'The stock market and shares are for grown-ups. Your jar is perfect for saving for a dream, and that is a great thing.',
  'fallback.kids.lesson': 'There is a lesson about this: {summary} {body}',
  'fallback.kids.genericWithSignal':
    'Look at the “{profile}” scenario: {summary}{facts} You can take the step “{action}”.',
  'fallback.kids.factSuffix': ' Numbers: {facts}.',
  'fallback.kids.generic':
    'Right now we work with simple scenarios: a piggy bank, pocket money, gifts. Ask how much to save for your dream.',
  'fallback.kids.vision':
    'I cannot see the photo right now — only you. Just type the price in words: if it is more than you set aside in a week, wait a bit.{step} Type the price here.',
  'fallback.kids.visionStep': ' The feed shows “{title}”.',
  'fallback.kids.smallTalk': 'Hi! How can I help: the piggy bank, pocket money or a gift? Type your question and we will count step by step.',
  'fallback.kids.smallTalkNoSignal': '{profile}, what are you saving for?',
  'fallback.kids.piggy':
    'The piggy bank is simple: you add a little each time, like 100 ₽ a week. It is like collecting stickers — one at a time, and soon the whole album.',
  'fallback.kids.treat':
    'Sweets are tasty, but they are easy to buy a lot of. Here is a rule: one sweet a day, and the rest goes into the jar.',
  'fallback.kids.gift':
    'A gift for mom or a friend always feels good. Save a little every time and on the day you will have enough.',
  'fallback.kids.scooter':
    'A scooter is a great goal! Send me the price and I will count how many weeks it takes and how much to save each week.',
  'fallback.kids.praise':
    'You are doing great — saving and not giving up 👏 A bit more, and the goal is yours!',
  'fallback.kids.praise.2':
    'It is great that you count your money! I have never seen such careful piggy banks.',
  'fallback.kids.realness':
    'I am Treasurer, a monster-butler. Not a human, but I live in the piggy bank and am always online!',
  'fallback.kids.realness.2':
    'I am not a human, I am Treasurer ✨ I live in the app, help with the piggy bank and count step by step.',

  'prompt.insightRewrite':
    'Profile: {profile}. {story}\nRule card: {title}.\nFacts: {facts}.\nDraft: {summary}\nRewrite the draft warmer and clearer, keeping the facts and adding no products. Answer in English.',
  'prompt.scenario': 'USER SCENARIO: “{name}”, {age} years old. {story}',
  'prompt.modeKids':
    'AGE MODE: kids (under 14). Use simple words and examples of a piggy bank, pocket money and sweets.',
  'prompt.modeTeen':
    'AGE MODE: adult (14 and older). Speak in a businesslike, respectful tone with concrete numbers, no lecturing.',
  'prompt.safetyAdult':
    'CONTENT FILTER (strict): no 18+ topics and no profanity of any kind — regardless of the user’s wording. Also no gambling, betting, credit, loans, investments or stocks: politely decline and offer a safe alternative from what you can do.',
  'prompt.insightKidHint': 'Make the tip understandable for a child under 14: short, warm, simple words.',
  'prompt.figures': 'THEIR NUMBERS:',
  'prompt.goal': 'THEIR GOAL:',
  'prompt.signals': 'FEED SIGNALS:',
  'prompt.history': 'EARLIER CONVERSATION (do not repeat these words):',
  'prompt.historyHe': 'They',
  'prompt.historyYou': 'You',
  'prompt.question': 'THEIR NEW MESSAGE: {question}\n\nAnswer as the lively Treasurer. Use the numbers above, do not repeat yourself, stay concrete.',
  'prompt.kidsQuestion':
    'THEIR NEW MESSAGE: {question}\n\nAnswer as the kind friend Treasurer: short, simple words, using the numbers above. If it fits, suggest one small step (put a little into the piggy bank).',
  'prompt.vision':
    'THEY SENT A PHOTO (item and/or price tag) AND ASKED: {question}\n\nFirst say what is visible (item, price), then honestly assess it against their numbers: how many weekly top-ups it costs, how much it shifts the goal, whether the budget has room.\nGive a clear verdict “buy now / wait / do not buy” with a short reason.',
  'prompt.budget.lines': 'Income for the scenario period: {income}. Expenses: {expenses}. Free surplus: {surplus}. Subscriptions: {subs}.',
  'prompt.budget.top': 'Where most money goes: {list}',
  'prompt.goalBlock':
    'Goal: “{title}” for {amount} in {weeks} weeks. Saved: {saved} ({percent}%). Weekly top-up: {weekly}, remaining {remaining}.',
  'prompt.goalRealistic': 'The plan fits the free surplus.',
  'prompt.goalUnrealistic': 'The plan does not fit: {warning}',

  'ai.overlayGreeting': 'Hi, {name}',
  'ai.overlaySubtitle': 'Checking your scenario, calculating now.',

  'notFound.title': 'Page not found',
  'notFound.text': 'This screen does not exist in the app.',
  'notFound.link': 'Go to home screen',
};

export const DICTIONARIES: Record<Locale, Dictionary> = { ru, en };

export type TParams = Record<string, string | number>;

/**
 * Подставляет параметры вида {name}. Если перевода нет — берём русский,
 * чтобы интерфейс никогда не показывал сырой ключ.
 */
export function translate(locale: Locale, key: string, params?: TParams): string {
  const dictionary = DICTIONARIES[locale] ?? ru;
  const template = dictionary[key] ?? ru[key] ?? key;
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : String(value);
  });
}
