export type ThemeMode =
  | 'pond'
  | 'monochrome'
  | 'ink'
  | 'pink'
  | 'carbon'
  | 'amber'
  | 'violet'
  | 'cobalt'
  | 'slate'
  | 'paper'
  | 'chalk'
  | 'sage'
  | 'rose';

export type FontMode =
  | 'geist'
  | 'geist-mono'
  | 'jetbrains'
  | 'bitcount-single'
  | 'patrick-hand'
  | 'alata';

export type ExamTrackId =
  | 'all'
  | 'cat'
  | 'clat'
  | 'cuet'
  | 'ibps'
  | 'ssc'
  | 'csat'
  | 'judiciary';

export type PillarId = 'reasoning' | 'quant' | 'english';

export interface ExamProfile {
  id: ExamTrackId;
  name: string;
  shortName: string;
  positiveMark: number;
  negativeMark: number;
  durationMinutes: number;
  totalQuestions: number;
  sections: PillarId[];
  description: string;
}

export type ActiveViewTab =
  | 'overview'
  | 'reasoning'
  | 'quant'
  | 'english'
  | 'spoken-english'
  | 'grammar-lab'
  | 'passages-sets'
  | 'mock-engine'
  | 'speed-arcade'
  | 'flashcards'
  | 'mistake-vault'
  | 'cheatsheets';

export interface StudyTelemetryBar {
  label: string;
  minutes: number;
  isToday?: boolean;
  isFuture?: boolean;
}

export interface StreakDot {
  date: string;
  level: 0 | 1 | 2 | 3;
  isToday?: boolean;
  isFuture?: boolean;
}

export interface StudyActivitySnapshot {
  monthLabel: string;
  streakDays: number;
  avgDailyMinutes: number;
  totalSolved: number;
  totalCorrect: number;
  xp: number;
  dayBars: StudyTelemetryBar[];
  weekBars: StudyTelemetryBar[];
  monthBars: StudyTelemetryBar[];
  streakDots: StreakDot[];
}
