import type { ExamProfile } from '../types/rqe';

export const EXAM_PROFILES: ExamProfile[] = [
  {
    id: 'all',
    name: 'All India Prelims (Combined)',
    shortName: 'All Exams',
    positiveMark: 1,
    negativeMark: 0.25,
    durationMinutes: 60,
    totalQuestions: 100,
    sections: ['reasoning', 'quant', 'english'],
    description: 'Unified RQE bank across CAT, CLAT, CUET, IBPS, SSC, CSAT & Judiciary.'
  },
  {
    id: 'cat',
    name: 'CAT (IIMs / MBA)',
    shortName: 'CAT',
    positiveMark: 3,
    negativeMark: 1,
    durationMinutes: 120,
    totalQuestions: 66,
    sections: ['english', 'reasoning', 'quant'],
    description: 'High-difficulty VARC, DILR sets, and Quant (+3 / -1).'
  },
  {
    id: 'clat',
    name: 'CLAT (UG / Law)',
    shortName: 'CLAT',
    positiveMark: 1,
    negativeMark: 0.25,
    durationMinutes: 120,
    totalQuestions: 120,
    sections: ['english', 'reasoning', 'quant'],
    description: 'Passage-based English, Logical/Critical Reasoning & Quantitative Techniques (+1 / -0.25).'
  },
  {
    id: 'cuet',
    name: 'CUET (UG / PG)',
    shortName: 'CUET',
    positiveMark: 5,
    negativeMark: 1,
    durationMinutes: 60,
    totalQuestions: 50,
    sections: ['english', 'reasoning', 'quant'],
    description: 'General Test (Quant + Reasoning) & Language Comprehension (+5 / -1).'
  },
  {
    id: 'ibps',
    name: 'IBPS / SBI PO & Clerk',
    shortName: 'IBPS / SBI',
    positiveMark: 1,
    negativeMark: 0.25,
    durationMinutes: 60,
    totalQuestions: 100,
    sections: ['english', 'quant', 'reasoning'],
    description: 'Speed-focused Prelims: Puzzles, DI, Simplification & Cloze (+1 / -0.25).'
  },
  {
    id: 'ssc',
    name: 'SSC CGL / CHSL',
    shortName: 'SSC',
    positiveMark: 2,
    negativeMark: 0.5,
    durationMinutes: 60,
    totalQuestions: 100,
    sections: ['reasoning', 'quant', 'english'],
    description: 'Tier-I & II Quant, General Intelligence & English Comprehension (+2 / -0.5).'
  },
  {
    id: 'csat',
    name: 'UPSC CSE Prelims (CSAT)',
    shortName: 'UPSC CSAT',
    positiveMark: 2.5,
    negativeMark: 0.83,
    durationMinutes: 120,
    totalQuestions: 80,
    sections: ['english', 'reasoning', 'quant'],
    description: 'Qualifying Paper II: Inference RCs, Number System & Analytical Reasoning (+2.5 / -0.83).'
  },
  {
    id: 'judiciary',
    name: 'Judiciary & State PSCs',
    shortName: 'Judiciary / PSC',
    positiveMark: 1,
    negativeMark: 0.33,
    durationMinutes: 90,
    totalQuestions: 100,
    sections: ['english', 'reasoning', 'quant'],
    description: 'Language proficiency, legal-logical reasoning & CSAT aptitude (+1 / -0.33).'
  }
];

export function getExamProfile(id: string): ExamProfile {
  return EXAM_PROFILES.find((p) => p.id === id) || EXAM_PROFILES[0];
}
