import React from 'react';
import { RotateCcw, Clock, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import { ExamResult, ReviewFilter, SectionId } from '../types/exam';
import { formatCountdown } from '../utils/examLogic';

interface ResultsSummaryProps {
  result: ExamResult;
  autoSubmittedByTimer: boolean;
  remainingSeconds: number;
  reviewFilter: ReviewFilter;
  sectionFilter: SectionId | 'all';
  onChangeReviewFilter: (filter: ReviewFilter) => void;
  onChangeSectionFilter: (sectionId: SectionId | 'all') => void;
  onRetake: () => void;
}

export const ResultsSummary: React.FC<ResultsSummaryProps> = ({
  result,
  autoSubmittedByTimer,
  remainingSeconds,
  reviewFilter,
  sectionFilter,
  onChangeReviewFilter,
  onChangeSectionFilter,
  onRetake,
}) => {
  const timeSpentSeconds = Math.max(0, 3600 - remainingSeconds);

  return (
    <section
      aria-label="Examination Results"
      className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      {autoSubmittedByTimer && (
        <div
          role="status"
          className="mb-6 flex items-center gap-2.5 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
        >
          <Clock className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
          <span>
            The 60-minute countdown timer reached 00:00 and your examination was automatically
            submitted.
          </span>
        </div>
      )}

      <div className="flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wide text-[#0F4C81]">
            EXAMINATION COMPLETE · ANSWER KEY REVEALED
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold text-slate-900">
            Final Score:{' '}
            <span data-testid="final-score" className="font-mono-num text-[#0F4C81]">
              {result.totalScore}/{result.maxScore}
            </span>
            <span className="ml-3 font-mono-num text-xl font-semibold text-slate-500">
              ({result.percentage}%)
            </span>
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-num">{result.correctCount} Correct</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-rose-700">
              <XCircle className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-num">{result.incorrectCount} Incorrect</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-700">
              <MinusCircle className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-num">{result.unansweredCount} Unanswered</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-500">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span className="font-mono-num">Time elapsed: {formatCountdown(timeSpentSeconds)}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onRetake}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Retake Examination</span>
        </button>
      </div>

      {/* Section Breakdown Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {result.sectionScores.map((secScore) => (
          <div
            key={secScore.section.id}
            data-testid={`result-section-${secScore.section.id}`}
            className="rounded-lg border border-slate-200 bg-slate-50/70 p-4"
          >
            <div className="text-xs font-medium text-slate-500">{secScore.section.partLabel}</div>
            <div className="mt-0.5 text-sm font-semibold text-slate-900">
              {secScore.section.shortTitle}
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="font-mono-num text-xl font-bold text-slate-900">
                {secScore.correct}/{secScore.total}
              </span>
              <span className="font-mono-num text-xs font-semibold text-slate-600">
                {secScore.percentage}%
              </span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-[#0F4C81]"
                style={{ width: `${secScore.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Review Filter Bar */}
      <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {(
            [
              { id: 'all', label: `All (${result.maxScore})` },
              { id: 'incorrect', label: `Incorrect (${result.incorrectCount})` },
              { id: 'unanswered', label: `Unanswered (${result.unansweredCount})` },
              { id: 'correct', label: `Correct (${result.correctCount})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeReviewFilter(tab.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                reviewFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="section-filter" className="text-xs font-medium text-slate-600">
            Section:
          </label>
          <select
            id="section-filter"
            value={sectionFilter}
            onChange={(e) => onChangeSectionFilter(e.target.value as SectionId | 'all')}
            className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800"
          >
            <option value="all">All 4 Sections</option>
            {result.sectionScores.map((s) => (
              <option key={s.section.id} value={s.section.id}>
                {s.section.partLabel}: {s.section.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>
    </section>
  );
};
