import type { ExamTrackId } from './rqe';

export interface WorkedExample {
  id: string;
  examTag: string;
  statements: string[];
  conclusions: string[];
  options?: string[];
  correctAnswer: string;
  stepByStep: string[];
}

export interface ReasoningQuestionType {
  id: string;
  number: number;
  title: string;
  examFrequency: string;
  summary: string;
  theory: {
    coreConcept: string;
    rules: string[];
    commonTraps: string[];
  };
  workedExamples: WorkedExample[];
  tipsAndTricks: string[];
  memoryHooks: string[];
  mcqCount: number;
}

export interface ReasoningChapterMeta {
  id: string;
  number: number;
  title: string;
  category: 'Verbal & Analytical' | 'Puzzles & Arrangements' | 'Critical Reasoning' | 'Non-Verbal';
  exams: ExamTrackId[];
  weightage: 'High' | 'Medium' | 'Core';
  questionTypesList: string[];
  isPopulated: boolean;
  packUrl?: string;
}

export interface ReasoningMCQ {
  id: string;
  typeId: string;
  examTag: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  statements: string[];
  conclusions: string[];
  questionPrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ReasoningChapterPack {
  chapterId: string;
  mcqs: ReasoningMCQ[];
}
