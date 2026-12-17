import { useCallback, useEffect, useMemo, useState } from 'react';
import { EXAM_QUESTIONS, EXAM_SECTIONS } from './data/questions';
import { ExamState, OptionKey, ReviewFilter, SectionId } from './types/exam';
import {
  computeSectionProgress,
  countAnswered,
  createInitialExamState,
  DEFAULT_EXAM_DURATION_SECONDS,
  filterReviewQuestions,
  getFirstUnansweredId,
  gradeExam,
  parseExamState,
  serializeExamState,
  STORAGE_KEY,
  tickTimerState,
  toggleFlag,
} from './utils/examLogic';
import { ExamHeader } from './components/ExamHeader';
import { ExamIntro } from './components/ExamIntro';
import { SectionProgressStrip } from './components/SectionProgressStrip';
import { QuestionCard } from './components/QuestionCard';
import { AnswerSheet } from './components/AnswerSheet';
import { ResultsSummary } from './components/ResultsSummary';
import { ConfirmSubmitModal } from './components/ConfirmSubmitModal';

function getInitialDurationFromUrl(): number {
  if (typeof window === 'undefined') return DEFAULT_EXAM_DURATION_SECONDS;
  const params = new URLSearchParams(window.location.search);
  const rawTimer = params.get('timer');
  if (rawTimer) {
    const parsed = Number(rawTimer);
    if (Number.isInteger(parsed) && parsed >= 1 && parsed <= DEFAULT_EXAM_DURATION_SECONDS) {
      return parsed;
    }
  }
  return DEFAULT_EXAM_DURATION_SECONDS;
}

function loadInitialState(): { current: ExamState; savedInProgress: ExamState | null } {
  if (typeof window === 'undefined') {
    return { current: createInitialExamState(), savedInProgress: null };
  }

  const params = new URLSearchParams(window.location.search);
  const autostart = params.get('autostart') === '1';
  const duration = getInitialDurationFromUrl();
  const parsed = parseExamState(window.localStorage.getItem(STORAGE_KEY));

  if (autostart) {
    return {
      current: {
        ...createInitialExamState(duration),
        status: 'in_progress',
        isTimerRunning: true,
        startedAt: Date.now(),
      },
      savedInProgress: null,
    };
  }

  if (parsed && parsed.status === 'in_progress') {
    return {
      current: parsed,
      savedInProgress: parsed,
    };
  }

  if (parsed && parsed.status === 'submitted') {
    return {
      current: parsed,
      savedInProgress: null,
    };
  }

  return {
    current: createInitialExamState(duration),
    savedInProgress: null,
  };
}

export default function App() {
  const [{ current, savedInProgress }] = useState(loadInitialState);
  const [examState, setExamState] = useState<ExamState>(current);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [sectionFilter, setSectionFilter] = useState<SectionId | 'all'>('all');

  // Persist exam state to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, serializeExamState(examState));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [examState]);

  // Live 1-second countdown tick + auto-submit on expiry
  useEffect(() => {
    if (examState.status !== 'in_progress' || !examState.isTimerRunning) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setExamState((prev) => {
        const next = tickTimerState(prev);
        if (prev.status === 'in_progress' && next.status === 'submitted') {
          setIsConfirmOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [examState.status, examState.isTimerRunning]);

  const answeredCount = useMemo(
    () => countAnswered(examState.answers, EXAM_QUESTIONS),
    [examState.answers],
  );

  const sectionProgress = useMemo(
    () => computeSectionProgress(examState.answers, EXAM_QUESTIONS, EXAM_SECTIONS),
    [examState.answers],
  );

  const examResult = useMemo(() => {
    if (examState.status !== 'submitted') return null;
    return gradeExam(examState.answers, EXAM_QUESTIONS, EXAM_SECTIONS);
  }, [examState.status, examState.answers]);

  const visibleReviewQuestions = useMemo(() => {
    if (!examResult) return EXAM_QUESTIONS;
    return filterReviewQuestions(
      EXAM_QUESTIONS,
      examResult.evaluations,
      reviewFilter,
      sectionFilter,
    );
  }, [examResult, reviewFilter, sectionFilter]);

  const handleStartFresh = useCallback(() => {
    const duration = getInitialDurationFromUrl();
    setReviewFilter('all');
    setSectionFilter('all');
    setExamState({
      ...createInitialExamState(duration),
      status: 'in_progress',
      isTimerRunning: true,
      startedAt: Date.now(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResume = useCallback(() => {
    setExamState((prev) => ({
      ...prev,
      status: 'in_progress',
      isTimerRunning: prev.remainingSeconds > 0,
    }));
  }, []);

  const handleToggleTimer = useCallback(() => {
    setExamState((prev) => {
      if (prev.status !== 'in_progress' || prev.remainingSeconds <= 0) return prev;
      return {
        ...prev,
        isTimerRunning: !prev.isTimerRunning,
      };
    });
  }, []);

  const handleSelectOption = useCallback((questionId: number, option: OptionKey) => {
    setExamState((prev) => {
      if (prev.status !== 'in_progress') return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [questionId]: option,
        },
      };
    });
  }, []);

  const handleToggleFlag = useCallback((questionId: number) => {
    setExamState((prev) => {
      if (prev.status !== 'in_progress') return prev;
      return {
        ...prev,
        flaggedIds: toggleFlag(prev.flaggedIds, questionId),
      };
    });
  }, []);

  const handleSubmitExam = useCallback(() => {
    setIsConfirmOpen(false);
    setExamState((prev) => ({
      ...prev,
      status: 'submitted',
      isTimerRunning: false,
      autoSubmittedByTimer: false,
      submittedAt: Date.now(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToSection = useCallback(
    (sectionId: SectionId) => {
      if (examState.status === 'submitted') {
        setSectionFilter(sectionId);
        const listEl = document.getElementById('review-questions-list');
        if (listEl) {
          listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      const el = document.getElementById(`section-${sectionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [examState.status],
  );

  const handleJumpToQuestion = useCallback((questionId: number) => {
    const el = document.getElementById(`question-${questionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleJumpToFirstUnanswered = useCallback(() => {
    const firstId = getFirstUnansweredId(examState.answers, EXAM_QUESTIONS);
    if (firstId !== null) {
      setIsConfirmOpen(false);
      handleJumpToQuestion(firstId);
    }
  }, [examState.answers, handleJumpToQuestion]);

  const handlePrimaryHeaderAction = useCallback(() => {
    if (examState.status === 'intro') {
      handleStartFresh();
    } else if (examState.status === 'in_progress') {
      setIsConfirmOpen(true);
    } else {
      handleStartFresh();
    }
  }, [examState.status, handleStartFresh]);

  const savedAttemptCount = savedInProgress
    ? countAnswered(savedInProgress.answers, EXAM_QUESTIONS)
    : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      <ExamHeader
        status={examState.status}
        sections={EXAM_SECTIONS}
        onNavigateSection={handleJumpToSection}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      {examState.status === 'intro' && (
        <ExamIntro
          sections={EXAM_SECTIONS}
          hasSavedAttempt={savedInProgress !== null && savedAttemptCount > 0}
          savedAnsweredCount={savedAttemptCount}
          savedRemainingSeconds={
            savedInProgress?.remainingSeconds ?? DEFAULT_EXAM_DURATION_SECONDS
          }
          onStartFresh={handleStartFresh}
          onResume={handleResume}
        />
      )}

      {examState.status === 'in_progress' && (
        <main className="mx-auto max-w-[1320px] px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-12">
          <div className="mb-6">
            <SectionProgressStrip
              sectionProgress={sectionProgress}
              totalAnswered={answeredCount}
              totalQuestions={EXAM_QUESTIONS.length}
              remainingSeconds={examState.remainingSeconds}
              isTimerRunning={examState.isTimerRunning}
              onToggleTimer={handleToggleTimer}
              onJumpToSection={handleJumpToSection}
            />
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
            <div className="min-w-0 flex-1 space-y-10">
              {EXAM_SECTIONS.map((section) => {
                const sectionQuestions = EXAM_QUESTIONS.filter(
                  (q) => q.sectionId === section.id,
                );
                const sp = sectionProgress.find((p) => p.section.id === section.id);

                return (
                  <section
                    key={section.id}
                    id={`section-${section.id}`}
                    aria-labelledby={`heading-${section.id}`}
                    className="scroll-mt-20"
                  >
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-xs font-semibold tracking-wide text-[#0F4C81]">
                          {section.partLabel}
                        </span>
                        <h2
                          id={`heading-${section.id}`}
                          className="font-display text-xl font-bold text-slate-900"
                        >
                          {section.partLabel} – {section.title}
                        </h2>
                      </div>
                      <span className="font-mono-num text-xs font-semibold text-slate-600">
                        {sp?.answered ?? 0}/{section.questionCount} answered · Q{section.startQuestion}–Q
                        {section.endQuestion}
                      </span>
                    </div>

                    <div className="space-y-4">
                      {sectionQuestions.map((question) => (
                        <QuestionCard
                          key={question.id}
                          question={question}
                          selectedOption={examState.answers[question.id]}
                          isFlagged={examState.flaggedIds.includes(question.id)}
                          isSubmitted={false}
                          onSelectOption={handleSelectOption}
                          onToggleFlag={handleToggleFlag}
                        />
                      ))}
                    </div>
                  </section>
                );
              })}

              <footer className="border-t border-slate-200 pt-6 text-center">
                <p dir="rtl" className="text-xs leading-relaxed text-slate-500">
                  هذا امتحان تجريبي تقريبي من إعدادنا، وليس امتحاناً رسمياً أو ضماناً لتغطية جميع
                  تفاصيل محاضراتك. لم تُرفق ملفات المنهج بعد.
                </p>
              </footer>
            </div>

            <AnswerSheet
              questions={EXAM_QUESTIONS}
              sections={EXAM_SECTIONS}
              answers={examState.answers}
              flaggedIds={examState.flaggedIds}
              sectionProgress={sectionProgress}
              answeredCount={answeredCount}
              isSubmitted={false}
              onJumpToQuestion={handleJumpToQuestion}
              onJumpToFirstUnanswered={handleJumpToFirstUnanswered}
              onRequestSubmit={() => setIsConfirmOpen(true)}
            />
          </div>
        </main>
      )}

      {examState.status === 'submitted' && examResult && (
        <main className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 lg:px-8">
          <ResultsSummary
            result={examResult}
            autoSubmittedByTimer={examState.autoSubmittedByTimer}
            remainingSeconds={examState.remainingSeconds}
            reviewFilter={reviewFilter}
            sectionFilter={sectionFilter}
            onChangeReviewFilter={setReviewFilter}
            onChangeSectionFilter={setSectionFilter}
            onRetake={handleStartFresh}
          />

          <div id="review-questions-list" className="mt-8 scroll-mt-20 space-y-4">
            {visibleReviewQuestions.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
                <p className="text-sm font-medium text-slate-700">
                  No questions match the selected filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setReviewFilter('all');
                    setSectionFilter('all');
                  }}
                  className="mt-3 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Show all 60 questions
                </button>
              </div>
            ) : (
              visibleReviewQuestions.map((question) => (
                <QuestionCard
                  key={question.id}
                  question={question}
                  selectedOption={examState.answers[question.id]}
                  isFlagged={examState.flaggedIds.includes(question.id)}
                  isSubmitted={true}
                  evaluation={examResult.evaluations[question.id]}
                  onSelectOption={handleSelectOption}
                  onToggleFlag={handleToggleFlag}
                />
              ))
            )}
          </div>

          <footer className="mt-10 border-t border-slate-200 pt-6 text-center">
            <p dir="rtl" className="text-xs leading-relaxed text-slate-500">
              هذا امتحان تجريبي تقريبي من إعدادنا، وليس امتحاناً رسمياً أو ضماناً لتغطية جميع تفاصيل
              محاضراتك. لم تُرفق ملفات المنهج بعد.
            </p>
          </footer>
        </main>
      )}

      <ConfirmSubmitModal
        isOpen={isConfirmOpen}
        answeredCount={answeredCount}
        totalCount={EXAM_QUESTIONS.length}
        onCancel={() => setIsConfirmOpen(false)}
        onJumpToUnanswered={handleJumpToFirstUnanswered}
        onConfirmSubmit={handleSubmitExam}
      />
    </div>
  );
}
