export interface ModalRuleCard {
  id: string;
  pair: string;
  badge: string;
  whenToUse: {
    word: string;
    rule: string;
    example: string;
  }[];
  goldenTip: string;
}

export interface ModalDrillItem {
  id: string;
  tag: string;
  sentence: string; // uses _____
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface BridgePhraseItem {
  situation: string;
  phrase: string;
}

export const ZERO_UMM_BRIDGES: BridgePhraseItem[] = [
  { situation: 'Buying time', phrase: 'That’s a good question — let me think for a second.' },
  { situation: 'Starting simply', phrase: 'To put it simply, the main idea is...' },
  { situation: 'Giving an example', phrase: 'For example, just yesterday I noticed...' },
  { situation: 'Connecting next point', phrase: 'On top of that, another key thing is...' },
  { situation: 'Wrapping up smoothly', phrase: 'So overall, that’s why I think it works.' },
  { situation: 'Recovering mid-sentence', phrase: 'Sorry, let me rephrase that more clearly.' },
];

export const MODAL_RULE_CARDS: ModalRuleCard[] = [
  {
    id: 'mr-can-could',
    pair: 'Can vs. Could',
    badge: 'Requests & Ability',
    whenToUse: [
      {
        word: 'Can',
        rule: 'Present ability OR casual request with friends/peers.',
        example: 'I can solve 20 questions in 15 minutes. / Can you pass the water?',
      },
      {
        word: 'Could',
        rule: 'Polite request (strangers/bosses), past ability, OR gentle suggestion.',
        example: 'Could you please repeat that? / We could meet at 4 PM instead.',
      },
    ],
    goldenTip: 'Rule of thumb: When asking ANYONE for a favor, use "Could you..." — it instantly sounds polite and fluent.',
  },
  {
    id: 'mr-will-would',
    pair: 'Will vs. Would',
    badge: 'Future vs. Polite / Imaginary',
    whenToUse: [
      {
        word: 'Will',
        rule: 'Real future fact, promise, or instant decision.',
        example: 'I will send you the notes by 6 PM.',
      },
      {
        word: 'Would',
        rule: 'Polite wants ("I would love..."), polite requests ("Would you mind..."), or imaginary "if" situations.',
        example: 'I would like an iced coffee. / If I had more time, I would practice longer.',
      },
    ],
    goldenTip: 'Never say "I want coffee" to a server — say "I would like (I’d like) a coffee, please."',
  },
  {
    id: 'mr-may-might',
    pair: 'May vs. Might',
    badge: 'Permission & Possibility',
    whenToUse: [
      {
        word: 'May',
        rule: 'Formal permission OR stronger possibility.',
        example: 'May I ask a quick question? / The exam dates may change.',
      },
      {
        word: 'Might',
        rule: 'Uncertain / smaller possibility ("maybe yes, maybe no").',
        example: 'I might join the study call later if I finish early.',
      },
    ],
    goldenTip: 'In everyday conversation, use "might" for uncertain plans ("I might go") and "May I..." for formal permission.',
  },
  {
    id: 'mr-should-must',
    pair: 'Should vs. Have to vs. Must',
    badge: 'Advice & Necessity',
    whenToUse: [
      {
        word: 'Should',
        rule: 'Friendly advice or the right/smart thing to do.',
        example: 'You should sleep 7 hours before a mock test.',
      },
      {
        word: 'Have to',
        rule: 'External rule, schedule, or obligation.',
        example: 'I have to submit the form before Friday.',
      },
      {
        word: 'Must',
        rule: 'Strong personal urgency OR logical certainty.',
        example: 'You must try this café! / You studied all week — you must be tired.',
      },
    ],
    goldenTip: 'Use "Should" for advice, "Have to" for rules/deadlines, and "Must" for strong emphasis.',
  },
];

export const MODAL_DRILLS: ModalDrillItem[] = [
  {
    id: 'md-1',
    tag: 'Polite Request',
    sentence: '_____ you please speak a little slower so I can take notes?',
    options: ['Could', 'Should', 'Must', 'Will'],
    correctIndex: 0,
    explanation: '"Could you please..." is the cleanest, most polite request form.',
  },
  {
    id: 'md-2',
    tag: 'Polite Preference',
    sentence: 'I _____ love a cup of green tea right now, thanks!',
    options: ['will', 'would', 'can', 'must'],
    correctIndex: 1,
    explanation: '"I would (I’d) love..." expresses a polite wish or preference.',
  },
  {
    id: 'md-3',
    tag: 'Friendly Advice',
    sentence: 'You look exhausted — you _____ take a 15-minute break before the next mock.',
    options: ['should', 'would', 'might', 'could'],
    correctIndex: 0,
    explanation: 'Use "should" when giving helpful, friendly advice.',
  },
  {
    id: 'md-4',
    tag: 'Uncertain Plan',
    sentence: 'I’m not sure yet, but I _____ visit the library after lunch.',
    options: ['must', 'might', 'shall', 'did'],
    correctIndex: 1,
    explanation: '"Might" expresses an uncertain possibility ("I’m not sure yet").',
  },
  {
    id: 'md-5',
    tag: 'External Rule',
    sentence: 'All candidates _____ carry a valid photo ID to enter the test hall.',
    options: ['would', 'have to', 'might', 'could'],
    correctIndex: 1,
    explanation: '"Have to" expresses an external rule or mandatory requirement.',
  },
  {
    id: 'md-6',
    tag: 'Promise / Future',
    sentence: 'Don’t worry — I _____ send you the updated PDF tonight.',
    options: ['will', 'would', 'could', 'might'],
    correctIndex: 0,
    explanation: 'Use "will" for a clear promise or commitment about the future.',
  },
  {
    id: 'md-7',
    tag: 'Formal Permission',
    sentence: 'Excuse me, _____ I ask a quick follow-up question?',
    options: ['may', 'must', 'would', 'have to'],
    correctIndex: 0,
    explanation: '"May I..." is the polite, standard opener for asking permission.',
  },
  {
    id: 'md-8',
    tag: 'Past Ability',
    sentence: 'When I was in school, I _____ run five kilometers without stopping.',
    options: ['can', 'could', 'will', 'may'],
    correctIndex: 1,
    explanation: '"Could" is the past form of "can" for past ability.',
  },
  {
    id: 'md-9',
    tag: 'Polite Request (-ing)',
    sentence: '_____ you mind opening the window for some fresh air?',
    options: ['Can', 'Would', 'Should', 'Must'],
    correctIndex: 1,
    explanation: 'Always pair "mind + -ing" with "Would" ("Would you mind opening...").',
  },
  {
    id: 'md-10',
    tag: 'Imaginary "If"',
    sentence: 'If I had two extra hours every day, I _____ read more fiction.',
    options: ['will', 'would', 'can', 'must'],
    correctIndex: 1,
    explanation: 'Imaginary "If + past" clauses always pair with "would".',
  },
  {
    id: 'md-11',
    tag: 'Logical Certainty',
    sentence: 'You’ve been practicing since 6 AM — you _____ be hungry!',
    options: ['must', 'might', 'could', 'would'],
    correctIndex: 0,
    explanation: '"Must" expresses strong logical certainty ("it makes total sense that you are").',
  },
  {
    id: 'md-12',
    tag: 'Gentle Suggestion',
    sentence: 'If the café is too loud, we _____ try the quiet study lounge upstairs.',
    options: ['could', 'must', 'have to', 'will'],
    correctIndex: 0,
    explanation: '"Could" offers a gentle, collaborative suggestion without forcing.',
  },
];
