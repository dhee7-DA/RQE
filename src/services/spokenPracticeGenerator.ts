import {
  CASE_STUDIES,
  FILL_BLANK_DRILLS,
  SPOKEN_MCQS,
  type CaseStudyItem,
  type FillBlankItem,
  type SpokenMcqItem,
} from '../data/spokenEnglishData';
import {
  EXTRA_CASE_STUDIES,
  EXTRA_FILL_BLANKS,
  EXTRA_SPOKEN_MCQS,
  SENTENCE_UPGRADES,
  type SentenceUpgradeItem,
} from '../data/spokenPracticeBank';
import {
  COLLOCATION_UPGRADES,
  IDIOM_MATRIX,
  VOCAB_MATRIX,
} from '../data/spokenLinguisticMatrix';

export const TOTAL_FILL_BLANKS = 2000;
export const TOTAL_SPOKEN_MCQS = 1600;
export const TOTAL_CASE_STUDIES = 420;
export const TOTAL_UPGRADES = 1000;

const BASE_FILL_BLANKS: FillBlankItem[] = [...FILL_BLANK_DRILLS, ...EXTRA_FILL_BLANKS];
const BASE_SPOKEN_MCQS: SpokenMcqItem[] = [...SPOKEN_MCQS, ...EXTRA_SPOKEN_MCQS];
const BASE_CASE_STUDIES: CaseStudyItem[] = [...CASE_STUDIES, ...EXTRA_CASE_STUDIES];
const BASE_UPGRADES: SentenceUpgradeItem[] = [...SENTENCE_UPGRADES];

const SPEAKERS = [
  'Alex', 'Priya', 'Rohan', 'Maya', 'Jordan', 'Kabir', 'Neha', 'Sam', 'Ananya', 'Vikram',
  'Isha', 'Dev', 'Tara', 'Arjun', 'Meera', 'Noah', 'Zara', 'Siddharth', 'Elena', 'Kiran',
];

const CONTEXT_SETTINGS = [
  'Morning Standup', 'Client Call', 'Interview Prep', 'Coffee Chat', 'Group Discussion',
  'Project Review', 'Mentor Check-In', 'Networking Mixer', 'Team Retro', 'Study Sync',
  'Travel Desk', 'Workshop Q&A', 'Deadline Check', 'Feedback Session', 'Phone Call',
];

function seededShuffle<T>(arr: readonly T[], seed: number): T[] {
  const out = [...arr];
  let s = (seed + 1) * 2654435761;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = out[i];
    out[i] = out[j];
    out[j] = tmp;
  }
  return out;
}

export function getFillBlankAt(rawIndex: number): FillBlankItem {
  const index = ((rawIndex % TOTAL_FILL_BLANKS) + TOTAL_FILL_BLANKS) % TOTAL_FILL_BLANKS;
  if (index < BASE_FILL_BLANKS.length) return BASE_FILL_BLANKS[index];

  const genIdx = index - BASE_FILL_BLANKS.length;
  const combinedCount = VOCAB_MATRIX.length + IDIOM_MATRIX.length; // 90 distinct targets
  const targetSlot = genIdx % combinedCount;
  const speaker = SPEAKERS[(genIdx * 3) % SPEAKERS.length];
  const setting = CONTEXT_SETTINGS[(genIdx * 7) % CONTEXT_SETTINGS.length];

  if (targetSlot < VOCAB_MATRIX.length) {
    const v = VOCAB_MATRIX[targetSlot];
    const opts = seededShuffle([v.word, ...v.distractors], genIdx);
    return {
      id: `fb-mat-${index + 1}`,
      context: `${setting} · Vocab: "${v.cue}"`,
      speakerA: `${speaker}: In this ${setting.toLowerCase()}, how should we handle that point?`,
      speakerBTemplate: v.template,
      options: opts as [string, string, string, string],
      correctIndex: opts.indexOf(v.word),
      explanation: `"${v.word}" means ${v.meaning} (natural upgrade for "${v.cue}").`,
    };
  }

  const idiom = IDIOM_MATRIX[targetSlot - VOCAB_MATRIX.length];
  const opts = seededShuffle([idiom.phrase, ...idiom.distractors], genIdx);
  return {
    id: `fb-mat-${index + 1}`,
    context: `${setting} · Idiom & Phrasal`,
    speakerA: `${speaker}: What’s the most natural phrasing during a ${setting.toLowerCase()}?`,
    speakerBTemplate: idiom.template,
    options: opts as [string, string, string, string],
    correctIndex: opts.indexOf(idiom.phrase),
    explanation: `"${idiom.phrase}" means ${idiom.meaning}.`,
  };
}

export function getSpokenMcqAt(rawIndex: number): SpokenMcqItem {
  const index = ((rawIndex % TOTAL_SPOKEN_MCQS) + TOTAL_SPOKEN_MCQS) % TOTAL_SPOKEN_MCQS;
  if (index < BASE_SPOKEN_MCQS.length) return BASE_SPOKEN_MCQS[index];

  const genIdx = index - BASE_SPOKEN_MCQS.length;
  const angle = genIdx % 3;
  const setting = CONTEXT_SETTINGS[(genIdx * 5) % CONTEXT_SETTINGS.length];

  if (angle === 0) {
    // Angle 1: Vocab Upgrade MCQ across 50 distinct words
    const v = VOCAB_MATRIX[genIdx % VOCAB_MATRIX.length];
    const alt1 = VOCAB_MATRIX[(genIdx + 7) % VOCAB_MATRIX.length];
    const alt2 = VOCAB_MATRIX[(genIdx + 17) % VOCAB_MATRIX.length];
    const alt3 = VOCAB_MATRIX[(genIdx + 29) % VOCAB_MATRIX.length];
    const answer = `${v.word} (${v.meaning})`;
    const opts = seededShuffle(
      [
        answer,
        `${alt1.word} (${alt1.meaning})`,
        `${alt2.word} (${alt2.meaning})`,
        `${alt3.word} (${alt3.meaning})`,
      ],
      genIdx
    );
    return {
      id: `sm-mat-${index + 1}`,
      tag: `Vocab Upgrade · ${setting}`,
      question: `In a ${setting.toLowerCase()}, which natural word best replaces "${v.cue}"?`,
      options: opts as [string, string, string, string],
      correctIndex: opts.indexOf(answer),
      explanation: `"${v.word}" means ${v.meaning} — a crisp conversational upgrade for "${v.cue}".`,
    };
  }

  if (angle === 1) {
    // Angle 2: Idiom / Phrasal Verb Meaning MCQ across 40 distinct idioms
    const idm = IDIOM_MATRIX[genIdx % IDIOM_MATRIX.length];
    const alt1 = IDIOM_MATRIX[(genIdx + 5) % IDIOM_MATRIX.length];
    const alt2 = IDIOM_MATRIX[(genIdx + 13) % IDIOM_MATRIX.length];
    const alt3 = IDIOM_MATRIX[(genIdx + 23) % IDIOM_MATRIX.length];
    const opts = seededShuffle([idm.meaning, alt1.meaning, alt2.meaning, alt3.meaning], genIdx);
    return {
      id: `sm-mat-${index + 1}`,
      tag: `Spoken Idiom · ${setting}`,
      question: `During a ${setting.toLowerCase()}, someone says "${idm.phrase}". What does it mean?`,
      options: opts as [string, string, string, string],
      correctIndex: opts.indexOf(idm.meaning),
      explanation: `"${idm.phrase}" means ${idm.meaning}.`,
    };
  }

  // Angle 3: Natural Phrasing / Collocation Check across 30 distinct rules
  const col = COLLOCATION_UPGRADES[genIdx % COLLOCATION_UPGRADES.length];
  const alt1 = COLLOCATION_UPGRADES[(genIdx + 3) % COLLOCATION_UPGRADES.length];
  const alt2 = COLLOCATION_UPGRADES[(genIdx + 11) % COLLOCATION_UPGRADES.length];
  const opts = seededShuffle(
    [
      col.natural,
      col.awkward,
      alt1.awkward,
      alt2.awkward,
    ],
    genIdx
  );
  return {
    id: `sm-mat-${index + 1}`,
    tag: `${col.tag} · ${setting}`,
    question: `Which sentence sounds completely natural in global spoken English?`,
    options: opts as [string, string, string, string],
    correctIndex: opts.indexOf(col.natural),
    explanation: col.why,
  };
}

export function getCaseStudyAt(rawIndex: number): CaseStudyItem {
  const index = ((rawIndex % TOTAL_CASE_STUDIES) + TOTAL_CASE_STUDIES) % TOTAL_CASE_STUDIES;
  if (index < BASE_CASE_STUDIES.length) return BASE_CASE_STUDIES[index];

  const genIdx = index - BASE_CASE_STUDIES.length;
  const src = BASE_CASE_STUDIES[genIdx % BASE_CASE_STUDIES.length];
  const speaker = SPEAKERS[(genIdx * 3) % SPEAKERS.length];
  const setting = CONTEXT_SETTINGS[(genIdx * 7) % CONTEXT_SETTINGS.length];

  return {
    id: `cs-mat-${index + 1}`,
    title: `${src.title} · ${setting}`,
    situation: `${src.situation} (Scenario with ${speaker} during a ${setting.toLowerCase()}.)`,
    dilemma: src.dilemma,
    choices: seededShuffle(src.choices, genIdx),
    proTip: src.proTip,
  };
}

export function getUpgradePage(page: number, pageSize: number): SentenceUpgradeItem[] {
  const start = page * pageSize;
  const out: SentenceUpgradeItem[] = [];
  for (let i = 0; i < pageSize; i++) {
    const index = start + i;
    if (index >= TOTAL_UPGRADES) break;
    if (index < BASE_UPGRADES.length) {
      out.push(BASE_UPGRADES[index]);
    } else {
      const genIdx = index - BASE_UPGRADES.length;
      const col = COLLOCATION_UPGRADES[genIdx % COLLOCATION_UPGRADES.length];
      const speaker = SPEAKERS[(genIdx * 7) % SPEAKERS.length];
      const setting = CONTEXT_SETTINGS[(genIdx * 3) % CONTEXT_SETTINGS.length];
      out.push({
        id: `up-mat-${index + 1}`,
        tag: `${col.tag} · ${setting}`,
        awkward: `${speaker}: "${col.awkward}"`,
        natural: col.natural,
        why: col.why,
      });
    }
  }
  return out;
}
