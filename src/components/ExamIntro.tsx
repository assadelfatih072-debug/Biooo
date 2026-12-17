import React from 'react';
import { Clock, Play, RotateCcw, ArrowRight } from 'lucide-react';
import { ExamSection } from '../types/exam';
import { formatCountdown } from '../utils/examLogic';

interface ExamIntroProps {
  sections: ExamSection[];
  hasSavedAttempt: boolean;
  savedAnsweredCount: number;
  savedRemainingSeconds: number;
  onStartFresh: () => void;
  onResume: () => void;
}

export const ExamIntro: React.FC<ExamIntroProps> = ({
  sections,
  hasSavedAttempt,
  savedAnsweredCount,
  savedRemainingSeconds,
  onStartFresh,
  onResume,
}) => {
  return (
    <main className="mx-auto max-w-[1040px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#0F4C81]">
              BIOCHEMISTRY · MOCK EXAM 1
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Final Mock Examination
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Comprehensive revision across all 4 core biochemistry domains. All 60 questions appear
              together on a single interactive answer sheet, and correct answers with detailed
              explanations are revealed only after submission.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm font-medium text-slate-700">
              <span className="font-mono-num">60 MCQs</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono-num">60 Minutes</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="font-mono-num">60 Marks</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>4 Sections</span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="hidden sm:flex shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <svg
              width="108"
              height="92"
              viewBox="0 0 124 108"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-[#0F4C81]"
            >
              <polygon
                points="42,18 64,31 64,56 42,69 20,56 20,31"
                stroke="currentColor"
                strokeWidth="2"
                fill="white"
              />
              <polygon
                points="86,43 108,56 108,81 86,94 64,81 64,56"
                stroke="currentColor"
                strokeWidth="2"
                fill="#EFF6FF"
              />
              <line x1="42" y1="26" x2="57" y2="35" stroke="currentColor" strokeWidth="1.75" />
              <line x1="57" y1="52" x2="42" y2="61" stroke="currentColor" strokeWidth="1.75" />
              <line x1="27" y1="35" x2="27" y2="52" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="42" cy="18" r="3.5" fill="currentColor" />
              <circle cx="64" cy="56" r="3.5" fill="currentColor" />
              <circle cx="108" cy="56" r="3.5" fill="currentColor" />
              <circle cx="86" cy="94" r="3.5" fill="currentColor" />
            </svg>
          </div>
        </div>

        <div id="blueprint" className="mt-6 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-semibold text-slate-900">
              Examination Blueprint
            </h2>
            <span className="text-sm text-slate-500">1 mark per question · No negative marking</span>
          </div>

          <div id="sections-overview" className="mt-3 overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold text-slate-600 border-b border-slate-200">
                <tr>
                  <th className="px-4 py-2.5">Part</th>
                  <th className="px-4 py-2.5">Section</th>
                  <th className="px-4 py-2.5 text-right">Question Range</th>
                  <th className="px-4 py-2.5 text-right">Questions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {sections.map((sec) => (
                  <tr key={sec.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-2.5 font-medium text-slate-500 whitespace-nowrap">
                      {sec.partLabel}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-900">{sec.title}</td>
                    <td className="px-4 py-2.5 text-right font-mono-num text-slate-600 whitespace-nowrap">
                      Q{sec.startQuestion}–Q{sec.endQuestion}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono-num font-semibold text-slate-900 whitespace-nowrap">
                      {sec.questionCount}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-50 border-t border-slate-200 font-semibold text-slate-900">
                <tr>
                  <td colSpan={2} className="px-4 py-2.5">
                    Total Comprehensive Revision
                  </td>
                  <td className="px-4 py-2.5 text-right font-mono-num text-slate-600">Q1–Q60</td>
                  <td className="px-4 py-2.5 text-right font-mono-num">60</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div id="instructions" className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4" dir="rtl">
            <h3 className="text-sm font-semibold text-slate-900">تعليمات الامتحان</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              الأسئلة باللغة الإنجليزية، بمستوى جامعي متدرج من المتوسط إلى الصعب. جميع الأسئلة تظهر
              معاً، ولا تظهر الإجابات الصحيحة إلا بعد التسليم.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <Clock className="h-4 w-4 text-[#0F4C81]" aria-hidden="true" />
              <span>60-Minute Countdown & Progress Tracking</span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              A live 60:00 countdown timer starts when you begin. You can pause and resume the
              timer at any time, monitor completed questions per section, and your exam will
              automatically submit if the timer reaches 00:00.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
          <div className="text-sm text-slate-600">
            <span className="font-semibold text-slate-900">Ready to start</span>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <span>Answer sheet tracks all 60 items (0/60)</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {hasSavedAttempt ? (
              <>
                <button
                  type="button"
                  onClick={onStartFresh}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Start Fresh</span>
                </button>
                <button
                  type="button"
                  onClick={onResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C81] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Resume Attempt ({savedAnsweredCount}/60 · {formatCountdown(savedRemainingSeconds)})
                  </span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onStartFresh}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C81] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0B3A63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C81] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Start Examination</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>

      <footer id="disclaimer" className="mt-6 px-2 text-center">
        <p dir="rtl" className="text-xs leading-relaxed text-slate-500">
          هذا امتحان تجريبي تقريبي من إعدادنا، وليس امتحاناً رسمياً أو ضماناً لتغطية جميع تفاصيل
          محاضراتك. لم تُرفق ملفات المنهج بعد.
        </p>
      </footer>
    </main>
  );
};
