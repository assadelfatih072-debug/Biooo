import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAM_QUESTIONS, EXAM_SECTIONS } from '../data/questions';
import {
  computeSectionProgress,
  countAnswered,
  countUnanswered,
  createInitialExamState,
  DEFAULT_EXAM_DURATION_SECONDS,
  filterReviewQuestions,
  formatCountdown,
  getFirstUnansweredId,
  gradeExam,
  parseExamState,
  serializeExamState,
  tickTimerState,
  toggleFlag,
} from './examLogic';
import { AnswersMap } from '../types/exam';

test('dataset integrity: 60 sequential MCQs across 4 sections of 15 each', () => {
  assert.equal(EXAM_QUESTIONS.length, 60);
  assert.equal(EXAM_SECTIONS.length, 4);

  const ids = EXAM_QUESTIONS.map((q) => q.id);
  for (let i = 0; i < 60; i += 1) {
    assert.equal(ids[i], i + 1);
    const q = EXAM_QUESTIONS[i];
    assert.equal(q.options.length, 4);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D'],
    );
    assert.ok(['A', 'B', 'C', 'D'].includes(q.correctOption));
    assert.ok(q.explanation.trim().length > 20);
  }

  for (const sec of EXAM_SECTIONS) {
    const inSection = EXAM_QUESTIONS.filter((q) => q.sectionId === sec.id);
    assert.equal(inSection.length, 15);
    assert.equal(inSection[0].id, sec.startQuestion);
    assert.equal(inSection[inSection.length - 1].id, sec.endQuestion);
  }
});

test('computeSectionProgress calculates completed questions per section', () => {
  const answers: AnswersMap = {
    1: 'B',
    2: 'B',
    3: 'B',
    16: 'A',
    31: 'B',
    32: 'B',
  };
  const progress = computeSectionProgress(answers, EXAM_QUESTIONS, EXAM_SECTIONS);
  assert.equal(progress.length, 4);
  assert.equal(progress[0].section.id, 'cho');
  assert.equal(progress[0].answered, 3);
  assert.equal(progress[0].total, 15);
  assert.equal(progress[0].percentage, 20);

  assert.equal(progress[1].section.id, 'lipid');
  assert.equal(progress[1].answered, 1);

  assert.equal(progress[2].section.id, 'protein');
  assert.equal(progress[2].answered, 2);

  assert.equal(progress[3].section.id, 'vitamins');
  assert.equal(progress[3].answered, 0);
});

test('countdown formatting and timer tick auto-submit on expiry', () => {
  assert.equal(DEFAULT_EXAM_DURATION_SECONDS, 3600);
  assert.equal(formatCountdown(3600), '60:00');
  assert.equal(formatCountdown(65), '01:05');
  assert.equal(formatCountdown(0), '00:00');

  let state = createInitialExamState(3);
  state.status = 'in_progress';
  state.isTimerRunning = false;

  // Paused timer should not tick
  const pausedTick = tickTimerState(state);
  assert.equal(pausedTick.remainingSeconds, 3);
  assert.equal(pausedTick.status, 'in_progress');

  // Running timer decrements and auto-submits at 0
  state = { ...state, isTimerRunning: true };
  state = tickTimerState(state);
  assert.equal(state.remainingSeconds, 2);
  assert.equal(state.status, 'in_progress');

  state = tickTimerState(state);
  assert.equal(state.remainingSeconds, 1);
  assert.equal(state.status, 'in_progress');

  state = tickTimerState(state);
  assert.equal(state.remainingSeconds, 0);
  assert.equal(state.status, 'submitted');
  assert.equal(state.isTimerRunning, false);
  assert.equal(state.autoSubmittedByTimer, true);
  assert.ok(state.submittedAt !== null);
});

test('countAnswered, countUnanswered, and getFirstUnansweredId track progress accurately', () => {
  const answers: AnswersMap = { 1: 'B', 2: 'B', 16: 'A' };
  assert.equal(countAnswered(answers, EXAM_QUESTIONS), 3);
  assert.equal(countUnanswered(answers, EXAM_QUESTIONS), 57);
  assert.equal(getFirstUnansweredId(answers, EXAM_QUESTIONS), 3);

  const allCorrect: AnswersMap = {};
  for (const q of EXAM_QUESTIONS) {
    allCorrect[q.id] = q.correctOption;
  }
  assert.equal(countAnswered(allCorrect, EXAM_QUESTIONS), 60);
  assert.equal(countUnanswered(allCorrect, EXAM_QUESTIONS), 0);
  assert.equal(getFirstUnansweredId(allCorrect, EXAM_QUESTIONS), null);
});

test('gradeExam calculates total score, section breakdown, and evaluation states', () => {
  const answers: AnswersMap = {
    1: 'B', // correct (CHO)
    2: 'A', // incorrect (CHO, correct is B)
    16: 'A', // correct (Lipid)
    31: 'B', // correct (Protein)
    46: 'A', // correct (Vitamins)
  };

  const result = gradeExam(answers, EXAM_QUESTIONS, EXAM_SECTIONS);
  assert.equal(result.totalScore, 4);
  assert.equal(result.maxScore, 60);
  assert.equal(result.correctCount, 4);
  assert.equal(result.incorrectCount, 1);
  assert.equal(result.unansweredCount, 55);
  assert.equal(result.percentage, 7);

  assert.equal(result.evaluations[1].isCorrect, true);
  assert.equal(result.evaluations[2].isCorrect, false);
  assert.equal(result.evaluations[2].isUnanswered, false);
  assert.equal(result.evaluations[3].isUnanswered, true);

  const choScore = result.sectionScores.find((s) => s.section.id === 'cho');
  assert.ok(choScore);
  assert.equal(choScore.correct, 1);
  assert.equal(choScore.incorrect, 1);
  assert.equal(choScore.unanswered, 13);
  assert.equal(choScore.total, 15);
});

test('filterReviewQuestions filters by status and section', () => {
  const answers: AnswersMap = {
    1: 'B', // correct
    2: 'A', // incorrect
    16: 'A', // correct
  };
  const result = gradeExam(answers, EXAM_QUESTIONS, EXAM_SECTIONS);

  const incorrectOnly = filterReviewQuestions(
    EXAM_QUESTIONS,
    result.evaluations,
    'incorrect',
    'all',
  );
  assert.deepEqual(
    incorrectOnly.map((q) => q.id),
    [2],
  );

  const correctChoOnly = filterReviewQuestions(
    EXAM_QUESTIONS,
    result.evaluations,
    'correct',
    'cho',
  );
  assert.deepEqual(
    correctChoOnly.map((q) => q.id),
    [1],
  );

  const unansweredLipid = filterReviewQuestions(
    EXAM_QUESTIONS,
    result.evaluations,
    'unanswered',
    'lipid',
  );
  assert.equal(unansweredLipid.length, 14);
});

test('toggleFlag and state serialization round-trip safely', () => {
  let flags = toggleFlag([], 12);
  flags = toggleFlag(flags, 4);
  assert.deepEqual(flags, [4, 12]);
  flags = toggleFlag(flags, 4);
  assert.deepEqual(flags, [12]);

  const initial = createInitialExamState();
  initial.status = 'in_progress';
  initial.answers = { 1: 'B', 60: 'C' };
  initial.flaggedIds = [12];
  initial.remainingSeconds = 2450;
  initial.isTimerRunning = true;
  initial.startedAt = 1700000000000;

  const restored = parseExamState(serializeExamState(initial));
  assert.deepEqual(restored, initial);

  // Invalid payloads are sanitized or ignored safely
  assert.equal(parseExamState('not json'), null);
  const sanitized = parseExamState(
    JSON.stringify({
      status: 'in_progress',
      answers: { 1: 'B', 999: 'A', 2: 'Z' },
      flaggedIds: [5, -1, 'bad'],
      remainingSeconds: 1800,
    }),
  );
  assert.ok(sanitized);
  assert.deepEqual(sanitized.answers, { 1: 'B' });
  assert.deepEqual(sanitized.flaggedIds, [5]);
  assert.equal(sanitized.remainingSeconds, 1800);
});
