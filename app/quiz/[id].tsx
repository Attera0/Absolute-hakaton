import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import {
  Card,
  GhostButton,
  IconBadge,
  Pill,
  PrimaryButton,
  ProgressBar,
  Screen,
} from '@/components/ui';
import { type Palette, radius } from '@/constants/theme';
import { scaleStyles, useTheme } from '@/src/providers/ThemeProvider';
import { getLesson } from '@/src/data/lessons';
import { getQuiz } from '@/src/data/quizzes';
import { useAppStore } from '@/src/store/useAppStore';
import { useT } from '@/src/providers/LocaleProvider';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function QuizScreen() {
  const { palette, large } = useTheme();
  const { t, locale } = useT();
  const styles = useMemo(() => scaleStyles(makeStyles(palette), large), [palette, large]);
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const quiz = getQuiz(id ?? '', locale);
  const markQuiz = useAppStore((s) => s.markQuiz);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!quiz) {
    return (
      <Screen>
        <Card>
          <Text style={styles.body}>{t('quiz.notFound')}</Text>
          <PrimaryButton title={t('quiz.toLessons')} onPress={() => router.replace('/learn')} />
        </Card>
      </Screen>
    );
  }

  const total = quiz.questions.length;
  const question = quiz.questions[index];
  const lesson = getLesson(quiz.lessonId, locale);
  const answered = picked !== null;
  const isCorrect = answered && picked === question.correctIndex;
  const passed = score >= Math.ceil(total * 0.6);

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  const next = () => {
    if (!answered) return;
    if (index + 1 >= total) {
      if (score >= Math.ceil(total * 0.6)) markQuiz(quiz.id);
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  const pick = (option: number) => {
    if (answered) return;
    setPicked(option);
    if (option === question.correctIndex) setScore((value) => value + 1);
  };

  if (finished) {
    const percent = Math.round((score / total) * 100);
    return (
      <Screen>
        <Card accent={passed ? 'emerald' : 'gold'} style={styles.resultCard}>
          <IconBadge
            name={passed ? 'trophy' : 'refresh-circle-outline'}
            tone={passed ? 'gold' : 'indigo'}
            size={64}
          />
          <Text style={styles.resultScore}>
            {t('quiz.result', { score, total })}
          </Text>
          <Text style={styles.resultTitle}>
            {passed ? t('quiz.passedTitle') : t('quiz.failedTitle')}
          </Text>
          <Text style={styles.resultText}>
            {passed
              ? t('quiz.passedText')
              : t('quiz.failedText')}
          </Text>
          <ProgressBar value={score / total} height={12} />
          <Text style={styles.resultPercent}>{t('quiz.percent', { percent })}</Text>

          <PrimaryButton
            title={passed ? t('quiz.backToLessons') : t('quiz.retake')}
            onPress={passed ? () => router.replace('/learn') : restart}
            icon={passed ? 'arrow-forward' : 'refresh-outline'}
          />
          {passed && lesson ? (
            <GhostButton
              title={t('quiz.reopenLesson')}
              onPress={() => router.push(`/lesson/${lesson.id}`)}
              icon="book-outline"
            />
          ) : null}
        </Card>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.quizHead}>
        <Pill label={t('quiz.question', { index: index + 1, total })} tone="indigo" icon="help-circle-outline" />
        <Text style={styles.quizTitle}>{quiz.title}</Text>
        <ProgressBar value={(index + (answered ? 1 : 0)) / total} tone="indigo" height={8} />
      </View>

      <Card style={styles.questionCard}>
        <Text style={styles.prompt}>{question.prompt}</Text>

        <View style={styles.options}>
          {question.options.map((option, optionIndex) => {
            const correct = optionIndex === question.correctIndex;
            const chosen = picked === optionIndex;
            const showCorrect = answered && correct;
            const showWrong = answered && chosen && !correct;

            return (
              <Pressable
                key={option}
                onPress={() => pick(optionIndex)}
                disabled={answered}
                style={({ pressed }) => [
                  styles.option,
                  showCorrect && styles.optionCorrect,
                  showWrong && styles.optionWrong,
                  answered && !showCorrect && !showWrong && styles.optionDim,
                  pressed && !answered && { opacity: 0.72 },
                ]}>
                <View
                  style={[
                    styles.letter,
                    showCorrect && styles.letterCorrect,
                    showWrong && styles.letterWrong,
                  ]}>
                  {showCorrect ? (
                    <Ionicons name="checkmark" size={14} color={palette.onAccent} />
                  ) : showWrong ? (
                    <Ionicons name="close" size={14} color={palette.onAccent} />
                  ) : (
                    <Text style={styles.letterText}>{LETTERS[optionIndex]}</Text>
                  )}
                </View>
                <Text
                  style={[
                    styles.optionText,
                    showCorrect && styles.optionTextCorrect,
                    showWrong && styles.optionTextWrong,
                  ]}>
                  {option}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </Card>

      {answered ? (
        <Card accent={isCorrect ? 'emerald' : 'danger'} style={styles.explainCard}>
          <View style={styles.explainHead}>
            <Ionicons
              name={isCorrect ? 'checkmark-circle' : 'close-circle'}
              size={20}
              color={isCorrect ? palette.emeraldDark : palette.danger}
            />
            <Text
              style={[
                styles.explainTitle,
                { color: isCorrect ? palette.emeraldDark : palette.danger },
              ]}>
              {isCorrect ? t('quiz.correct') : t('quiz.wrong')}
            </Text>
          </View>
          <Text style={styles.explainText}>{question.explanation}</Text>
          {!isCorrect ? (
            <Text style={styles.explainCorrect}>
              {t('quiz.rightAnswer', { answer: question.options[question.correctIndex] })}
            </Text>
          ) : null}
        </Card>
      ) : (
        <Text style={styles.hint}>{t('quiz.hint')}</Text>
      )}

      <PrimaryButton
        title={index + 1 >= total ? t('quiz.showResult') : t('quiz.nextQuestion')}
        onPress={next}
        disabled={!answered}
        icon={index + 1 >= total ? 'flag-outline' : 'arrow-forward'}
      />

      <GhostButton title={t('quiz.exit')} onPress={() => router.replace('/learn')} />
    </Screen>
  );
}

const makeStyles = (palette: Palette) => StyleSheet.create({
  quizHead: {
    gap: 10,
    paddingTop: 4,
  },
  quizTitle: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '800',
    color: palette.ink,
    letterSpacing: -0.5,
  },
  questionCard: {
    gap: 14,
  },
  prompt: {
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '700',
    color: palette.ink,
  },
  options: {
    gap: 9,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderWidth: 1.5,
    borderColor: palette.line,
    borderRadius: radius.md,
    padding: 13,
    backgroundColor: palette.paper,
  },
  optionCorrect: {
    borderColor: palette.emerald,
    backgroundColor: palette.emeraldSoft,
  },
  optionWrong: {
    borderColor: palette.danger,
    backgroundColor: palette.dangerSoft,
  },
  optionDim: {
    opacity: 0.55,
  },
  letter: {
    width: 26,
    height: 26,
    borderRadius: 9,
    backgroundColor: palette.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterCorrect: {
    backgroundColor: palette.emerald,
  },
  letterWrong: {
    backgroundColor: palette.danger,
  },
  letterText: {
    fontSize: 12,
    fontWeight: '800',
    color: palette.muted,
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: palette.ink,
    fontWeight: '500',
  },
  optionTextCorrect: {
    color: palette.emeraldDark,
    fontWeight: '700',
  },
  optionTextWrong: {
    color: palette.danger,
    fontWeight: '700',
  },
  explainCard: {
    gap: 8,
  },
  explainHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  explainTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  explainText: {
    fontSize: 13,
    lineHeight: 20,
    color: palette.ink,
  },
  explainCorrect: {
    fontSize: 12,
    lineHeight: 18,
    color: palette.muted,
    fontWeight: '600',
  },
  hint: {
    fontSize: 12,
    color: palette.muted,
    textAlign: 'center',
  },
  resultCard: {
    gap: 14,
    alignItems: 'center',
    paddingVertical: 26,
  },
  resultScore: {
    fontSize: 44,
    lineHeight: 50,
    fontWeight: '800',
    color: palette.ink,
    letterSpacing: -1.2,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: palette.ink,
  },
  resultText: {
    fontSize: 13,
    lineHeight: 20,
    color: palette.muted,
    textAlign: 'center',
  },
  resultPercent: {
    fontSize: 12,
    fontWeight: '700',
    color: palette.muted,
  },
  body: {
    fontSize: 15,
    color: palette.ink,
  },
});
