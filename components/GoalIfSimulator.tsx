import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Card, SectionTitle } from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { buildGoalIf, ifPresets } from '@/src/engine/goalIf';
import { formatDate, formatMoney } from '@/src/lib/format';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';

/** Потолок своей суммы в день: защита от случайных длинных чисел. */
const MAX_CUSTOM_EXTRA = 100_000;

function haptic() {
  if (Platform.OS === 'web') return;
  try {
    Haptics.selectionAsync().catch(() => {});
  } catch {
    // Тактильность — бонус, а не обязательный слой.
  }
}

/**
 * Симулятор «что если»: выбираешь добавку в день — сразу видно новую дату
 * цели и сколько недель удалось сэкономить. Выбранная добавка поднимается
 * в родителя (onExtraChange), чтобы пересчитать верхние плашки цели.
 */
export function GoalIfSimulator({
  remaining,
  weeklyAmount,
  extra,
  onExtraChange,
}: {
  remaining: number;
  weeklyAmount: number;
  /** Текущая добавка в день (живёт в родителе вместе с экраном цели). */
  extra: number;
  onExtraChange: (value: number) => void;
}) {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  // Выбранный пресет и своя сумма — независимы: чип снимается повторным тапом
  // даже если своя сумма численно совпала с пресетом.
  const [selectedPreset, setSelectedPreset] = useState<number | null>(null);
  // Своя сумма: текст поля отдельно от числа, чтобы можно было стереть всё.
  const [customText, setCustomText] = useState('');
  const now = useMemo(() => new Date(), []);
  const plan = useMemo(
    () => buildGoalIf(remaining, weeklyAmount, extra, now, locale),
    [remaining, weeklyAmount, extra, now, locale]
  );
  const presets = ifPresets(locale);
  const customValue = extra;

  const select = (value: number) => {
    haptic();
    // Повторное нажатие снимает выбор — вернуться к текущему темпу.
    const next = selectedPreset === value ? 0 : value;
    setSelectedPreset(next > 0 ? next : null);
    setCustomText('');
    onExtraChange(next);
  };

  const applyCustom = (raw: string) => {
    // Оставляем только цифры: допускаем «1 000» и «1,000» — читаем как рубли.
    const digits = raw.replace(/\D/g, '').slice(0, 6);
    setCustomText(digits);
    const value = Math.min(MAX_CUSTOM_EXTRA, Number.parseInt(digits, 10) || 0);
    onExtraChange(value);
    if (value > 0) setSelectedPreset(null);
  };

  const clearCustom = () => {
    setCustomText('');
    onExtraChange(0);
  };

  return (
    <View style={styles.block}>
      <SectionTitle title={t('goalIf.title')} hint={t('goalIf.hint')} />

      <Card accent="gold" style={styles.card}>
        <View style={styles.presets}>
          {presets.map((preset) => {
            const active = selectedPreset === preset.value;
            return (
              <Pressable
                key={preset.value}
                onPress={() => select(preset.value)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                accessibilityLabel={preset.label}
                style={({ pressed }) => [
                  styles.preset,
                  {
                    borderColor: active ? palette.emerald : palette.line,
                    backgroundColor: active ? palette.emerald : palette.paper,
                  },
                  pressed && styles.pressed,
                ]}>
                <Text
                  style={[styles.presetText, { color: active ? palette.onAccent : palette.ink }]}>
                  {preset.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View
          style={[
            styles.customRow,
            {
              borderColor: customValue > 0 ? palette.emerald : palette.line,
              backgroundColor: customValue > 0 ? palette.emeraldSoft : palette.paper,
            },
          ]}>
          <Ionicons
            name="create-outline"
            size={16}
            color={customValue > 0 ? palette.emeraldDark : palette.muted}
          />
          <Text style={[styles.customLabel, { color: customValue > 0 ? palette.emeraldDark : palette.muted }]}>
            {t('goalIf.custom')}
          </Text>
          <TextInput
            value={customText}
            onChangeText={applyCustom}
            keyboardType="number-pad"
            inputMode="numeric"
            placeholder={t('goalIf.customPlaceholder')}
            placeholderTextColor={palette.subtle}
            maxLength={6}
            accessibilityLabel={t('goalIf.customPlaceholder')}
            style={[styles.customInput, { color: palette.ink }]}
          />
          {customText.length > 0 ? (
            <Pressable
              onPress={clearCustom}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel={t('goalIf.custom')}>
              <Ionicons name="close-circle" size={18} color={palette.subtle} />
            </Pressable>
          ) : null}
        </View>

        <View style={styles.compare}>
          <View style={styles.row}>
            <Text style={styles.rowCaption}>{t('goalIf.now')}</Text>
            <Text style={styles.rowValue}>{formatDate(plan.baseDate, locale)}</Text>
            <Text style={styles.rowMeta}>
              {formatMoney(plan.baseDaily, locale)} {t('goalIf.perDayShort')}
            </Text>
          </View>
          <View style={[styles.track, { backgroundColor: palette.surface }]}>
            <View
              style={[
                styles.fill,
                {
                  // Длина полосы = новая доля срока: чем короче, тем ближе цель.
                  width: `${plan.baseDays > 0 ? Math.max(4, Math.round((plan.newDays / plan.baseDays) * 100)) : 0}%`,
                  backgroundColor: palette.emerald,
                },
              ]}
            />
          </View>
          <View style={styles.row}>
            <Text style={[styles.rowCaption, { color: palette.emeraldDark }]}>
              {t('goalIf.withExtra')}
            </Text>
            <Text style={[styles.rowValue, { color: palette.emeraldDark }]}>
              {formatDate(plan.newDate, locale)}
            </Text>
            <Text style={[styles.rowMeta, { color: palette.emeraldDark }]}>
              {formatMoney(plan.newDaily, locale)} {t('goalIf.perDayShort')}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.savedPill,
            { backgroundColor: plan.extraPerDay > 0 ? palette.emeraldSoft : palette.surface },
          ]}>
          <Ionicons
            name={plan.savedDays > 0 ? 'flash-outline' : 'time-outline'}
            size={15}
            color={plan.savedDays > 0 ? palette.emeraldDark : palette.muted}
          />
          <Text
            style={[
              styles.savedText,
              { color: plan.savedDays > 0 ? palette.emeraldDark : palette.muted },
            ]}>
            {t('goalIf.savedLabel', { value: plan.savedShort })}
          </Text>
        </View>

        <Text style={styles.verdict}>{plan.verdict}</Text>
      </Card>
    </View>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    block: {
      gap: 6,
    },
    card: {
      gap: 14,
    },
    presets: {
      flexDirection: 'row',
      gap: 8,
    },
    preset: {
      flex: 1,
      minHeight: 46,
      borderRadius: 14,
      borderWidth: 1.5,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 6,
    },
    presetText: {
      fontSize: 14,
      fontWeight: '800',
      letterSpacing: -0.2,
    },
    pressed: {
      opacity: 0.72,
    },
    customRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      minHeight: 48,
      borderRadius: 14,
      borderWidth: 1.5,
      paddingHorizontal: 12,
    },
    customLabel: {
      fontSize: 13,
      fontWeight: '700',
    },
    customInput: {
      flex: 1,
      fontSize: 15,
      fontWeight: '800',
      textAlign: 'right',
      paddingVertical: 0,
    },
    compare: {
      gap: 8,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: 8,
    },
    rowCaption: {
      flex: 1,
      fontSize: 12,
      fontWeight: '700',
      color: palette.muted,
    },
    rowValue: {
      fontSize: 16,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.3,
    },
    rowMeta: {
      fontSize: 11,
      fontWeight: '600',
      color: palette.subtle,
      minWidth: 74,
      textAlign: 'right',
    },
    track: {
      height: 12,
      borderRadius: 6,
      overflow: 'hidden',
    },
    fill: {
      height: 12,
      borderRadius: 6,
    },
    savedPill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      alignSelf: 'flex-start',
      borderRadius: radius.pill,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    savedText: {
      fontSize: 12,
      fontWeight: '800',
    },
    verdict: {
      fontSize: 12.5,
      lineHeight: 18,
      color: palette.muted,
      fontWeight: '500',
    },
  });
