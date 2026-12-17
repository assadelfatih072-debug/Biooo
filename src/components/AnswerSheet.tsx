import React, { useState } from 'react';
import { ChevronUp, Flag, Send } from 'lucide-react';
import { AnswersMap, ExamSection, Question, SectionProgress } from '../types/exam';

interface AnswerSheetProps {
  questions: Question[];
  sections: ExamSection[];
  answers: AnswersMap;
  flaggedIds: number[];
  sectionProgress: SectionProgress[];
  answeredCount: number;
  isSubmitted: boolean;
  onJumpToQuestion: (questionId: number) => void;
  onJumpToFirstUnanswered: () => void;
  onRequestSubmit: () => void;
}

export const AnswerSheet: React.FC<AnswerSheetProps> = ({
  questions,
  sections,
  answers,
  flaggedIds,
  sectionProgress,
  answeredCount,
  isSubmitted,
  onJumpToQuestion,
  onJumpToFirstUnanswered,
  onRequestSubmit,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [mobileOpen, setMobileOpen] = useState(false);

  const flaggedSet = new Set(flaggedIds);
  const progressMap = new Map(sectionProgress.map((sp) => [sp.section.id, sp]));
  const totalCount = questions.length;
  const percentComplete = totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;

  const sheetBody = (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5">
      <div className="flex shrink-0 items-baseline justify-between border-b border-slate-200 pb-3">
        <div>
          <h2 className="font-display text-base font-semibold text-slate-900">
            Exam answer sheet
          </h2>
          <p className="text-xs text-slate-500">Click any number to jump</p>
        </div>
        <div
          data-testid="answer-sheet-count"
          className="font-mono-num text-xl font-bold text-[#0F4C81]"
        >
          {answeredCount}/{totalCount}
        </div>
      </div>

      {/* Overall Progress */}
      <div className="shrink-0">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-1.5">
          <span>Overall completion</span>
          <span className="font-mono-num font-semibold">{percentComplete}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full bg-[#0F4C81] transition-all duration-200"
            style={{ width: `${percentComplete}%` }}
          />
        </div>
      </div>

      {/* Quick Filter */}
      <div className="grid shrink-0 grid-cols-3 gap-1 rounded-lg bg-slate-100 p-1">
        <button
          type="button"
          onClick={() => setFilterMode('all')}
          className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            filterMode === 'all'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          All (60)
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('unanswered')}
          className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            filterMode === 'unanswered'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Left ({totalCount - answeredCount})
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('flagged')}
          className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
            filterMode === 'flagged'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Flag ({flaggedIds.length})
        </button>
      </div>

      {/* Section-Grouped OMR Grid */}
      <div className="min-h-0 flex-1 space-y-4 overflow-y-auto pr-1">
        {sections.map((section) => {
          const sp = progressMap.get(section.id);
          const secQuestions = questions.filter((q) => {
            if (q.sectionId !== section.id) return false;
            if (filterMode === 'unanswered') return !answers[q.id];
            if (filterMode === 'flagged') return flaggedSet.has(q.id);
            return true;
          });

          if (secQuestions.length === 0) return null;

          return (
            <div key={section.id}>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  {section.partLabel} · {section.shortTitle}
                </span>
                <span className="font-mono-num text-slate-500">
                  {sp?.answered ?? 0}/{section.questionCount}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {secQuestions.map((q) => {
                  const selected = answers[q.id];
                  const isFlagged = flaggedSet.has(q.id);

                  let cellClass =
                    'border-slate-200 bg-white text-slate-700 hover:border-slate-400';
                  if (selected) {
                    cellClass = 'border-[#0F4C81] bg-[#0F4C81] text-white hover:bg-[#0B3A63]';
                  }
                  if (isFlagged && !selected) {
                    cellClass = 'border-amber-400 bg-amber-50 text-amber-900';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        onJumpToQuestion(q.id);
                        setMobileOpen(false);
                      }}
                      aria-label={`Question ${q.id}, ${selected ? `answered ${selected}` : 'unanswered'}${isFlagged ? ', flagged' : ''}`}
                      className={`relative flex h-9 items-center justify-center rounded-md border font-mono-num text-xs font-semibold transition-colors cursor-pointer ${cellClass}`}
                    >
                      <span>{q.id}</span>
                      {isFlagged && (
                        <Flag
                          className={`absolute top-0.5 right-0.5 h-2.5 w-2.5 ${
                            selected ? 'text-amber-300' : 'text-amber-600'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {filterMode === 'unanswered' && answeredCount === totalCount && (
          <p className="py-4 text-center text-xs text-emerald-700 font-medium">
            All 60 questions answered. Ready to submit.
          </p>
        )}
        {filterMode === 'flagged' && flaggedIds.length === 0 && (
          <p className="py-4 text-center text-xs text-slate-500">
            No questions flagged for review.
          </p>
        )}
      </div>

      {/* Actions */}
      {!isSubmitted && (
        <div className="shrink-0 space-y-2 border-t border-slate-200 pt-3">
          {answeredCount < totalCount && (
            <button
              type="button"
              onClick={() => {
                onJumpToFirstUnanswered();
                setMobileOpen(false);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Jump to next unanswered
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestSubmit();
            }}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#0F4C81] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Examination</span>
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block lg:w-[320px] xl:w-[340px] shrink-0">
        <div className="sticky top-20 flex max-h-[calc(100vh-6rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-5">
          {sheetBody}
        </div>
      </aside>

      {/* Mobile Compact Bottom Sheet Bar (<= 15% mobile height) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white px-4 py-2.5 lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 cursor-pointer"
          >
            <ChevronUp
              className={`h-4 w-4 transition-transform ${mobileOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
            <span>Sheet</span>
            <span className="font-mono-num text-[#0F4C81]">
              {answeredCount}/{totalCount}
            </span>
          </button>

          {!isSubmitted && (
            <button
              type="button"
              onClick={onRequestSubmit}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F4C81] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Submit Exam</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Expanded Sheet Modal */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex items-end bg-slate-900/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="w-full rounded-t-2xl border-t border-slate-200 bg-white p-5 max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {sheetBody}
          </div>
        </div>
      )}
    </>
  );
};
