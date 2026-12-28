import { Category } from './category';

/** A single answer option of a question, e.g. "A. Friday, 19.09.2025". */
export interface AnswerOption {
  id: string;
  text: string;
  votes: number;
}

/** A question inside a survey with its answer options. */
export interface Question {
  id: string;
  text: string;
  allowMultipleAnswers: boolean;
  answers: AnswerOption[];
}

/** A complete survey as it is shown in the list and in the detail view. */
export interface Survey {
  id: string;
  title: string;
  description: string | null;
  category: Category;
  endDate: Date | null;
  createdAt: Date;
  questions: Question[];
}
