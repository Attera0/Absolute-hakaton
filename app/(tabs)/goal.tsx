import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import {
  AppHeader,
  Card,
  Chip,
  GhostButton,
  IconBadge,
  Pill,
  PrimaryButton,
  ProgressBar,
  Screen,
  SectionTitle,
} from '@/components/ui';
import { GoalIfSimulator } from '@/components/GoalIfSimulator';
import { type Palette, radius } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { getProfile } from '@/src/data/profiles';
import { buildGoalPlan } from '@/src/engine/goalPlan';
import { splitContribution } from '@/src/engine/goalIf';
import { formatDate, formatMoney } from '@/src/lib/format';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';

/** Правило распределения взноса: 70% цель / 20% подушка / 10% свободные. */
const SPLIT_GOAL = 70;
const SPLIT_CUSHION = 20;
const SPLIT_FREE = 10;

function hapticSoft() {
  if (Platform.OS === 'web') return;
  try {
    Haptics.selectionAsync().catch(() => {});
  } catch {
    // Хаптика — бонус, а не обязательный слой.
  }
}

const PRESETS = [
  { label: '30 000 ₽', value: 30000 },
  { label: '100 000 ₽', value: 100000 },
  { label: '300 000 ₽', value: 300000 },
];

function digits(value: string): string {
  return value.replace(/[^\d]/g, '');
}

export default function GoalScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const profileId = useAppStore((s) => s.profileId);
  const goal = useAppStore((s) => s.goal);
  const setGoal = useAppStore((s) => s.setGoal);
  const addContribution = useAppStore((s) => s.addContribution);
  const resetGoalProgress = useAppStore((s) => s.resetGoalProgress);
  const contributions = useAppStore((s) => s.contributions);
  const cushionSaved = useAppStore((s) => s.cushionSaved);
  const freeSaved = useAppStore((s) => s.freeSaved);
  const splitEnabled = useAppStore((s) => s.splitEnabled);
  const setSplitEnabled = useAppStore((s) => s.setSplitEnabled);
  const moveCushionToGoal = useAppStore((s) => s.moveCushionToGoal);
  const doneActions = useAppStore((s) => s.doneActions);
  const toggleAction = useAppStore((s) => s.toggleAction);
  // Добавка в день из симулятора «Что если?» — поднимается в экран цели,
  // чтобы верхние плашки («Взнос в неделю», «Срок») пересчитывались сразу.
  const [ifExtra, setIfExtra] = useState(0);

  const profile = getProfile(profileId);
  const kids = profile.ageGroup === 'kids';
  const plan = useMemo(
    () => buildGoalPlan(goal, profile.operations, locale),
    [goal, profile, locale]
  );
  const progress = goal.targetAmount <= 0 ? 0 : goal.savedAmount / goal.targetAmount;

  // Что если +N ₽ в день: плашки «Взнос в неделю» и «Срок» считаются
  // по увеличенному темпу. Подсказка про «выше запаса» завязана на
  // базовый план цели — она не должна мерцать от выбора чипа.
  const ifWeeklyExtra = ifExtra * 7;
  const ifWeekly = plan.weeklyAmount + ifWeeklyExtra;
  const ifWeeks =
    plan.remaining <= 0
      ? 0
      : ifWeekly > 0
        ? Math.max(1, Math.ceil(plan.remaining / ifWeekly))
        : plan.weeks;
  const weeksSaved = Math.max(0, plan.weeks - ifWeeks);
  const ifActive = ifExtra > 0 && plan.remaining > 0;

  // Используем goal напрямую как controlled values — синхронизация через key
  const target = goal.targetAmount.toString();
  const weeks = goal.weeks.toString();
  const saved = goal.savedAmount.toString();
  const [justAdded, setJustAdded] = useState<number | null>(null);
  const [customText, setCustomText] = useState('');
  // Блок «Параметры цели» свёрнут по умолчанию: план важнее настроек.
  const [paramsOpen, setParamsOpen] = useState(false);
  // Режим распределения включён: у выключения — объяснение, что будет с деньгами.
  const [splitOffHint, setSplitOffHint] = useState(false);

  // Когда цель собрана, обе кнопки пополнения заблокированы.
  const goalDone = plan.remaining <= 0;
  const customDisabled = goalDone || digits(customText) === '' || Number(digits(customText)) <= 0;

  // Сумма для распределения: своя, если введена, иначе плановый взнос.
  const splitAmount = customDisabled
    ? goalDone
      ? 0
      : plan.weeklyAmount
    : Number(digits(customText));
  const split = useMemo(() => splitContribution(splitAmount), [splitAmount]);

  const contribute = () => {
    if (goalDone) return;
    // Склад ограничивает взнос остатком цели — заранее считаем фактическую
    // сумму, чтобы плашка не обещала больше, чем реально записано.
    const actual = Math.min(plan.weeklyAmount, plan.remaining);
    addContribution(actual);
    setJustAdded(actual);
  };

  const contributeCustom = () => {
    const value = Number(digits(customText));
    if (!Number.isFinite(value) || value <= 0 || plan.remaining <= 0) return;
    // Произвольный взнос тоже не может перекрыть остаток цели.
    const actual = Math.min(Math.round(value), plan.remaining);
    addContribution(actual);
    setJustAdded(actual);
    setCustomText('');
  };

  return (
    <Screen>
      <AppHeader
        title={t('goal.title')}
        subtitle={t(kids ? 'goal.kidsSubtitle' : 'goal.subtitle')}
      />

      {/* Hero-план: процент, сумма и прогресс на тёмном фоне. */}
      <View style={styles.hero}>
        <View style={styles.planTop}>
          <Pill
            label={plan.realistic ? t('goal.planOk') : t('goal.planFix')}
            tone={plan.realistic ? 'emerald' : 'gold'}
            icon={plan.realistic ? 'checkmark-circle' : 'alert-circle'}
            onDark
          />
          <Text style={styles.percent}>{Math.round(progress * 100)}%</Text>
        </View>

        <View>
          <Text style={styles.bigAmount}>{formatMoney(goal.savedAmount, locale)}</Text>
          <Text style={styles.amountHint}>
            {t('goal.savedOf', { amount: formatMoney(goal.targetAmount, locale) })}
          </Text>
        </View>

        <ProgressBar value={progress} height={16} onDark />

        <View style={styles.metricRow}>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('goal.weekly')}</Text>
            <Text style={styles.metricValue}>
              {formatMoney(ifActive ? ifWeekly : plan.weeklyAmount, locale)}
            </Text>
            {ifActive ? (
              <Text style={styles.metricExtra}>
                {t('goal.weeklyWithExtra', { amount: formatMoney(ifWeeklyExtra, locale) })}
              </Text>
            ) : null}
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('goal.remaining')}</Text>
            <Text style={styles.metricValue}>{formatMoney(plan.remaining, locale)}</Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('goal.term')}</Text>
            <Text style={styles.metricValue}>
              {t('goal.weeksValue', { count: ifActive ? ifWeeks : plan.weeks })}
            </Text>
            {ifActive && weeksSaved > 0 ? (
              <Text style={styles.metricExtra}>
                {t('goal.weeksSavedShort', { count: weeksSaved })}
              </Text>
            ) : null}
          </View>
        </View>

        {plan.warning ? (
          <View style={styles.warning}>
            <Ionicons name="warning-outline" size={18} color={palette.amberInk} />
            <Text style={styles.warningText}>{plan.warning}</Text>
          </View>
        ) : (
          <View style={styles.okRow}>
            <Ionicons name="shield-checkmark-outline" size={16} color={palette.emeraldDark} />
            <Text style={styles.okText}>{t('goal.fits')}</Text>
          </View>
        )}
      </View>

      {/* Взносы — на обычной карточке. */}
      <Card>
        <View style={styles.customRow}>
          <TextInput
            value={customText}
            onChangeText={(value) => setCustomText(digits(value))}
            keyboardType="number-pad"
            placeholder={t('goal.customPlaceholder')}
            placeholderTextColor={palette.subtle}
            style={[styles.input, styles.customInput]}
            maxLength={9}
          />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('goal.customAdd')}
            onPress={contributeCustom}
            disabled={customDisabled}
            style={({ pressed }) => [
              styles.customButton,
              {
                backgroundColor: palette.indigo,
                opacity: customDisabled ? 0.42 : pressed ? 0.84 : 1,
              },
            ]}>
            <Text style={[styles.customButtonText, { color: palette.onIndigo }]}>
              {t('goal.customAdd')}
            </Text>
          </Pressable>
        </View>

        <PrimaryButton
          title={
            plan.remaining <= 0
              ? t('goal.collected')
              : t('goal.makeContribution', { amount: formatMoney(plan.weeklyAmount, locale) })
          }
          onPress={contribute}
          disabled={goalDone}
          icon="add-circle-outline"
        />

        {justAdded && justAdded > 0 ? (
          <Text style={styles.justAdded}>
            {t('goal.added', { amount: formatMoney(justAdded, locale) })}
          </Text>
        ) : null}

        {/* Умное распределение: правило 70/20/10 для любого взноса. */}
        <View style={styles.splitBlock}>
          <Pressable
            accessibilityRole="switch"
            accessibilityState={{ checked: splitEnabled }}
            onPress={() => {
              hapticSoft();
              if (splitEnabled) {
                // Выключение не прячет деньги: показываем, где что лежит.
                setSplitEnabled(false);
                setSplitOffHint(true);
              } else {
                setSplitEnabled(true);
                setSplitOffHint(false);
              }
            }}
            style={({ pressed }) => [
              styles.splitToggle,
              splitEnabled && { borderColor: palette.emerald },
              pressed && { opacity: 0.72 },
            ]}>
            <Ionicons
              name="git-branch-outline"
              size={16}
              color={splitEnabled ? palette.emeraldDark : palette.muted}
            />
            <Text
              style={[
                styles.splitToggleText,
                { color: splitEnabled ? palette.emeraldDark : palette.muted },
              ]}>
              {t('goal.splitToggle')}
            </Text>
            <View
              accessibilityLabel={t('goal.splitToggle')}
              style={[
                styles.splitSwitchTrack,
                { backgroundColor: splitEnabled ? palette.emerald : palette.line },
              ]}>
              <View
                style={[
                  styles.splitSwitchThumb,
                  splitEnabled ? styles.splitSwitchThumbOn : null,
                ]}
              />
            </View>
          </Pressable>

          {splitOffHint ? (
            <View style={[styles.splitOffHint, { backgroundColor: palette.goldSoft }]}>
              <Ionicons name="information-circle-outline" size={16} color={palette.amberInk} />
              <Text style={[styles.splitOffHintText, { color: palette.amberInk }]}>
                {t('goal.splitOffHint', {
                  cushion: formatMoney(cushionSaved, locale),
                  free: formatMoney(freeSaved, locale),
                })}
              </Text>
            </View>
          ) : null}
          {splitOffHint && cushionSaved > 0 ? (
            <GhostButton
              title={t('goal.splitMoveCushion', { amount: formatMoney(cushionSaved, locale) })}
              onPress={() => {
                hapticSoft();
                moveCushionToGoal();
                setSplitOffHint(false);
              }}
              tone="emerald"
            />
          ) : null}

          {splitEnabled ? (
            <View style={styles.splitBody}>
              <Text style={styles.splitCaption}>
                {t('goal.splitCaption', { amount: formatMoney(splitAmount, locale) })}
              </Text>
              <View style={styles.splitRow}>
                <View style={styles.splitCell}>
                  <Text style={styles.splitValue}>{formatMoney(split.goal, locale)}</Text>
                  <Text style={styles.splitLabel}>
                    {t('goal.splitGoal', { percent: SPLIT_GOAL })}
                  </Text>
                </View>
                <View style={styles.splitCell}>
                  <Text style={styles.splitValue}>{formatMoney(split.cushion, locale)}</Text>
                  <Text style={styles.splitLabel}>
                    {t('goal.splitCushion', { percent: SPLIT_CUSHION })}
                  </Text>
                </View>
                <View style={styles.splitCell}>
                  <Text style={styles.splitValue}>{formatMoney(split.free, locale)}</Text>
                  <Text style={styles.splitLabel}>
                    {t('goal.splitFree', { percent: SPLIT_FREE })}
                  </Text>
                </View>
              </View>
              <Text style={styles.splitHint}>{t('goal.splitHint')}</Text>
            </View>
          ) : null}
        </View>

        {contributions.length > 0 ? (
          <GhostButton title={t('goal.reset')} onPress={resetGoalProgress} tone="danger" />
        ) : null}
      </Card>

      {/* Копилка 70/20/10: сколько всего ушло в подушку и свободные. */}
      {cushionSaved > 0 || freeSaved > 0 || splitEnabled ? (
        <Card>
          <View style={styles.splitTotalHead}>
            <View style={styles.splitTotalText}>
              <Text style={styles.splitTotalTitle}>{t('goal.splitSavedTitle')}</Text>
              <Text style={styles.splitTotalHint}>
                {splitEnabled
                  ? t('goal.splitSavedHintOn')
                  : t('goal.splitSavedHintOff')}
              </Text>
            </View>
            <Pill
              label={t(splitEnabled ? 'goal.splitModeOn' : 'goal.splitModeOff')}
              tone={splitEnabled ? 'emerald' : 'muted'}
            />
          </View>
          <View style={styles.splitRow}>
            <View style={[styles.splitCell, { backgroundColor: palette.emeraldSoft }]}>
              <Text style={[styles.splitValue, { color: palette.emeraldDark }]}>
                {formatMoney(goal.savedAmount, locale)}
              </Text>
              <Text style={[styles.splitLabel, { color: palette.emeraldDark }]}>
                {t('goal.splitGoalSaved')}
              </Text>
            </View>
            <View style={styles.splitCell}>
              <Text style={styles.splitValue}>{formatMoney(cushionSaved, locale)}</Text>
              <Text style={styles.splitLabel}>
                {t('goal.splitCushionSaved')}
              </Text>
            </View>
            <View style={[styles.splitCell, { backgroundColor: palette.indigoSoft }]}>
              <Text style={[styles.splitValue, { color: palette.indigo }]}>
                {formatMoney(freeSaved, locale)}
              </Text>
              <Text style={[styles.splitLabel, { color: palette.indigo }]}>
                {t('goal.splitFreeSaved')}
              </Text>
            </View>
          </View>
        </Card>
      ) : null}

      {/* Симулятор «что если»: добавка в день пересчитывает и верхние плашки цели. */}
      <GoalIfSimulator
        remaining={plan.remaining}
        weeklyAmount={plan.weeklyAmount}
        extra={ifExtra}
        onExtraChange={setIfExtra}
      />

      {/* Параметры: свёрнуты, раскрываются кнопкой «Изменить». */}
      <View style={styles.paramsBlock}>
        <View style={styles.paramsHead}>
          <View style={styles.paramsHeadText}>
            <Text style={styles.paramsTitle}>{t('goal.params')}</Text>
            <Text style={styles.paramsHint}>{t('goal.paramsHint')}</Text>
          </View>
          <GhostButton
            title={paramsOpen ? t('common.close') : t('goal.change')}
            onPress={() => setParamsOpen((prev) => !prev)}
            icon={paramsOpen ? 'chevron-up' : 'create-outline'}
          />
        </View>
        {paramsOpen ? (
          <Card>
            <View style={styles.field}>
              <Text style={styles.label}>{t('goal.name')}</Text>
              <TextInput
                value={goal.title}
                onChangeText={(text) => setGoal({ title: text })}
                placeholder={t(kids ? 'goal.kidsNamePlaceholder' : 'goal.namePlaceholder')}
                placeholderTextColor={palette.subtle}
                style={styles.input}
                maxLength={60}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.field, styles.flex]}>
                <Text style={styles.label}>{t('goal.amount')}</Text>
                <TextInput
                  value={target}
                  onChangeText={(value) =>
                    setGoal({
                      ...goal,
                      targetAmount: Math.max(1000, Number(digits(value)) || goal.targetAmount),
                    })
                  }
                  keyboardType="number-pad"
                  style={styles.input}
                  maxLength={9}
                />
              </View>
              <View style={[styles.field, styles.flex]}>
                <Text style={styles.label}>{t('goal.weeks')}</Text>
                <TextInput
                  value={weeks}
                  onChangeText={(value) =>
                    setGoal({
                      ...goal,
                      weeks: Math.min(520, Math.max(1, Number(digits(value)) || goal.weeks)),
                    })
                  }
                  keyboardType="number-pad"
                  style={styles.input}
                  maxLength={3}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>{t('goal.saved')}</Text>
              <TextInput
                value={saved}
                onChangeText={(value) =>
                  setGoal({ ...goal, savedAmount: Math.max(0, Number(digits(value)) || 0) })
                }
                keyboardType="number-pad"
                style={styles.input}
                maxLength={9}
              />
            </View>

            <View style={styles.presetRow}>
              {PRESETS.map((preset) => (
                <Chip
                  key={preset.value}
                  label={preset.label}
                  active={goal.targetAmount === preset.value}
                  onPress={() => setGoal({ ...goal, targetAmount: preset.value })}
                />
              ))}
            </View>
          </Card>
        ) : null}
      </View>

      <SectionTitle
        title={t('goal.checklist')}
        hint={t('learn.passedValue', {
          done: doneActions.filter((id) => plan.steps.some((s) => s.id === id)).length,
          total: plan.steps.length,
        })}
      />

      <Card style={styles.checklist}>
        {plan.steps.map((step, index) => {
          const done = doneActions.includes(step.id);
          return (
            <Pressable
              key={step.id}
              onPress={() => toggleAction(step.id)}
              style={({ pressed }) => [
                styles.stepRow,
                index > 0 && styles.stepBorder,
                pressed && { opacity: 0.7 },
              ]}>
              <View style={[styles.checkbox, done && styles.checkboxDone]}>
                {done ? <Ionicons name="checkmark" size={16} color={palette.onAccent} /> : null}
              </View>
              <Text style={[styles.stepText, done && styles.stepTextDone]}>{step.title}</Text>
            </Pressable>
          );
        })}
      </Card>

      {contributions.length > 0 ? (
        <>
          <SectionTitle
            title={t('goal.history')}
            hint={t('goal.historyHint', { count: contributions.length })}
          />
          <Card style={styles.history}>
            {[...contributions]
              .reverse()
              .slice(0, 6)
              .map((item, index) => (
                <View key={item.id} style={[styles.historyRow, index > 0 && styles.stepBorder]}>
                  <IconBadge name="arrow-down-circle-outline" tone="emerald" size={34} />
                  <View style={styles.historyText}>
                    <Text style={styles.historyTitle}>{t('goal.contribution')}</Text>
                    <Text style={styles.historyMeta}>
                      {formatDate(item.date.slice(0, 10), locale)}
                    </Text>
                  </View>
                  <Text style={styles.historyAmount}>+{formatMoney(item.amount, locale)}</Text>
                </View>
              ))}
          </Card>
        </>
      ) : null}

      <Text style={styles.footnote}>
        {t('goal.footnote', { profile: locale === 'en' ? profile.nameEn : profile.name })}
      </Text>
    </Screen>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    hero: {
      backgroundColor: palette.heroFrom,
      borderRadius: 24,
      padding: 22,
      gap: 14,
    },
    planTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    percent: {
      fontSize: 22,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.4,
    },
    bigAmount: {
      fontSize: 34,
      lineHeight: 38,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -1.2,
    },
    amountHint: {
      fontSize: 13,
      color: palette.heroInkSoft,
      marginTop: 2,
    },
    metricRow: {
      flexDirection: 'row',
      gap: 8,
    },
    metricCell: {
      flex: 1,
      backgroundColor: 'rgba(255,255,255,0.08)',
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 9,
      gap: 2,
    },
    metricLabel: {
      fontSize: 10,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
    metricValue: {
      fontSize: 13,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.2,
    },
    metricExtra: {
      fontSize: 9.5,
      fontWeight: '700',
      color: palette.goldSoft,
    },
    warning: {
      flexDirection: 'row',
      gap: 8,
      backgroundColor: palette.goldSoft,
      borderRadius: radius.sm,
      padding: 12,
    },
    warningText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 18,
      color: palette.amberInk,
      fontWeight: '600',
    },
    okRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      backgroundColor: palette.emeraldSoft,
      borderRadius: radius.sm,
      padding: 12,
    },
    okText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 17,
      color: palette.emeraldDark,
      fontWeight: '600',
    },
    paramsBlock: {
      gap: 10,
    },
    paramsHead: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    paramsHeadText: {
      flex: 1,
      gap: 1,
    },
    paramsTitle: {
      fontSize: 19,
      fontWeight: '800',
      letterSpacing: -0.2,
      color: palette.ink,
    },
    paramsHint: {
      fontSize: 12,
      color: palette.muted,
    },
    field: {
      gap: 6,
    },
    flex: {
      flex: 1,
    },
    label: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.muted,
    },
    input: {
      borderWidth: 1,
      borderColor: palette.line,
      borderRadius: radius.sm,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 16,
      fontWeight: '600',
      color: palette.ink,
      backgroundColor: palette.surface,
    },
    row: {
      flexDirection: 'row',
      gap: 10,
    },
    presetRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    justAdded: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.emeraldDark,
      textAlign: 'center',
    },
    customRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    customInput: {
      flex: 1,
      paddingVertical: 10,
      fontSize: 15,
    },
    customButton: {
      minHeight: 46,
      paddingHorizontal: 18,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
    },
    customButtonText: {
      fontWeight: '800',
      fontSize: 14,
    },
    splitBlock: {
      gap: 10,
    },
    splitToggle: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      alignSelf: 'flex-start',
      maxWidth: '100%',
      borderWidth: 1.5,
      borderColor: palette.line,
      borderRadius: radius.pill,
      paddingHorizontal: 12,
      paddingVertical: 7,
      backgroundColor: palette.paper,
    },
    splitToggleText: {
      fontSize: 12.5,
      fontWeight: '700',
      flexShrink: 1,
    },
    splitSwitchTrack: {
      width: 34,
      height: 20,
      borderRadius: 10,
      padding: 2,
      justifyContent: 'center',
    },
    splitSwitchThumb: {
      width: 16,
      height: 16,
      borderRadius: 8,
      backgroundColor: palette.paper,
    },
    splitSwitchThumbOn: {
      alignSelf: 'flex-end',
    },
    splitOffHint: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      borderRadius: radius.sm,
      padding: 12,
    },
    splitOffHintText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 17,
      fontWeight: '600',
    },
    splitTotalHead: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    splitTotalText: {
      flex: 1,
      gap: 2,
    },
    splitTotalTitle: {
      fontSize: 15,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.2,
    },
    splitTotalHint: {
      fontSize: 11.5,
      lineHeight: 16,
      color: palette.muted,
    },
    splitBody: {
      gap: 9,
    },
    splitCaption: {
      fontSize: 12.5,
      lineHeight: 17,
      fontWeight: '600',
      color: palette.muted,
    },
    splitRow: {
      flexDirection: 'row',
      gap: 8,
    },
    splitCell: {
      flex: 1,
      borderRadius: radius.sm,
      paddingHorizontal: 10,
      paddingVertical: 10,
      gap: 2,
      backgroundColor: palette.goldSoft,
    },
    splitValue: {
      fontSize: 15,
      fontWeight: '800',
      color: palette.amberInk,
      letterSpacing: -0.3,
    },
    splitLabel: {
      fontSize: 10,
      lineHeight: 13,
      fontWeight: '700',
      color: palette.amberInk,
      opacity: 0.82,
    },
    splitHint: {
      fontSize: 11,
      lineHeight: 15,
      color: palette.muted,
    },
    checklist: {
      gap: 0,
      paddingVertical: 4,
    },
    stepRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 13,
    },
    stepBorder: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: palette.line,
    },
    checkbox: {
      width: 28,
      height: 28,
      borderRadius: 9,
      borderWidth: 1.5,
      borderColor: palette.line,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.paper,
    },
    checkboxDone: {
      backgroundColor: palette.emerald,
      borderColor: palette.emerald,
    },
    stepText: {
      flex: 1,
      fontSize: 14,
      lineHeight: 20,
      color: palette.ink,
      fontWeight: '500',
    },
    stepTextDone: {
      color: palette.subtle,
      textDecorationLine: 'line-through',
    },
    history: {
      gap: 0,
      paddingVertical: 4,
    },
    historyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
    },
    historyText: {
      flex: 1,
    },
    historyTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.ink,
    },
    historyMeta: {
      fontSize: 11,
      color: palette.muted,
      marginTop: 2,
    },
    historyAmount: {
      fontSize: 14,
      fontWeight: '800',
      color: palette.emeraldDark,
    },
    footnote: {
      fontSize: 11,
      lineHeight: 16,
      color: palette.muted,
      textAlign: 'center',
    },
  });
