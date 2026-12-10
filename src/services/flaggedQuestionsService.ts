import type { PillarId } from '../types/rqe';

export interface FlaggedMcqItem {
  id: string;
  pillar: PillarId;
  chapterTitle: string;
  examTag: string;
  prompt: string[];
  questionPrompt: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  flaggedAt: string;
}

const FLAGGED_KEY = 'rqe_flagged_mcqs_v1';
const FLAGGED_META_KEY = 'rqe_flagged_mcqs_meta_v1';

export function getFlaggedIds(): string[] {
  try {
    const raw = localStorage.getItem(FLAGGED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function getFlaggedItems(): FlaggedMcqItem[] {
  try {
    const raw = localStorage.getItem(FLAGGED_META_KEY);
    const metaList = raw ? (JSON.parse(raw) as FlaggedMcqItem[]) : [];
    const ids = new Set(getFlaggedIds());
    return metaList.filter((item) => ids.has(item.id));
  } catch {
    return [];
  }
}

export function toggleFlaggedId(
  mcqId: string,
  itemMeta?: Omit<FlaggedMcqItem, 'flaggedAt'>
): string[] {
  const prev = getFlaggedIds();
  const removing = prev.includes(mcqId);
  const next = removing ? prev.filter((id) => id !== mcqId) : [...prev, mcqId];
  try {
    localStorage.setItem(FLAGGED_KEY, JSON.stringify(next));
    const rawMeta = localStorage.getItem(FLAGGED_META_KEY);
    const prevMeta = rawMeta ? (JSON.parse(rawMeta) as FlaggedMcqItem[]) : [];
    const filteredMeta = prevMeta.filter((m) => m.id !== mcqId);
    const nextMeta =
      !removing && itemMeta
        ? [{ ...itemMeta, flaggedAt: new Date().toISOString() }, ...filteredMeta]
        : filteredMeta;
    localStorage.setItem(FLAGGED_META_KEY, JSON.stringify(nextMeta));
  } catch {
    // ignore
  }
  return next;
}

export function clearAllFlagged(): void {
  try {
    localStorage.removeItem(FLAGGED_KEY);
    localStorage.removeItem(FLAGGED_META_KEY);
  } catch {
    // ignore
  }
}
