import React from 'react';
import { ExamSection, ExamStatus } from '../types/exam';

interface ExamHeaderProps {
  status: ExamStatus;
  sections: ExamSection[];
  onNavigateSection: (sectionId: ExamSection['id']) => void;
  onPrimaryAction: () => void;
}

export const ExamHeader: React.FC<ExamHeaderProps> = ({
  status,
  sections,
  onNavigateSection,
  onPrimaryAction,
}) => {
  const primaryLabel =
    status === 'intro'
      ? 'Start Exam'
      : status === 'in_progress'
        ? 'Submit Exam'
        : 'Retake Exam';

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          Biochemistry Mock Exam 1
        </span>

        <nav
          aria-label="Exam sections"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {status === 'intro' ? (
            <>
              <a
                href="#blueprint"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Blueprint
              </a>
              <a
                href="#instructions"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Instructions
              </a>
              <a
                href="#sections-overview"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                4 Sections
              </a>
              <a
                href="#disclaimer"
                className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
              >
                Notes
              </a>
            </>
          ) : (
            sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => onNavigateSection(section.id)}
                className="text-slate-600 hover:text-[#0F4C81] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {section.partLabel}: {section.shortTitle}
              </button>
            ))
          )}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="rounded-lg bg-[#0F4C81] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B3A63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {primaryLabel}
          </button>
        </div>
      </div>
    </header>
  );
};
