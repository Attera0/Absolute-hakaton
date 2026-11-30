import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useEffect, useState, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppHeader,
  GhostButton,
  IconBadge,
  Pill,
  PrimaryButton,
  Screen,
  SectionTitle,
  StatTile,
} from '@/components/ui';
import { type Palette, shadowFor } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useT } from '@/src/providers/LocaleProvider';
import { getProfile } from '@/src/data/profiles';
import { summarizeOperations } from '@/src/engine/aggregates';
import { insightsForProfile } from '@/src/engine/insights';
import { formatMoney } from '@/src/lib/format';
import { useAppStore } from '@/src/store/useAppStore';

export default function FeedScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const profileId = useAppStore((state) => state.profileId);
  const doneActions = useAppStore((state) => state.doneActions);
  const toggleAction = useAppStore((state) => state.toggleAction);
  const insightTexts = useAppStore((state) => state.insightTexts);
  const hydrateInsightTexts = useAppStore((state) => state.hydrateInsightTexts);
  const router = useRouter();

  // «Почему так» в каждой карточке сворачивается независимо.
  const [openWhy, setOpenWhy] = useState<Record<string, boolean>>({});

  const profile = getProfile(profileId);
  const insights = insightsForProfile(profile, locale);
  const snapshot = summarizeOperations(profile.operations);

  useEffect(() => {
    hydrateInsightTexts(locale);
  }, [profileId, hydrateInsightTexts, locale]);

  return (
    <Screen>
      <AppHeader
        title={t('feed.title')}
        subtitle={t('feed.subtitle', {
          profile: locale === 'en' ? profile.nameEn : profile.name,
          tagline: locale === 'en' ? profile.taglineEn : profile.tagline,
        })}
      />

      {/* Hero-сводка: тёмный фон, белый текст, безопасно в любой теме. */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.profileBadge}>
            <Ionicons name="person-circle-outline" size={16} color={palette.heroInk} />
            <Text style={styles.profileBadgeText}>
              {locale === 'en' ? profile.nameEn : profile.name}
            </Text>
          </View>
          <Pill
            label={t('feed.opsCount', { count: profile.operations.length })}
            tone="muted"
            icon="receipt-outline"
            onDark
          />
        </View>

        <StatTile
          label={t('feed.stats.surplus')}
          value={formatMoney(snapshot.surplus, locale)}
          size="lg"
          tone="emerald"
          onDark
        />

        <View style={styles.metricRow}>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('feed.stats.income')}</Text>
            <Text style={styles.metricValue}>{formatMoney(snapshot.income, locale)}</Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('feed.stats.expenses')}</Text>
            <Text style={styles.metricValue}>{formatMoney(snapshot.expenses, locale)}</Text>
          </View>
        </View>

        <View style={styles.summaryHintRow}>
          <Ionicons name="shield-checkmark-outline" size={14} color={palette.heroInkSoft} />
          <Text style={styles.summaryHint}>{t('feed.hint')}</Text>
        </View>
      </View>

      <SectionTitle title={t('feed.sectionTitle')} hint={t('feed.sectionHint')} />

      {insights.map((insight, index) => {
        const done = doneActions.includes(insight.action.id);
        const whyOpen = openWhy[insight.id] ?? false;
        return (
          <View key={insight.id} style={styles.insightCard}>
            <View style={styles.insightTop}>
              <IconBadge
                name={done ? 'checkmark-done' : 'analytics'}
                tone={done ? 'gold' : 'emerald'}
              />
              <View style={styles.insightHead}>
                <Text style={styles.insightIndex}>
                  {t('feed.signal', { index: String(index + 1).padStart(2, '0') })}
                </Text>
                <Text style={styles.insightTitle}>{insight.title}</Text>
              </View>
              {done ? <Pill label={t('feed.done')} tone="gold" icon="checkmark" /> : null}
            </View>

            <Text style={styles.insightSummary}>
              {insightTexts[insight.id] ?? insight.summary}
            </Text>

            {/* «Почему так»: свёрнут по умолчанию, раскрывается тапом по шапке. */}
            <Pressable
              onPress={() => setOpenWhy((prev) => ({ ...prev, [insight.id]: !whyOpen }))}
              style={({ pressed }) => [styles.whyHead, pressed && { opacity: 0.72 }]}>
              <Ionicons name="calculator-outline" size={15} color={palette.emeraldDark} />
              <Text style={styles.whyTitle}>{t('feed.why')}</Text>
              <Ionicons
                name={whyOpen ? 'chevron-up' : 'chevron-down'}
                size={15}
                color={palette.muted}
              />
            </Pressable>
            {whyOpen ? (
              <View style={styles.whyBlock}>
                {insight.facts.map((fact, factIndex) => (
                  <View
                    key={fact.label}
                    style={[styles.factRow, factIndex > 0 && styles.factRowBorder]}>
                    <Text style={styles.factLabel}>{fact.label}</Text>
                    <Text style={styles.factValue}>{fact.value}</Text>
                  </View>
                ))}
              </View>
            ) : null}

            <View style={styles.actionRow}>
              <View style={[styles.actionIcon, done && styles.actionIconDone]}>
                <Ionicons
                  name={done ? 'checkmark' : 'arrow-forward'}
                  size={15}
                  color={done ? palette.amberInk : palette.onAccent}
                />
              </View>
              <Text style={styles.actionText}>{insight.action.title}</Text>
            </View>

            <View style={styles.buttonRow}>
              <PrimaryButton
                title={done ? t('feed.stepDone') : t('feed.markStep')}
                onPress={() => toggleAction(insight.action.id)}
                icon={done ? 'checkmark-circle' : 'add-circle-outline'}
                style={styles.primaryAction}
              />
              <GhostButton
                title={t('feed.openLesson')}
                onPress={() => router.push(`/lesson/${insight.lessonId}`)}
                icon="book-outline"
              />
            </View>
          </View>
        );
      })}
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
    heroTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 10,
    },
    profileBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: 'rgba(255,255,255,0.12)',
      borderRadius: 999,
      paddingHorizontal: 10,
      paddingVertical: 6,
    },
    profileBadgeText: {
      fontSize: 12,
      fontWeight: '800',
      color: palette.heroInk,
    },
    metricRow: {
      flexDirection: 'row',
      gap: 10,
    },
    metricCell: {
      flex: 1,
      backgroundColor: 'rgba(255,255,255,0.08)',
      borderRadius: 14,
      paddingHorizontal: 12,
      paddingVertical: 10,
      gap: 2,
    },
    metricLabel: {
      fontSize: 11,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
    metricValue: {
      fontSize: 15,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.2,
    },
    summaryHintRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    summaryHint: {
      flex: 1,
      fontSize: 11,
      lineHeight: 16,
      color: palette.heroInkSoft,
    },
    insightCard: {
      backgroundColor: palette.paper,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: palette.border,
      padding: 18,
      gap: 12,
      ...shadowFor(palette),
    },
    insightTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
    },
    insightHead: {
      flex: 1,
      gap: 2,
    },
    insightIndex: {
      fontSize: 10,
      letterSpacing: 1.1,
      fontWeight: '800',
      color: palette.emeraldDark,
    },
    insightTitle: {
      fontSize: 18,
      lineHeight: 23,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.2,
    },
    insightSummary: {
      fontSize: 14,
      lineHeight: 21,
      color: palette.ink,
    },
    whyHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 2,
    },
    whyTitle: {
      fontSize: 12,
      fontWeight: '800',
      color: palette.ink,
      flex: 1,
    },
    whyBlock: {
      backgroundColor: palette.surface,
      borderRadius: 14,
      padding: 12,
      gap: 2,
    },
    factRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      paddingVertical: 5,
    },
    factRowBorder: {
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: palette.line,
    },
    factLabel: {
      flex: 1,
      fontSize: 12,
      color: palette.muted,
    },
    factValue: {
      fontSize: 12,
      fontWeight: '800',
      color: palette.ink,
      textAlign: 'right',
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      backgroundColor: palette.emeraldSoft,
      borderRadius: 14,
      padding: 12,
    },
    actionIcon: {
      width: 26,
      height: 26,
      borderRadius: 13,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.emerald,
    },
    actionIconDone: {
      backgroundColor: palette.goldSoft,
    },
    actionText: {
      flex: 1,
      fontSize: 13,
      lineHeight: 18,
      fontWeight: '600',
      color: palette.ink,
    },
    buttonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    primaryAction: {
      flex: 1,
    },
  });
