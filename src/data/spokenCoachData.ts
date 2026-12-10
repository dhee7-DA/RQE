export interface InterviewQuestion {
  id: string;
  question: string;
  tip: string;
  sampleStarter: string;
}

export interface SilentLetterWord {
  word: string;
  silent: string;
  phonetic: string;
  sentence: string;
}

export interface EarPairItem {
  id: string;
  pairTitle: string;
  wordA: string;
  meaningA: string;
  wordB: string;
  meaningB: string;
}

export const INTERVIEW_PANEL_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    question: 'Tell me about yourself in 45 seconds.',
    tip: 'Present focus → Key strength → Why you are excited about this next step.',
    sampleStarter: '"Sure! I’m currently focused on..."',
  },
  {
    id: 'iq-2',
    question: 'What is your biggest strength, and can you give an example?',
    tip: 'Name 1 clear strength + back it up with a real 2-sentence story.',
    sampleStarter: '"My strongest skill is breaking complex tasks into clear steps. For example..."',
  },
  {
    id: 'iq-3',
    question: 'Tell me about a time you handled a tough deadline or mistake.',
    tip: 'State the issue neutrally → What action you took → What changed afterward.',
    sampleStarter: '"Earlier this year, I ran into a tight deadline when..."',
  },
  {
    id: 'iq-4',
    question: 'How do you handle a disagreement inside a team?',
    tip: 'Show empathy first ("I listen to their angle"), then focus on shared facts.',
    sampleStarter: '"I start by acknowledging their perspective, and then we compare..."',
  },
  {
    id: 'iq-5',
    question: 'Where do you want to grow over the next year?',
    tip: 'Mention a skill you’re actively practicing right now (e.g., concise communication).',
    sampleStarter: '"Over the next year, I’m focused on sharpening..."',
  },
  {
    id: 'iq-6',
    question: 'Tell me about a time you worked well inside a team.',
    tip: 'Describe the shared goal, your specific contribution, and the outcome.',
    sampleStarter: '"During a group project on..., my role was to..."',
  },
  {
    id: 'iq-7',
    question: 'Why are you interested in this field or role?',
    tip: 'Connect two things you enjoy doing with how this path uses them daily.',
    sampleStarter: '"What draws me to this field is the mix of..."',
  },
  {
    id: 'iq-8',
    question: 'How do you stay calm and productive under time pressure?',
    tip: 'Give a concrete habit (e.g., prioritizing top 3 tasks or timed sprints).',
    sampleStarter: '"When deadlines get tight, I avoid rushing by first..."',
  },
  {
    id: 'iq-9',
    question: 'Describe a complex topic you explained simply to someone else.',
    tip: 'Show empathy for the listener and mention an analogy you used.',
    sampleStarter: '"A friend was stuck on..., so I compared it to..."',
  },
  {
    id: 'iq-10',
    question: 'What motivates you to keep improving every day?',
    tip: 'Keep it genuine — mention measurable progress or solving harder problems.',
    sampleStarter: '"Seeing measurable progress each week keeps me..."',
  },
];

export const SILENT_LETTER_WORDS: SilentLetterWord[] = [
  { word: 'Wednesday', silent: 'd', phonetic: '/ˈwenzdeɪ/', sentence: 'Our team sync is on Wednesday morning.' },
  { word: 'Subtle', silent: 'b', phonetic: '/ˈsʌtəl/', sentence: 'There is a subtle difference between can and could.' },
  { word: 'Receipt', silent: 'p', phonetic: '/rɪˈsiːt/', sentence: 'Please keep the receipt for the exchange.' },
  { word: 'Debt', silent: 'b', phonetic: '/det/', sentence: 'Clearing small debt improves financial health.' },
  { word: 'Honest', silent: 'h', phonetic: '/ˈɒnɪst/', sentence: 'Give me your honest feedback on my pitch.' },
  { word: 'Doubt', silent: 'b', phonetic: '/daʊt/', sentence: 'Give them the benefit of the doubt.' },
  { word: 'Psychology', silent: 'p', phonetic: '/saɪˈkɒlədʒi/', sentence: 'Good communication uses simple psychology.' },
  { word: 'Island', silent: 's', phonetic: '/ˈaɪlənd/', sentence: 'Cities create localized heat islands.' },
  { word: 'Plumber', silent: 'b', phonetic: '/ˈplʌmər/', sentence: 'We called a plumber to fix the sink.' },
  { word: 'Knife', silent: 'k', phonetic: '/naɪf/', sentence: 'Keep the kitchen knife on the counter.' },
  { word: 'Schedule', silent: 'c (US: sk)', phonetic: '/ˈskedʒuːl/', sentence: 'Let’s check our study schedule for Friday.' },
  { word: 'Mortgage', silent: 't', phonetic: '/ˈmɔːrɡɪdʒ/', sentence: 'They compared two bank mortgage rates.' },
  { word: 'Castle', silent: 't', phonetic: '/ˈkæsəl/', sentence: 'We visited an old stone castle.' },
  { word: 'Listen', silent: 't', phonetic: '/ˈlɪsən/', sentence: 'Always listen carefully before replying.' },
];

export const EAR_TRAINER_PAIRS: EarPairItem[] = [
  {
    id: 'ep-1',
    pairTitle: 'Short /ɪ/ vs. Long /iː/',
    wordA: 'ship',
    meaningA: 'a large boat',
    wordB: 'sheep',
    meaningB: 'woolly farm animal',
  },
  {
    id: 'ep-2',
    pairTitle: 'Short /ɪ/ vs. Long /iː/',
    wordA: 'live',
    meaningA: 'reside / be alive',
    wordB: 'leave',
    meaningB: 'go away / depart',
  },
  {
    id: 'ep-3',
    pairTitle: 'Short /ɪ/ vs. Long /iː/',
    wordA: 'slip',
    meaningA: 'slide accidentally',
    wordB: 'sleep',
    meaningB: 'rest at night',
  },
  {
    id: 'ep-4',
    pairTitle: 'Stress & Spelling',
    wordA: 'dessert',
    meaningA: 'sweet dish after meal',
    wordB: 'desert',
    meaningB: 'dry sandy land',
  },
  {
    id: 'ep-5',
    pairTitle: 'Ending Sound',
    wordA: 'quiet',
    meaningA: 'silent / calm',
    wordB: 'quite',
    meaningB: 'fairly / completely',
  },
  {
    id: 'ep-6',
    pairTitle: 'S vs. Z Sound',
    wordA: 'loose',
    meaningA: 'not tight',
    wordB: 'lose',
    meaningB: 'fail to win / misplace',
  },
  {
    id: 'ep-7',
    pairTitle: 'Noun (c) vs. Verb (s)',
    wordA: 'advice',
    meaningA: 'helpful suggestion (noun)',
    wordB: 'advise',
    meaningB: 'give guidance (verb)',
  },
  {
    id: 'ep-8',
    pairTitle: 'Prefix Sound',
    wordA: 'accept',
    meaningA: 'agree to take',
    wordB: 'except',
    meaningB: 'not including',
  },
  {
    id: 'ep-9',
    pairTitle: 'Vowel Sound /æ/ vs /e/',
    wordA: 'man',
    meaningA: 'adult male',
    wordB: 'men',
    meaningB: 'plural adult males',
  },
  {
    id: 'ep-10',
    pairTitle: 'Vowel Sound /ɑː/ vs /ɔː/',
    wordA: 'far',
    meaningA: 'distant',
    wordB: 'four',
    meaningB: 'number 4',
  },
  {
    id: 'ep-11',
    pairTitle: 'Context Confusable',
    wordA: 'affect',
    meaningA: 'verb: influence',
    wordB: 'effect',
    meaningB: 'noun: result',
  },
  {
    id: 'ep-12',
    pairTitle: 'Context Confusable',
    wordA: 'stationary',
    meaningA: 'standing still / not moving',
    wordB: 'stationery',
    meaningB: 'pens, paper, notebooks',
  },
  {
    id: 'ep-13',
    pairTitle: 'Vowel Length',
    wordA: 'bit',
    meaningA: 'a small piece',
    wordB: 'beat',
    meaningB: 'rhythm / defeat',
  },
  {
    id: 'ep-14',
    pairTitle: 'Context Confusable',
    wordA: 'principal',
    meaningA: 'head of school / main',
    wordB: 'principle',
    meaningB: 'fundamental rule or belief',
  },
];
