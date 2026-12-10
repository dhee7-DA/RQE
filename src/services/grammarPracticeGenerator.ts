export type GrammarCategory = 'all' | 'tenses' | 'modals' | 'prepositions' | 'agreement';

export interface GrammarMcqItem {
  id: string;
  category: Exclude<GrammarCategory, 'all'>;
  ruleTag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

const NAMES = ['Alex', 'Priya', 'Rohan', 'Maya', 'Kabir', 'Neha', 'Vikram', 'Elena', 'Arjun', 'Sara'];
const OBJECTS = ['the report', 'morning coffee', 'the mock test', 'the presentation', 'daily notes', 'the project plan'];
const PLACES = ['at the library', 'in the office', 'at the station', 'in Delhi', 'at the café', 'online'];
const TIMES = ['yesterday', 'last week', 'every morning', 'since 2022', 'for three hours', 'by Friday'];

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

interface GrammarRuleSeed {
  category: Exclude<GrammarCategory, 'all'>;
  ruleTag: string;
  makeQ: (n: string, obj: string, pl: string, tm: string) => string;
  answer: string;
  distractors: [string, string, string];
  explanation: string;
}

const GRAMMAR_SEEDS: GrammarRuleSeed[] = [
  // Tenses (10 distinct rules)
  {
    category: 'tenses',
    ruleTag: 'Simple Present (He/She)',
    makeQ: (n, obj) => `${n} _____ ${obj} every morning before work.`,
    answer: 'reviews',
    distractors: ['review', 'reviewing', 'have review'],
    explanation: 'He/She/It in Simple Present adds "-s/-es" to the base verb.',
  },
  {
    category: 'tenses',
    ruleTag: 'Did + V1 Rule',
    makeQ: (n, obj) => `Did ${n} _____ ${obj} before the deadline?`,
    answer: 'finish',
    distractors: ['finished', 'finishes', 'finishing'],
    explanation: 'Always use base verb (V1) after "Did" — never V2 ("finished").',
  },
  {
    category: 'tenses',
    ruleTag: 'Present Continuous',
    makeQ: (n, obj, pl) => `Right now, ${n} _____ ${obj} ${pl}.`,
    answer: 'is preparing',
    distractors: ['prepares', 'prepared', 'has prepare'],
    explanation: '"Right now" signals an ongoing action: am/is/are + Verb-ing.',
  },
  {
    category: 'tenses',
    ruleTag: 'Present Perfect (Already)',
    makeQ: (n, obj) => `${n} _____ already completed ${obj}.`,
    answer: 'has',
    distractors: ['have', 'is', 'was'],
    explanation: 'Singular subject (He/She/Name) + "has + V3" for Present Perfect.',
  },
  {
    category: 'tenses',
    ruleTag: 'Present Perfect Continuous',
    makeQ: (n, obj) => `${n} _____ ${obj} for two hours nonstop.`,
    answer: 'has been practicing',
    distractors: ['is practicing', 'practiced', 'was practice'],
    explanation: 'Action started in the past and continuing now with "for + duration" uses "has been + Verb-ing".',
  },
  {
    category: 'tenses',
    ruleTag: 'Past Continuous',
    makeQ: (n, obj) => `When the call came in, ${n} _____ ${obj}.`,
    answer: 'was reviewing',
    distractors: ['reviewed', 'has reviewed', 'is reviewing'],
    explanation: 'Background past action interrupted by another event takes "was/were + Verb-ing".',
  },
  {
    category: 'tenses',
    ruleTag: 'Past Perfect (Earlier Action)',
    makeQ: (n, obj) => `By the time I arrived, ${n} _____ already submitted ${obj}.`,
    answer: 'had',
    distractors: ['has', 'was', 'did'],
    explanation: 'The earlier of two past actions takes Past Perfect ("had + V3").',
  },
  {
    category: 'tenses',
    ruleTag: 'Future Perfect (By Deadline)',
    makeQ: (n, obj) => `By 6 PM tomorrow, ${n} _____ finished ${obj}.`,
    answer: 'will have',
    distractors: ['will', 'would', 'has'],
    explanation: 'Actions completed BEFORE a future deadline ("By 6 PM tomorrow") take "will have + V3".',
  },
  {
    category: 'tenses',
    ruleTag: 'Future Continuous',
    makeQ: (n, obj) => `This time tomorrow, ${n} _____ presenting ${obj}.`,
    answer: 'will be',
    distractors: ['will', 'is', 'has been'],
    explanation: 'Action in progress at a future point ("This time tomorrow") uses "will be + Verb-ing".',
  },
  {
    category: 'tenses',
    ruleTag: 'Stative Verb (No -ing)',
    makeQ: (n) => `${n} _____ the exact answer to this question already.`,
    answer: 'knows',
    distractors: ['is knowing', 'knowing', 'has knowing'],
    explanation: 'Stative verbs like "know, understand, believe" rarely take -ing.',
  },

  // Modals & Used To (7 distinct rules)
  {
    category: 'modals',
    ruleTag: 'Used to (Past Habit)',
    makeQ: (n, obj) => `${n} _____ skip ${obj}, but now does it daily.`,
    answer: 'used to',
    distractors: ['is used to', 'use to', 'was use to'],
    explanation: '"Used to + V1" describes a past habit that no longer happens.',
  },
  {
    category: 'modals',
    ruleTag: 'Be Used to + V-ing',
    makeQ: (n) => `${n} is used to _____ aloud for 20 minutes every day.`,
    answer: 'speaking',
    distractors: ['speak', 'spoke', 'spoken'],
    explanation: '"Be used to" (comfortable with) always takes Verb-ing ("speaking").',
  },
  {
    category: 'modals',
    ruleTag: 'Did + Use to',
    makeQ: (n, pl) => `Did ${n} _____ study ${pl} last year?`,
    answer: 'use to',
    distractors: ['used to', 'using to', 'was used to'],
    explanation: 'After "Did", drop the -d: "Did [subject] use to + V1?".',
  },
  {
    category: 'modals',
    ruleTag: 'Could (Polite Request)',
    makeQ: (n, obj) => `_____ you please help ${n} review ${obj}?`,
    answer: 'Could',
    distractors: ['Must', 'Should', 'Might'],
    explanation: '"Could you please..." is the cleanest, most polite spoken request.',
  },
  {
    category: 'modals',
    ruleTag: 'Would (Mind + -ing)',
    makeQ: (n) => `_____ you mind speaking a bit slower for ${n}?`,
    answer: 'Would',
    distractors: ['Can', 'Should', 'Must'],
    explanation: '"Would you mind + Verb-ing" is the standard polite request frame.',
  },
  {
    category: 'modals',
    ruleTag: 'Should (Advice)',
    makeQ: (n) => `${n} looks tired — they _____ take a short break.`,
    answer: 'should',
    distractors: ['would', 'might', 'used to'],
    explanation: 'Use "should" when giving friendly advice or recommendations.',
  },
  {
    category: 'modals',
    ruleTag: 'Might (Uncertain Possibility)',
    makeQ: (n, pl) => `I’m not sure yet, but ${n} _____ join us ${pl} later.`,
    answer: 'might',
    distractors: ['must', 'have to', 'shall'],
    explanation: '"Might" expresses an uncertain future possibility.',
  },

  // Prepositions & Determiners (6 distinct rules)
  {
    category: 'prepositions',
    ruleTag: 'Since vs For',
    makeQ: (n, obj) => `${n} has been working on ${obj} _____ three hours.`,
    answer: 'for',
    distractors: ['since', 'from', 'during'],
    explanation: 'Total duration ("three hours") takes "for"; a start point ("9 AM") takes "since".',
  },
  {
    category: 'prepositions',
    ruleTag: 'In / On / At (Days)',
    makeQ: (n, obj) => `We’ll discuss ${obj} with ${n} _____ Monday morning.`,
    answer: 'on',
    distractors: ['in', 'at', 'by'],
    explanation: 'Specific days and "Monday morning" take "on".',
  },
  {
    category: 'prepositions',
    ruleTag: 'In / On / At (Clock Time)',
    makeQ: (n, pl) => `Let’s meet ${n} ${pl} _____ 4:30 PM sharp.`,
    answer: 'at',
    distractors: ['on', 'in', 'since'],
    explanation: 'Exact clock times take "at".',
  },
  {
    category: 'prepositions',
    ruleTag: 'Between vs Among',
    makeQ: (n) => `Let’s split the speaking time evenly _____ ${n} and Kabir.`,
    answer: 'between',
    distractors: ['among', 'across', 'into'],
    explanation: 'Use "between" for two distinct people/items, and "among" for 3+.',
  },
  {
    category: 'prepositions',
    ruleTag: 'Article by Sound (An Hour)',
    makeQ: (n, obj) => `${n} needs _____ hour to wrap up ${obj}.`,
    answer: 'an',
    distractors: ['a', 'many', 'few'],
    explanation: '"Hour" starts with a vowel sound (silent "h"), so use "an hour".',
  },
  {
    category: 'prepositions',
    ruleTag: 'Despite vs In Spite Of',
    makeQ: (n, obj) => `_____ feeling nervous, ${n} delivered ${obj} clearly.`,
    answer: 'Despite',
    distractors: ['Despite of', 'Although of', 'Even'],
    explanation: 'Never write "Despite of" — use "Despite" alone or "In spite of".',
  },

  // Agreement & Conditionals (7 distinct rules)
  {
    category: 'agreement',
    ruleTag: 'One of + Plural + Singular Verb',
    makeQ: (_n, obj) => `One of my teammates _____ ${obj} every Friday.`,
    answer: 'checks',
    distractors: ['check', 'checking', 'are checking'],
    explanation: '"One of + Plural Noun" ALWAYS takes a Singular Verb ("checks").',
  },
  {
    category: 'agreement',
    ruleTag: 'Everyone / Each Singular',
    makeQ: (pl) => `Everyone ${pl} _____ ready to start the discussion.`,
    answer: 'is',
    distractors: ['are', 'were', 'have'],
    explanation: '"Everyone / Everybody / Someone / Each" always takes a singular verb ("is").',
  },
  {
    category: 'agreement',
    ruleTag: 'Real Conditional (If + Present)',
    makeQ: (n, obj) => `If ${n} _____ early, we will review ${obj} together.`,
    answer: 'arrives',
    distractors: ['will arrive', 'would arrive', 'arriving'],
    explanation: 'Never put "will" inside the "if" clause — use Simple Present ("arrives").',
  },
  {
    category: 'agreement',
    ruleTag: 'Type 2 Unreal Conditional',
    makeQ: (n, obj) => `If ${n} had more time today, they _____ polish ${obj}.`,
    answer: 'would',
    distractors: ['will', 'can', 'shall'],
    explanation: 'Unreal "If + past tense" pairs with "would + V1".',
  },
  {
    category: 'agreement',
    ruleTag: 'There Is vs There Are',
    makeQ: (tm) => `There _____ several distinct patterns we practiced ${tm}.`,
    answer: 'are',
    distractors: ['is', 'has', 'was'],
    explanation: 'With plural "several patterns", use "There are".',
  },
  {
    category: 'agreement',
    ruleTag: 'Neither...Nor Nearest Subject',
    makeQ: (n) => `Neither ${n} nor her friends _____ skipping practice today.`,
    answer: 'are',
    distractors: ['is', 'was', 'has'],
    explanation: 'With "Neither...nor", the verb agrees with the nearest subject ("her friends" → "are").',
  },
  {
    category: 'agreement',
    ruleTag: 'Fewer vs Less',
    makeQ: (n) => `${n} made _____ filler mistakes in today’s 45s sprint.`,
    answer: 'fewer',
    distractors: ['less', 'much', 'little'],
    explanation: 'Use "fewer" for countable plural nouns (mistakes) and "less" for uncountable nouns (time, water).',
  },
  {
    category: 'modals',
    ruleTag: 'Question Tags',
    makeQ: (n, obj) => `${n} reviewed ${obj} this morning, _____?`,
    answer: 'didn’t they',
    distractors: ['isn’t it', 'don’t they', 'wasn’t it'],
    explanation: 'Simple Past positive statement ("reviewed") takes negative past tag ("didn’t...").',
  },
  {
    category: 'prepositions',
    ruleTag: 'Look Forward To + -ing',
    makeQ: (n) => `We’re looking forward to _____ ${n} at the workshop.`,
    answer: 'meeting',
    distractors: ['meet', 'met', 'have meet'],
    explanation: '"Look forward to" always takes Verb-ing ("meeting").',
  },
  {
    category: 'tenses',
    ruleTag: 'Already vs Yet',
    makeQ: (n, obj) => `Has ${n} sent ${obj} _____?`,
    answer: 'yet',
    distractors: ['still', 'ever', 'ago'],
    explanation: 'Use "yet" at the end of questions and negatives.',
  },
  {
    category: 'agreement',
    ruleTag: 'Said vs Told',
    makeQ: (n, obj) => `${n} _____ me that ${obj} is ready for review.`,
    answer: 'told',
    distractors: ['said', 'spoke', 'explained'],
    explanation: 'Because "me" follows the verb, use "told me that..." (never "said me").',
  },
  {
    category: 'prepositions',
    ruleTag: 'Adj + Enough Order',
    makeQ: (_n, obj) => `Is the summary for ${obj} _____ to share with clients?`,
    answer: 'clear enough',
    distractors: ['enough clear', 'too enough clear', 'more clearer'],
    explanation: '"Enough" always follows the adjective ("clear enough").',
  },
];

export const TOTAL_GRAMMAR_MCQS = 500;

export function getGrammarMcqAt(
  rawIndex: number,
  category: GrammarCategory = 'all'
): GrammarMcqItem {
  const pool =
    category === 'all'
      ? GRAMMAR_SEEDS
      : GRAMMAR_SEEDS.filter((s) => s.category === category);
  const safePool = pool.length > 0 ? pool : GRAMMAR_SEEDS;
  const maxTotal = category === 'all' ? TOTAL_GRAMMAR_MCQS : safePool.length * 16;
  const index = ((rawIndex % maxTotal) + maxTotal) % maxTotal;

  const seed = safePool[index % safePool.length];
  const cycle = Math.floor(index / safePool.length);
  const name = NAMES[(index + cycle * 3) % NAMES.length];
  const obj = OBJECTS[(index * 3 + cycle) % OBJECTS.length];
  const pl = PLACES[(index * 5 + cycle) % PLACES.length];
  const tm = TIMES[(index * 7 + cycle) % TIMES.length];

  const opts = seededShuffle([seed.answer, ...seed.distractors], index);
  return {
    id: `gmcq-${category}-${index + 1}`,
    category: seed.category,
    ruleTag: seed.ruleTag,
    question: seed.makeQ(name, obj, pl, tm),
    options: opts as [string, string, string, string],
    correctIndex: opts.indexOf(seed.answer),
    explanation: seed.explanation,
  };
}

export function getGrammarCategoryCount(category: GrammarCategory): number {
  if (category === 'all') return TOTAL_GRAMMAR_MCQS;
  return GRAMMAR_SEEDS.filter((s) => s.category === category).length * 16;
}
