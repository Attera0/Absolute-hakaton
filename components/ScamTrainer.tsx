import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, IconBadge, PrimaryButton, SectionTitle } from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { SCAM_CASES, SCAM_RULES, type ScamCase } from '@/src/data/scamCases';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';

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

/**
 * Тренажёр «Анти-мошенник»: реальные схемы (код из СМС, розыгрыши, билеты
 * с рук, «лёгкий заработок», фейковые пуши) с выбором в одно нажатие и
 * мгновенным разбором каждого варианта. Кейсы общие для подростков и
 * взрослых: схемы не выбирают возраст.
 */
export function ScamTrainer() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);

  const [step, setStep] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [safeCount, setSafeCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const cases = SCAM_CASES;
  const total = cases.length;
  const item: ScamCase | undefined = cases[step];
  const picked = item?.options.find((option) => option.id === pickedId) ?? null;

  const scoreLine = useMemo(
    () => t('scam.score', { safe: safeCount, total }),
    [safeCount, total, t]
  );

  const pick = (optionId: string, safe: boolean) => {
    if (pickedId !== null) return;
    haptic(safe ? 'success' : 'danger');
    setPickedId(optionId);
    if (safe) setSafeCount((value) => value + 1);
  };

  const next = () => {
    haptic('light');
    if (step + 1 >= total) {
      setFinished(true);
      // Прохождение всего блока — бейдж «Щит от уловок» в финансовом паспорте.
      useAppStore.getState().completeStep('trainer:scam');
      return;
    }
    setStep((value) => value + 1);
    setPickedId(null);
  };

  const restart = () => {
    haptic('soft');
    setStep(0);
    setPickedId(null);
    setSafeCount(0);
    setFinished(false);
  };

  const perfect = safeCount === total;

  if (finished) {
    return (
      <View style={styles.block}>
        <SectionTitle title={t('scam.title')} hint={t('scam.subtitle')} />
        <Card accent={perfect ? 'emerald' : 'gold'} style={styles.card}>
          <View style={styles.doneHead}>
            <IconBadge name={perfect ? 'shield-checkmark' : 'shield-half'} tone="gold" size={46} />
            <Text style={styles.doneScore}>{scoreLine}</Text>
          </View>
          <Text style={styles.doneText}>
            {t(perfect ? 'scam.donePerfect' : 'scam.doneMixed')}
          </Text>

          <View style={styles.rules}>
            {SCAM_RULES.map((rule) => (
              <View key={rule.id} style={styles.ruleRow}>
                <Ionicons name="checkmark-circle" size={16} color={palette.amberInk} />
                <Text style={styles.ruleTitle}>
                  {rule.title[locale]}
                  {' — '}
                  <Text style={styles.ruleText}>{rule.text[locale]}</Text>
                </Text>
              </View>
            ))}
          </View>

          <PrimaryButton
            title={t('scam.again')}
            onPress={restart}
            icon="refresh-outline"
            tone="emerald"
          />
        </Card>
      </View>
    );
  }

  if (!item) return null;

  return (
    <View style={styles.block}>
      <SectionTitle title={t('scam.title')} hint={t('scam.subtitle')} />

      <Card accent="gold" style={styles.card}>
        <View style={styles.topRow}>
          <View style={styles.tagPill}>
            <Ionicons name="alert-circle-outline" size={13} color={palette.amberInk} />
            <Text style={styles.tagText}>{item.tag[locale]}</Text>
          </View>
          <Text style={styles.counter}>
            {t('scam.step', { index: step + 1, total })}
          </Text>
        </View>

        <Text style={styles.prompt}>{item.prompt[locale]}</Text>
        <Text style={styles.question}>{item.question[locale]}</Text>

        <View style={styles.options}>
          {item.options.map((option) => {
            const chosen = pickedId === option.id;
            const revealed = pickedId !== null;
            return (
              <Pressable
                key={option.id}
                onPress={() => pick(option.id, option.safe)}
                disabled={revealed}
                accessibilityRole="button"
                accessibilityState={{ selected: chosen }}
                style={({ pressed }) => [
                  styles.option,
                  revealed && option.safe && styles.optionSafe,
                  revealed && chosen && !option.safe && styles.optionUnsafe,
                  revealed && chosen && option.safe && styles.optionSafe,
                  revealed && !chosen && !option.safe && styles.optionDim,
                  pressed && !revealed && styles.pressed,
                ]}>
                <Text
                  style={[
                    styles.optionText,
                    revealed && option.safe && styles.optionTextSafe,
                    revealed && chosen && !option.safe && styles.optionTextUnsafe,
                  ]}>
                  {option.text[locale]}
                </Text>
                {revealed ? (
                  <Ionicons
                    name={option.safe ? 'checkmark-circle' : 'close-circle'}
                    size={18}
                    color={option.safe ? palette.emeraldDark : palette.danger}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>

        {picked ? (
          <View
            style={[
              styles.verdict,
              {
                backgroundColor: picked.safe ? palette.emeraldSoft : palette.dangerSoft,
              },
            ]}>
            <Ionicons
              name={picked.safe ? 'shield-checkmark-outline' : 'warning-outline'}
              size={17}
              color={picked.safe ? palette.emeraldDark : palette.danger}
            />
            <Text
              style={[
                styles.verdictText,
                { color: picked.safe ? palette.emeraldDark : palette.danger },
              ]}>
              {picked.verdict[locale]}
            </Text>
          </View>
        ) : (
          <Text style={styles.hint}>{t('scam.hint')}</Text>
        )}
      </Card>

      <PrimaryButton
        title={step + 1 >= total ? t('scam.finish') : t('scam.next')}
        onPress={next}
        disabled={pickedId === null}
        icon={step + 1 >= total ? 'flag-outline' : 'arrow-forward'}
      />
    </View>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    block: {
      gap: 8,
    },
    card: {
      gap: 12,
    },
    topRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8,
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
    counter: {
      fontSize: 11,
      fontWeight: '700',
      color: palette.subtle,
    },
    prompt: {
      fontSize: 15,
      lineHeight: 21,
      fontWeight: '600',
      color: palette.ink,
    },
    question: {
      fontSize: 14,
      lineHeight: 19,
      fontWeight: '800',
      color: palette.amberInk,
    },
    options: {
      gap: 8,
    },
    option: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      borderWidth: 1.5,
      borderColor: palette.line,
      borderRadius: radius.md,
      padding: 12,
      backgroundColor: palette.paper,
    },
    optionSafe: {
      borderColor: palette.emerald,
      backgroundColor: palette.emeraldSoft,
    },
    optionUnsafe: {
      borderColor: palette.danger,
      backgroundColor: palette.dangerSoft,
    },
    optionDim: {
      opacity: 0.5,
    },
    pressed: {
      opacity: 0.72,
    },
    optionText: {
      flex: 1,
      fontSize: 13.5,
      lineHeight: 19,
      fontWeight: '600',
      color: palette.ink,
    },
    optionTextSafe: {
      color: palette.emeraldDark,
      fontWeight: '800',
    },
    optionTextUnsafe: {
      color: palette.danger,
      fontWeight: '800',
    },
    verdict: {
      flexDirection: 'row',
      gap: 8,
      borderRadius: radius.sm,
      padding: 12,
    },
    verdictText: {
      flex: 1,
      fontSize: 12.5,
      lineHeight: 18,
      fontWeight: '600',
    },
    hint: {
      fontSize: 12,
      color: palette.muted,
      fontWeight: '600',
    },
    doneHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    doneScore: {
      flex: 1,
      fontSize: 17,
      lineHeight: 23,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.3,
    },
    doneText: {
      fontSize: 13,
      lineHeight: 19,
      color: palette.muted,
    },
    rules: {
      gap: 8,
    },
    ruleRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    ruleTitle: {
      flex: 1,
      fontSize: 13,
      lineHeight: 19,
      fontWeight: '800',
      color: palette.ink,
    },
    ruleText: {
      fontWeight: '500',
      color: palette.muted,
    },
  });
