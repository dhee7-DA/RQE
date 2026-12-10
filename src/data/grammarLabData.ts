export interface TenseGuideCard {
  id: string;
  name: string;
  timeline: 'Past' | 'Now' | 'Future' | 'Past → Now';
  formula: string;
  whenToUse: string;
  mistake: string;
  correct: string;
  spokenExamples: [string, string];
}

export interface CoreGrammarRule {
  id: string;
  title: string;
  tag: string;
  summary: string;
  bullets: { label: string; rule: string; example: string }[];
  trap: string;
}

export interface GrammarFixDrill {
  id: string;
  tag: string;
  broken: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const TENSE_GUIDE_CARDS: TenseGuideCard[] = [
  {
    id: 't-simple-present',
    name: 'Simple Present',
    timeline: 'Now',
    formula: 'Subject + V1 (add -s/-es for He/She/It)',
    whenToUse: 'Daily habits, routines, facts, and things generally true.',
    mistake: 'She don’t like morning coffee.',
    correct: 'She doesn’t like morning coffee.',
    spokenExamples: [
      'I practice spoken English for 20 minutes every morning.',
      'He works at a software firm in Bengaluru.',
    ],
  },
  {
    id: 't-present-cont',
    name: 'Present Continuous',
    timeline: 'Now',
    formula: 'Subject + am/is/are + Verb-ing',
    whenToUse: 'Actions happening right now OR temporary ongoing projects.',
    mistake: 'I am knowing the answer already.',
    correct: 'I know the answer already.',
    spokenExamples: [
      'I’m currently preparing for management entrance exams.',
      'We are waiting for the final email update.',
    ],
  },
  {
    id: 't-simple-past',
    name: 'Simple Past',
    timeline: 'Past',
    formula: 'Subject + V2 (Questions/Negatives: did + V1!)',
    whenToUse: 'Finished actions at a specific past time (yesterday, last week, in 2022).',
    mistake: 'Did you went to the interview yesterday?',
    correct: 'Did you go to the interview yesterday?',
    spokenExamples: [
      'I finished two full mock tests yesterday evening.',
      'She didn’t attend the morning call because of travel.',
    ],
  },
  {
    id: 't-present-perfect',
    name: 'Present Perfect',
    timeline: 'Past → Now',
    formula: 'Subject + have/has + V3',
    whenToUse: 'Life experience, recent news, or something that started in the past and still matters now.',
    mistake: 'I am living here since 2021.',
    correct: 'I have lived here since 2021.',
    spokenExamples: [
      'I’ve already sent the updated slides to the team.',
      'Have you ever visited Jaipur?',
    ],
  },
  {
    id: 't-past-cont',
    name: 'Past Continuous',
    timeline: 'Past',
    formula: 'Subject + was/were + Verb-ing',
    whenToUse: 'An action in progress in the past, often interrupted by a shorter action.',
    mistake: 'When you called, I cooked dinner.',
    correct: 'When you called, I was cooking dinner.',
    spokenExamples: [
      'I was reviewing my notes when the power went out.',
      'They were discussing the budget all afternoon.',
    ],
  },
  {
    id: 't-future',
    name: 'Future (Will vs. Going to)',
    timeline: 'Future',
    formula: 'will + V1 (instant/promise) | am/is/are going to + V1 (plan)',
    whenToUse: 'Use "will" for promises or instant decisions; use "going to" for plans made earlier.',
    mistake: 'If I will see her, I will tell her.',
    correct: 'If I see her, I will tell her.',
    spokenExamples: [
      'Hold on — I’ll check my calendar right now.',
      'I’m going to start a 30-day reading habit on Monday.',
    ],
  },
  {
    id: 't-pres-perf-cont',
    name: 'Present Perfect Continuous',
    timeline: 'Past → Now',
    formula: 'Subject + have/has been + Verb-ing',
    whenToUse: 'An action that started in the past and is STILL continuing right now (use with since/for).',
    mistake: 'I am studying here since two hours.',
    correct: 'I have been studying here for two hours.',
    spokenExamples: [
      'I’ve been practicing English speaking for three weeks.',
      'She has been waiting since 10 AM.',
    ],
  },
  {
    id: 't-past-perfect',
    name: 'Past Perfect',
    timeline: 'Past',
    formula: 'Subject + had + V3',
    whenToUse: 'The EARLIER of two past actions ("Before I arrived, the bus had already left").',
    mistake: 'When I reached the hall, the exam already started.',
    correct: 'When I reached the hall, the exam had already started.',
    spokenExamples: [
      'By the time he called, I had already finished the mock.',
      'She realized she had left her ID at home.',
    ],
  },
  {
    id: 't-past-perf-cont',
    name: 'Past Perfect Continuous',
    timeline: 'Past',
    formula: 'Subject + had been + Verb-ing',
    whenToUse: 'An ongoing action that continued up until another moment in the past.',
    mistake: 'He was tired because he worked for six hours.',
    correct: 'He was tired because he had been working for six hours.',
    spokenExamples: [
      'They had been discussing the pitch for an hour before we joined.',
      'I had been revising all morning when my friend called.',
    ],
  },
  {
    id: 't-future-cont',
    name: 'Future Continuous',
    timeline: 'Future',
    formula: 'Subject + will be + Verb-ing',
    whenToUse: 'An action that will be in progress at a specific moment in the future.',
    mistake: 'Tomorrow at 5 PM, I will travel on the train.',
    correct: 'Tomorrow at 5 PM, I will be traveling on the train.',
    spokenExamples: [
      'This time next week, I’ll be taking my final exam.',
      'Don’t call at 8 — we’ll be having dinner.',
    ],
  },
  {
    id: 't-future-perf',
    name: 'Future Perfect',
    timeline: 'Future',
    formula: 'Subject + will have + V3',
    whenToUse: 'Something that will be completed BEFORE a specific future deadline.',
    mistake: 'By Friday, I will finish all 10 chapters.',
    correct: 'By Friday, I will have finished all 10 chapters.',
    spokenExamples: [
      'By 6 PM, I’ll have reviewed every flagged question.',
      'They will have landed before our meeting starts.',
    ],
  },
  {
    id: 't-future-perf-cont',
    name: 'Future Perfect Continuous',
    timeline: 'Future',
    formula: 'Subject + will have been + Verb-ing',
    whenToUse: 'How long an ongoing action will have lasted by a future point.',
    mistake: 'By December, I will work here for two years.',
    correct: 'By December, I will have been working here for two years.',
    spokenExamples: [
      'Next month, I’ll have been practicing daily for a full year.',
      'By noon, she will have been driving for five hours.',
    ],
  },
  {
    id: 't-used-to',
    name: 'Used to vs. Be Used to',
    timeline: 'Past',
    formula: 'used to + V1 (past habit)  |  am/is/are used to + V-ing (comfortable with)',
    whenToUse: '"Used to + V1" = past habit you stopped. "Be/Get used to + V-ing" = feeling comfortable or accustomed now.',
    mistake: 'I am used to wake up early. / I use to play cricket.',
    correct: 'I am used to waking up early. / I used to play cricket.',
    spokenExamples: [
      'I used to hesitate in meetings, but now I speak calmly.',
      'You’ll quickly get used to speaking aloud every day.',
    ],
  },
];

export const CORE_GRAMMAR_RULES: CoreGrammarRule[] = [
  {
    id: 'cg-did-do',
    title: 'Do / Does / Did + Base Verb (V1)',
    tag: 'Helper Verbs',
    summary: 'Whenever "do", "does", or "did" appears, the main verb MUST return to its plain base form (V1).',
    bullets: [
      { label: 'Questions', rule: 'Did + Subject + V1', example: 'Did you finish the test? (NOT Did you finished)' },
      { label: 'Negatives', rule: 'Didn’t / Doesn’t + V1', example: 'He didn’t know. / She doesn’t drive.' },
    ],
    trap: 'Never put two past markers together: say "I didn’t go" (never "I didn’t went").',
  },
  {
    id: 'cg-in-on-at',
    title: 'In / On / At (Time & Place Triangle)',
    tag: 'Prepositions',
    summary: 'Move from widest (IN) → medium (ON) → exact point (AT).',
    bullets: [
      { label: 'AT (Exact)', rule: 'Exact clock time or specific spot', example: 'at 4:30 PM, at noon, at the door, at the station' },
      { label: 'ON (Day / Surface)', rule: 'Days, dates, surfaces', example: 'on Monday, on July 5th, on the desk, on the first floor' },
      { label: 'IN (Wide)', rule: 'Months, years, cities, rooms', example: 'in June, in 2026, in Delhi, in the morning' },
    ],
    trap: 'Exception: we say "at night", "in the morning / afternoon / evening" (never "in night").',
  },
  {
    id: 'cg-since-for',
    title: 'Since vs. For',
    tag: 'Duration',
    summary: '"Since" marks the starting point; "For" counts the total length of time.',
    bullets: [
      { label: 'Since + Start Point', rule: 'Exact day, date, year, or clock time', example: 'since Monday, since 2022, since 9 AM' },
      { label: 'For + Duration', rule: 'Number of hours, days, weeks, years', example: 'for two hours, for three days, for a long time' },
    ],
    trap: 'Pair both with "have/has been + -ing" or "have/has + V3" — NOT "am/is + -ing"!',
  },
  {
    id: 'cg-articles',
    title: 'A / An / The (Articles Made Simple)',
    tag: 'Articles',
    summary: 'Match sound (not spelling!) for a/an, and use "the" when both speaker and listener know which one.',
    bullets: [
      { label: 'A / An (Sound)', rule: 'Vowel sound → an | Consonant sound → a', example: 'an hour (silent h), a university ("yoo" sound), an MBA' },
      { label: 'The (Specific)', rule: 'Second mention or unique thing', example: 'I bought a book. The book is awesome. / the sun' },
    ],
    trap: 'Never use "the" before general plural nouns ("Cats are cute", NOT "The cats are cute").',
  },
  {
    id: 'cg-sva',
    title: 'Subject-Verb Agreement Traps',
    tag: 'Agreement',
    summary: 'Match the verb to the real subject — not the closest noun inside a phrase.',
    bullets: [
      { label: 'One of + Plural', rule: 'Always Singular Verb', example: 'One of my friends lives in Pune.' },
      { label: 'Each / Everyone', rule: 'Always Singular Verb', example: 'Everyone is ready. / Each student has a badge.' },
      { label: 'Along with / As well as', rule: 'Match the FIRST subject', example: 'The captain, along with his teammates, was cheered.' },
    ],
    trap: 'In "There is / There are", match the noun AFTER "there": "There are three apples" (not "There is").',
  },
  {
    id: 'cg-conditionals',
    title: 'If-Clauses (Conditionals Without Confusion)',
    tag: 'Conditionals',
    summary: 'Never put "will" or "would" inside the "if" part of a sentence!',
    bullets: [
      { label: 'Real Future', rule: 'If + Simple Present, will + V1', example: 'If it rains tomorrow, we will stay inside.' },
      { label: 'Imaginary Now', rule: 'If + V2 (were), would + V1', example: 'If I had more time, I would learn guitar.' },
    ],
    trap: 'Always say "If I see him, I’ll tell him" — never "If I will see him".',
  },
  {
    id: 'cg-used-to',
    title: 'Used to vs. Be Used to vs. Get Used to',
    tag: 'Past Habits & Comfort',
    summary: 'Watch what follows "to": V1 for past habits, Verb-ing/Noun for comfort.',
    bullets: [
      { label: 'Used to + V1', rule: 'Past habit that stopped', example: 'I used to skip revision, but now I review daily.' },
      { label: 'Be used to + V-ing', rule: 'Already comfortable with', example: 'I am used to speaking on stage.' },
      { label: 'Get used to + V-ing', rule: 'Becoming comfortable with', example: 'You’ll soon get used to timed sprints.' },
    ],
    trap: 'In negatives/questions, drop the "d": "Did you use to...?" / "I didn’t use to...".',
  },
  {
    id: 'cg-question-tags',
    title: 'Question Tags (Daily Confirmation)',
    tag: 'Spoken Habit',
    summary: 'Positive sentence → negative tag; negative sentence → positive tag (using the same helper verb).',
    bullets: [
      { label: 'Standard', rule: 'Match helper verb, flip polarity', example: 'You’re coming, aren’t you? / She didn’t call, did she?' },
      { label: 'Special Cases', rule: 'I am → aren’t I? | Let’s → shall we?', example: 'I’m on time, aren’t I? / Let’s wrap up, shall we?' },
    ],
    trap: 'Simple Present without a helper uses don’t/doesn’t: "You like tea, don’t you?" (never "isn’t it?").',
  },
  {
    id: 'cg-gerund-inf',
    title: 'Gerunds (-ing) vs. Infinitives (to + V1)',
    tag: 'Verb Patterns',
    summary: 'Certain verbs and ALL prepositions (including "look forward to") take Verb-ing, not bare "to V1".',
    bullets: [
      { label: 'Verb + -ing', rule: 'enjoy, avoid, finish, mind, suggest, keep', example: 'I enjoy speaking English. / Would you mind waiting?' },
      { label: 'Preposition + -ing', rule: 'good at, interested in, look forward to', example: 'I’m looking forward to meeting you. (NOT to meet)' },
      { label: 'Verb + to V1', rule: 'want, decide, plan, hope, need, promise', example: 'She decided to practice daily.' },
    ],
    trap: '"Look forward to" ends in a preposition "to", so it ALWAYS takes Verb-ing ("to hearing from you").',
  },
  {
    id: 'cg-comparatives',
    title: 'Comparatives & Superlatives',
    tag: 'Comparisons',
    summary: 'Short words add -er/-est; longer words use more/most — NEVER both together!',
    bullets: [
      { label: '2 Items (-er / more)', rule: 'faster than | more clear / clearer', example: 'Speaking daily is more effective than cramming.' },
      { label: '3+ Items (-est / most)', rule: 'the + fastest / the most useful', example: 'This is the easiest way to remember tenses.' },
      { label: 'Equal Comparison', rule: 'as + adjective + as', example: 'Keep your reply as concise as possible.' },
    ],
    trap: 'Never double-mark: never say "more better" or "most easiest"!',
  },
  {
    id: 'cg-voice-speech',
    title: 'Passive Voice & Reported Speech',
    tag: 'Transformations',
    summary: 'Use Passive when the action matters more than the doer; shift tenses back one step in Reported Speech.',
    bullets: [
      { label: 'Passive (be + V3)', rule: 'Object becomes subject', example: 'My bag was stolen. / The report will be sent by noon.' },
      { label: 'Reported Speech', rule: 'is → was | will → would | can → could', example: 'He said that he was busy. (NOT He told that...)' },
    ],
    trap: 'Always put a person after "told" ("He told ME that..."), never after "said" ("He said that...").',
  },
  {
    id: 'cg-small-things',
    title: 'Everyday Micro-Fixes (Yet / Still / Too / Its)',
    tag: 'Quick Wins',
    summary: 'Tiny high-frequency words that instantly polish your spoken and written accuracy.',
    bullets: [
      { label: 'Already vs Yet vs Still', rule: 'already (done) | yet (questions/neg) | still (ongoing)', example: 'Have you eaten yet? / I’m still working on it.' },
      { label: 'Too vs Enough', rule: 'too + adj (excess) | adj + enough (sufficient)', example: 'It’s too loud here. / Is this clear enough?' },
      { label: 'It’s vs Its', rule: 'It’s = It is / It has | Its = belonging to it', example: 'It’s raining. / The app kept its speed.' },
    ],
    trap: '"Enough" comes AFTER adjectives ("fast enough"), but BEFORE nouns ("enough time").',
  },
];

export const GRAMMAR_FIX_DRILLS: GrammarFixDrill[] = [
  {
    id: 'gf-1',
    tag: 'Did + V1 Rule',
    broken: 'Did you went to the workshop yesterday?',
    options: [
      'Did you go to the workshop yesterday?',
      'Did you gone to the workshop yesterday?',
      'Was you went to the workshop yesterday?',
      'Do you went to the workshop yesterday?',
    ],
    correctIndex: 0,
    explanation: 'After "Did", always use the base verb (V1): "go", never "went".',
  },
  {
    id: 'gf-2',
    tag: 'Since vs For',
    broken: 'I am preparing for this exam since three months.',
    options: [
      'I have been preparing for this exam for three months.',
      'I am preparing for this exam from three months.',
      'I prepare for this exam since three months.',
      'I was preparing for this exam since three months.',
    ],
    correctIndex: 0,
    explanation: 'A duration ("three months") uses "for", paired with "have been preparing".',
  },
  {
    id: 'gf-3',
    tag: 'Simple Present (He/She)',
    broken: 'She don’t want to miss the morning flight.',
    options: [
      'She doesn’t want to miss the morning flight.',
      'She didn’t wanted to miss the morning flight.',
      'She not want to miss the morning flight.',
      'She doesn’t wants to miss the morning flight.',
    ],
    correctIndex: 0,
    explanation: 'With He/She/It, use "doesn’t + V1" (doesn’t want).',
  },
  {
    id: 'gf-4',
    tag: 'If-Clause Rule',
    broken: 'If I will get the chance, I will speak in the meeting.',
    options: [
      'If I get the chance, I will speak in the meeting.',
      'If I got the chance, I will speak in the meeting.',
      'If I getting the chance, I will speak in the meeting.',
      'If I would get the chance, I will speak in the meeting.',
    ],
    correctIndex: 0,
    explanation: 'Never use "will" inside the "if" clause — use Simple Present ("If I get...").',
  },
  {
    id: 'gf-5',
    tag: 'One of + Plural',
    broken: 'One of my closest friend live in Hyderabad.',
    options: [
      'One of my closest friends lives in Hyderabad.',
      'One of my closest friend lives in Hyderabad.',
      'One of my closest friends live in Hyderabad.',
      'One of my close friend are living in Hyderabad.',
    ],
    correctIndex: 0,
    explanation: '"One of + Plural Noun (friends) + Singular Verb (lives)".',
  },
  {
    id: 'gf-6',
    tag: 'Articles by Sound',
    broken: 'We have a hour before the train arrives.',
    options: [
      'We have an hour before the train arrives.',
      'We have the hour before train arrives.',
      'We have an hours before the train arrives.',
      'We have one hours before the train arrives.',
    ],
    correctIndex: 0,
    explanation: '"Hour" begins with a silent "h" (vowel sound), so it takes "an hour".',
  },
  {
    id: 'gf-7',
    tag: 'Preposition of Time',
    broken: 'The interview is scheduled in Monday at the morning.',
    options: [
      'The interview is scheduled on Monday in the morning.',
      'The interview is scheduled at Monday in the morning.',
      'The interview is scheduled on Monday at morning.',
      'The interview is scheduled in Monday on morning.',
    ],
    correctIndex: 0,
    explanation: 'Days take "on" (on Monday); morning/afternoon/evening take "in" (in the morning).',
  },
  {
    id: 'gf-8',
    tag: 'Stative Verbs',
    broken: 'I am knowing him since college.',
    options: [
      'I have known him since college.',
      'I am knowing him for college.',
      'I know him since college.',
      'I was knowing him since college.',
    ],
    correctIndex: 0,
    explanation: '"Know" is a stative verb (no -ing), and "since college" calls for Present Perfect ("have known").',
  },
  {
    id: 'gf-9',
    tag: 'There Is vs There Are',
    broken: 'There is many reasons to practice speaking daily.',
    options: [
      'There are many reasons to practice speaking daily.',
      'There is much reasons to practice speaking daily.',
      'There have many reasons to practice speaking daily.',
      'There was many reasons to practice speaking daily.',
    ],
    correctIndex: 0,
    explanation: 'Because "many reasons" is plural, use "There are".',
  },
  {
    id: 'gf-10',
    tag: 'Everyone Singular',
    broken: 'Everyone in the batch are practicing mock tests.',
    options: [
      'Everyone in the batch is practicing mock tests.',
      'Everyone in the batch were practicing mock tests.',
      'Everyone in the batch have practicing mock tests.',
      'Everyone in the batch are practice mock tests.',
    ],
    correctIndex: 0,
    explanation: '"Everyone / Everybody / Someone" always takes a singular verb ("is").',
  },
  {
    id: 'gf-11',
    tag: 'Indirect Question Order',
    broken: 'Could you tell me where is the seminar hall?',
    options: [
      'Could you tell me where the seminar hall is?',
      'Could you tell me where is seminar hall?',
      'Could you tell me that where is the seminar hall?',
      'Tell me where is the seminar hall located?',
    ],
    correctIndex: 0,
    explanation: 'Inside an indirect question ("Could you tell me..."), put the subject before the verb ("where the seminar hall is").',
  },
  {
    id: 'gf-12',
    tag: 'Much vs Many',
    broken: 'How much questions did you solve today?',
    options: [
      'How many questions did you solve today?',
      'How many question did you solve today?',
      'How much question did you solve today?',
      'How lot of questions did you solve today?',
    ],
    correctIndex: 0,
    explanation: 'Use "many" for countable plural nouns (questions) and "much" for uncountable nouns (water, time).',
  },
  {
    id: 'gf-13',
    tag: 'Used to vs Be Used to',
    broken: 'I am used to speak English with my friends now.',
    options: [
      'I am used to speaking English with my friends now.',
      'I am use to speak English with my friends now.',
      'I used to speaking English with my friends now.',
      'I am used to spoke English with my friends now.',
    ],
    correctIndex: 0,
    explanation: '"Be used to" (meaning comfortable with) is always followed by Verb-ing ("speaking").',
  },
  {
    id: 'gf-14',
    tag: 'Past Habit (Used to)',
    broken: 'Did you used to live near the metro station?',
    options: [
      'Did you use to live near the metro station?',
      'Did you use to living near the metro station?',
      'Were you used to live near the metro station?',
      'Do you used to live near the metro station?',
    ],
    correctIndex: 0,
    explanation: 'After "Did", drop the -d: say "Did you use to + V1?".',
  },
  {
    id: 'gf-15',
    tag: 'Past Perfect Order',
    broken: 'When we reached the theater, the movie already started.',
    options: [
      'When we reached the theater, the movie had already started.',
      'When we had reached the theater, the movie started already.',
      'When we reached the theater, the movie has already started.',
      'When we reach the theater, the movie had already started.',
    ],
    correctIndex: 0,
    explanation: 'The earlier of two past actions (the movie starting before you arrived) takes Past Perfect ("had started").',
  },
  {
    id: 'gf-16',
    tag: 'Future Perfect Deadline',
    broken: 'By next Sunday, I will complete all five mock tests.',
    options: [
      'By next Sunday, I will have completed all five mock tests.',
      'By next Sunday, I will completed all five mock tests.',
      'By next Sunday, I have completed all five mock tests.',
      'By next Sunday, I am completing all five mock tests.',
    ],
    correctIndex: 0,
    explanation: 'Actions completed BEFORE a future deadline ("By next Sunday") use Future Perfect ("will have + V3").',
  },
  {
    id: 'gf-17',
    tag: 'Question Tag',
    broken: 'You practice speaking every morning, isn’t it?',
    options: [
      'You practice speaking every morning, don’t you?',
      'You practice speaking every morning, aren’t you?',
      'You practice speaking every morning, didn’t you?',
      'You practice speaking every morning, isn’t it?',
    ],
    correctIndex: 0,
    explanation: 'Simple Present ("You practice...") uses "don’t you?" — avoid using "isn’t it?" for every sentence.',
  },
  {
    id: 'gf-18',
    tag: 'Look Forward To + -ing',
    broken: 'I look forward to meet you at the conference.',
    options: [
      'I look forward to meeting you at the conference.',
      'I look forward to met you at the conference.',
      'I looking forward to meet you at the conference.',
      'I look forward for meeting you at the conference.',
    ],
    correctIndex: 0,
    explanation: '"Look forward to" takes Verb-ing ("to meeting").',
  },
  {
    id: 'gf-19',
    tag: 'Double Comparative Trap',
    broken: 'This explanation is more clearer than the earlier one.',
    options: [
      'This explanation is clearer than the earlier one.',
      'This explanation is most clearer than the earlier one.',
      'This explanation is more clearful than the earlier one.',
      'This explanation is clearest than the earlier one.',
    ],
    correctIndex: 0,
    explanation: 'Never use "more" + "-er" together ("more clearer" → "clearer").',
  },
  {
    id: 'gf-20',
    tag: 'Said vs Told',
    broken: 'He told that he would join the call at 5 PM.',
    options: [
      'He said that he would join the call at 5 PM.',
      'He told to that he would join the call at 5 PM.',
      'He said me that he would join the call at 5 PM.',
      'He told he will joining the call at 5 PM.',
    ],
    correctIndex: 0,
    explanation: 'Use "said that..." (without a person) or "told me that..." (with a person).',
  },
  {
    id: 'gf-21',
    tag: 'Yet vs Already',
    broken: 'Have you finished your lunch still?',
    options: [
      'Have you finished your lunch yet?',
      'Have you finished your lunch until?',
      'Did you finished your lunch yet?',
      'Have you finishing your lunch yet?',
    ],
    correctIndex: 0,
    explanation: 'Questions asking if something expected has happened use "yet" at the end.',
  },
  {
    id: 'gf-22',
    tag: 'Too vs Enough Order',
    broken: 'This microphone is enough loud for the room.',
    options: [
      'This microphone is loud enough for the room.',
      'This microphone is enough louder for the room.',
      'This microphone is too enough loud for the room.',
      'This microphone is loudly enough for the room.',
    ],
    correctIndex: 0,
    explanation: '"Enough" always goes AFTER an adjective ("loud enough").',
  },
];
