import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppHeader,
  Card,
  GhostButton,
  Pill,
  ProgressBar,
  Screen,
  SectionTitle,
} from '@/components/ui';
import { type Palette } from '@/constants/theme';
import { useTheme } from '@/src/providers/ThemeProvider';
import { getLessonText, lessonsFor } from '@/src/data/lessons';
import { getProfile } from '@/src/data/profiles';
import { getQuizForLesson } from '@/src/data/quizzes';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';
import { ScamTrainer } from '@/components/ScamTrainer';

export default function LearnScreen() {
  const { palette } = useTheme();
  const { t, locale } = useT();
  const styles = makeStyles(palette);
  const router = useRouter();
  const profileId = useAppStore((s) => s.profileId);
  const doneQuizzes = useAppStore((s) => s.doneQuizzes);

  // У каждого режима свой курс: детские уроки не смешиваются с подростковыми,
  // и «Зачётов X из Y» считается только по урокам текущей группы.
  const ageGroup = getProfile(profileId).ageGroup;
  const kids = ageGroup === 'kids';
  const lessons = useMemo(() => lessonsFor(ageGroup), [ageGroup]);
  const totalMinutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);

  const passed = lessons.filter((lesson) => doneQuizzes.includes(lesson.quizId)).length;
  const progress = lessons.length === 0 ? 0 : passed / lessons.length;

  return (
    <Screen>
      <AppHeader
        title={t('learn.title')}
        subtitle={t(kids ? 'learn.kidsSubtitle' : 'learn.subtitle')}
      />

      {/* Hero-карточка курса: иконка, процент и метрики на тёмном фоне. */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <View style={styles.heroIcon}>
            <Ionicons name="school-outline" size={24} color={palette.heroInk} />
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroTitle}>{t(kids ? 'learn.kidsCourse' : 'learn.course')}</Text>
            <Text style={styles.heroHint}>
              {passed === 0
                ? t('learn.hintStart')
                : passed === lessons.length
                  ? t('learn.hintDone')
                  : t('learn.hintMiddle')}
            </Text>
          </View>
          <Text style={styles.heroPercent}>{Math.round(progress * 100)}%</Text>
        </View>

        <ProgressBar value={progress} height={10} onDark />

        <View style={styles.metricRow}>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('learn.passed')}</Text>
            <Text style={styles.metricValue}>
              {t('learn.passedValue', { done: passed, total: lessons.length })}
            </Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('learn.minutesTotal')}</Text>
            <Text style={styles.metricValue}>{String(totalMinutes)}</Text>
          </View>
          <View style={styles.metricCell}>
            <Text style={styles.metricLabel}>{t('learn.topics')}</Text>
            <Text style={styles.metricValue}>{String(lessons.length)}</Text>
          </View>
        </View>
      </View>

      <SectionTitle title={t('learn.lessons')} hint={t('learn.lessonsHint')} />

      {lessons.map((lesson, index) => {
        const quiz = getQuizForLesson(lesson.id, locale);
        const done = doneQuizzes.includes(lesson.quizId);
        const text = getLessonText(lesson.id, locale) ?? lesson;

        return (
          <Pressable
            key={lesson.id}
            onPress={() => router.push(`/lesson/${lesson.id}`)}
            style={({ pressed }) => [pressed && { opacity: 0.78 }]}>
            <Card accent={done ? 'gold' : 'none'} style={styles.lessonCard}>
              <View style={styles.lessonTop}>
                <View style={[styles.lessonNumber, done && styles.lessonNumberDone]}>
                  {done ? (
                    <Ionicons name="checkmark" size={18} color={palette.onAccent} />
                  ) : (
                    <Text style={styles.lessonNumberText}>{index + 1}</Text>
                  )}
                </View>
                <View style={styles.lessonHead}>
                  <Text style={styles.lessonTitle}>{text.title}</Text>
                  <Text style={styles.lessonSummary}>{text.summary}</Text>
                </View>
              </View>

              <View style={styles.lessonMeta}>
                <Pill label={`${text.minutes} ${t('common.minutes')}`} tone="muted" icon="time-outline" />
                <Pill
                  label={
                    done
                      ? t('learn.hasQuiz')
                      : quiz
                        ? t('learn.quizCount', { count: quiz.questions.length })
                        : t('learn.noQuiz')
                  }
                  tone={done ? 'gold' : 'indigo'}
                  icon={done ? 'trophy-outline' : 'help-circle-outline'}
                />
                <View style={styles.spacer} />
                <Ionicons name="chevron-forward" size={18} color={palette.subtle} />
              </View>
            </Card>
          </Pressable>
        );
      })}

      <Card accent="indigo">
        <View style={styles.footerHead}>
          <Ionicons name="information-circle-outline" size={18} color={palette.indigo} />
          <Text style={styles.footerTitle}>{t('learn.rulesTitle')}</Text>
        </View>
        <Text style={styles.footerText}>{t(kids ? 'learn.kidsRulesText' : 'learn.rulesText')}</Text>
        <GhostButton
          title={t('learn.openFirst')}
          onPress={() => router.push(`/lesson/${lessons[0]?.id ?? 'budget-503020'}`)}
          icon="book-outline"
        />
      </Card>

      {/* Тренажёр «Анти-мошенник»: кейсы для подростков и взрослых. */}
      {kids ? null : <ScamTrainer />}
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
      gap: 12,
    },
    heroIcon: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: 'rgba(255,255,255,0.14)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    heroText: {
      flex: 1,
      gap: 2,
    },
    heroTitle: {
      fontSize: 16,
      lineHeight: 21,
      fontWeight: '800',
      color: palette.heroInk,
    },
    heroHint: {
      fontSize: 12,
      lineHeight: 16,
      color: palette.heroInkSoft,
    },
    heroPercent: {
      fontSize: 22,
      fontWeight: '800',
      color: palette.heroInk,
      letterSpacing: -0.4,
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
    lessonCard: {
      gap: 12,
    },
    lessonTop: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
    },
    lessonNumber: {
      width: 44,
      height: 44,
      borderRadius: 14,
      backgroundColor: palette.indigoSoft,
      alignItems: 'center',
      justifyContent: 'center',
    },
    lessonNumberDone: {
      backgroundColor: palette.emerald,
    },
    lessonNumberText: {
      fontSize: 15,
      fontWeight: '800',
      color: palette.indigo,
    },
    lessonHead: {
      flex: 1,
      gap: 4,
    },
    lessonTitle: {
      fontSize: 17,
      lineHeight: 22,
      fontWeight: '800',
      color: palette.ink,
      letterSpacing: -0.2,
    },
    lessonSummary: {
      fontSize: 13,
      lineHeight: 19,
      color: palette.muted,
    },
    lessonMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 8,
    },
    spacer: {
      flex: 1,
    },
    footerHead: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    footerTitle: {
      fontSize: 15,
      fontWeight: '800',
      color: palette.ink,
    },
    footerText: {
      fontSize: 13,
      lineHeight: 20,
      color: palette.muted,
    },
  });
