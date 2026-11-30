import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, useMemo } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';

import { Card, PrimaryButton } from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { buildShareGoal } from '@/src/engine/goalIf';
import { formatMoney } from '@/src/lib/format';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';

/** Карточка семейного вишлиста: сначала превью, затем системный Share API. */
export function GoalShareCard({
  title,
  savedAmount,
  targetAmount,
  remaining,
}: {
  title: string;
  savedAmount: number;
  targetAmount: number;
  remaining: number;
}) {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const [shared, setShared] = useState(false);
  const copy = buildShareGoal(title, savedAmount, targetAmount, remaining, locale);
  const percent = targetAmount > 0 ? Math.round((Math.min(savedAmount, targetAmount) / targetAmount) * 100) : 0;

  const share = async () => {
    try {
      const result = await Share.share({
        message: copy.text,
        title: copy.headline,
      });
      if (result.action === Share.sharedAction) setShared(true);
    } catch {
      // Пользователь мог закрыть системное окно — состояние цели не меняем.
    }
  };

  return (
    <Card accent="gold" style={styles.card}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Ionicons name="people-outline" size={22} color={palette.amberInk} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.eyebrow}>{t('goalShare.eyebrow')}</Text>
          <Text style={styles.title}>{t('goalShare.title')}</Text>
        </View>
      </View>

      <View style={styles.ticket}>
        <View style={styles.ticketTop}>
          <Text style={styles.goalLabel}>{t('goalShare.goalLabel')}</Text>
          <Text style={styles.percent}>{percent}%</Text>
        </View>
        <Text style={styles.goalTitle} numberOfLines={2}>
          {title.trim() || t('goalShare.unnamed')}
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.min(100, percent)}%` }]} />
        </View>
        <Text style={styles.headline} numberOfLines={2}>
          {copy.headline}
        </Text>
        <Text style={styles.caption}>{copy.caption}</Text>
      </View>

      <PrimaryButton
        title={shared ? t('goalShare.shared') : t('goalShare.button')}
        onPress={share}
        icon={shared ? 'checkmark-circle-outline' : 'share-social-outline'}
      />
      <Text style={styles.note}>
        {t('goalShare.note', { amount: formatMoney(savedAmount, locale) })}
      </Text>
    </Card>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    card: {
      gap: 14,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 11,
    },
    icon: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.goldSoft,
    },
    headerText: {
      flex: 1,
      gap: 2,
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: '800',
      textTransform: 'uppercase',
      letterSpacing: 0.7,
      color: palette.amberInk,
    },
    title: {
      fontSize: 18,
      lineHeight: 23,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.3,
    },
    ticket: {
      borderRadius: radius.md,
      padding: 16,
      gap: 9,
      backgroundColor: palette.heroFrom,
    },
    ticketTop: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    goalLabel: {
      fontSize: 11,
      fontWeight: '700',
      color: palette.heroInkSoft,
    },
    percent: {
      fontSize: 24,
      fontWeight: '900',
      color: palette.emerald,
      letterSpacing: -0.6,
    },
    goalTitle: {
      fontSize: 20,
      lineHeight: 25,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.5,
    },
    progressTrack: {
      height: 10,
      borderRadius: 5,
      overflow: 'hidden',
      backgroundColor: 'rgba(255,255,255,0.14)',
    },
    progressFill: {
      height: 10,
      borderRadius: 5,
      backgroundColor: palette.emerald,
    },
    headline: {
      fontSize: 15,
      lineHeight: 20,
      fontWeight: '800',
      color: palette.heroInk,
    },
    caption: {
      fontSize: 12,
      lineHeight: 17,
      color: palette.heroInkSoft,
    },
    note: {
      fontSize: 11,
      lineHeight: 16,
      color: palette.muted,
      textAlign: 'center',
    },
  });
