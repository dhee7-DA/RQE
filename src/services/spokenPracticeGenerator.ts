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

export const TOTAL_FILL_BLANKS = 14000;
export const TOTAL_SPOKEN_MCQS = 9600;
export const TOTAL_CASE_STUDIES = 3200;
export const TOTAL_UPGRADES = 4800;

const BASE_FILL_BLANKS = [...FILL_BLANK_DRILLS, ...EXTRA_FILL_BLANKS];
const BASE_SPOKEN_MCQS = [...SPOKEN_MCQS, ...EXTRA_SPOKEN_MCQS];
const BASE_CASE_STUDIES = [...CASE_STUDIES, ...EXTRA_CASE_STUDIES];
const BASE_UPGRADES = [...SENTENCE_UPGRADES];

const NAMES = [
  'Alex', 'Priya', 'Rohan', 'Maya', 'Jordan', 'Kabir', 'Neha', 'Sam', 'Ananya', 'Vikram',
  'Isha', 'Dev', 'Tara', 'Arjun', 'Meera', 'Noah', 'Zara', 'Siddharth', 'Elena', 'Kiran',
];

const TOPICS = [
  'the quarterly deck', 'the mock analysis', 'the budget sheet', 'the client pitch',
  'the study plan', 'the project roadmap', 'the sprint notes', 'the reading list',
  'the design draft', 'the summary memo', 'the onboarding guide', 'the sales forecast',
  'the case brief', 'the interview prep sheet', 'the product spec', 'the research summary',
  'the workshop agenda', 'the KPI tracker', 'the revision schedule', 'the audit checklist',
];

const TIMES = [
  'this afternoon', 'tomorrow morning', 'at 4 PM', 'after lunch', 'before noon',
  'on Friday', 'later today', 'first thing Monday', 'in ten minutes', 'next week',
  'around 6 PM', 'before the weekend', 'early tomorrow', 'after the standup',
  'by end of day', 'on Wednesday',
];

const SETTINGS = [
  'standup', '1-on-1 call', 'group discussion', 'coffee chat', 'study sync',
  'workshop', 'review session', 'client briefing', 'prep call', 'panel Q&A',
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

interface FillSeedTemplate {
  context: string;
  makeA: (name: string, topic: string, time: string, setting: string) => string;
  makeB: (topic: string, time: string) => string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

const FILL_TEMPLATES: FillSeedTemplate[] = [
  {
    context: 'Scheduling a quick sync',
    makeA: (n, t, tm, st) => `Hey ${n}, do you have a minute during the ${st} to review ${t} ${tm}?`,
    makeB: (_t, tm) => `I’m a bit _____ right now — could we touch base ${tm}?`,
    answer: 'swamped',
    distractors: ['concise', 'hesitant', 'spontaneous'],
    explanation: '"Swamped" naturally communicates being very busy without sounding rude.',
  },
  {
    context: 'Asking for deeper detail',
    makeA: (_n, t, _tm, st) => `In today’s ${st}, my main takeaway from ${t} is better pacing.`,
    makeB: () => `Interesting point — could you _____ on what you mean by pacing?`,
    answer: 'elaborate',
    distractors: ['reassure', 'wrap up', 'pass'],
    explanation: '"Elaborate on" asks the speaker to expand with examples or detail.',
  },
  {
    context: 'Confirming team alignment',
    makeA: (_n, t) => `Wait — are we using the updated version of ${t}?`,
    makeB: () => `Yes! Let’s do a 30-second recap so everyone is _____.`,
    answer: 'on the same page',
    distractors: ['off the hook', 'out of town', 'calling it a day'],
    explanation: '"On the same page" means everyone shares the exact same understanding.',
  },
  {
    context: 'Checking a detail politely',
    makeA: (_n, t, tm) => `Please share ${t} with the coordinator ${tm}.`,
    makeB: () => `Just to _____, should I send the PDF or the editable link?`,
    answer: 'clarify',
    distractors: ['resonate', 'mingle', 'hesitate'],
    explanation: '"Just to clarify" is a natural opener for verifying a specific detail.',
  },
  {
    context: 'Phone / video audio drop',
    makeA: (_n, t) => `The key deadline for ${t} is *static* ...`,
    makeB: () => `Sorry, you _____ for a second there — could you repeat the date?`,
    answer: 'broke up',
    distractors: ['wrapped up', 'figured out', 'reached out'],
    explanation: '"Broke up" describes choppy audio on a phone or video call.',
  },
  {
    context: 'Handing over a speaking turn',
    makeA: (_n, t, _tm, st) => `Thanks for summarizing ${t} in this ${st}.`,
    makeB: () => `My pleasure! Now I’ll _____ to my teammate for the next section.`,
    answer: 'hand it over',
    distractors: ['break the ice', 'play it by ear', 'call it a day'],
    explanation: '"Hand it over to..." smoothly passes the speaking turn.',
  },
  {
    context: 'Softening a gentle correction',
    makeA: (_n, t) => `I believe ${t} is due on Wednesday.`,
    makeB: (_t, tm) => `Actually, if I’m not _____, the deadline was moved to ${tm}.`,
    answer: 'mistaken',
    distractors: ['swamped', 'tactful', 'overwhelmed'],
    explanation: '"If I’m not mistaken" introduces a factual correction politely.',
  },
  {
    context: 'Encouraging steady practice',
    makeA: (_n, _t, _tm, st) => `I keep freezing during a fast ${st}.`,
    makeB: () => `Don’t worry — practice aloud daily and you’ll _____ it fast.`,
    answer: 'get the hang of',
    distractors: ['cut to the chase', 'pass out of', 'break up'],
    explanation: '"Get the hang of" means becoming comfortable and fluent through practice.',
  },
  {
    context: 'Offering friendly support',
    makeA: (_n, t) => `I’m still not sure how to structure ${t}.`,
    makeB: (_t, tm) => `Feel free to _____ out ${tm} if you want a second pair of eyes!`,
    answer: 'reach',
    distractors: ['wrap', 'cut', 'call'],
    explanation: '"Reach out" means contacting someone for help or collaboration.',
  },
  {
    context: 'Wrapping up a productive session',
    makeA: (_n, t) => `We’ve finished reviewing ${t} and answered every question.`,
    makeB: () => `Awesome work today — let’s _____ and recharge for tomorrow.`,
    answer: 'call it a day',
    distractors: ['break the ice', 'pull that up', 'keep in the loop'],
    explanation: '"Call it a day" wraps up work after hitting a milestone.',
  },
];

export function getFillBlankAt(rawIndex: number): FillBlankItem {
  const index = ((rawIndex % TOTAL_FILL_BLANKS) + TOTAL_FILL_BLANKS) % TOTAL_FILL_BLANKS;
  if (index < BASE_FILL_BLANKS.length) return BASE_FILL_BLANKS[index];

  const genIdx = index - BASE_FILL_BLANKS.length;
  const tpl = FILL_TEMPLATES[genIdx % FILL_TEMPLATES.length];
  const name = NAMES[(genIdx * 3) % NAMES.length];
  const topic = TOPICS[(genIdx * 7) % TOPICS.length];
  const time = TIMES[(genIdx * 5) % TIMES.length];
  const setting = SETTINGS[(genIdx * 11) % SETTINGS.length];

  const opts = seededShuffle([tpl.answer, ...tpl.distractors], genIdx);
  return {
    id: `fb-gen-${index + 1}`,
    context: `${tpl.context} · Drill #${index + 1}`,
    speakerA: tpl.makeA(name, topic, time, setting),
    speakerBTemplate: tpl.makeB(topic, time),
    options: opts as [string, string, string, string],
    correctIndex: opts.indexOf(tpl.answer),
    explanation: tpl.explanation,
  };
}

interface McqSeedTemplate {
  tag: string;
  makeQ: (name: string, topic: string, time: string, setting: string) => string;
  makeAnswer: (name: string, topic: string, time: string) => string;
  makeDistractors: (name: string, topic: string, time: string) => [string, string, string];
  explanation: string;
}

const MCQ_TEMPLATES: McqSeedTemplate[] = [
  {
    tag: 'Polite Availability',
    makeQ: (n, t, tm, st) => `During a ${st}, you want to check if ${n} can review ${t} ${tm}. Best phrasing?`,
    makeAnswer: (_n, t, tm) => `Would you have a few minutes ${tm} to look over ${t}?`,
    makeDistractors: (_n, t, tm) => [
      `You must check ${t} ${tm} without fail.`,
      `Tell me your free slot for ${t} immediately.`,
      `Kindly do the needful for ${t} ${tm}.`,
    ],
    explanation: '"Would you have a few minutes..." is courteous, clear, and collaborative.',
  },
  {
    tag: 'Global Redundancy Fix',
    makeQ: (_n, t) => `Which sentence about ${t} avoids common spoken redundancies?`,
    makeAnswer: (_n, t) => `Let’s discuss ${t} and get back to everyone tonight.`,
    makeDistractors: (_n, t) => [
      `Let’s discuss about ${t} and revert back tonight.`,
      `Let’s repeat ${t} again for everybody.`,
      `Myself will explain ${t} to you all.`,
    ],
    explanation: 'Avoid "discuss about", "revert back", "repeat again", and "Myself [verb]".',
  },
  {
    tag: 'Active Listening',
    makeQ: (_n, t, _tm, st) => `After someone explains ${t} rapidly in a ${st}, how do you confirm understanding?`,
    makeAnswer: (_n, t) =>
      `Just to make sure I’m on the same page, the main takeaway from ${t} is X, right?`,
    makeDistractors: (_n, t) => [
      `You spoke too fast about ${t}, repeat again.`,
      `I am having a doubt in ${t}.`,
      `No idea what you meant in ${t}.`,
    ],
    explanation: 'Paraphrasing back with "Just to make sure I’m on the same page..." builds clarity.',
  },
  {
    tag: 'Polite Disagreement',
    makeQ: (n, t) => `${n} proposes skipping the review of ${t}. How do you disagree tactfully?`,
    makeAnswer: (_n, t) =>
      `I see where you’re coming from, though a quick check of ${t} could prevent errors.`,
    makeDistractors: (_n, t) => [
      `That is completely wrong about ${t}.`,
      `Nobody agrees with skipping ${t}.`,
      `Stop talking, let me fix ${t}.`,
    ],
    explanation: 'Validating the other view first ("I see where you’re coming from") keeps tone constructive.',
  },
  {
    tag: 'Buying Time Naturally',
    makeQ: (_n, t, _tm, st) => `In a ${st}, someone asks a tough question about ${t}. What replaces "uhhh..."?`,
    makeAnswer: (_n, t) =>
      `That’s a great question — let me take a second to structure my thoughts on ${t}.`,
    makeDistractors: (_n, t) => [
      `My mind is blank right now.`,
      `Why are you asking me about ${t}?`,
      `Wait, do not speak for a minute.`,
    ],
    explanation: 'A deliberate pause phrase sounds confident and poised.',
  },
  {
    tag: 'GD Entry',
    makeQ: (n, t) => `You want to build on ${n}’s point about ${t} in a fast Group Discussion:`,
    makeAnswer: (n, t) =>
      `Building on ${n}’s point about ${t}, another angle worth considering is...`,
    makeDistractors: (n, t) => [
      `Hold on, ${n} missed the real issue in ${t}.`,
      `Listen to my point about ${t} now.`,
      `Actually ${n} is incorrect on ${t}.`,
    ],
    explanation: 'Crediting the previous speaker ("Building on...") earns leadership points in GDs.',
  },
];

export function getSpokenMcqAt(rawIndex: number): SpokenMcqItem {
  const index = ((rawIndex % TOTAL_SPOKEN_MCQS) + TOTAL_SPOKEN_MCQS) % TOTAL_SPOKEN_MCQS;
  if (index < BASE_SPOKEN_MCQS.length) return BASE_SPOKEN_MCQS[index];

  const genIdx = index - BASE_SPOKEN_MCQS.length;
  const tpl = MCQ_TEMPLATES[genIdx % MCQ_TEMPLATES.length];
  const name = NAMES[(genIdx * 5) % NAMES.length];
  const topic = TOPICS[(genIdx * 3) % TOPICS.length];
  const time = TIMES[(genIdx * 7) % TIMES.length];
  const setting = SETTINGS[(genIdx * 13) % SETTINGS.length];

  const question = tpl.makeQ(name, topic, time, setting);
  const answer = tpl.makeAnswer(name, topic, time);
  const distractors = tpl.makeDistractors(name, topic, time);
  const opts = seededShuffle([answer, ...distractors], genIdx);
  return {
    id: `sm-gen-${index + 1}`,
    tag: `${tpl.tag} · #${index + 1}`,
    question,
    options: opts as [string, string, string, string],
    correctIndex: opts.indexOf(answer),
    explanation: tpl.explanation,
  };
}

export function getCaseStudyAt(rawIndex: number): CaseStudyItem {
  const index = ((rawIndex % TOTAL_CASE_STUDIES) + TOTAL_CASE_STUDIES) % TOTAL_CASE_STUDIES;
  if (index < BASE_CASE_STUDIES.length) return BASE_CASE_STUDIES[index];

  const genIdx = index - BASE_CASE_STUDIES.length;
  const src = BASE_CASE_STUDIES[genIdx % BASE_CASE_STUDIES.length];
  const name = NAMES[(genIdx * 3) % NAMES.length];
  const topic = TOPICS[(genIdx * 5) % TOPICS.length];
  const setting = SETTINGS[(genIdx * 7) % SETTINGS.length];

  return {
    id: `cs-gen-${index + 1}`,
    title: `${src.title} (#${index + 1})`,
    situation: `${src.situation} (Setting: ${setting} on ${topic} with ${name}.)`,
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
      const src = BASE_UPGRADES[genIdx % BASE_UPGRADES.length];
      const name = NAMES[(genIdx * 7) % NAMES.length];
      const setting = SETTINGS[(genIdx * 3) % SETTINGS.length];
      out.push({
        ...src,
        id: `up-gen-${index + 1}`,
        tag: `${src.tag} #${index + 1}`,
        awkward: `${name} (${setting}): "${src.awkward}"`,
      });
    }
  }
  return out;
}
