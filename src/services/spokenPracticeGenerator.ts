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

const ADDITIONAL_UNIQUE_FILL_BLANKS: FillBlankItem[] = [
  {
    id: 'fb-36',
    context: 'Asking for a rough estimate',
    speakerA: 'How long will the website migration take?',
    speakerBTemplate: 'Just a _____ figure — probably three to four hours.',
    options: ['ballpark', 'tactful', 'concise', 'hesitant'],
    correctIndex: 0,
    explanation: '"Ballpark figure" means a practical, rough estimate.',
  },
  {
    id: 'fb-37',
    context: 'Finding a bright side in a setback',
    speakerA: 'Our outdoor meetup got rained out at the last minute.',
    speakerBTemplate: 'True, though the _____ is everyone moved inside and talked longer!',
    options: ['silver lining', 'top of head', 'same page', 'cold shoulder'],
    correctIndex: 0,
    explanation: '"Silver lining" points to a positive outcome inside a disappointing situation.',
  },
  {
    id: 'fb-38',
    context: 'Taking time before a big decision',
    speakerA: 'Do you want to accept the relocation offer right now?',
    speakerBTemplate: 'It’s a big move — let me _____ on it and call you tomorrow.',
    options: ['sleep', 'wrap', 'cut', 'touch'],
    correctIndex: 0,
    explanation: '"Sleep on it" means thinking calmly overnight before deciding.',
  },
  {
    id: 'fb-39',
    context: 'Owning a small mistake without excuses',
    speakerA: 'Hey, the report still has last month’s date in the header.',
    speakerBTemplate: 'That’s _____ me — good catch! Updating it right now.',
    options: ['on', 'for', 'over', 'about'],
    correctIndex: 0,
    explanation: '"That’s on me" takes clean, direct ownership of a small oversight.',
  },
  {
    id: 'fb-40',
    context: 'Getting a delayed plan moving again',
    speakerA: 'We fell two days behind after the server outage.',
    speakerBTemplate: 'No worries — if we pair up today, we’ll be right back on _____.',
    options: ['track', 'loop', 'board', 'station'],
    correctIndex: 0,
    explanation: '"Back on track" means returning to normal schedule and momentum.',
  },
  {
    id: 'fb-41',
    context: 'Restaurant dietary preference',
    speakerA: 'Would you like the spicy dressing mixed into your bowl?',
    speakerBTemplate: 'Could I actually get it on the _____, please?',
    options: ['side', 'loop', 'edge', 'chase'],
    correctIndex: 0,
    explanation: '"On the side" asks for sauce or dressing served separately.',
  },
  {
    id: 'fb-42',
    context: 'Reacting to an unexpected opportunity',
    speakerA: 'The conference organizers just invited you to host a panel!',
    speakerBTemplate: 'Whoa, that came completely out of the _____!',
    options: ['blue', 'loop', 'track', 'chase'],
    correctIndex: 0,
    explanation: '"Out of the blue" means completely unexpected.',
  },
  {
    id: 'fb-43',
    context: 'Agreeing with an exact diagnosis',
    speakerA: 'Our bottleneck isn’t effort — it’s unclear ownership.',
    speakerBTemplate: 'You hit the _____ on the head!',
    options: ['nail', 'hang', 'weight', 'ballpark'],
    correctIndex: 0,
    explanation: '"Hit the nail on the head" means stating the exact root truth.',
  },
  {
    id: 'fb-44',
    context: 'Understanding a tricky topic',
    speakerA: 'Conditional probability felt confusing at first.',
    speakerBTemplate: 'Yeah, it takes a minute to _____ your head around it, then it clicks.',
    options: ['wrap', 'break', 'cut', 'call'],
    correctIndex: 0,
    explanation: '"Wrap your head around" means finally grasping a complex idea.',
  },
  {
    id: 'fb-45',
    context: 'Testing an idea from the opposite angle',
    speakerA: 'Everyone is sure this new pricing tier will double signups.',
    speakerBTemplate: 'Just to play _____’s advocate, what if existing users downgrade?',
    options: ['devil', 'angel', 'mentor', 'judge'],
    correctIndex: 0,
    explanation: '"Play devil’s advocate" tests an idea by raising a constructive counter-argument.',
  },
  {
    id: 'fb-46',
    context: 'Accepting an offered seat or room',
    speakerA: 'We have a quiet window table ready right now.',
    speakerBTemplate: 'That looks great — we’ll _____ it, thank you!',
    options: ['take', 'elaborate', 'resonate', 'clarify'],
    correctIndex: 0,
    explanation: '"We’ll take it" cleanly accepts an offered table, seat, or room.',
  },
];

const ADDITIONAL_UNIQUE_MCQS: SpokenMcqItem[] = [
  {
    id: 'sm-25',
    tag: 'Indirect Questions',
    question: 'Which phrasing is smoother and more polite when asking a stranger for the time or gate?',
    options: [
      'Tell me where is Gate 12?',
      'Do you happen to know where Gate 12 is?',
      'Where Gate 12 is located?',
      'Show me Gate 12 immediately.',
    ],
    correctIndex: 1,
    explanation: 'Indirect questions keep normal statement word order ("where Gate 12 is", not "where is Gate 12").',
  },
  {
    id: 'sm-26',
    tag: 'Hotel & Service',
    question: 'The Wi-Fi in your hotel room isn’t connecting. Best way to ask reception?',
    options: [
      'Your Wi-Fi is useless, fix now.',
      'I hate to bother you, but the Wi-Fi isn’t connecting in 304 — could someone take a look?',
      'Why is internet dead in this building?',
      'Give me free data because Wi-Fi broke.',
    ],
    correctIndex: 1,
    explanation: '"I hate to bother you, but..." stays polite while clearly stating the room number and ask.',
  },
  {
    id: 'sm-27',
    tag: 'Explaining Simply',
    question: 'A non-technical client looks confused by jargon. What is the best spoken bridge?',
    options: [
      'Think of it like an index in a book — in plain English, it lets us jump straight to the page.',
      'You need to read the engineering manual first.',
      'Never mind, it’s too complicated to explain.',
      'Let me repeat the exact same technical terms louder.',
    ],
    correctIndex: 0,
    explanation: 'Everyday analogies ("Think of it like...") + "In plain English..." make ideas click instantly.',
  },
  {
    id: 'sm-28',
    tag: 'Graceful Event Exit',
    question: 'You have chatted with someone for 10 minutes at a meetup and want to mingle. Best exit?',
    options: [
      'Okay, I’m bored now, bye.',
      'Look, someone more important just arrived.',
      'Really enjoyed chatting! I’m going to grab some water and mingle a bit — let’s stay in touch.',
      '*Walk away silently without saying goodbye*',
    ],
    correctIndex: 2,
    explanation: 'Appreciating the chat + giving a simple physical reason ("grab some water") ends warmly.',
  },
  {
    id: 'sm-29',
    tag: 'Salary Talk',
    question: 'How should you answer "What are your salary expectations?" in an interview?',
    options: [
      'Give me whatever maximum budget you have.',
      'I need double my current pay no matter what.',
      'Based on the role’s scope and market benchmarks, I’m targeting X–Y, and I’m open to the full package.',
      'Money doesn’t matter at all.',
    ],
    correctIndex: 2,
    explanation: 'Anchoring to role scope + market benchmarks sounds prepared and professional.',
  },
  {
    id: 'sm-30',
    tag: 'Delivery of Bad News',
    question: 'You need to tell a teammate their proposal wasn’t selected. Most tactful delivery?',
    options: [
      'They hated your idea and threw it out.',
      'The committee went with a simpler option for Q1, though they liked your retention metrics — let’s refine that piece for Q2.',
      'Your slides were too weak.',
      'Better luck next year.',
    ],
    correctIndex: 1,
    explanation: 'State the decision neutrally, highlight what worked, and point to a next step.',
  },
  {
    id: 'sm-31',
    tag: 'Exam / Action Verbs',
    question: 'Which spoken sentence uses the right verb collocation for sitting an exam?',
    options: [
      'I am giving my final exam tomorrow.',
      'I am taking my final exam tomorrow.',
      'I am throwing my final exam tomorrow.',
      'I am doing an exam paper tomorrow.',
    ],
    correctIndex: 1,
    explanation: 'Students "take" an exam; teachers/invigilators "give" an exam.',
  },
  {
    id: 'sm-32',
    tag: 'Tone Calibration',
    question: 'Which email/message opener sounds collaborative rather than accusatory?',
    options: [
      'Why haven’t you replied to my message yet?',
      'As I already told you twice before...',
      'Just checking in on this whenever you get a moment — happy to hop on a quick call if easier.',
      'You forgot to send the attachment again.',
    ],
    correctIndex: 2,
    explanation: '"Just checking in whenever you get a moment" avoids putting the reader on the defensive.',
  },
  {
    id: 'sm-33',
    tag: 'Restaurant & Ordering',
    question: 'Which is the clearest way to ask to split a restaurant bill?',
    options: [
      'Divide this paper into three parts.',
      'Could we split the bill evenly across three cards, please?',
      'Make separate money for all of us.',
      'Each person will pay separately, do it fast.',
    ],
    correctIndex: 1,
    explanation: '"Could we split the bill evenly..." is crisp and polite.',
  },
  {
    id: 'sm-34',
    tag: 'Doctor Consultation',
    question: 'How do you describe symptom duration clearly to a doctor?',
    options: [
      'Since three days my throat is paining.',
      'I’ve had a sore throat for the past three days, and it gets worse at night.',
      'My throat has pain from three days back.',
      'Throat is bad since Monday onwards.',
    ],
    correctIndex: 1,
    explanation: 'Use present perfect ("I’ve had X for three days") for symptoms that started in the past and continue now.',
  },
  {
    id: 'sm-35',
    tag: 'Transitions in Speech',
    question: 'Which phrase smoothly pivots to a contrasting point in a presentation?',
    options: [
      'That brings us to the flip side — while speed rose, error rates ticked up slightly.',
      'Now forget what I said and hear opposite.',
      'Contradicting myself now...',
      'Wait, another random thing is...',
    ],
    correctIndex: 0,
    explanation: '"That brings us to the flip side..." guides listeners clearly across a contrast.',
  },
  {
    id: 'sm-36',
    tag: 'Idioms in Conversation',
    question: 'What does "read between the lines" mean?',
    options: [
      'Use a ruler while reading a textbook.',
      'Understand the implied meaning that wasn’t explicitly spoken.',
      'Skip every alternate line in a passage.',
      'Read aloud very slowly.',
    ],
    correctIndex: 1,
    explanation: '"Read between the lines" means picking up unstated nuance or intention.',
  },
];

const ADDITIONAL_UNIQUE_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-9',
    title: 'Case 9: Negotiating an Unrealistic Deadline',
    situation: 'A stakeholder asks you to deliver a 5-day research report by tomorrow morning.',
    dilemma: 'How do you push back realistically without sounding unwilling to work?',
    choices: [
      {
        label: 'Say "Yes, no problem" and pull an all-nighter, turning in sloppy work.',
        tone: 'Over-promising',
        isBest: false,
        feedback: 'Burnout + low quality hurts both you and the project.',
      },
      {
        label: '"To give you accurate numbers, the full report needs until Thursday. If you need key takeaways tomorrow, I can send a 1-page executive brief by noon and the full deck Thursday."',
        tone: 'Constructive & Option-Based',
        isBest: true,
        feedback: 'Protects quality, explains why, and offers an immediate useful milestone.',
      },
      {
        label: '"That’s impossible, do it yourself."',
        tone: 'Hostile',
        isBest: false,
        feedback: 'Creates unnecessary friction.',
      },
    ],
    proTip: 'Pair every "no to the full scope" with a "yes to a smaller milestone".',
  },
  {
    id: 'cs-10',
    title: 'Case 10: Handling Public Criticism Calmly',
    situation: 'During a Q&A, someone sharply criticizes your recommendation in front of the group.',
    dilemma: 'How do you respond without getting defensive?',
    choices: [
      {
        label: 'Snap back and point out flaws in their own project.',
        tone: 'Defensive',
        isBest: false,
        feedback: 'Turns a technical Q&A into an ego battle.',
      },
      {
        label: '"That’s a fair challenge — the risk you mentioned is real. Here’s the safeguard we included, and I’d love to compare notes after if you have a better benchmark."',
        tone: 'Composed & Open',
        isBest: true,
        feedback: 'Disarms tension, answers with facts, and shows confidence.',
      },
      {
        label: 'Agree with everything even though their premise is wrong.',
        tone: 'Over-apologetic',
        isBest: false,
        feedback: 'Undermines sound analysis.',
      },
    ],
    proTip: 'Validating the valid part of a critique ("That’s a fair challenge") instantly lowers the room’s temperature.',
  },
  {
    id: 'cs-11',
    title: 'Case 11: Stepping Into a Heated Debate',
    situation: 'Two teammates are arguing in circles over two tools and eating up the entire meeting.',
    dilemma: 'How do you steer the conversation back to a decision?',
    choices: [
      {
        label: 'Pick one friend’s side loudly.',
        tone: 'Partisan',
        isBest: false,
        feedback: 'Escalates the standoff.',
      },
      {
        label: '"Both options solve speed differently. Can we list our top two decision criteria — cost and setup time — and score both in two minutes?"',
        tone: 'Facilitative Leadership',
        isBest: true,
        feedback: 'Shifts focus from personalities to objective criteria.',
      },
      {
        label: 'Wait silently until the meeting runs out of time.',
        tone: 'Passive',
        isBest: false,
        feedback: 'Leaves the team stuck without a decision.',
      },
    ],
    proTip: 'When a debate stalls, introduce a 2-criterion scorecard and a 2-minute timebox.',
  },
  {
    id: 'cs-12',
    title: 'Case 12: Following Up After Radio Silence',
    situation: 'You emailed a recruiter or professor a week ago and haven’t heard back.',
    dilemma: 'How do you nudge them politely without sounding annoyed?',
    choices: [
      {
        label: '"Why haven’t you replied to my email?"',
        tone: 'Demanding',
        isBest: false,
        feedback: 'Sounds impatient and entitled.',
      },
      {
        label: '"Hi [Name], bumping this to the top of your inbox in case it got buried — still very excited about [Topic] and happy to work around your schedule!"',
        tone: 'Warm & Low-Pressure',
        isBest: true,
        feedback: 'Assumes they’re busy ("in case it got buried") and makes replying effortless.',
      },
      {
        label: 'Send 5 messages across email, WhatsApp, and LinkedIn in one hour.',
        tone: 'Spammy',
        isBest: false,
        feedback: 'Overwhelms the recipient.',
      },
    ],
    proTip: '"In case this got buried" gives busy people a face-saving reason to reply.',
  },
];

const ADDITIONAL_UNIQUE_UPGRADES: SentenceUpgradeItem[] = [
  {
    id: 'up-13',
    tag: 'Polite Questions',
    awkward: 'What is your good name?',
    natural: 'May I ask your name? / I’m [Name], and you are?',
    why: '"Good name" is a literal translation; "May I ask your name?" sounds natural globally.',
  },
  {
    id: 'up-14',
    tag: 'Everyday Appliances',
    awkward: 'Please open the light / close the fan.',
    natural: 'Could you turn on the light / turn off the fan?',
    why: 'Use "turn on / turn off" (or "switch on / off") for lights, fans, and electronics.',
  },
  {
    id: 'up-15',
    tag: 'Academic & Exams',
    awkward: 'I am giving my exam next week.',
    natural: 'I’m taking my exam next week.',
    why: 'Candidates "take" exams; examiners or teachers "give" them.',
  },
  {
    id: 'up-16',
    tag: 'Health',
    awkward: 'I am having a headache since morning.',
    natural: 'I’ve had a headache since this morning.',
    why: 'Use "I’ve had" (not "I am having") for ongoing symptoms or ailments.',
  },
  {
    id: 'up-17',
    tag: 'Suggestions',
    awkward: 'Do one thing — send the file now.',
    natural: 'Here’s what we can do — could you send the file now?',
    why: '"Do one thing" can sound abrupt; "Here’s a quick idea / Here’s what we can do" sounds collaborative.',
  },
  {
    id: 'up-18',
    tag: 'Time Phrases',
    awkward: 'Three years back, I moved here.',
    natural: 'Three years ago, I moved here.',
    why: '"Years ago" is crisper and preferred over "years back" in formal and casual speech.',
  },
  {
    id: 'up-19',
    tag: 'Notifications',
    awkward: 'Kindly intimate me once it is done.',
    natural: 'Please let me know once it’s done.',
    why: '"Intimate" as a verb sounds archaic and awkward; "let me know" or "keep me posted" is modern.',
  },
  {
    id: 'up-20',
    tag: 'Filler Clean-Up',
    awkward: 'Actually speaking, I prefer morning study.',
    natural: 'Honestly, I prefer studying in the morning.',
    why: '"Actually speaking" is non-standard; use "Honestly", "To be fair", or "In fact".',
  },
];

const UNIQUE_FILL_BLANKS: FillBlankItem[] = [
  ...FILL_BLANK_DRILLS,
  ...EXTRA_FILL_BLANKS,
  ...ADDITIONAL_UNIQUE_FILL_BLANKS,
];

const UNIQUE_SPOKEN_MCQS: SpokenMcqItem[] = [
  ...SPOKEN_MCQS,
  ...EXTRA_SPOKEN_MCQS,
  ...ADDITIONAL_UNIQUE_MCQS,
];

const UNIQUE_CASE_STUDIES: CaseStudyItem[] = [
  ...CASE_STUDIES,
  ...EXTRA_CASE_STUDIES,
  ...ADDITIONAL_UNIQUE_CASE_STUDIES,
];

const UNIQUE_UPGRADES: SentenceUpgradeItem[] = [
  ...SENTENCE_UPGRADES,
  ...ADDITIONAL_UNIQUE_UPGRADES,
];

export const TOTAL_FILL_BLANKS = UNIQUE_FILL_BLANKS.length;
export const TOTAL_SPOKEN_MCQS = UNIQUE_SPOKEN_MCQS.length;
export const TOTAL_CASE_STUDIES = UNIQUE_CASE_STUDIES.length;
export const TOTAL_UPGRADES = UNIQUE_UPGRADES.length;

export function getFillBlankAt(rawIndex: number): FillBlankItem {
  const index = ((rawIndex % TOTAL_FILL_BLANKS) + TOTAL_FILL_BLANKS) % TOTAL_FILL_BLANKS;
  return UNIQUE_FILL_BLANKS[index];
}

export function getSpokenMcqAt(rawIndex: number): SpokenMcqItem {
  const index = ((rawIndex % TOTAL_SPOKEN_MCQS) + TOTAL_SPOKEN_MCQS) % TOTAL_SPOKEN_MCQS;
  return UNIQUE_SPOKEN_MCQS[index];
}

export function getCaseStudyAt(rawIndex: number): CaseStudyItem {
  const index = ((rawIndex % TOTAL_CASE_STUDIES) + TOTAL_CASE_STUDIES) % TOTAL_CASE_STUDIES;
  return UNIQUE_CASE_STUDIES[index];
}

export function getUpgradePage(page: number, pageSize: number): SentenceUpgradeItem[] {
  const start = page * pageSize;
  return UNIQUE_UPGRADES.slice(start, start + pageSize);
}
