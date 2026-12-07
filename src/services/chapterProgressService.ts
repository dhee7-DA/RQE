export interface StoredAnswerRecord {
  optionIdx: number;
  correct: boolean;
  chapterId: string;
}

const ANSWERS_KEY = 'rqe_chapter_answers_v1';

export function loadStoredChapterAnswers(): Record<string, StoredAnswerRecord> {
  try {
    const raw = localStorage.getItem(ANSWERS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, StoredAnswerRecord>) : {};
  } catch {
    return {};
  }
}

export function getAnswerMap(): Record<string, number> {
  const stored = loadStoredChapterAnswers();
  const out: Record<string, number> = {};
  for (const [id, rec] of Object.entries(stored)) {
    out[id] = rec.optionIdx;
  }
  return out;
}

export function recordChapterAnswer(mcqId: string, chapterId: string, optionIdx: number, correct: boolean): void {
  const stored = loadStoredChapterAnswers();
  stored[mcqId] = { optionIdx, correct, chapterId };
  try {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(stored));
  } catch {
    // ignore storage quota
  }
}

export function removeChapterAnswers(mcqIds: string[]): void {
  const stored = loadStoredChapterAnswers();
  for (const id of mcqIds) {
    delete stored[id];
  }
  try {
    localStorage.setItem(ANSWERS_KEY, JSON.stringify(stored));
  } catch {
    // ignore
  }
}

export function getChapterStatsMap(): Record<string, { solved: number; correct: number }> {
  const stored = loadStoredChapterAnswers();
  const map: Record<string, { solved: number; correct: number }> = {};
  for (const rec of Object.values(stored)) {
    if (!map[rec.chapterId]) map[rec.chapterId] = { solved: 0, correct: 0 };
    map[rec.chapterId].solved += 1;
    if (rec.correct) map[rec.chapterId].correct += 1;
  }
  return map;
}
