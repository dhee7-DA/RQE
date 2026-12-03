import type { ExamTrackId, PillarId } from './rqe';

export interface WorkedExample {
  id: string;
  examTag: string;
  prompt: string[];
  subPrompt?: string[];
  options?: string[];
  correctAnswer: string;
  stepByStep: string[];
  svgKind?: string;
}

export interface QuestionTypeGuide {
  id: string;
  number: number;
  title: string;
  examFrequency: string;
  summary: string;
  svgKind: string;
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

export interface ChapterMeta {
  id: string;
  pillar: PillarId;
  number: number;
  title: string;
  category: string;
  exams: ExamTrackId[];
  weightage: 'High' | 'Medium' | 'Core';
  questionTypesList: string[];
  packUrl: string;
  types: QuestionTypeGuide[];
}

export interface CurriculumMCQ {
  id: string;
  typeId: string;
  examTag: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  prompt: string[];
  subPrompt?: string[];
  questionPrompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  svgKind?: string;
}

export interface ChapterPack {
  chapterId: string;
  mcqs: CurriculumMCQ[];
}
