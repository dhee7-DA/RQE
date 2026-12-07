import type { ChapterPack, CurriculumMCQ } from '../types/curriculum';
import type { PillarId } from '../types/rqe';

export interface DailyChallengeItem extends CurriculumMCQ {
  pillar: PillarId;
  chapterTitle: string;
}

export interface DailyCompletionRecord {
  dateKey: string;
  score: number;
  total: number;
}

const DAILY_KEY = 'rqe_daily_challenge_v1';

export function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDailyCompletion(): DailyCompletionRecord | null {
  try {
    const raw = localStorage.getItem(DAILY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailyCompletionRecord;
    return parsed.dateKey === getTodayKey() ? parsed : null;
  } catch {
    return null;
  }
}

export function saveDailyCompletion(score: number, total: number): DailyCompletionRecord {
  const record: DailyCompletionRecord = { dateKey: getTodayKey(), score, total };
  try {
    localStorage.setItem(DAILY_KEY, JSON.stringify(record));
  } catch {
    // ignore
  }
  return record;
}

function hashDate(dateKey: string): number {
  let h = 0;
  for (let i = 0; i < dateKey.length; i++) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return h;
}

const DAILY_SOURCES: { pillar: PillarId; chapterTitle: string; url: string; count: number }[] = [
  { pillar: 'reasoning', chapterTitle: 'Syllogisms', url: '/data/reasoning/syllogisms.json', count: 2 },
  { pillar: 'reasoning', chapterTitle: 'Coding-Decoding', url: '/data/reasoning/coding-decoding.json', count: 2 },
  { pillar: 'quant', chapterTitle: 'Percentages', url: '/data/quant/percentages.json', count: 2 },
  { pillar: 'quant', chapterTitle: 'Time & Work', url: '/data/quant/time-work.json', count: 1 },
  { pillar: 'english', chapterTitle: 'Error Spotting', url: '/data/english/error-spotting.json', count: 2 },
  { pillar: 'english', chapterTitle: 'Vocabulary', url: '/data/english/vocabulary.json', count: 1 },
];

export async function loadTodayDailyChallenge(): Promise<DailyChallengeItem[]> {
  const seed = hashDate(getTodayKey());
  const loaded = await Promise.all(
    DAILY_SOURCES.map(async (src, sIdx) => {
      const res = await fetch(src.url);
      const pack = (await res.json()) as ChapterPack;
      const len = pack.mcqs.length;
      const picks: DailyChallengeItem[] = [];
      for (let k = 0; k < src.count; k++) {
        const idx = (seed + sIdx * 37 + k * 71) % len;
        picks.push({
          ...pack.mcqs[idx],
          pillar: src.pillar,
          chapterTitle: src.chapterTitle,
        });
      }
      return picks;
    })
  );
  return loaded.flat();
}
