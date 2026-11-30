import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Animated, Platform, Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Mascot, PrimaryButton, type AppIconName } from '@/components/ui';
import { type Palette, radius, shadowFor } from '@/constants/theme';
import { getLesson, lessonsFor } from '@/src/data/lessons';
import { formatMoney } from '@/src/lib/format';
import type { LessonCopy, SimulatorCopy, WidgetCopy } from '@/src/data/types';
import { getQuizForLesson } from '@/src/data/quizzes';
import {
  buildSteps,
  resumeStepIndex,
  stepBadge,
  stepHeadlineKey,
  stepId,
  type RoadStep,
} from '@/src/data/steps';
import { useSlideTransition, useRefOnce } from '@/src/hooks/useSlideTransition';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useAppStore } from '@/src/store/useAppStore';

type TFunction = (key: string, params?: Record<string, string | number>) => string;

const LETTERS = ['A', 'B', 'C', 'D'];

/** Безопасный тактильный отклик: на вебе и старых сборках просто молчим. */
function haptic(kind: 'light' | 'success' | 'soft') {
  if (Platform.OS === 'web') return;
  try {
    if (kind === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else if (kind === 'light') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    } else {
      Haptics.selectionAsync().catch(() => {});
    }
  } catch {
    // Хаптика — приятный бонус, а не обязательный слой.
  }
}

export default function LessonScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const { id } = useLocalSearchParams<{ id: string }>();
  const lesson = getLesson(id ?? '', locale);

  if (!lesson) return <NotFound palette={palette} t={t} large={large} />;

  return (
    <LessonStories
      key={lesson.id}
      lesson={lesson}
      palette={palette}
      t={t}
      locale={locale}
      large={large}
    />
  );
}

function LessonStories({
  lesson,
  palette,
  t,
  locale,
  large,
}: {
  lesson: LessonCopy;
  palette: Palette;
  t: TFunction;
  locale: 'ru' | 'en';
  large: boolean;
}) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  // Страховка как в Screen: insets.top может прийти нулевым до замера.
  const statusHeight = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;
  const topPad = Math.max(insets.top, statusHeight) + 8;
  const doneSteps = useAppStore((s) => s.doneSteps);
  const doneQuizzes = useAppStore((s) => s.doneQuizzes);
  const completeStep = useAppStore((s) => s.completeStep);
  const markQuiz = useAppStore((s) => s.markQuiz);

  const quiz = getQuizForLesson(lesson.id, locale);
  const steps = useMemo(() => buildSteps(lesson, quiz), [lesson, quiz]);
  const total = steps.length;
  const moduleDone = doneQuizzes.includes(lesson.quizId);
  // Номер слайда считаем внутри своего курса: детский урок №1, а не «урок №11».
  const courseLessons = useMemo(() => lessonsFor(lesson.ageGroup), [lesson.ageGroup]);
  const lessonNumber = Math.max(0, courseLessons.findIndex((item) => item.id === lesson.id)) + 1;

  const initialIndex = useRefOnce(() =>
    resumeStepIndex(lesson.id, total, doneSteps, moduleDone)
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  /** Выбранный ответ на текущем вопросе. Сбрасывается при смене слайда. */
  const [picked, setPicked] = useState<number | null>(null);
  /** Слайды, на которых уже был выбор — чтобы «Дальше» знало, что отвечено. */
  const [answeredSlides, setAnsweredSlides] = useState<number[]>([]);
  const slide = useSlideTransition(direction, initialIndex);

  const current = Math.min(slide.shown, Math.max(0, total - 1));
  const step = steps[current];
  const isLast = current === total - 1;
  const question = step?.question;
  const answeredOnSlide = answeredSlides.includes(current);
  const answered = picked !== null || answeredOnSlide;
  const canAdvance = !question || answered;
  const goClose = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/learn');
  }, [router]);

  const jump = (next: number) => {
    const clamped = Math.max(0, Math.min(total - 1, next));
    if (clamped === current) return;
    setDirection(clamped > current ? 1 : -1);
    setPicked(null);
    slide.go(clamped, total);
    haptic('soft');
  };

  const pick = (optionIndex: number) => {
    if (picked !== null || !question) return;
    setPicked(optionIndex);
    setAnsweredSlides((list) => (list.includes(current) ? list : [...list, current]));
    haptic(optionIndex === question.correctIndex ? 'success' : 'light');
  };

  const finishLesson = () => {
    // Зачёт проставляем и здесь: квиз мог быть закрыт «назад», а модуль уже понят.
    if (quiz) markQuiz(quiz.id);
    completeStep(stepId(lesson.id, current));
    haptic('success');
    router.replace('/learn');
  };

  const pressNext = () => {
    if (!step) return;
    if (isLast) {
      if (step.kind === 'final' && quiz) {
        completeStep(stepId(lesson.id, current));
        haptic('success');
        router.push(`/quiz/${quiz.id}`);
        return;
      }
      finishLesson();
      return;
    }
    if (!canAdvance) {
      haptic('light');
      return;
    }
    completeStep(stepId(lesson.id, current));
    jump(current + 1);
  };

  const pressBack = () => {
    if (current > 0) jump(current - 1);
  };

  // Нажатие на края карточки листает инфо-слайды; слайды с вопросом — только кнопками.
  const edgeTap = question ? undefined : slide.shown > 0 ? pressBack : undefined;
  const edgeTapNext = question ? undefined : isLast ? undefined : pressNext;

  const nextTitle = isLast
    ? step?.kind === 'final' && quiz
      ? t('lesson.startQuiz')
      : t('lesson.story.finish')
    : t('lesson.story.next');
  const nextIcon: AppIconName = isLast ? (step?.kind === 'final' ? 'flag-outline' : 'checkmark') : 'arrow-forward';

  return (
    <View style={styles.screen}>
      {/* —— Верхняя панель сторис —— */}
      <View style={[styles.topBar, { paddingTop: topPad }]}>
        <View style={styles.bars} accessibilityRole="progressbar" accessibilityLabel={t('lesson.story.progress')}>
          {steps.map((item, index) => {
            const past = index < current;
            const active = index === current;
            const saved = doneSteps.includes(stepId(lesson.id, index));
            return (
              <View
                key={item.index}
                style={[
                  styles.bar,
                  { backgroundColor: palette.line },
                  past && { backgroundColor: palette.emerald },
                  active && styles.barActiveWrap,
                ]}>
                <View
                  style={[
                    styles.barFill,
                    past && { backgroundColor: palette.emerald },
                    active && { backgroundColor: palette.indigo, width: '100%' },
                    saved && past && { backgroundColor: palette.emeraldDark },
                  ]}
                />
              </View>
            );
          })}
        </View>

        <View style={styles.headRow}>
          <View style={styles.headText}>
            <Text style={styles.headKicker} numberOfLines={1}>
              {t('lesson.road.section', { index: lessonNumber, total: courseLessons.length })} ·{' '}
              {t('lesson.story.step', { index: current + 1, total })}
            </Text>
            <Text style={styles.headTitle} numberOfLines={1}>
              {lesson.title}
            </Text>
          </View>
          <Pressable
            onPress={goClose}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('lesson.story.close')}
            style={({ pressed }) => [
              styles.closeButton,
              { backgroundColor: palette.surface, borderColor: palette.border },
              pressed && styles.pressed,
            ]}>
            <Ionicons name="close" size={20} color={palette.ink} />
          </Pressable>
        </View>
      </View>

      {/* —— Карточка слайда —— */}
      <Animated.View style={[styles.stage, slide.animatedStyle]}>
        <View
          key={current}
          style={[styles.card, { backgroundColor: palette.paper, borderColor: palette.border }]}>
          {step ? (
            <StepBody
              step={step}
              palette={palette}
              styles={styles}
              t={t}
              locale={locale}
              picked={picked}
              answered={answeredOnSlide}
              onPick={pick}
              moduleDone={moduleDone}
              questionCount={quiz?.questions.length ?? 0}
            />
          ) : null}
        </View>
        {edgeTap ? (
          <Pressable
            style={[styles.edge, styles.edgeLeft]}
            onPress={edgeTap}
            accessibilityRole="button"
            accessibilityLabel={t('lesson.story.back')}
          />
        ) : null}
        {edgeTapNext ? (
          <Pressable
            style={[styles.edge, styles.edgeRight]}
            onPress={edgeTapNext}
            accessibilityRole="button"
            accessibilityLabel={t('lesson.story.next')}
          />
        ) : null}
      </Animated.View>

      {/* —— Нижняя навигация —— */}
      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 14), borderTopColor: palette.line },
        ]}>
        <View style={styles.footerRow}>
          <Pressable
            onPress={pressBack}
            disabled={current === 0}
            accessibilityRole="button"
            accessibilityLabel={t('lesson.story.back')}
            accessibilityState={{ disabled: current === 0 }}
            style={({ pressed }) => [
              styles.backButton,
              {
                backgroundColor: palette.surface,
                borderColor: palette.border,
                opacity: current === 0 ? 0.4 : pressed ? 0.7 : 1,
              },
            ]}>
            <Ionicons name="arrow-back" size={18} color={palette.ink} />
            <Text style={styles.backText}>{t('lesson.story.back')}</Text>
          </Pressable>

          <PrimaryButton
            title={nextTitle}
            icon={nextIcon}
            disabled={!canAdvance}
            onPress={pressNext}
            style={styles.nextButton}
          />
        </View>
        <Text style={styles.hint}>
          {question && !answered
            ? t('lesson.story.hint.locked')
            : isLast
              ? t('lesson.footnote')
              : t('lesson.story.hint.nav')}
        </Text>
      </View>
    </View>
  );
}

/** Внутренность карточки: бейдж этапа, заголовок, текст и вопрос с разбором. */
function StepBody({
  step,
  palette,
  styles,
  t,
  locale,
  picked,
  answered,
  onPick,
  moduleDone,
  questionCount,
}: {
  step: RoadStep;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
  picked: number | null;
  answered: boolean;
  onPick: (index: number) => void;
  moduleDone: boolean;
  questionCount: number;
}) {
  const question = step.question;
  const isFinal = step.kind === 'final';
  const badge = stepBadge(step.kind);
  const isCorrect = Boolean(question && picked !== null && picked === question.correctIndex);
  const showResult = Boolean(question && picked !== null);
  const finalNote = t(moduleDone ? 'lesson.story.doneText' : 'lesson.story.finalText', {
    count: questionCount,
  });

  return (
    <ScrollView
      style={styles.cardScroll}
      contentContainerStyle={styles.cardContent}
      showsVerticalScrollIndicator={false}>
      <View style={styles.chipsRow}>
        <View style={[styles.kindChip, { backgroundColor: palette.indigoSoft }]}>
          <Ionicons name={badge.icon as AppIconName} size={12} color={palette.indigo} />
          <Text style={[styles.kindText, { color: palette.indigo }]}>{t(badge.titleKey)}</Text>
        </View>
        {isFinal && moduleDone ? (
          <View style={[styles.kindChip, { backgroundColor: palette.goldSoft }]}>
            <Ionicons name="trophy" size={12} color={palette.amberInk} />
            <Text style={[styles.kindText, { color: palette.amberInk }]}>
              {t('lesson.quizPassed')}
            </Text>
          </View>
        ) : null}
      </View>

      <Text style={styles.slideTitle}>{t(stepHeadlineKey(step.kind))}</Text>
      <Text style={styles.lessonTitle}>
        {isFinal ? t('lesson.story.finalTitle') : t(step.titleKey)}
      </Text>

      {isFinal ? (
        <Text style={styles.para}>{finalNote}</Text>
      ) : (
        step.paragraphs.map((paragraph, index) => (
          <Text key={`${index}-${paragraph.slice(0, 12)}`} style={styles.para}>
            {paragraph}
          </Text>
        ))
      )}

      {step.widgets?.map((widget) => (
        <LessonWidget
          key={widget.id}
          widget={widget}
          palette={palette}
          styles={styles}
          t={t}
          locale={locale}
        />
      ))}

      {step.simulator ? (
        <SimulatorWidget
          simulator={step.simulator}
          palette={palette}
          styles={styles}
          t={t}
          locale={locale}
        />
      ) : null}

      {question ? (
        <View style={styles.questionBlock}>
          <Text style={styles.questionPrompt}>{question.prompt}</Text>
          {question.options.map((option, optionIndex) => {
            const isRight = optionIndex === question.correctIndex;
            const isPicked = optionIndex === picked;
            const reveal = picked !== null || answered;
            const background = !reveal
              ? palette.surface
              : isRight
                ? palette.emeraldSoft
                : isPicked
                  ? palette.dangerSoft
                  : palette.surface;
            const borderColor = !reveal
              ? palette.border
              : isRight
                ? palette.emerald
                : isPicked
                  ? palette.danger
                  : palette.border;
            return (
              <Pressable
                key={`${optionIndex}-${option}`}
                onPress={() => onPick(optionIndex)}
                disabled={reveal}                accessibilityRole="button"
                accessibilityState={{ selected: isPicked, disabled: reveal }}
                style={({ pressed }) => [
                  styles.option,
                  { backgroundColor: background, borderColor },
                  pressed && !reveal && styles.optionPressed,
                ]}>
                <View
                  style={[
                    styles.optionLetter,
                    {
                      backgroundColor: reveal && isRight ? palette.emerald : palette.paper,
                      borderColor:
                        reveal && isRight
                          ? palette.emerald
                          : reveal && isPicked
                            ? palette.danger
                            : palette.border,
                    },
                  ]}>
                  {reveal && isRight ? (
                    <Ionicons name="checkmark" size={14} color={palette.onAccent} />
                  ) : reveal && isPicked ? (
                    <Ionicons name="close" size={14} color={palette.danger} />
                  ) : (
                    <Text style={[styles.optionLetterText, { color: palette.muted }]}>
                      {LETTERS[optionIndex] ?? String(optionIndex + 1)}
                    </Text>
                  )}
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}

          {showResult && question ? (
            <View
              style={[
                styles.note,
                {
                  backgroundColor: isCorrect ? palette.emeraldSoft : palette.goldSoft,
                  borderColor: isCorrect ? palette.emerald : palette.gold,
                },
              ]}>
              <View style={styles.noteHead}>
                <Mascot size={38} mood={isCorrect ? 'wow' : 'think'} />
                <Text
                  style={[
                    styles.noteTitle,
                    { color: isCorrect ? palette.emeraldDark : palette.amberInk },
                  ]}>
                  {isCorrect ? t('quiz.correct') : t('quiz.wrong')}
                </Text>
              </View>
              <Text style={styles.noteText}>{question.explanation}</Text>
            </View>
          ) : null}
        </View>
      ) : isFinal ? (
        <View
          style={[
            styles.note,
            { backgroundColor: palette.goldSoft, borderColor: palette.gold },
          ]}>
          <View style={styles.noteHead}>
            <Mascot size={38} mood={moduleDone ? 'wow' : 'happy'} />
            <Text style={[styles.noteTitle, { color: palette.amberInk }]}>
              {t('lesson.story.explanation')}
            </Text>
          </View>
          <Text style={styles.noteText}>
            {t(moduleDone ? 'lesson.story.finalMood.correct' : 'lesson.story.finalMood.wrong')}
          </Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

/**
 * Мини-симулятор урока: ситуация с бюджетом, 3 решения с рублёвым итогом,
 * мгновенный разбор и вердикт в конце. Одно решение на вопрос, итог виден сразу.
 */
function SimulatorWidget({
  simulator,
  palette,
  styles,
  t,
  locale,
}: {
  simulator: SimulatorCopy;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const total = simulator.decisions.length;
  const done = stepIndex >= total;

  const money = useMemo(
    () =>
      simulator.decisions.reduce((sum, decision, i) => {
        const choice = decision.choices[answers[i] ?? -1];
        return sum + (choice ? choice.money : 0);
      }, 0),
    [simulator, answers],
  );
  const defense = useMemo(
    () =>
      simulator.decisions.reduce((sum, decision, i) => {
        const choice = decision.choices[answers[i] ?? -1];
        return sum + (choice ? choice.defense : 0);
      }, 0),
    [simulator, answers],
  );

  const pick = (choiceIndex: number) => {
    if (answers[stepIndex] !== undefined) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[stepIndex] = choiceIndex;
      return next;
    });
    haptic('light');
  };
  const next = () => {
    setStepIndex((i) => Math.min(i + 1, total));
    haptic('soft');
  };
  const restart = () => {
    setAnswers([]);
    setStepIndex(0);
    haptic('soft');
  };

  const decision = simulator.decisions[stepIndex];
  const picked = done ? undefined : answers[stepIndex];
  // «Лишнего» потрачено: максимум переплаты по плохим решениям против лучших альтернатив.
  const extra = useMemo(
    () =>
      simulator.decisions.reduce((worst, decision, i) => {
        const pickedIndex = answers[i];
        if (pickedIndex === undefined) return worst;
        const base = Math.max(...decision.choices.map((choice) => choice.money));
        const choice = decision.choices[pickedIndex];
        return Math.max(worst, choice.money < base ? base - choice.money : 0);
      }, 0),
    [simulator, answers],
  );

  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{simulator.title}</Text>
      <Text style={styles.widgetScene}>{simulator.scene}</Text>

      {done ? (
        <>
          <View style={styles.simResultRow}>
            <View style={[styles.simResultCell, { backgroundColor: palette.paper }]}>
              <Text style={[styles.simResultLabel, { color: palette.muted }]}>
                {simulator.moneyLabel}
              </Text>
              <Text style={[styles.simResultValue, { color: palette.indigo }]}>
                {formatMoney(money, locale)}
              </Text>
            </View>
            <View style={[styles.simResultCell, { backgroundColor: palette.paper }]}>
              <Text style={[styles.simResultLabel, { color: palette.muted }]}>
                {simulator.defenseLabel}
              </Text>
              <Text
                style={[
                  styles.simResultValue,
                  { color: defense >= 0 ? palette.emeraldDark : palette.danger },
                ]}>
                {defense > 0 ? '+' : ''}
                {String(defense)}
              </Text>
            </View>
          </View>
          <View style={styles.simVerdictCard}>
            <View style={styles.noteHead}>
              <Mascot size={38} mood={extra === 0 ? 'wow' : 'think'} />
              <Text style={[styles.noteTitle, { color: extra === 0 ? palette.emeraldDark : palette.amberInk }]}>
                {extra === 0 ? t('sim.perfect') : t('sim.overpaid')}
              </Text>
            </View>
            <Text style={styles.simVerdict}>{simulator.verdict(money, extra, locale)}</Text>
          </View>
          <PrimaryButton
            title={t('sim.restart')}
            icon="refresh"
            onPress={restart}
            style={styles.simNext}
          />
        </>
      ) : (
        <>
          <Text style={[styles.simStep, { color: palette.muted }]}>
            {t('sim.decision', { index: stepIndex + 1, total })}
          </Text>
          <Text style={styles.simQuestion}>{decision.question}</Text>
          <View style={styles.widgetStack}>
            {decision.choices.map((choice, choiceIndex) => {
              const revealed = picked !== undefined;
              const isPicked = picked === choiceIndex;
              const background = !revealed
                ? palette.paper
                : isPicked
                  ? choice.defense >= 0
                    ? palette.emeraldSoft
                    : palette.dangerSoft
                  : palette.surface;
              const borderColor = !revealed
                ? palette.border
                : isPicked
                  ? choice.defense >= 0
                    ? palette.emerald
                    : palette.danger
                  : palette.line;
              return (
                <Pressable
                  key={choice.id}
                  onPress={() => pick(choiceIndex)}
                  disabled={revealed}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isPicked, disabled: revealed }}
                  style={({ pressed }) => [
                    styles.simChoice,
                    { backgroundColor: background, borderColor },
                    pressed && !revealed && styles.widgetItemPressed,
                  ]}>
                  <View style={styles.simChoiceTop}>
                    <Text style={[styles.simChoiceLabel, { color: palette.ink }]}>
                      {choice.label}
                    </Text>
                    <Text
                      style={[
                        styles.simChoiceResult,
                        { color: choice.defense >= 0 ? palette.emeraldDark : palette.danger },
                      ]}>
                      {choice.result}
                    </Text>
                  </View>
                  {revealed && isPicked ? (
                    <Text style={[styles.simChoiceNote, { color: palette.muted }]}>
                      {choice.note}
                    </Text>
                  ) : null}
                </Pressable>
              );
            })}
          </View>
          {picked !== undefined ? (
            <PrimaryButton
              title={stepIndex + 1 === total ? t('lesson.story.finish') : t('lesson.story.next')}
              icon="arrow-forward"
              onPress={next}
              style={styles.simNext}
            />
          ) : null}
        </>
      )}
    </View>
  );
}

/**
 * Мини-тренажёры внутри слайда «Разбор кейса»:
 * - slider: шаговый ползунок — тап по делениям, формула пересчитывает накопление;
 * - sort: разложи покупки по корзинам (тап по предмету → тап по корзине);
 * - trader: выбор стратегии в кейсе — ползунок суммы против бюджета с мгновенным разбором;
 * - basket: игра «Нужное или хотелка» — карточки покупок по очереди, очки и разбор;
 * - week-budget: симулятор «Бюджет недели» — решения кнопками, шкала цели в реальном времени;
 * - savings: калькулятор-ползунок — дневная экономия × недели = итог в копилке.
 */
function LessonWidget({
  widget,
  palette,
  styles,
  t,
  locale,
}: {
  widget: WidgetCopy;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  if (widget.kind === 'slider') {
    return <SliderWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
  }
  if (widget.kind === 'sort') {
    return <SortWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
  }
  if (widget.kind === 'basket') {
    return <BasketWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
  }
  if (widget.kind === 'week-budget') {
    return <WeekBudgetWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
  }
  if (widget.kind === 'savings') {
    return <SavingsWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
  }
  return <TraderWidget widget={widget} palette={palette} styles={styles} t={t} locale={locale} />;
}

/** Шаговый ползунок: тап по делениям, значение идёт в формулу урока. */
function SliderWidget({
  widget,
  palette,
  styles,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'slider' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const ticks = 8;
  const [index, setIndex] = useState(1);
  const value = (index + 1) * widget.step;
  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      <Text style={styles.widgetValue}>{widget.format(value, locale)}</Text>
      <View style={styles.widgetTrack}>
        <View
          style={[
            styles.widgetFill,
            { backgroundColor: palette.indigo, width: `${((index + 1) / ticks) * 100}%` },
          ]}
        />
        <View style={styles.widgetTicks}>
          {Array.from({ length: ticks }, (_, i) => (
            <Pressable
              key={i}
              onPress={() => {
                setIndex(i);
                haptic('light');
              }}
              accessibilityRole="adjustable"
              accessibilityLabel={String(i + 1)}
              style={styles.widgetTick}
            />
          ))}
        </View>
      </View>
      <View style={styles.widgetScaleRow}>
        <Text style={styles.widgetScaleText}>{widget.minLabel}</Text>
        <Text style={styles.widgetScaleText}>{widget.maxLabel}</Text>
      </View>
      <Text style={styles.widgetHint}>{widget.hint(locale)}</Text>
    </View>
  );
}

/** Сортировка: тап по предмету, затем тап по корзине. Верно/неверно — сразу. */
function SortWidget({
  widget,
  palette,
  styles,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'sort' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const [placed, setPlaced] = useState<Record<string, 'left' | 'right'>>({});
  const [dragging, setDragging] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState<string[]>([]);
  const allPlaced = Object.keys(placed).length === widget.items.length;

  const drop = (bin: 'left' | 'right') => {
    if (!dragging || placed[dragging]) return;
    const right = widget.answers[dragging] === bin;
    if (right) {
      setPlaced((prev) => ({ ...prev, [dragging]: bin }));
      haptic('success');
    } else {
      setMistakes((prev) => (prev.includes(dragging) ? prev : [...prev, dragging]));
      haptic('light');
    }
    setDragging(null);
  };

  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      <View style={styles.widgetStack}>
        {widget.items.map((item) => {
          const bin = placed[item.id];
          const failed = mistakes.includes(item.id);
          const borderColor = bin
            ? palette.emerald
            : failed
              ? palette.danger
              : dragging === item.id
                ? palette.indigo
                : palette.border;
          return (
            <Pressable
              key={item.id}
              onPress={() => {
                if (placed[item.id]) return;
                setDragging(item.id === dragging ? null : item.id);
                haptic('soft');
              }}
              disabled={Boolean(bin)}
              accessibilityRole="button"
              accessibilityState={{ selected: dragging === item.id, disabled: Boolean(bin) }}
              style={({ pressed }) => [
                styles.widgetItem,
                { borderColor },
                bin && styles.widgetItemDone,
                pressed && !bin && styles.widgetItemPressed,
              ]}>
              <Text style={[styles.widgetItemText, { color: bin ? palette.emeraldDark : palette.ink }]}>
                {item.label}
              </Text>
              {bin ? (
                <Ionicons
                  name={bin === 'left' ? 'archive-outline' : 'flash-outline'}
                  size={16}
                  color={palette.emerald}
                />
                ) : null}
            </Pressable>
          );
        })}
      </View>
      <View style={styles.widgetBins}>
        {(['left', 'right'] as const).map((bin) => (
          <Pressable
            key={bin}
            onPress={() => drop(bin)}
            disabled={!dragging}
            accessibilityRole="button"
            accessibilityLabel={bin === 'left' ? widget.leftLabel : widget.rightLabel}
            style={({ pressed }) => [
              styles.widgetBin,
              {
                borderColor: dragging
                  ? palette.indigo
                  : palette.border,
              },
              pressed && dragging && styles.widgetBinPressed,
            ]}>
            <Text style={[styles.widgetBinText, { color: dragging ? palette.indigo : palette.muted }]}>
              {bin === 'left' ? widget.leftLabel : widget.rightLabel}
            </Text>
          </Pressable>
        ))}
      </View>
      {allPlaced ? (
        <View style={[styles.widgetDone, { backgroundColor: palette.emeraldSoft }]}>
          <Ionicons name="checkmark-circle" size={16} color={palette.emeraldDark} />
          <Text style={[styles.widgetDoneText, { color: palette.emeraldDark }]}>
            {widget.done(locale)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

/** Выбор стратегии: ползунок суммы против бюджета кейса + мгновенный разбор. */
function TraderWidget({
  widget,
  palette,
  styles,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'trader' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const ticks = 8;
  const [index, setIndex] = useState(2);
  const value = (index + 1) * widget.step;
  const ok = value <= widget.budget;
  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      <Text style={styles.widgetScene}>{widget.scene}</Text>
      <Text style={styles.widgetValue}>{widget.valueLabel(value, locale)}</Text>
      <View style={styles.widgetTrack}>
        <View
          style={[
            styles.widgetFill,
            { backgroundColor: ok ? palette.emerald : palette.danger, width: `${((index + 1) / ticks) * 100}%` },
          ]}
        />
        <View style={styles.widgetTicks}>
          {Array.from({ length: ticks }, (_, i) => (
            <Pressable
              key={i}
              onPress={() => {
                setIndex(i);
                haptic(ok === (i + 1) * widget.step <= widget.budget ? 'success' : 'light');
              }}
              accessibilityRole="adjustable"
              accessibilityLabel={String(i + 1)}
              style={styles.widgetTick}
            />
          ))}
        </View>
      </View>
      <Text style={styles.widgetScaleText}>{widget.sliderLabel}</Text>
      <View
        style={[
          styles.widgetDone,
          { backgroundColor: ok ? palette.emeraldSoft : palette.goldSoft },
        ]}>
        <Mascot size={30} mood={ok ? 'wow' : 'think'} />
        <Text
          style={[
            styles.widgetDoneText,
            { color: ok ? palette.emeraldDark : palette.amberInk },
          ]}>
          {widget.verdict(ok, locale)}
        </Text>
      </View>
    </View>
  );
}

/** Игра «Нужное или хотелка»: карточки покупок по очереди, очки и мгновенный разбор. */
function BasketWidget({
  widget,
  palette,
  styles,
  t,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'basket' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<boolean | null>(null);
  const done = round >= widget.items.length;
  const item = widget.items[round];

  const answer = (essential: boolean) => {
    if (picked !== null || !item) return;
    const correct = essential === item.essential;
    if (correct) setScore((value) => value + 1);
    setPicked(correct);
    haptic(correct ? 'success' : 'light');
  };

  const next = () => {
    setPicked(null);
    setRound((value) => value + 1);
    haptic('soft');
  };

  const replay = () => {
    setRound(0);
    setScore(0);
    setPicked(null);
  };

  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      {done ? (
        <View style={[styles.widgetDone, { backgroundColor: palette.goldSoft }]}>
          <Mascot size={30} mood={score === widget.items.length ? 'wow' : 'happy'} />
          <Text style={[styles.widgetDoneText, { color: palette.amberInk }]}>
            {widget.done(score, widget.items.length, locale)}
          </Text>
          <Pressable
            onPress={replay}
            accessibilityRole="button"
            style={({ pressed }) => [styles.weekChoice, { borderColor: palette.gold }, pressed && styles.widgetItemPressed]}>
            <Ionicons name="refresh" size={16} color={palette.amberInk} />
            <Text style={[styles.widgetItemText, { color: palette.amberInk }]}>
              {t('widget.basket.again')}
            </Text>
          </Pressable>
        </View>
      ) : (
        <>
          <View style={styles.widgetScaleRow}>
            <Text style={[styles.widgetScaleText, { color: palette.muted }]}>
              {round + 1} / {widget.items.length}
            </Text>
            <Text style={[styles.widgetScaleText, { color: palette.amberInk }]}>
              {t('widget.basket.score', { score })}
            </Text>
          </View>
          <View
            style={[
              styles.basketCard,
              {
                borderColor:
                  picked === null ? palette.gold : picked ? palette.emerald : palette.danger,
              },
            ]}>
            <Text style={styles.basketCardLabel}>{item.label}</Text>
            <Text style={styles.basketCardPrice}>
              {formatMoney(item.price, locale)}
            </Text>
          </View>
          {picked === null ? (
            <View style={styles.widgetBins}>
              <Pressable
                onPress={() => answer(true)}
                accessibilityRole="button"
                accessibilityLabel={widget.essentialLabel}
                style={({ pressed }) => [
                  styles.widgetBin,
                  { borderColor: palette.gold },
                  pressed && styles.widgetBinPressed,
                ]}>
                <Text style={[styles.widgetBinText, { color: palette.amberInk }]}>
                  {widget.essentialLabel}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => answer(false)}
                accessibilityRole="button"
                accessibilityLabel={widget.impulseLabel}
                style={({ pressed }) => [
                  styles.widgetBin,
                  { borderColor: palette.gold },
                  pressed && styles.widgetBinPressed,
                ]}>
                <Text style={[styles.widgetBinText, { color: palette.amberInk }]}>
                  {widget.impulseLabel}
                </Text>
              </Pressable>
            </View>
          ) : (
            <>
              <View style={[styles.widgetDone, { backgroundColor: picked ? palette.emeraldSoft : palette.dangerSoft }]}>
                <Mascot size={30} mood={picked ? 'wow' : 'think'} />
                <Text
                  style={[
                    styles.widgetDoneText,
                    { color: picked ? palette.emeraldDark : palette.danger },
                  ]}>
                  {widget.explain(item, locale)}
                </Text>
              </View>
              <PrimaryButton title={t('widget.basket.next')} onPress={next} />
            </>
          )}
        </>
      )}
    </View>
  );
}

/** Симулятор «Бюджет недели»: решения кнопками, шкала цели заполняется в реальном времени. */
function WeekBudgetWidget({
  widget,
  palette,
  styles,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'week-budget' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const [picked, setPicked] = useState<Record<string, boolean>>({});
  const total = widget.choices.reduce(
    (sum, choice) => sum + (picked[choice.id] ? choice.amount : 0),
    widget.start,
  );
  const progress = Math.max(0, Math.min(1, total / widget.goal));
  const touched = Object.values(picked).some(Boolean);

  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      <Text style={styles.widgetScene}>{widget.scene}</Text>
      <View style={styles.widgetScaleRow}>
        <Text style={[styles.widgetScaleText, { color: palette.muted }]}>{widget.scaleTitle}</Text>
        <Text style={[styles.widgetValue, { color: palette.amberInk }]}>
          {formatMoney(total, locale)}
        </Text>
      </View>
      <View style={styles.widgetTrack}>
        <View
          style={[
            styles.widgetFill,
            { backgroundColor: palette.gold, width: `${progress * 100}%` },
          ]}
        />
      </View>
      <View style={styles.widgetStack}>
        {widget.choices.map((choice) => {
          const on = Boolean(picked[choice.id]);
          return (
            <Pressable
              key={choice.id}
              onPress={() => {
                setPicked((prev) => ({ ...prev, [choice.id]: !prev[choice.id] }));
                haptic('light');
              }}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              style={({ pressed }) => [
                styles.weekChoice,
                { borderColor: on ? palette.gold : palette.border },
                on && { backgroundColor: palette.goldSoft },
                pressed && styles.widgetItemPressed,
              ]}>
              <Text style={[styles.widgetItemText, { color: palette.ink }]}>
                {choice.label} {choice.amount >= 0 ? '+' : '−'}
                {formatMoney(Math.abs(choice.amount), locale)}
              </Text>
              {on ? <Ionicons name="checkmark-circle" size={16} color={palette.amberInk} /> : null}
            </Pressable>
          );
        })}
      </View>
      {touched ? (
        <View style={[styles.widgetDone, { backgroundColor: palette.goldSoft }]}>
          <Mascot size={30} mood={progress >= 1 ? 'wow' : 'happy'} />
          <Text style={[styles.widgetDoneText, { color: palette.amberInk }]}>
            {widget.verdict(total, locale)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

/** Калькулятор-ползунок: дневная экономия × недели = итог в копилке. */
function SavingsWidget({
  widget,
  palette,
  styles,
  locale,
}: {
  widget: Extract<WidgetCopy, { kind: 'savings' }>;
  palette: Palette;
  styles: AppStyles;
  t: TFunction;
  locale: 'ru' | 'en';
}) {
  const [dailyIndex, setDailyIndex] = useState(2);
  const [weeksIndex, setWeeksIndex] = useState(3);
  const daily = (dailyIndex + 1) * widget.dailyStep;
  const weeks = weeksIndex + 1;
  const total = daily * weeks * 7;

  const ticksRow = (
    count: number,
    value: number,
    setValue: (next: number) => void,
  ) => (
    <View style={styles.widgetTicksRow}>
      {Array.from({ length: count }, (_, index) => (
        <Pressable
          key={index}
          onPress={() => {
            setValue(index);
            haptic('light');
          }}
          accessibilityRole="adjustable"
          accessibilityLabel={String(index + 1)}
          style={[
            styles.widgetTicksItem,
            { backgroundColor: index <= value ? palette.gold : palette.border },
          ]}
        />
      ))}
    </View>
  );

  return (
    <View style={[styles.widget, { borderColor: palette.border, backgroundColor: palette.surface }]}>
      <Text style={styles.widgetTitle}>{widget.title}</Text>
      <Text style={[styles.widgetValue, { color: palette.amberInk }]}>
        {widget.verdict(total, daily, weeks, locale)}
      </Text>
      <Text style={[styles.widgetScaleText, { color: palette.muted }]}>
        {widget.dailyLabel}: {formatMoney(daily, locale)}
      </Text>
      {ticksRow(widget.dailyTicks, dailyIndex, setDailyIndex)}
      <Text style={[styles.widgetScaleText, { color: palette.muted }]}>
        {widget.weeksLabel}: {weeks}
      </Text>
      {ticksRow(widget.weeksTicks, weeksIndex, setWeeksIndex)}
    </View>
  );
}

function NotFound({ palette, t, large }: { palette: Palette; t: TFunction; large: boolean }) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  return (
    <View style={[styles.screen, { paddingTop: insets.top + 24 }]}>
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>{t('lesson.notFound')}</Text>
        <PrimaryButton title={t('lesson.toList')} onPress={() => router.replace('/learn')} />
      </View>
    </View>
  );
}

type AppStyles = ReturnType<typeof makeStyles>;

const makeStyles = (palette: Palette) => {
  const shadow = shadowFor(palette);
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: palette.bg,
    },
    notFound: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      paddingHorizontal: 24,
    },
    notFoundText: {
      fontSize: 16,
      color: palette.muted,
      textAlign: 'center',
    },
    pressed: {
      opacity: 0.65,
    },

    /* Верхняя панель */
    topBar: {
      paddingHorizontal: 16,
      paddingBottom: 12,
      gap: 12,
    },
    bars: {
      flexDirection: 'row',
      gap: 6,
    },
    bar: {
      flex: 1,
      height: 6,
      borderRadius: 3,
      overflow: 'hidden',
      opacity: 0.55,
    },
    barActiveWrap: {
      opacity: 1,
      height: 7,
    },
    barFill: {
      height: '100%',
      width: '0%',
      borderRadius: 3,
    },
    headRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    headText: {
      flex: 1,
      gap: 2,
    },
    headKicker: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      color: palette.emeraldDark,
    },
    headTitle: {
      fontSize: 18,
      fontWeight: '800',
      letterSpacing: -0.3,
      color: palette.ink,
    },
    closeButton: {
      width: 38,
      height: 38,
      borderRadius: 19,
      borderWidth: 1,
      alignItems: 'center',
      justifyContent: 'center',
    },

    /* Карточка слайда */
    stage: {
      flex: 1,
      marginHorizontal: 16,
      marginBottom: 10,
    },
    card: {
      flex: 1,
      borderRadius: radius.lg,
      borderWidth: 1,
      overflow: 'hidden',
      ...shadow,
    },
    cardScroll: {
      flex: 1,
    },
    cardContent: {
      padding: 20,
      paddingBottom: 28,
      gap: 12,
    },
    edge: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      width: 34,
    },
    edgeLeft: {
      left: 0,
    },
    edgeRight: {
      right: 0,
    },
    chipsRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
    },
    kindChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderRadius: radius.pill,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    kindText: {
      fontSize: 11,
      fontWeight: '800',
    },
    slideTitle: {
      fontSize: 12,
      fontWeight: '800',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
      color: palette.muted,
    },
    lessonTitle: {
      fontSize: 25,
      lineHeight: 30,
      fontWeight: '800',
      letterSpacing: -0.5,
      color: palette.ink,
    },
    para: {
      fontSize: 15.5,
      lineHeight: 25,
      color: palette.ink,
    },

    /* Вопрос */
    questionBlock: {
      marginTop: 6,
      gap: 10,
      paddingTop: 14,
      borderTopWidth: 1,
      borderTopColor: palette.line,
    },
    questionPrompt: {
      fontSize: 17,
      lineHeight: 23,
      fontWeight: '800',
      color: palette.ink,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingHorizontal: 12,
      paddingVertical: 12,
      borderRadius: radius.md,
      borderWidth: 1.5,
    },
    optionPressed: {
      opacity: 0.75,
      transform: [{ scale: 0.995 }],
    },
    optionLetter: {
      width: 26,
      height: 26,
      borderRadius: 13,
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
    },
    optionLetterText: {
      fontSize: 12,
      fontWeight: '800',
    },
    optionText: {
      flex: 1,
      fontSize: 14.5,
      lineHeight: 21,
      color: palette.ink,
    },
    note: {
      marginTop: 4,
      padding: 14,
      borderRadius: radius.md,
      borderWidth: 1,
      gap: 8,
    },
    noteHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    noteTitle: {
      flex: 1,
      fontSize: 14,
      fontWeight: '800',
    },
    noteText: {
      fontSize: 14,
      lineHeight: 21,
      color: palette.ink,
    },

    /* Нижняя навигация */
    footer: {
      paddingHorizontal: 16,
      paddingTop: 10,
      gap: 8,
      borderTopWidth: 1,
      backgroundColor: palette.bg,
    },
    footerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      height: 54,
      paddingHorizontal: 16,
      borderRadius: radius.md,
      borderWidth: 1,
    },
    backText: {
      fontSize: 15,
      fontWeight: '700',
      color: palette.ink,
    },
    nextButton: {
      flex: 1,
      height: 54,
      justifyContent: 'center',
    },
    hint: {
      fontSize: 11,
      lineHeight: 15,
      textAlign: 'center',
      color: palette.muted,
    },

    /* Мини-тренажёры */
    widget: {
      marginTop: 4,
      padding: 14,
      borderRadius: radius.md,
      borderWidth: 1.5,
      gap: 10,
    },
    widgetTitle: {
      fontSize: 14,
      fontWeight: '800',
      color: palette.ink,
    },
    widgetValue: {
      fontSize: 16,
      fontWeight: '800',
      color: palette.indigo,
    },
    widgetTrack: {
      height: 28,
      borderRadius: 14,
      backgroundColor: palette.paper,
      borderWidth: 1,
      borderColor: palette.line,
      overflow: 'hidden',
    },
    widgetFill: {
      height: '100%',
      borderRadius: 14,
    },
    widgetTicks: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      flexDirection: 'row',
      alignItems: 'stretch',
    },
    widgetTick: {
      flex: 1,
    },
    widgetScaleRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    widgetScaleText: {
      fontSize: 11,
      fontWeight: '700',
      color: palette.muted,
    },
    widgetHint: {
      fontSize: 12.5,
      lineHeight: 18,
      color: palette.muted,
    },
    widgetStack: {
      gap: 8,
    },
    widgetItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: radius.sm,
      borderWidth: 1.5,
      backgroundColor: palette.paper,
    },
    widgetItemPressed: {
      opacity: 0.7,
    },
    widgetItemText: {
      flex: 1,
      fontSize: 14,
      lineHeight: 19,
      fontWeight: '600',
    },
    widgetItemDone: {
      opacity: 0.75,
    },
    widgetBins: {
      flexDirection: 'row',
      gap: 8,
    },
    widgetBin: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: 12,
      borderRadius: radius.sm,
      borderWidth: 1.5,
      borderStyle: 'dashed',
      backgroundColor: palette.paper,
    },
    widgetBinPressed: {
      backgroundColor: palette.indigoSoft,
    },
    widgetBinText: {
      fontSize: 13,
      fontWeight: '800',
    },
    widgetDone: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      padding: 10,
      borderRadius: radius.sm,
    },
    widgetDoneText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '600',
    },
    widgetScene: {
      fontSize: 14,
      lineHeight: 20,
      color: palette.ink,
    },
    widgetTicksRow: {
      flexDirection: 'row',
      gap: 4,
      height: 10,
    },
    widgetTicksItem: {
      flex: 1,
      borderRadius: 3,
    },
    basketCard: {
      alignItems: 'center',
      gap: 6,
      padding: 16,
      borderRadius: radius.md,
      borderWidth: 1.5,
      backgroundColor: palette.paper,
    },
    basketCardLabel: {
      fontSize: 15,
      fontWeight: '700',
      color: palette.ink,
      textAlign: 'center',
    },
    basketCardPrice: {
      fontSize: 22,
      fontWeight: '800',
      color: palette.amberInk,
    },
    weekChoice: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      paddingVertical: 10,
      paddingHorizontal: 12,
      borderRadius: radius.sm,
      borderWidth: 1.5,
      backgroundColor: palette.paper,
    },
    simStep: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 1.2,
      textTransform: 'uppercase',
    },
    simQuestion: {
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '700',
      color: palette.ink,
    },
    simChoice: {
      borderRadius: radius.sm,
      borderWidth: 1.5,
      paddingVertical: 10,
      paddingHorizontal: 12,
      gap: 6,
    },
    simChoiceTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    simChoiceLabel: {
      flex: 1,
      fontSize: 13.5,
      lineHeight: 18,
      fontWeight: '600',
    },
    simChoiceResult: {
      fontSize: 12.5,
      fontWeight: '800',
    },
    simChoiceNote: {
      fontSize: 12.5,
      lineHeight: 17,
    },
    simNext: {
      marginTop: 2,
    },
    simResultRow: {
      flexDirection: 'row',
      gap: 8,
    },
    simResultCell: {
      flex: 1,
      borderRadius: radius.sm,
      paddingVertical: 10,
      paddingHorizontal: 12,
      gap: 2,
    },
    simResultLabel: {
      fontSize: 11,
      fontWeight: '700',
    },
    simResultValue: {
      fontSize: 18,
      fontWeight: '800',
      letterSpacing: -0.3,
    },
    simVerdictCard: {
      borderRadius: radius.sm,
      borderWidth: 1.5,
      borderColor: palette.line,
      backgroundColor: palette.paper,
      padding: 12,
      gap: 8,
    },
    simVerdict: {
      fontSize: 13.5,
      lineHeight: 19,
      fontWeight: '600',
      color: palette.ink,
    },
  });
};
