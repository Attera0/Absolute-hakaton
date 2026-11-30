import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Mascot, PrimaryButton, SectionTitle } from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import {
  MYTH_QUESTIONS,
  MYTH_ROUND_SECONDS,
  MYTH_ROUND_SIZE,
  PRICE_BATTLES,
  type MythQuestion,
  type PriceBattleRound,
  type PriceVariant,
} from '@/src/data/quickGames';
import { getProfile } from '@/src/data/profiles';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';

/** Перемешивает копию массива (Фишер—Йетс), не трогая исходный банк. */
function shuffle<T>(items: readonly T[]): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Собирает набор на раунд: случайные вопросы из банка, но чтобы сколько
 * можно, не совпадали с прошлой попыткой — повторные дуэли остаются свежими.
 */
function pickRoundQuestions(bank: MythQuestion[], avoid: string[]): MythQuestion[] {
  const fresh = shuffle(bank.filter((q) => !avoid.includes(q.id)));
  const rest = shuffle(bank.filter((q) => avoid.includes(q.id)));
  return [...fresh, ...rest].slice(0, MYTH_ROUND_SIZE);
}

function haptic(kind: 'light' | 'soft' | 'success' | 'danger') {
  if (Platform.OS === 'web') return;
  try {
    if (kind === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    } else if (kind === 'danger') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
    } else if (kind === 'soft') {
      Haptics.selectionAsync().catch(() => {});
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    }
  } catch {
    // Хаптика — приятный бонус, а не обязательный слой.
  }
}

/* ============================= Блиц «Правда или миф» ============================ */

/**
 * Блиц-дуэль с Казначеем: 6 утверждений за 30 секунд, ответ «Правда/Миф»
 * в одно нажатие. После ответа сразу виден разбор и открывается следующий
 * вопрос — это блиц, отдельной кнопки «Дальше» нет. В финале Казначей
 * считает очки, оставшееся время и говорит вердикт.
 */
function MythBlitz() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);

  const [phase, setPhase] = useState<'idle' | 'run' | 'done'>('idle');
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<'truth' | 'myth' | null>(null);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(MYTH_ROUND_SECONDS);
  const startedAt = useRef(0);

  // Возрастной режим приходит из профиля: у детей — бытовые утверждения,
  // у старших — карты, кэшбэк и подписки.
  const ageGroup = useAppStore((s) => getProfile(s.profileId).ageGroup);
  // Текущий набор: вместе с вопросами помним, для какой группы он собран.
  const [round, setRound] = useState(() => ({
    group: ageGroup,
    questions: pickRoundQuestions(MYTH_QUESTIONS[ageGroup], []),
  }));
  // Сменился профиль — начинаем заново с чистым стартовым экраном
  // (корректировка состояния во время рендера, без эффекта).
  if (round.group !== ageGroup) {
    setRound({ group: ageGroup, questions: pickRoundQuestions(MYTH_QUESTIONS[ageGroup], []) });
    setPhase('idle');
    setStep(0);
    setPicked(null);
    setScore(0);
    setLeft(MYTH_ROUND_SECONDS);
  }
  const questions = round.questions;
  // id вопросов прошлой попытки: при перезапуске предпочитаем не повторять их.
  const lastIds = useRef<string[]>([]);

  const swapQuestions = useCallback(() => {
    setRound({
      group: ageGroup,
      questions: pickRoundQuestions(MYTH_QUESTIONS[ageGroup], lastIds.current),
    });
  }, [ageGroup]);

  useEffect(() => {
    if (phase !== 'run') return;
    const timer = setInterval(() => {
      setLeft((value) => {
        if (value <= 1) {
          clearInterval(timer);
          setPhase('done');
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase]);

  const start = () => {
    haptic('soft');
    lastIds.current = questions.map((q) => q.id);
    swapQuestions();
    startedAt.current = Date.now();
    setStep(0);
    setPicked(null);
    setScore(0);
    setLeft(MYTH_ROUND_SECONDS);
    setPhase('run');
  };

  const finish = useCallback(() => {
    setPhase('done');
    // Пройденный блиц — бейдж «Мастер блиц-дуэли» в финансовом паспорте.
    useAppStore.getState().completeStep('trainer:blitz');
  }, []);

  const answer = (choice: 'truth' | 'myth') => {
    if (picked !== null || phase !== 'run') return;
    const item = questions[step];
    if (!item) return;
    const correct = (choice === 'truth') === item.truth;
    haptic(correct ? 'success' : 'danger');
    setPicked(choice);
    if (correct) setScore((value) => value + 1);
    const isLast = step + 1 >= questions.length;
    // Блиц: разбор видно мгновение — и сразу следующий вопрос.
    setTimeout(() => {
      if (isLast) {
        finish();
      } else {
        setStep((value) => value + 1);
        setPicked(null);
      }
    }, 900);
  };

  /* ---- Финал: счёт, время и вердикт Казначея ---- */
  if (phase === 'done') {
    const used = MYTH_ROUND_SECONDS - left;
    const perfect = score === questions.length;
    const verdict = perfect
      ? t('blitz.verdictPerfect')
      : score >= Math.ceil(questions.length * 0.6)
        ? t('blitz.verdictGood')
        : t('blitz.verdictStudy');
    return (
      <View style={styles.gameBlock}>
        <SectionTitle title={t('blitz.title')} hint={t('blitz.subtitle')} />
        <Card accent={perfect ? 'emerald' : 'gold'} style={styles.gameCard}>
          <View style={styles.doneHead}>
            <Mascot size={52} mood={perfect ? 'wow' : 'happy'} />
            <View style={styles.doneCol}>
              <Text style={styles.doneScore}>
                {t('blitz.score', { score, total: questions.length })}
              </Text>
              <Text style={styles.doneTime}>{t('blitz.time', { seconds: used })}</Text>
            </View>
          </View>
          <Text style={styles.doneVerdict}>{verdict}</Text>
          <PrimaryButton title={t('blitz.again')} onPress={start} icon="refresh-outline" />
        </Card>
      </View>
    );
  }

  /* ---- Стартовый экран ---- */
  if (phase === 'idle') {
    return (
      <View style={styles.gameBlock}>
        <SectionTitle title={t('blitz.title')} hint={t('blitz.subtitle')} />
        <Card accent="gold" style={styles.gameCard}>
          <View style={styles.idleHead}>
            <Mascot size={52} mood="think" />
            <Text style={styles.idleText}>{t('blitz.intro')}</Text>
          </View>
          <View style={styles.factRow}>
            <Ionicons name="timer-outline" size={15} color={palette.amberInk} />
            <Text style={styles.factText}>{t('blitz.factTime', { seconds: MYTH_ROUND_SECONDS, count: MYTH_ROUND_SIZE })}</Text>
          </View>
          <PrimaryButton title={t('blitz.start')} onPress={start} icon="play-outline" />
        </Card>
      </View>
    );
  }

  /* ---- Раунд ---- */
  const item = questions[step];
  if (!item) return null;
  const correct = picked !== null && (picked === 'truth') === item.truth;
  const progress = (step + (picked !== null ? 1 : 0)) / questions.length;
  const danger = left <= 10;

  return (
    <View style={styles.gameBlock}>
      <SectionTitle title={t('blitz.title')} hint={t('blitz.subtitle')} />
      <Card accent="gold" style={styles.gameCard}>
        <View style={styles.roundTop}>
          <View style={[styles.timer, danger && styles.timerDanger]}>
            <Ionicons name="timer-outline" size={15} color={danger ? palette.danger : palette.amberInk} />
            <Text style={[styles.timerText, { color: danger ? palette.danger : palette.amberInk }]}>
              {t('blitz.timerLeft', { seconds: left })}
            </Text>
          </View>
          <Text style={styles.counter}>{t('blitz.step', { index: step + 1, total: questions.length })}</Text>
        </View>
        <View style={styles.trackWrap}>
          <View style={styles.track}>
            <View style={[styles.trackFill, { width: `${Math.round(progress * 100)}%` }]} />
          </View>
        </View>

        <Text style={styles.statement}>{item.text[locale]}</Text>

        <View style={styles.answerRow}>
          {(['truth', 'myth'] as const).map((choice) => {
            const isPicked = picked === choice;
            const revealed = picked !== null;
            const isRightSide = (choice === 'truth') === item.truth;
            const bg = !revealed
              ? palette.paper
              : isRightSide
                ? palette.emeraldSoft
                : isPicked
                  ? palette.dangerSoft
                  : palette.surface;
            const border = !revealed
              ? palette.line
              : isRightSide
                ? palette.emerald
                : isPicked
                  ? palette.danger
                  : palette.border;
            return (
              <Pressable
                key={choice}
                onPress={() => answer(choice)}
                disabled={revealed}
                accessibilityRole="button"
                accessibilityState={{ selected: isPicked, disabled: revealed }}
                style={({ pressed }) => [
                  styles.answerBtn,
                  { backgroundColor: bg, borderColor: border },
                  pressed && !revealed && styles.pressed,
                ]}>
                <Ionicons
                  name={choice === 'truth' ? 'checkmark-circle-outline' : 'close-circle-outline'}
                  size={20}
                  color={
                    revealed
                      ? isRightSide
                        ? palette.emeraldDark
                        : isPicked
                          ? palette.danger
                          : palette.subtle
                      : palette.ink
                  }
                />
                <Text
                  style={[
                    styles.answerText,
                    {
                      color: revealed
                        ? isRightSide
                          ? palette.emeraldDark
                          : isPicked
                            ? palette.danger
                            : palette.subtle
                        : palette.ink,
                    },
                  ]}>
                  {t(choice === 'truth' ? 'blitz.truth' : 'blitz.myth')}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {picked !== null ? (
          <View
            style={[
              styles.note,
              { backgroundColor: correct ? palette.emeraldSoft : palette.dangerSoft },
            ]}>
            <Ionicons
              name={correct ? 'shield-checkmark-outline' : 'information-circle-outline'}
              size={17}
              color={correct ? palette.emeraldDark : palette.danger}
            />
            <Text
              style={[styles.noteText, { color: correct ? palette.emeraldDark : palette.amberInk }]}>
              {t(correct ? 'blitz.right' : 'blitz.wrong')} {item.note[locale]}
            </Text>
          </View>
        ) : (
          <Text style={styles.hint}>{t('blitz.hint')}</Text>
        )}
      </Card>
    </View>
  );
}

/* ========================== Битва ценников ========================== */

/**
 * «Битва ценников»: 5 раундов, в каждом два варианта покупки. Задача —
 * нажать на более выгодный. Сразу показываем цену за единицу и экономию
 * в рублях против дорогого варианта.
 */
function PriceBattle() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);

  const [step, setStep] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [wins, setWins] = useState(0);

  const round: PriceBattleRound | undefined = PRICE_BATTLES[step];
  const total = PRICE_BATTLES.length;
  const finished = step >= total;

  const pick = (variant: PriceVariant) => {
    if (pickedId !== null) return;
    const isBest = variant.id === round?.best;
    haptic(isBest ? 'success' : 'danger');
    setPickedId(variant.id);
    if (isBest) setWins((value) => value + 1);
  };

  const next = () => {
    haptic('light');
    if (step + 1 >= total) {
      setStep(total); // финальный экран
      // Пройденная «Битва ценников» — тоже мини-игра из паспорта.
      useAppStore.getState().completeStep('trainer:price');
      return;
    }
    setStep((value) => value + 1);
    setPickedId(null);
  };

  const restart = () => {
    haptic('soft');
    setStep(0);
    setPickedId(null);
    setWins(0);
  };

  if (finished && round === undefined) {
    const perfect = wins === total;
    return (
      <View style={styles.gameBlock}>
        <SectionTitle title={t('price.title')} hint={t('price.subtitle')} />
        <Card accent={perfect ? 'emerald' : 'gold'} style={styles.gameCard}>
          <View style={styles.doneHead}>
            <Mascot size={52} mood={perfect ? 'wow' : 'happy'} />
            <View style={styles.doneCol}>
              <Text style={styles.doneScore}>
                {t('price.score', { score: wins, total })}
              </Text>
              <Text style={styles.doneTime}>{t('price.doneHint')}</Text>
            </View>
          </View>
          <Text style={styles.doneVerdict}>
            {t(perfect ? 'price.verdictPerfect' : 'price.verdictMixed')}
          </Text>
          <PrimaryButton title={t('price.again')} onPress={restart} icon="refresh-outline" />
        </Card>
      </View>
    );
  }

  if (!round) return null;

  const pickedVariant = round.variants.find((v) => v.id === pickedId) ?? null;
  const bestVariant = round.variants.find((v) => v.id === round.best) ?? round.variants[0];
  const worstVariant = round.variants.find((v) => v.id !== round.best) ?? bestVariant;
  const revealed = pickedId !== null;
  const wasBest = pickedVariant?.id === round.best;
  // Экономия при покупке дорогого варианта вместо выгодного.
  const save = Math.round(Math.abs(worstVariant.perUnit - bestVariant.perUnit) * worstVariant.units);

  return (
    <View style={styles.gameBlock}>
      <SectionTitle title={t('price.title')} hint={t('price.subtitle')} />
      <Card accent="gold" style={styles.gameCard}>
        <View style={styles.roundTop}>
          <View style={styles.tagPill}>
            <Ionicons name="pricetags-outline" size={13} color={palette.amberInk} />
            <Text style={styles.tagText}>{round.title[locale]}</Text>
          </View>
          <Text style={styles.counter}>{t('price.step', { index: step + 1, total })}</Text>
        </View>

        <Text style={styles.priceQuestion}>{t('price.question')}</Text>

        <View style={styles.versusRow}>
          {round.variants.map((variant) => {
            const isPicked = pickedId === variant.id;
            const isBest = variant.id === round.best;
            const bg = !revealed
              ? palette.paper
              : isBest
                ? palette.emeraldSoft
                : isPicked
                  ? palette.dangerSoft
                  : palette.surface;
            const border = !revealed
              ? palette.line
              : isBest
                ? palette.emerald
                : isPicked
                  ? palette.danger
                  : palette.border;
            return (
              <Pressable
                key={variant.id}
                onPress={() => pick(variant)}
                disabled={revealed}
                accessibilityRole="button"
                accessibilityState={{ selected: isPicked, disabled: revealed }}
                style={({ pressed }) => [
                  styles.variant,
                  { backgroundColor: bg, borderColor: border },
                  pressed && !revealed && styles.pressed,
                ]}>
                <Text style={styles.variantLabel}>{variant.label[locale]}</Text>
                <Text style={styles.variantPrice}>{variant.price} ₽</Text>
                <Text style={styles.variantAmount}>{variant.amount[locale]}</Text>
                {revealed ? (
                  <Text
                    style={[
                      styles.variantUnit,
                      { color: isBest ? palette.emeraldDark : palette.danger },
                    ]}>
                    {variant.unit[locale]}
                  </Text>
                ) : (
                  <Text style={[styles.variantUnit, { color: palette.subtle }]}>
                    {t('price.revealUnit')}
                  </Text>
                )}
                {revealed && isBest ? (
                  <View style={styles.bestFlag}>
                    <Ionicons name="checkmark-circle" size={14} color={palette.emeraldDark} />
                    <Text style={[styles.bestFlagText, { color: palette.emeraldDark }]}>
                      {t('price.better')}
                    </Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {revealed ? (
          <View
            style={[
              styles.note,
              { backgroundColor: wasBest ? palette.emeraldSoft : palette.dangerSoft },
            ]}>
            <Ionicons
              name={wasBest ? 'trending-down-outline' : 'warning-outline'}
              size={17}
              color={wasBest ? palette.emeraldDark : palette.danger}
            />
            <Text style={[styles.noteText, { color: wasBest ? palette.emeraldDark : palette.amberInk }]}>
              {wasBest
                ? t('price.saved', { save: save })
                : t('price.lost', { save: save })}
            </Text>
          </View>
        ) : (
          <Text style={styles.hint}>{t('price.hint')}</Text>
        )}

        {revealed ? (
          <View style={styles.explainRow}>
            <Text style={styles.explainText}>{round.explain[locale]}</Text>
          </View>
        ) : null}

        <PrimaryButton
          title={step + 1 >= total ? t('price.finish') : t('price.next')}
          onPress={next}
          disabled={!revealed}
          icon={step + 1 >= total ? 'flag-outline' : 'arrow-forward'}
        />
      </Card>
    </View>
  );
}

/** Обе быстрые игры раздела «Учёба». */
export function QuickGames() {
  return (
    <View style={styles2.wrap}>
      <MythBlitz />
      <PriceBattle />
    </View>
  );
}

const styles2 = StyleSheet.create({
  wrap: {
    gap: 8,
  },
});

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    gameBlock: {
      gap: 8,
    },
    gameCard: {
      gap: 12,
    },
    idleHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    idleText: {
      flex: 1,
      fontSize: 13.5,
      lineHeight: 19,
      fontWeight: '600',
      color: palette.ink,
    },
    factRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    factText: {
      flex: 1,
      fontSize: 12.5,
      lineHeight: 17,
      fontWeight: '600',
      color: palette.amberInk,
    },
    roundTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
    },
    timer: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: palette.goldSoft,
      borderRadius: radius.pill,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    timerDanger: {
      backgroundColor: palette.dangerSoft,
    },
    timerText: {
      fontSize: 13,
      fontWeight: '800',
      fontVariant: ['tabular-nums'],
    },
    counter: {
      fontSize: 11,
      fontWeight: '700',
      color: palette.subtle,
    },
    trackWrap: {
      gap: 4,
    },
    track: {
      height: 6,
      borderRadius: 3,
      backgroundColor: palette.surface,
      overflow: 'hidden',
    },
    trackFill: {
      height: '100%',
      borderRadius: 3,
      backgroundColor: palette.gold,
    },
    statement: {
      fontSize: 16,
      lineHeight: 22,
      fontWeight: '700',
      color: palette.ink,
    },
    answerRow: {
      flexDirection: 'row',
      gap: 10,
    },
    answerBtn: {
      flex: 1,
      minHeight: 56,
      borderRadius: radius.md,
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      paddingVertical: 10,
      paddingHorizontal: 12,
    },
    answerText: {
      fontSize: 14,
      fontWeight: '800',
    },
    note: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      borderRadius: radius.sm,
      padding: 12,
    },
    noteText: {
      flex: 1,
      fontSize: 12.5,
      lineHeight: 18,
      fontWeight: '600',
    },
    hint: {
      fontSize: 12,
      fontWeight: '600',
      color: palette.muted,
    },
    doneHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    doneCol: {
      flex: 1,
      gap: 2,
    },
    doneScore: {
      fontSize: 16,
      lineHeight: 21,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.2,
    },
    doneTime: {
      fontSize: 12,
      fontWeight: '600',
      color: palette.muted,
    },
    doneVerdict: {
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '600',
      color: palette.ink,
    },
    pressed: {
      opacity: 0.72,
    },
    tagPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: palette.goldSoft,
      borderRadius: radius.pill,
      paddingHorizontal: 10,
      paddingVertical: 5,
    },
    tagText: {
      fontSize: 11,
      fontWeight: '800',
      color: palette.amberInk,
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    priceQuestion: {
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '700',
      color: palette.ink,
    },
    versusRow: {
      flexDirection: 'row',
      gap: 10,
    },
    variant: {
      flex: 1,
      borderRadius: radius.md,
      borderWidth: 1.5,
      padding: 12,
      gap: 4,
      alignItems: 'flex-start',
    },
    variantLabel: {
      fontSize: 12.5,
      lineHeight: 17,
      fontWeight: '700',
      color: palette.muted,
    },
    variantPrice: {
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.3,
    },
    variantAmount: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.subtle,
    },
    variantUnit: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '800',
    },
    bestFlag: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: 2,
    },
    bestFlagText: {
      fontSize: 11,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 0.4,
    },
    explainRow: {
      backgroundColor: palette.surface,
      borderRadius: radius.sm,
      padding: 12,
    },
    explainText: {
      fontSize: 12.5,
      lineHeight: 18,
      fontWeight: '600',
      color: palette.muted,
    },
  });
