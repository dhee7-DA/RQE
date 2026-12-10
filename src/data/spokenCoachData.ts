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
];
