import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppHeader,
  type AppIconName,
  Card,
  IconBadge,
  Pill,
  PrimaryButton,
  Screen,
  SectionTitle,
} from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { CATEGORY_TEXT } from '@/src/data/categories';
import { getProfile, profilesFor } from '@/src/data/profiles';
import { summarizeOperations } from '@/src/engine/aggregates';
import { formatDate, formatMoney } from '@/src/lib/format';
import { formatBirthDisplay } from '@/src/lib/birthDate';
import { useAppStore } from '@/src/store/useAppStore';
import type { Category } from '@/src/types';
import { UserAvatar } from '@/components/UserAvatar';
import { useSettings } from '@/src/providers/SettingsProvider';
import { useT } from '@/src/providers/LocaleProvider';

const CATEGORY_ICONS: Record<Category, AppIconName> = {
  income: 'arrow-down-circle-outline',
  food: 'basket-outline',
  cafe: 'cafe-outline',
  transport: 'bus-outline',
  subscriptions: 'repeat-outline',
  fun: 'game-controller-outline',
  shopping: 'bag-handle-outline',
  transfers: 'swap-horizontal-outline',
  education: 'school-outline',
  housing: 'home-outline',
  other: 'ellipsis-horizontal-outline',
};

export default function ProfileScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const { settings } = useSettings();
  const profileId = useAppStore((s) => s.profileId);
  const setProfile = useAppStore((s) => s.setProfile);
  const profile = getProfile(profileId);
  // В «Профиле» только сценарии текущего режима: детские или подростковые.
  const scenarios = useMemo(() => profilesFor(settings.ageGroup), [settings.ageGroup]);
  const modeLabel = t(settings.ageGroup === 'kids' ? 'age.kidsMode' : 'age.teenMode');
  const snapshot = useMemo(() => summarizeOperations(profile.operations), [profile]);

  const topCategories = useMemo(
    () =>
      (Object.entries(snapshot.byCategory) as [Category, number][])
        .filter(([category, value]) => category !== 'income' && value > 0)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3),
    [snapshot]
  );

  const recent = useMemo(
    () =>
      [...profile.operations]
        .sort((a, b) => (a.date < b.date ? 1 : -1))
        .slice(0, 8),
    [profile]
  );

  return (
    <Screen>
      <AppHeader title={t('profile.title')} subtitle={t('profile.subtitle')} />

      {/* Identity-карточка: аватар, имя, режим. */}
      <Card style={styles.identityCard}>
        <UserAvatar size={64} />
        <View style={styles.identityText}>
          <Text style={styles.identityName}>{settings.name || t('auth.guest')}</Text>
          <Text style={styles.identityMode}>{modeLabel}</Text>
        </View>
      </Card>

      {/* Hero-карточка сценария: тёмный фон, метрики и категории-чипы. */}
      <View style={styles.hero}>
        <Text style={styles.currentLabel}>{t('profile.current')}</Text>
        <Text style={styles.currentName}>{locale === 'en' ? profile.nameEn : profile.name}</Text>
        <Text style={styles.currentAge}>
          {t('profile.age', { age: settings.age ?? profile.age })} ·{' '}
          {locale === 'en' ? profile.taglineEn : profile.tagline}
        </Text>
        {settings.birthDate ? (
          <Text style={styles.birthLine}>
            {t('profile.birthDate', { date: formatBirthDisplay(settings.birthDate) })} ·{' '}
            {modeLabel}
          </Text>
        ) : null}

        <View style={styles.metricRow}>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('profile.stats.income')}</Text>
            <Text style={styles.metricValue}>{formatMoney(snapshot.income, locale)}</Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('profile.stats.expenses')}</Text>
            <Text style={styles.metricValue}>{formatMoney(snapshot.expenses, locale)}</Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('profile.stats.surplus')}</Text>
            <Text style={styles.metricValue}>{formatMoney(snapshot.surplus, locale)}</Text>
          </View>
        </View>

        <Text style={styles.currentStory}>{locale === 'en' ? profile.storyEn : profile.story}</Text>

        <View style={styles.topCategories}>
          {topCategories.map(([category, value]) => (
            <View key={category} style={styles.categoryChip}>
              <Ionicons name={CATEGORY_ICONS[category]} size={13} color={palette.heroInk} />
              <Text style={styles.categoryText}>
                {CATEGORY_TEXT[category][locale]} · {formatMoney(value, locale)}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <SectionTitle
        title={t('profile.scenarios')}
        hint={t('profile.scenariosHint', { count: scenarios.length, mode: modeLabel })}
      />

      {scenarios.map((item) => {
        const active = item.id === profileId;
        const itemSnapshot = summarizeOperations(item.operations);
        return (
          <Card key={item.id} accent={active ? 'emerald' : 'none'} style={styles.scenarioCard}>
            <View style={styles.scenarioTop}>
              <IconBadge
                name={active ? 'checkmark-circle' : 'person-outline'}
                tone={active ? 'emerald' : 'indigo'}
                size={42}
              />
              <View style={styles.scenarioHead}>
                <View style={styles.scenarioTitleRow}>
                  <Text style={styles.scenarioName}>{locale === 'en' ? item.nameEn : item.name}</Text>
                  {active ? <Pill label={t('profile.active')} tone="emerald" icon="radio-button-on" /> : null}
                </View>
                <Text style={styles.scenarioTagline}>{locale === 'en' ? item.taglineEn : item.tagline}</Text>
              </View>
            </View>

            <Text style={styles.scenarioStory}>{locale === 'en' ? item.storyEn : item.story}</Text>

            <View style={styles.scenarioMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>{t('profile.meta.income')}</Text>
                <Text style={styles.metaValue}>{formatMoney(itemSnapshot.income, locale)}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>{t('profile.meta.expenses')}</Text>
                <Text style={styles.metaValue}>{formatMoney(itemSnapshot.expenses, locale)}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>{t('profile.meta.ops')}</Text>
                <Text style={styles.metaValue}>{item.operations.length}</Text>
              </View>
            </View>

            {active ? (
              <View style={styles.activeNote}>
                <Ionicons name="information-circle-outline" size={15} color={palette.emeraldDark} />
                <Text style={styles.activeNoteText}>{t('profile.activeNote')}</Text>
              </View>
            ) : (
              <PrimaryButton
                title={t('profile.activate')}
                onPress={() => setProfile(item.id)}
                icon="swap-horizontal-outline"
              />
            )}
          </Card>
        );
      })}

      <SectionTitle title={t('profile.recent')} hint={t('profile.recentHint')} />

      <Card style={styles.opsCard}>
        {recent.map((operation, index) => {
          const income = operation.amount > 0;
          return (
            <Pressable
              key={operation.id}
              style={({ pressed }) => [
                styles.opRow,
                index > 0 && styles.opBorder,
                pressed && { opacity: 0.7 },
              ]}>
              <IconBadge
                name={CATEGORY_ICONS[operation.category]}
                tone={income ? 'emerald' : 'indigo'}
                size={36}
              />
              <View style={styles.opText}>
                <Text style={styles.opTitle} numberOfLines={1}>
                  {operation.title}
                </Text>
                <Text style={styles.opMeta}>
                  {formatDate(operation.date, locale)} · {CATEGORY_TEXT[operation.category][locale]}
                </Text>
              </View>
              <Text style={[styles.opAmount, income && styles.opAmountIncome]}>
                {income ? '+' : ''}
                {formatMoney(operation.amount, locale)}
              </Text>
            </Pressable>
          );
        })}
      </Card>

      <Text style={styles.footnote}>{t('profile.footnote')}</Text>
    </Screen>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    identityCard: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
    },
    identityText: {
      flex: 1,
      gap: 2,
    },
    identityName: {
      fontSize: 20,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.4,
    },
    identityMode: {
      fontSize: 12,
      color: palette.muted,
      fontWeight: '600',
    },
    birthLine: {
      fontSize: 12,
      color: palette.heroInkSoft,
      opacity: 0.9,
    },
    hero: {
      backgroundColor: palette.heroFrom,
      borderRadius: 24,
      padding: 22,
      gap: 12,
    },
    currentLabel: {
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2,
      textTransform: 'uppercase',
      color: palette.heroInkSoft,
    },
    currentName: {
      fontSize: 22,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.4,
    },
    currentAge: {
      fontSize: 12,
      color: palette.heroInkSoft,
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
    currentStory: {
      fontSize: 13,
      lineHeight: 20,
      color: palette.heroInk,
    },
    topCategories: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
    },
    categoryChip: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderRadius: radius.pill,
      paddingHorizontal: 9,
      paddingVertical: 5,
    },
    categoryText: {
      fontSize: 10,
      fontWeight: '700',
      color: palette.heroInk,
    },
    scenarioCard: {
      gap: 12,
    },
    scenarioTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    scenarioHead: {
      flex: 1,
      gap: 3,
    },
    scenarioTitleRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      flexWrap: 'wrap',
    },
    scenarioName: {
      fontSize: 18,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.2,
    },
    scenarioTagline: {
      fontSize: 12,
      color: palette.muted,
      fontWeight: '600',
    },
    scenarioStory: {
      fontSize: 13,
      lineHeight: 20,
      color: palette.ink,
    },
    scenarioMeta: {
      flexDirection: 'row',
      gap: 8,
    },
    metaItem: {
      flex: 1,
      backgroundColor: palette.surface,
      borderRadius: radius.sm,
      padding: 10,
      gap: 2,
    },
    metaLabel: {
      fontSize: 10,
      color: palette.muted,
      fontWeight: '700',
    },
    metaValue: {
      fontSize: 13,
      fontWeight: '800',
      color: palette.ink,
    },
    activeNote: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: palette.emeraldSoft,
      borderRadius: radius.sm,
      padding: 10,
    },
    activeNoteText: {
      flex: 1,
      fontSize: 11,
      lineHeight: 16,
      color: palette.emeraldDark,
      fontWeight: '600',
    },
    opsCard: {
      gap: 0,
      paddingVertical: 4,
    },
    opRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 10,
    },
    opBorder: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: palette.line,
    },
    opText: {
      flex: 1,
      gap: 2,
    },
    opTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.ink,
    },
    opMeta: {
      fontSize: 11,
      color: palette.muted,
    },
    opAmount: {
      fontSize: 13,
      fontWeight: '800',
      color: palette.ink,
    },
    opAmountIncome: {
      color: palette.emeraldDark,
    },
    footnote: {
      fontSize: 11,
      lineHeight: 16,
      color: palette.muted,
      textAlign: 'center',
    },
  });
