import React from 'react';
import { Clock, Pause, Play } from 'lucide-react';
import { SectionProgress } from '../types/exam';
import { formatCountdown } from '../utils/examLogic';

interface SectionProgressStripProps {
  sectionProgress: SectionProgress[];
  totalAnswered: number;
  totalQuestions: number;
  remainingSeconds: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  onJumpToSection: (sectionId: SectionProgress['section']['id']) => void;
}

export const SectionProgressStrip: React.FC<SectionProgressStripProps> = ({
  sectionProgress,
  totalAnswered,
  totalQuestions,
  remainingSeconds,
  isTimerRunning,
  onToggleTimer,
  onJumpToSection,
}) => {
  const isLowTime = remainingSeconds > 0 && remainingSeconds <= 300; // <= 5 min
  const timerStateLabel =
    remainingSeconds === 0 ? 'Expired' : isTimerRunning ? 'Running' : 'Paused';

  return (
    <section
      aria-label="Exam progress and countdown timer"
      className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Timer Block */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg border ${
                isLowTime
                  ? 'border-amber-300 bg-amber-50 text-amber-700'
                  : 'border-slate-200 bg-slate-50 text-[#0F4C81]'
              }`}
            >
              <Clock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>Time Remaining</span>
                <span aria-hidden="true">·</span>
                <span
                  data-testid="timer-status"
                  className={
                    isLowTime
                      ? 'font-semibold text-amber-700'
                      : isTimerRunning
                        ? 'font-medium text-emerald-700'
                        : 'font-medium text-slate-600'
                  }
                >
                  {isLowTime && isTimerRunning ? 'Low time' : timerStateLabel}
                </span>
              </div>
              <div
                data-testid="countdown-display"
                className={`font-mono-num text-2xl font-semibold tracking-tight ${
                  isLowTime ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {formatCountdown(remainingSeconds)}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTimer}
            aria-label={isTimerRunning ? 'Pause countdown timer' : 'Start countdown timer'}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isTimerRunning
                ? 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
                : 'border-[#0F4C81] bg-[#0F4C81] text-white hover:bg-[#0B3A63]'
            }`}
          >
            {isTimerRunning ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </>
            )}
          </button>
        </div>

        {/* Visual Per-Section Progress Tracker */}
        <div className="flex-1">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
            <span className="font-semibold text-slate-700">Section Completion Progress</span>
            <span className="font-mono-num font-semibold text-slate-900" data-testid="strip-total-progress">
              {totalAnswered}/{totalQuestions} completed
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {sectionProgress.map((item) => {
              const isDone = item.answered === item.total;
              return (
                <button
                  key={item.section.id}
                  type="button"
                  onClick={() => onJumpToSection(item.section.id)}
                  aria-label={`${item.section.partLabel} ${item.section.shortTitle}: ${item.answered} of ${item.total} completed`}
                  className="group rounded-lg border border-slate-200 bg-slate-50/70 p-2.5 text-left hover:border-[#0F4C81]/50 hover:bg-white transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-1 text-xs">
                    <span className="font-semibold text-slate-800 truncate">
                      {item.section.partLabel} · {item.section.shortTitle}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs">
                    <span
                      data-testid={`section-progress-${item.section.id}`}
                      className={`font-mono-num font-semibold ${
                        isDone ? 'text-emerald-700' : 'text-slate-600'
                      }`}
                    >
                      {item.answered}/{item.total}
                    </span>
                    <span className="font-mono-num text-[11px] text-slate-400">
                      {item.percentage}%
                    </span>
                  </div>
                  <div
                    className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
                    role="progressbar"
                    aria-valuenow={item.answered}
                    aria-valuemin={0}
                    aria-valuemax={item.total}
                  >
                    <div
                      className={`h-full transition-transform duration-200 origin-left ${
                        isDone ? 'bg-emerald-600' : 'bg-[#0F4C81]'
                      }`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
