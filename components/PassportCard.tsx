import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Card, type AppIconName } from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { lessonsFor } from '@/src/data/lessons';
import { getProfile } from '@/src/data/profiles';
import { stepId } from '@/src/data/steps';
import { useT } from '@/src/providers/LocaleProvider';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { useAppStore } from '@/src/store/useAppStore';

/** Три симулятора урока — «осознанный выбор» в кейсах. */
const CHOICE_TARGET = 3;

type PassportStats = {
  rankIndex: number;
  defense: number;
  trainersDone: number;
  trainersTotal: number;
  contribCount: number;
  lessonsDone: number;
  simulatorsDone: number;
  scamDone: boolean;
};

function buildStats(
  doneQuizzes: string[],
  doneSteps: string[],
  lessonsDone: number,
  contribCount: number,
  lessons: ReturnType<typeof lessonsFor>
): PassportStats {
  let sum = 0;
  let trainersDone = 0;
  let simulatorsDone = 0;
  let scamDone = false;

  const trainerMarks = new Set(doneSteps.filter((id) => id.startsWith('trainer:')));
  const blitzDone = trainerMarks.has('trainer:blitz');
  const priceDone = trainerMarks.has('trainer:price');
  scamDone = trainerMarks.has('trainer:scam');

  for (const lesson of lessons) {
    const caseDone = doneSteps.includes(stepId(lesson.id, 1));
    if (lesson.simulator && (caseDone || doneQuizzes.includes(lesson.quizId))) trainersDone += 1;
    if (caseDone) simulatorsDone += 1;
    const quizDone = doneQuizzes.includes(lesson.quizId);
    if (caseDone || quizDone) sum += lesson.simulator ? 15 : 10;
    if (quizDone) sum += 10;
  }
  if (blitzDone) trainersDone += 1;
  if (priceDone) trainersDone += 1;

  const defense = Math.min(100, sum);
  const rankIndex = defense >= 100 ? 3 : defense >= 70 ? 2 : defense >= 40 ? 1 : 0;
  return {
    rankIndex,
    defense,
    trainersDone,
    trainersTotal: lessons.filter((l) => l.simulator).length + 2,
    contribCount,
    lessonsDone,
    simulatorsDone,
    scamDone,
  };
}

/**
 * Компактный «финансовый паспорт»: ранг по индексу защиты бюджета,
 * счётчик пройденных тренажёров и четыре бейджа достижений. Выполненные
 * бейджи подсвечиваются жёлтым — тем же акцентом, что и главные кнопки.
 */
export function PassportCard() {
  const { palette, large } = useTheme();
  const { t } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);

  const profileId = useAppStore((s) => s.profileId);
  const doneQuizzes = useAppStore((s) => s.doneQuizzes);
  const doneSteps = useAppStore((s) => s.doneSteps);
  const contribCount = useAppStore((s) => s.contributions.length);

  const stats = useMemo(() => {
    const group = getProfile(profileId).ageGroup;
    const lessons = lessonsFor(group);
    const lessonsDone = lessons.filter((lesson) => doneQuizzes.includes(lesson.quizId)).length;
    return buildStats(doneQuizzes, doneSteps, lessonsDone, contribCount, lessons);
  }, [profileId, doneQuizzes, doneSteps, contribCount]);

  const badges: {
    key: string;
    icon: AppIconName;
    earned: boolean;
    label: string;
    hint: string;
  }[] = [
    {
      key: 'start',
      icon: 'wallet-outline',
      earned: contribCount > 0,
      label: t('passport.badge.start'),
      hint: t('passport.badge.start.hint'),
    },
    {
      key: 'blitz',
      icon: 'flash-outline',
      earned: stats.trainersDone > 0 || doneSteps.includes('trainer:blitz'),
      label: t('passport.badge.blitz'),
      hint: t('passport.badge.blitz.hint'),
    },
    {
      key: 'shield',
      icon: 'shield-checkmark-outline',
      earned: stats.scamDone,
      label: t('passport.badge.shield'),
      hint: t('passport.badge.shield.hint'),
    },
    {
      key: 'choice',
      icon: 'git-compare-outline',
      earned: stats.simulatorsDone >= CHOICE_TARGET,
      label: t('passport.badge.choice'),
      hint: t('passport.badge.choice.hint'),
    },
  ];
  const earnedCount = badges.filter((badge) => badge.earned).length;

  return (
    // Тёмный фон из палитры (heroFrom) — иначе heroInk-текст сливается со
    // светлой подложкой Card в темах light/matcha/lavender.
    <Card hero style={{ backgroundColor: palette.heroFrom }}>
      <View style={styles.head}>
        <View style={styles.headText}>
          <Text style={styles.eyebrow}>{t('passport.hint').toUpperCase()}</Text>
          <Text style={styles.title}>{t('passport.title')}</Text>
        </View>
        <View style={styles.level}>
          <Text style={styles.levelValue}>{String(stats.rankIndex + 1)}</Text>
          <Text style={styles.levelLabel}>{t('passport.level')}</Text>
        </View>
      </View>

      <Text style={styles.rank}>{t(`learn.rank${stats.rankIndex}`)}</Text>

      <View style={styles.metrics}>
        <View style={styles.metric}>
          <Text style={styles.metricValue}>
            {stats.trainersDone}
            <Text style={styles.metricTotal}>/{String(stats.trainersTotal)}</Text>
          </Text>
          <Text style={styles.metricLabel}>{t('passport.trainers')}</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metric}>
          <Text style={styles.metricValue}>{stats.defense}%</Text>
          <Text style={styles.metricLabel}>{t('learn.defenseLabel')}</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metric}>
          <Text style={styles.metricValue}>
            {earnedCount}
            <Text style={styles.metricTotal}>/4</Text>
          </Text>
          <Text style={styles.metricLabel}>{t('passport.hint')}</Text>
        </View>
      </View>

      <View style={styles.badges}>
        {badges.map((badge) => (
          <View
            key={badge.key}
            accessibilityLabel={`${badge.label}: ${badge.earned ? t('passport.badge.earned') : t('passport.badge.locked')}`}
            accessibilityHint={badge.hint}
            style={[styles.badge, badge.earned && styles.badgeEarned]}>
            <View style={[styles.badgeIcon, badge.earned && styles.badgeIconEarned]}>
              <Ionicons
                name={badge.icon}
                size={large ? 20 : 16}
                color={badge.earned ? palette.onAccent : palette.heroInkSoft}
              />
            </View>
            <Text
              numberOfLines={2}
              style={[styles.badgeLabel, badge.earned && styles.badgeLabelEarned]}>
              {badge.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={styles.legend}>
        <View style={styles.legendDot} />
        <Text style={styles.legendText}>
          {t('passport.badge.earned')} · {earnedCount}/4
        </Text>
      </View>
    </Card>
  );
}

const makeStyles = (palette: Palette) =>
  StyleSheet.create({
    head: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    headText: {
      flex: 1,
      gap: 2,
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 0.8,
      color: palette.heroInkSoft,
    },
    title: {
      fontSize: 18,
      lineHeight: 23,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.2,
    },
    level: {
      alignItems: 'center',
      justifyContent: 'center',
      minWidth: 44,
      paddingHorizontal: 10,
      paddingVertical: 6,
      borderRadius: radius.sm,
      backgroundColor: palette.emerald,
    },
    levelValue: {
      fontSize: 16,
      fontWeight: '800',
      color: palette.onAccent,
      letterSpacing: -0.2,
    },
    levelLabel: {
      fontSize: 9,
      fontWeight: '700',
      color: palette.onAccent,
    },
    rank: {
      fontSize: 13,
      fontWeight: '700',
      color: palette.emerald,
    },
    metrics: {
      flexDirection: 'row',
      alignItems: 'stretch',
      gap: 10,
      paddingVertical: 2,
    },
    metric: {
      flex: 1,
      gap: 2,
    },
    metricDivider: {
      width: StyleSheet.hairlineWidth,
      backgroundColor: 'rgba(255,255,255,0.18)',
    },
    metricValue: {
      fontSize: 18,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.3,
    },
    metricTotal: {
      fontSize: 12,
      fontWeight: '700',
      color: palette.heroInkSoft,
    },
    metricLabel: {
      fontSize: 10,
      lineHeight: 13,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
    badges: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    badge: {
      width: '48%',
      flexGrow: 1,
      flexBasis: 120,
      gap: 6,
      padding: 10,
      borderRadius: radius.md,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.16)',
      backgroundColor: 'rgba(255,255,255,0.06)',
    },
    badgeEarned: {
      borderColor: palette.emerald,
      backgroundColor: 'rgba(255,221,45,0.14)',
    },
    badgeIcon: {
      width: 30,
      height: 30,
      borderRadius: 10,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255,255,255,0.12)',
    },
    badgeIconEarned: {
      backgroundColor: palette.emerald,
    },
    badgeLabel: {
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '700',
      color: palette.heroInkSoft,
    },
    badgeLabelEarned: {
      color: palette.heroInk,
    },
    legend: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
    },
    legendDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: palette.emerald,
    },
    legendText: {
      fontSize: 11,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
  });
