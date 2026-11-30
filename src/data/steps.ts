import type { LessonCopy, QuizCopy, SimulatorCopy, WidgetCopy } from '@/src/data/types';

export type RoadStepKind = 'theory' | 'case' | 'test' | 'final';

export type RoadStep = {
  index: number;
  kind: RoadStepKind;
  titleKey: string;
  icon: string;
  /** Параграфы теории для модалки (уже локализованные). */
  paragraphs: string[];
  /** Интерактивные мини-тренажёры на слайде (ползунок, сортировка, выбор). */
  widgets?: WidgetCopy[];
  /** Мини-симулятор «ситуация — 2–3 решения с рублёвым итогом». */
  simulator?: SimulatorCopy;
  /** Вопрос для проверки (берём из квиза). */
  question?: {
    prompt: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
  /** Для финального узла — id квиза. */
  quizId?: string;
};

const KIND_ORDER: RoadStepKind[] = ['theory', 'case', 'test', 'final'];

const KIND_META: Record<RoadStepKind, { icon: string; titleKey: string }> = {
  theory: { icon: 'book-outline', titleKey: 'lesson.road.step.theory' },
  case: { icon: 'chatbubbles-outline', titleKey: 'lesson.road.step.case' },
  test: { icon: 'star-outline', titleKey: 'lesson.road.step.test' },
  final: { icon: 'trophy-outline', titleKey: 'lesson.road.step.final' },
};

function chunkEvenly<T>(arr: T[], parts: number): T[][] {
  if (arr.length === 0) return Array.from({ length: parts }, () => []);
  const result: T[][] = [];
  const size = Math.ceil(arr.length / parts);
  for (let i = 0; i < parts; i += 1) {
    const start = i * size;
    const end = Math.min(start + size, arr.length);
    result.push(arr.slice(start, end));
  }
  return result;
}

export function buildSteps(lesson: LessonCopy, quiz?: QuizCopy): RoadStep[] {
  const bodyChunks = chunkEvenly(lesson.body, 3);
  const questions = quiz?.questions ?? [];

  const steps: RoadStep[] = KIND_ORDER.map((kind, i) => {
    const meta = KIND_META[kind];
    const paragraphs = bodyChunks[i] ?? [];
    // Все виджеты и симулятор урока: показываем на слайде «Разбор кейса» (index 1).
    const widgets = i === 1 ? lesson.widgets ?? [] : [];
    const simulator = i === 1 ? lesson.simulator : undefined;

    if (kind === 'final') {
      return {
        index: i,
        kind,
        titleKey: meta.titleKey,
        icon: meta.icon,
        paragraphs: [],
        quizId: quiz?.id,
      };
    }

    return {
      index: i,
      kind,
      titleKey: meta.titleKey,
      icon: meta.icon,
      paragraphs,
      widgets,
      simulator,
      question: questions[i]
        ? {
            prompt: questions[i].prompt,
            options: questions[i].options,
            correctIndex: questions[i].correctIndex,
            explanation: questions[i].explanation,
          }
        : undefined,
    };
  });

  return steps;
}

/** Короткий заголовок слайда-сторис: «Суть», «Разбор кейса», «Практика», «Финальный тест». */
export function stepHeadlineKey(kind: RoadStepKind): string {
  return `lesson.story.headline.${kind}`;
}

/** Тематический бейдж этапа с иконкой. */
export function stepBadge(kind: RoadStepKind): { icon: string; titleKey: string } {
  return KIND_META[kind];
}

/**
 * Индекс слайда, с которого открываются сторис.
 * Пройден шаг N — следующий визит начинается с N+1;
 * модуль уже зачтён квизом — открываем финальный слайд.
 */
export function resumeStepIndex(
  lessonId: string,
  stepCount: number,
  doneSteps: string[],
  quizDone: boolean
): number {
  if (quizDone) return Math.max(0, stepCount - 1);
  let furthest = -1;
  for (let i = 0; i < stepCount; i += 1) {
    if (doneSteps.includes(stepId(lessonId, i))) furthest = i;
  }
  return Math.min(furthest + 1, Math.max(0, stepCount - 1));
}

export function stepId(lessonId: string, stepIndex: number): string {
  return `${lessonId}:${stepIndex}`;
}