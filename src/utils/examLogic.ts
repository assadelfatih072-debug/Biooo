import {
  AnswersMap,
  ExamResult,
  ExamSection,
  ExamState,
  OptionKey,
  Question,
  QuestionEvaluation,
  ReviewFilter,
  SectionId,
  SectionProgress,
  SectionScore,
} from '../types/exam';

export const STORAGE_KEY = 'biochem_mock_exam_1_v2';
export const DEFAULT_EXAM_DURATION_SECONDS = 60 * 60; // 60 minutes

export function createInitialExamState(durationSeconds = DEFAULT_EXAM_DURATION_SECONDS): ExamState {
  return {
    status: 'intro',
    answers: {},
    flaggedIds: [],
    remainingSeconds: durationSeconds,
    isTimerRunning: false,
    autoSubmittedByTimer: false,
    startedAt: null,
    submittedAt: null,
  };
}

export function formatCountdown(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function tickTimerState(state: ExamState): ExamState {
  if (state.status !== 'in_progress' || !state.isTimerRunning) {
    return state;
  }
  if (state.remainingSeconds <= 1) {
    return {
      ...state,
      remainingSeconds: 0,
      isTimerRunning: false,
      status: 'submitted',
      autoSubmittedByTimer: true,
      submittedAt: Date.now(),
    };
  }
  return {
    ...state,
    remainingSeconds: state.remainingSeconds - 1,
  };
}

export function countAnswered(answers: AnswersMap, questions: Question[]): number {
  let count = 0;
  for (const q of questions) {
    if (answers[q.id]) {
      count += 1;
    }
  }
  return count;
}

export function countUnanswered(answers: AnswersMap, questions: Question[]): number {
  return questions.length - countAnswered(answers, questions);
}

export function computeSectionProgress(
  answers: AnswersMap,
  questions: Question[],
  sections: ExamSection[],
): SectionProgress[] {
  return sections.map((section) => {
    const sectionQuestions = questions.filter((q) => q.sectionId === section.id);
    const total = sectionQuestions.length;
    let answered = 0;
    for (const q of sectionQuestions) {
      if (answers[q.id]) {
        answered += 1;
      }
    }
    const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;
    return {
      section,
      answered,
      total,
      percentage,
    };
  });
}

export function getFirstUnansweredId(answers: AnswersMap, questions: Question[]): number | null {
  for (const q of questions) {
    if (!answers[q.id]) {
      return q.id;
    }
  }
  return null;
}

export function toggleFlag(flaggedIds: number[], questionId: number): number[] {
  if (flaggedIds.includes(questionId)) {
    return flaggedIds.filter((id) => id !== questionId);
  }
  return [...flaggedIds, questionId].sort((a, b) => a - b);
}

export function gradeExam(
  answers: AnswersMap,
  questions: Question[],
  sections: ExamSection[],
): ExamResult {
  const evaluations: Record<number, QuestionEvaluation> = {};
  const sectionAccumulators: Record<
    SectionId,
    { correct: number; incorrect: number; unanswered: number; total: number }
  > = {
    cho: { correct: 0, incorrect: 0, unanswered: 0, total: 0 },
    lipid: { correct: 0, incorrect: 0, unanswered: 0, total: 0 },
    protein: { correct: 0, incorrect: 0, unanswered: 0, total: 0 },
    vitamins: { correct: 0, incorrect: 0, unanswered: 0, total: 0 },
  };

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  for (const question of questions) {
    const selectedOption = answers[question.id] ?? null;
    const isUnanswered = selectedOption === null;
    const isCorrect = !isUnanswered && selectedOption === question.correctOption;

    evaluations[question.id] = {
      questionId: question.id,
      selectedOption,
      correctOption: question.correctOption,
      isCorrect,
      isUnanswered,
    };

    const sec = sectionAccumulators[question.sectionId];
    sec.total += 1;

    if (isUnanswered) {
      unansweredCount += 1;
      sec.unanswered += 1;
    } else if (isCorrect) {
      correctCount += 1;
      sec.correct += 1;
    } else {
      incorrectCount += 1;
      sec.incorrect += 1;
    }
  }

  const sectionScores: SectionScore[] = sections.map((section) => {
    const acc = sectionAccumulators[section.id];
    const percentage = acc.total > 0 ? Math.round((acc.correct / acc.total) * 100) : 0;
    return {
      section,
      correct: acc.correct,
      incorrect: acc.incorrect,
      unanswered: acc.unanswered,
      total: acc.total,
      percentage,
    };
  });

  const maxScore = questions.length;
  const percentage = maxScore > 0 ? Math.round((correctCount / maxScore) * 100) : 0;

  return {
    totalScore: correctCount,
    maxScore,
    percentage,
    correctCount,
    incorrectCount,
    unansweredCount,
    sectionScores,
    evaluations,
  };
}

export function filterReviewQuestions(
  questions: Question[],
  evaluations: Record<number, QuestionEvaluation>,
  filter: ReviewFilter,
  sectionFilter: SectionId | 'all',
): Question[] {
  return questions.filter((q) => {
    if (sectionFilter !== 'all' && q.sectionId !== sectionFilter) {
      return false;
    }
    const ev = evaluations[q.id];
    if (!ev) return true;
    if (filter === 'incorrect') return !ev.isCorrect && !ev.isUnanswered;
    if (filter === 'unanswered') return ev.isUnanswered;
    if (filter === 'correct') return ev.isCorrect;
    return true;
  });
}

const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D']);

export function parseExamState(raw: string | null): ExamState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ExamState>;
    if (!parsed || typeof parsed !== 'object') return null;

    const status =
      parsed.status === 'intro' || parsed.status === 'in_progress' || parsed.status === 'submitted'
        ? parsed.status
        : 'intro';

    const answers: AnswersMap = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const numId = Number(k);
        if (
          Number.isInteger(numId) &&
          numId >= 1 &&
          numId <= 60 &&
          typeof v === 'string' &&
          VALID_OPTIONS.has(v as OptionKey)
        ) {
          answers[numId] = v as OptionKey;
        }
      }
    }

    const flaggedIds = Array.isArray(parsed.flaggedIds)
      ? parsed.flaggedIds.filter((id): id is number => Number.isInteger(id) && id >= 1 && id <= 60)
      : [];

    const remainingSeconds =
      typeof parsed.remainingSeconds === 'number' &&
      Number.isFinite(parsed.remainingSeconds) &&
      parsed.remainingSeconds >= 0 &&
      parsed.remainingSeconds <= DEFAULT_EXAM_DURATION_SECONDS
        ? Math.floor(parsed.remainingSeconds)
        : DEFAULT_EXAM_DURATION_SECONDS;

    return {
      status,
      answers,
      flaggedIds,
      remainingSeconds,
      isTimerRunning: typeof parsed.isTimerRunning === 'boolean' ? parsed.isTimerRunning : false,
      autoSubmittedByTimer:
        typeof parsed.autoSubmittedByTimer === 'boolean' ? parsed.autoSubmittedByTimer : false,
      startedAt: typeof parsed.startedAt === 'number' ? parsed.startedAt : null,
      submittedAt: typeof parsed.submittedAt === 'number' ? parsed.submittedAt : null,
    };
  } catch {
    return null;
  }
}

export function serializeExamState(state: ExamState): string {
  return JSON.stringify(state);
}
