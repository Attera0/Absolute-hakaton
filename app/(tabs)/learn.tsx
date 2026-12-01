import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  AppHeader,
  Card,
  Chip,
  GhostButton,
  Pill,
  ProgressBar,
  Screen,
  SectionTitle,
} from '@/components/ui';
import { type Palette } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { getLessonText, lessonsFor } from '@/src/data/lessons';
import { stepId } from '@/src/data/steps';
import { getProfile } from '@/src/data/profiles';
import { getQuizForLesson } from '@/src/data/quizzes';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';
import { ScamTrainer } from '@/components/ScamTrainer';
import { QuickGames } from '@/components/QuickGames';
import { VideoTeasers } from '@/components/VideoTeasers';

export default function LearnScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const router = useRouter();
  const profileId = useAppStore((s) => s.profileId);
  const doneQuizzes = useAppStore((s) => s.doneQuizzes);
  const doneSteps = useAppStore((s) => s.doneSteps);
  const [filter, setFilter] = useState<'all' | 'mini' | 'trainer' | 'done' | 'videos'>('all');

  // У каждого режима свой курс: детские уроки не смешиваются с подростковыми,
  // и «Зачётов X из Y» считается только по урокам текущей группы.
  const ageGroup = getProfile(profileId).ageGroup;
  const kids = ageGroup === 'kids';
  const lessons = useMemo(() => lessonsFor(ageGroup), [ageGroup]);
  const totalMinutes = lessons.reduce((sum, lesson) => sum + lesson.minutes, 0);

  const passed = lessons.filter((lesson) => doneQuizzes.includes(lesson.quizId)).length;
  const progress = lessons.length === 0 ? 0 : passed / lessons.length;

  const scamCompleted = doneSteps.includes('trainer:scam');
  const allLessonsCompleted = lessons.length > 0 && passed === lessons.length;
  const showLessons = filter === 'all' || filter === 'trainer' || filter === 'done';
  const showGames = filter === 'all' || filter === 'mini';
  const showVideos = filter === 'all' || filter === 'videos';
  const showScamTrainer = !kids && (
    filter === 'all' ||
    filter === 'trainer' ||
    (filter === 'done' && (scamCompleted || allLessonsCompleted))
  );
  const showRules = filter !== 'done';

  // Уроки по выбранному фильтру формата.
  const filtered = useMemo(() => {
    switch (filter) {
      case 'mini':
        return lessons.filter((lesson) => (lesson.widgets?.length ?? 0) > 0);
      case 'trainer':
        return lessons.filter((lesson) => lesson.simulator);
      case 'done':
        return lessons.filter((lesson) => doneQuizzes.includes(lesson.quizId));
      default:
        return lessons;
    }
  }, [lessons, doneQuizzes, filter]);

  // Индекс защиты бюджета: пройденные симуляторы + сданные зачёты текущего курса.
  // Считается из уже сохранённого прогресса, без отдельного хранилища.
  const defense = useMemo(() => {
    let sum = 0;
    for (const lesson of lessons) {
      const caseDone = doneSteps.includes(stepId(lesson.id, 1));
      const quizDone = doneQuizzes.includes(lesson.quizId);
      if (caseDone || quizDone) sum += lesson.simulator ? 15 : 10;
      if (quizDone) sum += 10;
    }
    return Math.min(100, sum);
  }, [lessons, doneSteps, doneQuizzes]);
  const rankIndex = defense >= 100 ? 3 : defense >= 70 ? 2 : defense >= 40 ? 1 : 0;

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

      <View style={styles.rankCard}>
        <View style={styles.rankTop}>
          <View style={styles.rankIcon}>
            <Ionicons name="shield-checkmark-outline" size={20} color={palette.onAccent} />
          </View>
          <View style={styles.rankText}>
            <Text style={styles.rankLabel}>{t('learn.rankLabel')}</Text>
            <Text style={styles.rankValue}>{t(`learn.rank${rankIndex}`)}</Text>
          </View>
          <Text style={styles.rankPercent}>{defense}%</Text>
        </View>
        <View style={styles.rankProgressLabel}>
          <Text style={styles.rankHint}>{t('learn.defenseLabel')}</Text>
          <Text style={styles.rankHint}>{t('learn.defenseHint')}</Text>
        </View>
        <ProgressBar value={defense / 100} height={8} />
      </View>

      {/* Фильтры по формату практики: все, мини-игры, тренажёры, пройденные. */}
      <View style={styles.filterRow}>
        <Chip
          label={t('learn.filter.all')}
          active={filter === 'all'}
          onPress={() => setFilter('all')}
        />
        <Chip
          label={t('learn.filter.games')}
          active={filter === 'mini'}
          onPress={() => setFilter('mini')}
        />
        <Chip
          label={t('learn.filter.trainers')}
          active={filter === 'trainer'}
          onPress={() => setFilter('trainer')}
        />
        <Chip
          label={t('learn.filter.done')}
          active={filter === 'done'}
          onPress={() => setFilter('done')}
        />
        <Chip
          label={t('learn.filter.videos')}
          active={filter === 'videos'}
          onPress={() => setFilter('videos')}
        />
      </View>

      {showLessons ? <SectionTitle title={t('learn.lessons')} hint={t('learn.lessonsHint')} /> : null}

      {showLessons && filter === 'done' && filtered.length === 0 ? (
        <Card accent="gold" style={styles.emptyCard}>
          <Ionicons name="checkmark-done-outline" size={24} color={palette.amberInk} />
          <Text style={styles.emptyText}>Пока нет пройденных уроков</Text>
        </Card>
      ) : null}

      {showLessons ? filtered.map((lesson, index) => {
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

              {text.reward ? (
                <View style={styles.rewardRow}>
                  <Ionicons name="trending-up-outline" size={14} color={palette.amberInk} />
                  <Text style={styles.rewardText}>
                    <Text style={styles.rewardLabel}>{t('learn.rewardLabel')}: </Text>
                    {text.reward.replace(/^Награда: /, '').replace(/^Reward: /, '')}
                  </Text>
                </View>
              ) : null}
            </Card>
          </Pressable>
        );
      }) : null}

      {showRules && showLessons ? <Card accent="indigo">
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
      </Card> : null}

      {/* Быстрые мини-игры: блиц «Правда или миф» и «Битва ценников». */}
      {showGames ? <QuickGames /> : null}

      {/* Тренажёр «Анти-мошенник»: кейсы для подростков и взрослых. */}
      {showScamTrainer ? <ScamTrainer /> : null}

      {/* Анонсы видеовыпусков: внизу при «Все», отдельно при фильтре «Видеоролики». */}
      {showVideos ? <VideoTeasers onAskTreasurer={() => router.push('/(tabs)/chat')} /> : null}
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
    emptyCard: {
      alignItems: 'center',
      gap: 8,
      paddingVertical: 20,
    },
    emptyText: {
      color: palette.muted,
      fontSize: 14,
      fontWeight: '700',
      textAlign: 'center',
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
    filterRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 6,
      marginBottom: 2,
    },
    rankCard: {
      backgroundColor: palette.heroFrom,
      borderRadius: 20,
      padding: 16,
      gap: 10,
    },
    rankTop: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    rankIcon: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: palette.emerald,
      alignItems: 'center',
      justifyContent: 'center',
    },
    rankText: {
      flex: 1,
      gap: 1,
    },
    rankLabel: {
      fontSize: 11,
      fontWeight: '600',
      color: palette.heroInkSoft,
    },
    rankValue: {
      fontSize: 16,
      lineHeight: 21,
      fontWeight: '800',
      color: palette.heroInk,
    },
    rankPercent: {
      fontSize: 20,
      fontWeight: '800',
      color: palette.emerald,
      letterSpacing: -0.3,
    },
    rankProgressLabel: {
      gap: 2,
    },
    rankHint: {
      fontSize: 11,
      lineHeight: 15,
      color: palette.heroInkSoft,
    },
    rewardRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      backgroundColor: palette.goldSoft,
      borderRadius: 12,
      paddingHorizontal: 10,
      paddingVertical: 8,
    },
    rewardText: {
      flex: 1,
      fontSize: 12,
      lineHeight: 17,
      fontWeight: '600',
      color: palette.amberInk,
    },
    rewardLabel: {
      fontWeight: '800',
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
