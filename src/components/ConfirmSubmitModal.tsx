import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ConfirmSubmitModalProps {
  isOpen: boolean;
  answeredCount: number;
  totalCount: number;
  onCancel: () => void;
  onJumpToUnanswered: () => void;
  onConfirmSubmit: () => void;
}

export const ConfirmSubmitModal: React.FC<ConfirmSubmitModalProps> = ({
  isOpen,
  answeredCount,
  totalCount,
  onCancel,
  onJumpToUnanswered,
  onConfirmSubmit,
}) => {
  if (!isOpen) return null;

  const unansweredCount = totalCount - answeredCount;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-submit-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-200 bg-amber-50 text-amber-700">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="confirm-submit-title" className="font-display text-lg font-bold text-slate-900">
              Submit Examination?
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              {unansweredCount > 0 ? (
                <>
                  You have answered{' '}
                  <span className="font-mono-num font-semibold text-slate-900">
                    {answeredCount}/{totalCount}
                  </span>{' '}
                  questions. There {unansweredCount === 1 ? 'is' : 'are'} still{' '}
                  <span className="font-mono-num font-semibold text-amber-700">
                    {unansweredCount} unanswered
                  </span>{' '}
                  {unansweredCount === 1 ? 'question' : 'questions'}. Once submitted, your answers
                  are locked and the answer key will be revealed.
                </>
              ) : (
                <>
                  All{' '}
                  <span className="font-mono-num font-semibold text-slate-900">
                    {totalCount}/{totalCount}
                  </span>{' '}
                  questions are answered. Ready to grade your exam and reveal explanations?
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
          {unansweredCount > 0 && (
            <button
              type="button"
              onClick={onJumpToUnanswered}
              className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Review Unanswered
            </button>
          )}
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirmSubmit}
            className="min-h-[40px] rounded-lg bg-[#0F4C81] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B3A63] transition-colors cursor-pointer"
          >
            Confirm Submit
          </button>
        </div>
      </div>
    </div>
  );
};
