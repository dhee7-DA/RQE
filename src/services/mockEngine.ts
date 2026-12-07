import { ENGLISH_FULL_CHAPTERS } from '../data/englishChaptersFull';
import { QUANT_FULL_CHAPTERS } from '../data/quantChaptersFull';
import { REASONING_FULL_CHAPTERS } from '../data/reasoningChaptersFull';
import { getExamProfile } from '../data/examProfiles';
import type { ChapterMeta, ChapterPack, CurriculumMCQ } from '../types/curriculum';
import type { ExamTrackId, PillarId } from '../types/rqe';

export type MockScale = 'mini' | 'half' | 'full';
export type DifficultyFilter = 'Mixed' | CurriculumMCQ['difficulty'];

export interface MockSectionBlueprint {
  pillar: PillarId;
  label: string;
  questionCount: number;
  durationSeconds: number;
}

export interface MockQuestion extends CurriculumMCQ {
  pillar: PillarId;
  chapterId: string;
  chapterTitle: string;
  sectionIndex: number;
}

const SECTION_LABELS: Record<ExamTrackId, Record<PillarId, string>> = {
  all: { reasoning: 'Reasoning', quant: 'Quantitative', english: 'English' },
  cat: { english: 'VARC', reasoning: 'DILR', quant: 'QA' },
  clat: { english: 'English & Comprehension', reasoning: 'Logical Reasoning', quant: 'Quantitative Tech' },
  cuet: { english: 'Language', reasoning: 'General Reasoning', quant: 'Numerical Ability' },
  ibps: { english: 'English Language', quant: 'Quantitative Aptitude', reasoning: 'Reasoning Ability' },
  ssc: { reasoning: 'General Intelligence', quant: 'Quantitative Aptitude', english: 'English Comprehension' },
  csat: { english: 'Comprehension', reasoning: 'Logical & Analytical', quant: 'Basic Numeracy' },
  judiciary: { english: 'Language & Precis', reasoning: 'Legal-Logical', quant: 'Aptitude' },
};

const FULL_WEIGHTS: Record<ExamTrackId, Record<PillarId, { qs: number; mins: number }>> = {
  all: { reasoning: { qs: 30, mins: 20 }, quant: { qs: 30, mins: 20 }, english: { qs: 30, mins: 20 } },
  cat: { english: { qs: 24, mins: 40 }, reasoning: { qs: 20, mins: 40 }, quant: { qs: 22, mins: 40 } },
  clat: { english: { qs: 48, mins: 48 }, reasoning: { qs: 48, mins: 48 }, quant: { qs: 24, mins: 24 } },
  cuet: { english: { qs: 20, mins: 24 }, reasoning: { qs: 15, mins: 18 }, quant: { qs: 15, mins: 18 } },
  ibps: { english: { qs: 30, mins: 20 }, quant: { qs: 35, mins: 20 }, reasoning: { qs: 35, mins: 20 } },
  ssc: { reasoning: { qs: 34, mins: 20 }, quant: { qs: 33, mins: 20 }, english: { qs: 33, mins: 20 } },
  csat: { english: { qs: 27, mins: 40 }, reasoning: { qs: 27, mins: 40 }, quant: { qs: 26, mins: 40 } },
  judiciary: { english: { qs: 35, mins: 30 }, reasoning: { qs: 35, mins: 30 }, quant: { qs: 30, mins: 30 } },
};

export function defaultSectionLocked(examId: ExamTrackId): boolean {
  return examId === 'cat' || examId === 'ibps';
}

export function buildSectionBlueprints(examId: ExamTrackId, scale: MockScale): MockSectionBlueprint[] {
  const profile = getExamProfile(examId);
  const labels = SECTION_LABELS[examId] || SECTION_LABELS.all;
  const fullWeights = FULL_WEIGHTS[examId] || FULL_WEIGHTS.all;

  if (scale === 'mini') {
    return profile.sections.map((pillar) => ({
      pillar,
      label: labels[pillar],
      questionCount: 5,
      durationSeconds: 5 * 60,
    }));
  }

  if (scale === 'half') {
    return profile.sections.map((pillar) => ({
      pillar,
      label: labels[pillar],
      questionCount: 10,
      durationSeconds: 10 * 60,
    }));
  }

  return profile.sections.map((pillar) => ({
    pillar,
    label: labels[pillar],
    questionCount: fullWeights[pillar].qs,
    durationSeconds: fullWeights[pillar].mins * 60,
  }));
}

function getChaptersForPillar(pillar: PillarId): ChapterMeta[] {
  if (pillar === 'reasoning') return REASONING_FULL_CHAPTERS;
  if (pillar === 'quant') return QUANT_FULL_CHAPTERS;
  return ENGLISH_FULL_CHAPTERS;
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function pickRoundRobinFromChapters(
  chapters: ChapterMeta[],
  count: number,
  sectionIndex: number,
  difficulty: DifficultyFilter
): Promise<MockQuestion[]> {
  const shuffled = shuffleInPlace([...chapters]);
  const packs = await Promise.all(
    shuffled.map(async (ch) => {
      try {
        const res = await fetch(ch.packUrl);
        if (!res.ok) return { ch, mcqs: [] as CurriculumMCQ[] };
        const data = (await res.json()) as ChapterPack;
        return { ch, mcqs: data.mcqs || [] };
      } catch {
        return { ch, mcqs: [] as CurriculumMCQ[] };
      }
    })
  );

  // Round-robin across shuffled chapters so every mock spans as many chapters as possible
  const buckets = packs
    .map(({ ch, mcqs }) => {
      const filtered =
        difficulty === 'Mixed' ? mcqs : mcqs.filter((m) => m.difficulty === difficulty);
      const pool = shuffleInPlace([...(filtered.length > 0 ? filtered : mcqs)]);
      return { ch, pool, cursor: 0 };
    })
    .filter((b) => b.pool.length > 0);

  const picked: MockQuestion[] = [];
  let guard = 0;
  while (picked.length < count && buckets.length > 0 && guard < count * 5) {
    for (const bucket of buckets) {
      if (picked.length >= count) break;
      if (bucket.cursor < bucket.pool.length) {
        const m = bucket.pool[bucket.cursor++];
        picked.push({
          ...m,
          pillar: bucket.ch.pillar,
          chapterId: bucket.ch.id,
          chapterTitle: bucket.ch.title,
          sectionIndex,
        });
      }
    }
    guard++;
  }

  return picked;
}

async function samplePillarQuestions(
  pillar: PillarId,
  count: number,
  sectionIndex: number,
  difficulty: DifficultyFilter
): Promise<MockQuestion[]> {
  return pickRoundRobinFromChapters(getChaptersForPillar(pillar), count, sectionIndex, difficulty);
}

export async function generateMockQuestions(
  blueprints: MockSectionBlueprint[],
  difficulty: DifficultyFilter
): Promise<MockQuestion[]> {
  const perSection = await Promise.all(
    blueprints.map((bp, idx) => samplePillarQuestions(bp.pillar, bp.questionCount, idx, difficulty))
  );
  return perSection.flat();
}

export function getAllChaptersByPillar(): Record<PillarId, ChapterMeta[]> {
  return {
    reasoning: REASONING_FULL_CHAPTERS,
    quant: QUANT_FULL_CHAPTERS,
    english: ENGLISH_FULL_CHAPTERS,
  };
}

export async function generateCustomChapterMock(
  selectedChapterIds: string[],
  totalQuestions: number,
  difficulty: DifficultyFilter
): Promise<{ blueprints: MockSectionBlueprint[]; questions: MockQuestion[] }> {
  const all = [...REASONING_FULL_CHAPTERS, ...QUANT_FULL_CHAPTERS, ...ENGLISH_FULL_CHAPTERS];
  const selected = all.filter((c) => selectedChapterIds.includes(c.id));
  const target = selected.length > 0 ? selected : [REASONING_FULL_CHAPTERS[0], QUANT_FULL_CHAPTERS[0], ENGLISH_FULL_CHAPTERS[0]];

  // Group into ordered pillar sections so the Scorecard & Radar still break down by R/Q/E cleanly
  const pillars: PillarId[] = ['reasoning', 'quant', 'english'].filter((p) =>
    target.some((c) => c.pillar === p)
  ) as PillarId[];

  const baseCount = Math.floor(totalQuestions / pillars.length);
  const rem = totalQuestions % pillars.length;

  const blueprints: MockSectionBlueprint[] = pillars.map((pillar, idx) => {
    const qCount = baseCount + (idx < rem ? 1 : 0);
    return {
      pillar,
      label: pillar === 'reasoning' ? 'Custom Reasoning' : pillar === 'quant' ? 'Custom Quant' : 'Custom English',
      questionCount: qCount,
      durationSeconds: qCount * 60,
    };
  });

  const perSection = await Promise.all(
    blueprints.map((bp, idx) =>
      pickRoundRobinFromChapters(
        target.filter((c) => c.pillar === bp.pillar),
        bp.questionCount,
        idx,
        difficulty
      )
    )
  );

  return { blueprints, questions: perSection.flat() };
}
