import React from 'react';
import { Flag, CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import { OptionKey, Question, QuestionEvaluation } from '../types/exam';

interface QuestionCardProps {
  question: Question;
  selectedOption: OptionKey | undefined;
  isFlagged: boolean;
  isSubmitted: boolean;
  evaluation?: QuestionEvaluation;
  onSelectOption: (questionId: number, option: OptionKey) => void;
  onToggleFlag: (questionId: number) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  isFlagged,
  isSubmitted,
  evaluation,
  onSelectOption,
  onToggleFlag,
}) => {
  const statusBadge = (() => {
    if (!isSubmitted || !evaluation) return null;
    if (evaluation.isCorrect) {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Correct (+1)</span>
        </span>
      );
    }
    if (evaluation.isUnanswered) {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <MinusCircle className="h-4 w-4" aria-hidden="true" />
          <span>Unanswered (0)</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-700">
        <XCircle className="h-4 w-4" aria-hidden="true" />
        <span>Incorrect (0)</span>
      </span>
    );
  })();

  return (
    <article
      id={`question-${question.id}`}
      data-testid={`question-card-${question.id}`}
      className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono-num text-sm font-semibold text-[#0F4C81]">
            Q{question.id}.
          </span>
          <h3 className="text-base font-medium leading-relaxed text-slate-900">
            {question.prompt}
          </h3>
        </div>

        {!isSubmitted ? (
          <button
            type="button"
            onClick={() => onToggleFlag(question.id)}
            aria-pressed={isFlagged}
            aria-label={isFlagged ? `Unflag question ${question.id}` : `Flag question ${question.id} for review`}
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              isFlagged
                ? 'border-amber-300 bg-amber-50 text-amber-800'
                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <Flag className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">{isFlagged ? 'Flagged' : 'Flag'}</span>
          </button>
        ) : (
          <div className="shrink-0">{statusBadge}</div>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label={`Question ${question.id} options`}
        className="mt-4 grid gap-2.5"
      >
        {question.options.map((opt) => {
          const isSelected = selectedOption === opt.key;
          const isCorrectChoice = isSubmitted && opt.key === question.correctOption;
          const isWrongSelection =
            isSubmitted && isSelected && opt.key !== question.correctOption;

          let containerClasses =
            'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/70';
          let keyCircleClasses = 'border-slate-300 bg-slate-50 text-slate-700';

          if (!isSubmitted && isSelected) {
            containerClasses = 'border-[#0F4C81] bg-[#EFF6FF]/60 text-slate-900';
            keyCircleClasses = 'border-[#0F4C81] bg-[#0F4C81] text-white';
          } else if (isSubmitted && isCorrectChoice) {
            containerClasses = 'border-emerald-500 bg-emerald-50/70 text-slate-900';
            keyCircleClasses = 'border-emerald-600 bg-emerald-600 text-white';
          } else if (isSubmitted && isWrongSelection) {
            containerClasses = 'border-rose-400 bg-rose-50/70 text-slate-900';
            keyCircleClasses = 'border-rose-600 bg-rose-600 text-white';
          }

          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isSubmitted}
              onClick={() => onSelectOption(question.id, opt.key)}
              className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] ${
                isSubmitted ? 'cursor-default' : 'cursor-pointer'
              } ${containerClasses}`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`font-mono-num flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${keyCircleClasses}`}
                >
                  {opt.key}
                </span>
                <span className="leading-snug">{opt.text}</span>
              </span>

              {isSubmitted && isCorrectChoice && (
                <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                  Correct Answer
                </span>
              )}
              {isSubmitted && isWrongSelection && (
                <span className="text-xs font-semibold text-rose-700 whitespace-nowrap shrink-0">
                  Your Choice
                </span>
              )}
            </button>
          );
        })}
      </div>

      {isSubmitted && (
        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          <span className="font-semibold text-slate-900">Biochemical Rationale: </span>
          <span className="leading-relaxed">{question.explanation}</span>
        </div>
      )}
    </article>
  );
};
