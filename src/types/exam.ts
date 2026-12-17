export type OptionKey = 'A' | 'B' | 'C' | 'D';

export type SectionId = 'cho' | 'lipid' | 'protein' | 'vitamins';

export type ExamStatus = 'intro' | 'in_progress' | 'submitted';

export type ReviewFilter = 'all' | 'incorrect' | 'unanswered' | 'correct';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface Question {
  id: number;
  sectionId: SectionId;
  prompt: string;
  options: QuestionOption[];
  correctOption: OptionKey;
  explanation: string;
}

export interface ExamSection {
  id: SectionId;
  partLabel: string;
  title: string;
  shortTitle: string;
  questionCount: number;
  startQuestion: number;
  endQuestion: number;
}

export type AnswersMap = Record<number, OptionKey>;

export interface ExamState {
  status: ExamStatus;
  answers: AnswersMap;
  flaggedIds: number[];
  remainingSeconds: number;
  isTimerRunning: boolean;
  autoSubmittedByTimer: boolean;
  startedAt: number | null;
  submittedAt: number | null;
}

export interface SectionProgress {
  section: ExamSection;
  answered: number;
  total: number;
  percentage: number;
}

export interface QuestionEvaluation {
  questionId: number;
  selectedOption: OptionKey | null;
  correctOption: OptionKey;
  isCorrect: boolean;
  isUnanswered: boolean;
}

export interface SectionScore {
  section: ExamSection;
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
  percentage: number;
}

export interface ExamResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  sectionScores: SectionScore[];
  evaluations: Record<number, QuestionEvaluation>;
}
