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

const NAMES = ['Alex', 'Priya', 'Rohan', 'Maya', 'Jordan', 'Kabir', 'Neha', 'Sam', 'Ananya', 'Vikram'];
const TOPICS = [
  'the quarterly deck',
  'the mock analysis',
  'the budget sheet',
  'the client pitch',
  'the study plan',
  'the project roadmap',
  'the sprint notes',
  'the reading list',
  'the design draft',
  'the summary memo',
];
const TIMES = [
  'this afternoon',
  'tomorrow morning',
  'at 4 PM',
  'after lunch',
  'before noon',
  'on Friday',
  'later today',
  'first thing Monday',
  'in ten minutes',
  'next week',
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
  makeA: (name: string, topic: string, time: string) => string;
  makeB: (topic: string, time: string) => string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

const FILL_TEMPLATES: FillSeedTemplate[] = [
  {
    context: 'Scheduling a quick sync',
    makeA: (n, t, tm) => `Hey ${n}, do you have a minute to review ${t} ${tm}?`,
    makeB: (_t, tm) => `I’m a bit _____ right now — could we touch base ${tm}?`,
    answer: 'swamped',
    distractors: ['concise', 'hesitant', 'spontaneous'],
    explanation: '"Swamped" naturally communicates being very busy without sounding rude.',
  },
  {
    context: 'Asking for deeper detail',
    makeA: (_n, t) => `My main takeaway from ${t} is that we need better pacing.`,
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
    makeA: (_n, t) => `Thanks for summarizing ${t} so clearly.`,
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
    makeA: () => `I keep freezing during timed speaking prompts.`,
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

export function generateExpandedFillBlanks(targetCount = 1400): FillBlankItem[] {
  const base = [...FILL_BLANK_DRILLS, ...EXTRA_FILL_BLANKS];
  const out: FillBlankItem[] = [...base];
  let idx = 0;

  while (out.length < targetCount) {
    const tpl = FILL_TEMPLATES[idx % FILL_TEMPLATES.length];
    const name = NAMES[(idx * 3) % NAMES.length];
    const topic = TOPICS[(idx * 7) % TOPICS.length];
    const time = TIMES[(idx * 5) % TIMES.length];

    const opts = seededShuffle([tpl.answer, ...tpl.distractors], idx);
    const correctIndex = opts.indexOf(tpl.answer);

    out.push({
      id: `fb-gen-${out.length + 1}`,
      context: `${tpl.context} · Set #${Math.floor(idx / FILL_TEMPLATES.length) + 1}`,
      speakerA: tpl.makeA(name, topic, time),
      speakerBTemplate: tpl.makeB(topic, time),
      options: opts as [string, string, string, string],
      correctIndex,
      explanation: tpl.explanation,
    });
    idx++;
  }
  return out;
}

interface McqSeedTemplate {
  tag: string;
  makeQ: (name: string, topic: string, time: string) => string;
  makeAnswer: (name: string, topic: string, time: string) => string;
  makeDistractors: (name: string, topic: string, time: string) => [string, string, string];
  explanation: string;
}

const MCQ_TEMPLATES: McqSeedTemplate[] = [
  {
    tag: 'Polite Availability',
    makeQ: (n, t, tm) => `You want to check if ${n} can review ${t} ${tm}. Which sounds most natural?`,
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
    makeQ: (_n, t) => `After someone explains ${t} rapidly, how do you confirm you understood?`,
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
    makeQ: (_n, t) => `Someone asks a tough question about ${t}. What replaces "uhhh..."?`,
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

export function generateExpandedSpokenMcqs(targetCount = 960): SpokenMcqItem[] {
  const base = [...SPOKEN_MCQS, ...EXTRA_SPOKEN_MCQS];
  const out: SpokenMcqItem[] = [...base];
  let idx = 0;

  while (out.length < targetCount) {
    const tpl = MCQ_TEMPLATES[idx % MCQ_TEMPLATES.length];
    const name = NAMES[(idx * 5) % NAMES.length];
    const topic = TOPICS[(idx * 3) % TOPICS.length];
    const time = TIMES[(idx * 7) % TIMES.length];

    const question = tpl.makeQ(name, topic, time);
    const answer = tpl.makeAnswer(name, topic, time);
    const distractors = tpl.makeDistractors(name, topic, time);
    const opts = seededShuffle([answer, ...distractors], idx);
    const correctIndex = opts.indexOf(answer);

    out.push({
      id: `sm-gen-${out.length + 1}`,
      tag: tpl.tag,
      question,
      options: opts as [string, string, string, string],
      correctIndex,
      explanation: tpl.explanation,
    });
    idx++;
  }
  return out;
}

export function generateExpandedCaseStudies(targetCount = 320): CaseStudyItem[] {
  const base = [...CASE_STUDIES, ...EXTRA_CASE_STUDIES];
  const out: CaseStudyItem[] = [...base];
  let idx = 0;

  while (out.length < targetCount) {
    const src = base[idx % base.length];
    const name = NAMES[(idx * 3) % NAMES.length];
    const topic = TOPICS[(idx * 5) % TOPICS.length];
    const cycle = Math.floor(idx / base.length) + 2;

    out.push({
      id: `cs-gen-${out.length + 1}`,
      title: `${src.title} (Variation ${cycle})`,
      situation: `${src.situation} (Context: discussing ${topic} with ${name}.)`,
      dilemma: src.dilemma,
      choices: seededShuffle(src.choices, idx),
      proTip: src.proTip,
    });
    idx++;
  }
  return out;
}

export function generateExpandedUpgrades(targetCount = 480): SentenceUpgradeItem[] {
  const base = [...SENTENCE_UPGRADES];
  const out: SentenceUpgradeItem[] = [...base];
  let idx = 0;

  while (out.length < targetCount) {
    const src = base[idx % base.length];
    const name = NAMES[(idx * 7) % NAMES.length];
    const cycle = Math.floor(idx / base.length) + 2;
    out.push({
      ...src,
      id: `up-gen-${out.length + 1}`,
      tag: `${src.tag} #${cycle}`,
      awkward: idx % 2 === 0 ? src.awkward : `${name}: "${src.awkward}"`,
    });
    idx++;
  }
  return out;
}
