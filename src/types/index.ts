export type QuestionType =
  | "single-choice"
  | "multi-select"
  | "yes-no"
  | "text"
  | "rating"
  | "frequency";

export interface Option {
  value: string;
  label: string;
}

export interface Question {
  id: string; // e.g., 'q1'
  categoryId: string;
  categoryLabel: string;
  type: QuestionType;
  question: string;
  description?: string;
  options?: Option[];
  allowSkip?: boolean;
}

export interface SurveyConfig {
  version: string;
  title: string;
  questions: Question[];
}

export type AnswerValue = string | string[] | number | null;

export interface ValidationErrors {
  [questionId: string]: string;
}
