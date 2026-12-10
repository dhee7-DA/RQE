export interface DailyVocabItem {
  id: string;
  word: string;
  phonetic: string;
  pos: 'Verb' | 'Adj' | 'Noun' | 'Phrase';
  upgradeFrom: string;
  meaning: string;
  examples: [string, string];
}

export interface ConversationScenario {
  id: string;
  title: string;
  context: string;
  register: 'Professional' | 'Casual' | 'Interview / GD' | 'Everyday';
  keyPhrases: string[];
  dialogue: { speaker: string; line: string }[];
}

export interface SpokenExpression {
  id: string;
  phrase: string;
  register: 'Everyday' | 'Workplace' | 'Small Talk';
  meaning: string;
  example: string;
}

export interface SpeakingPromptItem {
  id: string;
  topic: string;
  cue: string;
  starter: string;
  targetWords: string[];
}

export interface FillBlankItem {
  id: string;
  context: string;
  speakerA: string;
  speakerBTemplate: string; // uses _____ for blank
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  situation: string;
  dilemma: string;
  choices: {
    label: string;
    tone: string;
    isBest: boolean;
    feedback: string;
  }[];
  proTip: string;
}

export interface SpokenMcqItem {
  id: string;
  tag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const DAILY_VOCAB_ITEMS: DailyVocabItem[] = [
  {
    id: 'dv-1',
    word: 'Articulate',
    phonetic: '/ɑːrˈtɪkjʊlət/',
    pos: 'Verb',
    upgradeFrom: 'say clearly',
    meaning: 'Express an idea or feeling clearly and effectively in speech.',
    examples: [
      'Take a pause before you articulate your main argument.',
      'She articulated the project roadmap in under two minutes.',
    ],
  },
  {
    id: 'dv-2',
    word: 'Spot-on',
    phonetic: '/ˌspɒt ˈɒn/',
    pos: 'Adj',
    upgradeFrom: 'very accurate / very good',
    meaning: 'Completely accurate or exactly right in conversation.',
    examples: [
      'Your summary of the article was spot-on.',
      'The timing of your question was spot-on.',
    ],
  },
  {
    id: 'dv-3',
    word: 'Swamped',
    phonetic: '/swɒmpt/',
    pos: 'Adj',
    upgradeFrom: 'very busy',
    meaning: 'Overwhelmed with a large amount of work or tasks.',
    examples: [
      'I am a bit swamped this morning — can we catch up at 4 PM?',
      'The support desk was swamped after the update.',
    ],
  },
  {
    id: 'dv-4',
    word: 'Straightforward',
    phonetic: '/ˌstreɪtˈfɔːrwərd/',
    pos: 'Adj',
    upgradeFrom: 'very easy / simple',
    meaning: 'Uncomplicated, clear, and easy to understand or do.',
    examples: [
      'The onboarding process was surprisingly straightforward.',
      'Let me give you a straightforward answer.',
    ],
  },
  {
    id: 'dv-5',
    word: 'Elaborate',
    phonetic: '/ɪˈlæbəreɪt/',
    pos: 'Verb',
    upgradeFrom: 'explain more',
    meaning: 'Add more detail or explain something further when asked.',
    examples: [
      'Could you elaborate on how you handled that deadline?',
      'I will elaborate on the second point with a quick example.',
    ],
  },
  {
    id: 'dv-6',
    word: 'Resonate',
    phonetic: '/ˈrezəneɪt/',
    pos: 'Verb',
    upgradeFrom: 'make sense / feel relatable',
    meaning: 'Connect deeply or feel meaningful and relatable to listeners.',
    examples: [
      'That story really resonated with the interview panel.',
      'Simple examples resonate better than technical jargon.',
    ],
  },
  {
    id: 'dv-7',
    word: 'Pragmatic',
    phonetic: '/præɡˈmætɪk/',
    pos: 'Adj',
    upgradeFrom: 'practical / realistic',
    meaning: 'Dealing with things sensibly and realistically rather than theoretically.',
    examples: [
      'Given our timeline, a pragmatic approach works best.',
      'She offered a pragmatic compromise that both teams accepted.',
    ],
  },
  {
    id: 'dv-8',
    word: 'Clarify',
    phonetic: '/ˈklærəfaɪ/',
    pos: 'Verb',
    upgradeFrom: 'make clear',
    meaning: 'Make a statement or situation less confused and clearly understood.',
    examples: [
      'Just to clarify, are we meeting on Tuesday or Wednesday?',
      'Let me clarify what I meant earlier.',
    ],
  },
  {
    id: 'dv-9',
    word: 'Hesitant',
    phonetic: '/ˈhezɪtənt/',
    pos: 'Adj',
    upgradeFrom: 'not sure / scared to speak',
    meaning: 'Tentative, unsure, or slow in acting or speaking.',
    examples: [
      'I used to be hesitant to speak up in group discussions.',
      'He sounded hesitant at first, then gained confidence.',
    ],
  },
  {
    id: 'dv-10',
    word: 'Concise',
    phonetic: '/kənˈsaɪs/',
    pos: 'Adj',
    upgradeFrom: 'short and clear',
    meaning: 'Giving a lot of information clearly and in a few words.',
    examples: [
      'Keep your self-introduction concise — around 45 seconds.',
      'A concise answer shows clarity of thought.',
    ],
  },
  {
    id: 'dv-11',
    word: 'Acknowledge',
    phonetic: '/əkˈnɒlɪdʒ/',
    pos: 'Verb',
    upgradeFrom: 'say thank you / accept',
    meaning: 'Recognize or show appreciation for someone’s point or effort.',
    examples: [
      'I appreciate you bringing that up — it is a valid concern.',
      'Always acknowledge the previous speaker before adding your view.',
    ],
  },
  {
    id: 'dv-12',
    word: 'Perspective',
    phonetic: '/pərˈspektɪv/',
    pos: 'Noun',
    upgradeFrom: 'point of view / opinion',
    meaning: 'A particular attitude toward or way of regarding something.',
    examples: [
      'From a customer’s perspective, speed matters most.',
      'Hearing another perspective changed how I looked at the issue.',
    ],
  },
  {
    id: 'dv-13',
    word: 'Reassure',
    phonetic: '/ˌriːəˈʃʊr/',
    pos: 'Verb',
    upgradeFrom: 'make someone feel calm',
    meaning: 'Remove someone’s doubts or fears by speaking calmly and clearly.',
    examples: [
      'Let me reassure you that your application is on track.',
      'A calm tone helps reassure nervous clients.',
    ],
  },
  {
    id: 'dv-14',
    word: 'Catch up',
    phonetic: '/kætʃ ʌp/',
    pos: 'Phrase',
    upgradeFrom: 'talk after a long time',
    meaning: 'Talk with someone to learn the latest news or updates.',
    examples: [
      'Let’s grab coffee this weekend and catch up!',
      'I need ten minutes to catch up on today’s messages.',
    ],
  },
  {
    id: 'dv-15',
    word: 'Spontaneous',
    phonetic: '/spɒnˈteɪniəs/',
    pos: 'Adj',
    upgradeFrom: 'unplanned / natural',
    meaning: 'Happening naturally without being scripted or forced.',
    examples: [
      'Spontaneous conversations feel much warmer than memorized lines.',
      'We made a spontaneous plan to visit the book fair.',
    ],
  },
  {
    id: 'dv-16',
    word: 'Tactful',
    phonetic: '/ˈtæktfəl/',
    pos: 'Adj',
    upgradeFrom: 'polite when saying hard things',
    meaning: 'Careful not to offend or upset someone when giving feedback.',
    examples: [
      'She found a tactful way to point out the calculation error.',
      'Being tactful builds trust even during disagreements.',
    ],
  },
  {
    id: 'dv-17',
    word: 'Overwhelmed',
    phonetic: '/ˌoʊvərˈwelmd/',
    pos: 'Adj',
    upgradeFrom: 'having too much stress',
    meaning: 'Feeling overloaded by too many tasks or emotions at once.',
    examples: [
      'When I feel overwhelmed, I break my checklist into three small wins.',
      'New speakers often feel overwhelmed in fast group discussions.',
    ],
  },
  {
    id: 'dv-18',
    word: 'Follow up',
    phonetic: '/ˈfɒloʊ ʌp/',
    pos: 'Phrase',
    upgradeFrom: 'ask again later',
    meaning: 'Check in again or take a second action after an earlier conversation.',
    examples: [
      'I’m following up on the email I sent on Monday.',
      'Good follow-up questions show you were genuinely listening.',
    ],
  },
  {
    id: 'dv-19',
    word: 'Recap',
    phonetic: '/ˈriːkæp/',
    pos: 'Verb',
    upgradeFrom: 'say again briefly',
    meaning: 'Summarize the main points at the end of a talk or meeting.',
    examples: [
      'Let’s quickly recap the three action items before we wrap up.',
      'That two-minute recap kept everyone on the same page.',
    ],
  },
  {
    id: 'dv-20',
    word: 'Cope',
    phonetic: '/koʊp/',
    pos: 'Verb',
    upgradeFrom: 'handle stress',
    meaning: 'Deal effectively with something difficult or stressful.',
    examples: [
      'Taking short breaks helps me cope with long study hours.',
      'How did the team cope with the sudden deadline shift?',
    ],
  },
  {
    id: 'dv-21',
    word: 'Hectic',
    phonetic: '/ˈhektɪk/',
    pos: 'Adj',
    upgradeFrom: 'very busy and rushed',
    meaning: 'Full of nonstop activity and tight schedules.',
    examples: [
      'Monday mornings are usually hectic, so let’s chat Tuesday afternoon.',
      'Even on a hectic day, take ten minutes to review your mistakes.',
    ],
  },
  {
    id: 'dv-22',
    word: 'Genuinely',
    phonetic: '/ˈdʒenjuɪnli/',
    pos: 'Phrase',
    upgradeFrom: 'really / truly',
    meaning: 'In a sincere, honest, and heartfelt way.',
    examples: [
      'I genuinely appreciate you walking me through that step again.',
      'Listeners notice when you are genuinely curious.',
    ],
  },
  {
    id: 'dv-23',
    word: 'Insightful',
    phonetic: '/ˈɪnsaɪtfəl/',
    pos: 'Adj',
    upgradeFrom: 'very smart / deep',
    meaning: 'Showing a clear, deep understanding of a situation.',
    examples: [
      'That was a really insightful question about customer retention.',
      'Her feedback on pacing was super insightful.',
    ],
  },
  {
    id: 'dv-24',
    word: 'Blunt',
    phonetic: '/blʌnt/',
    pos: 'Adj',
    upgradeFrom: 'rude / too direct',
    meaning: 'Speaking very directly without softening your words.',
    examples: [
      'Sorry to be blunt, but this slide needs a clearer headline.',
      'Adding "If I’m not mistaken" keeps feedback honest without sounding blunt.',
    ],
  },
];

export const CONVERSATION_SCENARIOS: ConversationScenario[] = [
  {
    id: 'conv-interview',
    title: 'Interview & GD Self-Introduction',
    context: 'Confident, natural 45-second opening without sounding memorized.',
    register: 'Interview / GD',
    keyPhrases: ['Currently focused on...', 'What draws me to...', 'A quick highlight...'],
    dialogue: [
      { speaker: 'Interviewer', line: 'Tell me a little bit about yourself.' },
      {
        speaker: 'You',
        line: 'Sure! I’m currently preparing for competitive management exams while sharpening my analytical and communication skills.',
      },
      {
        speaker: 'You',
        line: 'What draws me to this role is solving structured problems under time pressure and collaborating clearly with a team.',
      },
      { speaker: 'Interviewer', line: 'What would you say is your biggest strength?' },
      {
        speaker: 'You',
        line: 'Staying calm and breaking complex tasks into clear, manageable steps.',
      },
    ],
  },
  {
    id: 'conv-disagree',
    title: 'Polite Disagreement in Discussion',
    context: 'Disagreeing respectfully in a meeting or Group Discussion.',
    register: 'Professional',
    keyPhrases: ['I see where you’re coming from, though...', 'Building on that point...', 'Another angle to consider...'],
    dialogue: [
      { speaker: 'Colleague', line: 'I think we should launch without running another round of testing.' },
      {
        speaker: 'You',
        line: 'I see where you’re coming from — speed matters. That said, another angle to consider is the cost of fixing bugs after launch.',
      },
      {
        speaker: 'You',
        line: 'Could we compromise with a focused 24-hour smoke test before shipping?',
      },
      { speaker: 'Colleague', line: 'Fair point. Twenty-four hours is manageable.' },
    ],
  },
  {
    id: 'conv-buying-time',
    title: 'Buying Time & Thinking Out Loud',
    context: 'Natural filler replacements instead of saying "uhh" or freezing.',
    register: 'Casual',
    keyPhrases: ['That’s a great question — let me think...', 'Off the top of my head...', 'The way I see it...'],
    dialogue: [
      { speaker: 'Friend', line: 'Which habit improved your focus the most this year?' },
      {
        speaker: 'You',
        line: 'That’s a great question — let me think for a second.',
      },
      {
        speaker: 'You',
        line: 'Off the top of my head, doing a 25-minute distraction-free sprint every morning made the biggest difference.',
      },
    ],
  },
  {
    id: 'conv-smalltalk',
    title: 'Natural Small Talk & Follow-ups',
    context: 'Keeping conversations flowing effortlessly using open-ended follow-ups.',
    register: 'Casual',
    keyPhrases: ['How has your week been treating you?', 'What got you into that?', 'Sounds like a solid plan!'],
    dialogue: [
      { speaker: 'Alex', line: 'Hey! Long time no see. How have you been?' },
      {
        speaker: 'You',
        line: 'Doing well, thanks! A bit swamped with prep, but making steady progress. How has your week been treating you?',
      },
      { speaker: 'Alex', line: 'Pretty good — just started learning Python for data analysis.' },
      {
        speaker: 'You',
        line: 'Oh nice! What got you into that? Are you building a project with it?',
      },
    ],
  },
  {
    id: 'conv-cafe',
    title: 'Ordering at a Café & Polite Requests',
    context: 'Warm, natural everyday phrasing instead of blunt commands.',
    register: 'Everyday',
    keyPhrases: ['Could I please get...', 'Would it be possible to...', 'No rush at all!'],
    dialogue: [
      { speaker: 'Barista', line: 'Hi there! What can I get started for you today?' },
      {
        speaker: 'You',
        line: 'Hey! Could I please get a medium iced americano with less ice?',
      },
      { speaker: 'Barista', line: 'Of course. Anything else — maybe a sandwich or pastry?' },
      {
        speaker: 'You',
        line: 'Just the coffee for now, thanks! Also, would it be possible to get a cup of tap water on the side?',
      },
    ],
  },
  {
    id: 'conv-phone',
    title: 'Scheduling & Rescheduling a Call',
    context: 'Clear, courteous phone/Zoom scheduling without sounding awkward.',
    register: 'Professional',
    keyPhrases: ['Does Thursday afternoon work for you?', 'Something urgent came up...', 'I’ll send over a calendar invite.'],
    dialogue: [
      { speaker: 'You', line: 'Hi Maya, thanks for taking my call. Do you have two minutes?' },
      { speaker: 'Maya', line: 'Sure, go ahead.' },
      {
        speaker: 'You',
        line: 'Something urgent came up for tomorrow morning, so could we push our 10 AM sync to Thursday afternoon?',
      },
      { speaker: 'Maya', line: 'Thursday at 3 PM works for me.' },
      {
        speaker: 'You',
        line: 'Perfect — I’ll update the calendar invite right away. Thanks for being flexible!',
      },
    ],
  },
  {
    id: 'conv-clarify',
    title: 'Asking Someone to Repeat or Slow Down',
    context: 'Polite ways to clarify when someone speaks fast or uses jargon.',
    register: 'Everyday',
    keyPhrases: ['Sorry, I didn’t quite catch that.', 'Could you walk me through that part again?', 'Just to make sure I understood...'],
    dialogue: [
      { speaker: 'Speaker', line: 'So we’ll amortize the Q3 variance across the auxiliary ledger.' },
      {
        speaker: 'You',
        line: 'Sorry, I didn’t quite catch that last part. Could you explain what you mean by "amortize the variance" in plain terms?',
      },
      { speaker: 'Speaker', line: 'Sure — we’re basically spreading the extra cost evenly over three months.' },
      {
        speaker: 'You',
        line: 'Got it! Just to make sure I understood, each month takes one-third of the cost, right?',
      },
    ],
  },
  {
    id: 'conv-gd-enter',
    title: 'Entering a Fast Group Discussion',
    context: 'Jumping in smoothly without interrupting rudely.',
    register: 'Interview / GD',
    keyPhrases: ['If I may add to what Priya mentioned...', 'Building on that thought...', 'Let’s look at the numbers too...'],
    dialogue: [
      { speaker: 'Priya', line: 'Remote work definitely lowers office overhead for startups.' },
      {
        speaker: 'You',
        line: 'If I may add to what Priya just mentioned — while it lowers rent, onboarding junior teammates takes more structured effort.',
      },
      {
        speaker: 'You',
        line: 'So a hybrid model often gives teams the best balance of cost savings and mentorship.',
      },
    ],
  },
  {
    id: 'conv-feedback',
    title: 'Giving & Receiving Constructive Feedback',
    context: 'Keeping feedback specific, tactful, and action-oriented.',
    register: 'Professional',
    keyPhrases: ['One thing that worked really well...', 'One small tweak I’d suggest...', 'Thanks — I’ll work on that!'],
    dialogue: [
      { speaker: 'Teammate', line: 'How did my practice presentation sound?' },
      {
        speaker: 'You',
        line: 'Your opening hook was super engaging, and your slides were very clean.',
      },
      {
        speaker: 'You',
        line: 'One small tweak I’d suggest is pausing for two seconds after your key chart so the audience can absorb the numbers.',
      },
      { speaker: 'Teammate', line: 'That’s really helpful — I’ll practice that pause!' },
    ],
  },
  {
    id: 'conv-travel',
    title: 'Asking for Directions & Travel Help',
    context: 'Quick, friendly street and transit conversations.',
    register: 'Everyday',
    keyPhrases: ['Excuse me, do you happen to know...', 'Is it within walking distance?', 'I really appreciate it!'],
    dialogue: [
      {
        speaker: 'You',
        line: 'Excuse me, do you happen to know if the metro station is within walking distance from here?',
      },
      { speaker: 'Local', line: 'Yes, just walk two blocks straight and turn left at the pharmacy.' },
      {
        speaker: 'You',
        line: 'Two blocks straight, then left at the pharmacy. Got it — I really appreciate it!',
      },
    ],
  },
  {
    id: 'conv-networking',
    title: 'Networking at an Event or Meetup',
    context: 'Warm openers and graceful exits at events.',
    register: 'Casual',
    keyPhrases: ['What brought you to today’s session?', 'It was great chatting with you!', 'Let’s stay in touch.'],
    dialogue: [
      {
        speaker: 'You',
        line: 'Hi! I’m Aarav. What brought you to today’s workshop?',
      },
      { speaker: 'Jordan', line: 'I’m exploring product analytics roles. How about you?' },
      {
        speaker: 'You',
        line: 'Same here — I loved the case study on retention. It was great chatting with you; let’s connect on LinkedIn!',
      },
    ],
  },
  {
    id: 'conv-decline',
    title: 'Saying "No" Politely Without Guilt',
    context: 'Protecting your time while keeping relationships positive.',
    register: 'Professional',
    keyPhrases: ['I’d love to help, but my plate is full right now.', 'Can I revisit this next week?', 'Thanks for thinking of me!'],
    dialogue: [
      { speaker: 'Peer', line: 'Hey, could you review my 40-page draft tonight?' },
      {
        speaker: 'You',
        line: 'Thanks for thinking of me! I’d love to help, but my plate is completely full with a mock deadline tonight.',
      },
      {
        speaker: 'You',
        line: 'If you still need a second pair of eyes on Saturday morning, I’d be happy to look over the executive summary.',
      },
    ],
  },
];

export const SPOKEN_EXPRESSIONS: SpokenExpression[] = [
  {
    id: 'exp-1',
    phrase: 'Figure out',
    register: 'Everyday',
    meaning: 'Understand or solve something after thinking about it.',
    example: 'Give me five minutes — I’ll figure out why the total is off.',
  },
  {
    id: 'exp-2',
    phrase: 'On the same page',
    register: 'Workplace',
    meaning: 'Sharing the exact same understanding or agreement.',
    example: 'Let’s recap the steps so everyone is on the same page.',
  },
  {
    id: 'exp-3',
    phrase: 'Wrap up',
    register: 'Workplace',
    meaning: 'Finish or bring a meeting, task, or session to a close.',
    example: 'Let’s wrap up this section and take a quick break.',
  },
  {
    id: 'exp-4',
    phrase: 'Get the hang of',
    register: 'Everyday',
    meaning: 'Learn the trick or become comfortable doing something.',
    example: 'Syllogisms feel tricky at first, but you’ll get the hang of them quickly.',
  },
  {
    id: 'exp-5',
    phrase: 'Touch base',
    register: 'Workplace',
    meaning: 'Briefly connect or check in with someone for an update.',
    example: 'I’ll touch base with you tomorrow afternoon once I review the notes.',
  },
  {
    id: 'exp-6',
    phrase: 'Cut to the chase',
    register: 'Everyday',
    meaning: 'Skip unnecessary details and get straight to the main point.',
    example: 'To cut to the chase, we need higher accuracy before increasing speed.',
  },
  {
    id: 'exp-7',
    phrase: 'Break the ice',
    register: 'Small Talk',
    meaning: 'Say or do something to relieve tension and start conversation.',
    example: 'A quick friendly question helps break the ice before a discussion.',
  },
  {
    id: 'exp-8',
    phrase: 'Call it a day',
    register: 'Everyday',
    meaning: 'Stop working on something for the rest of the day.',
    example: 'We’ve solved 50 questions — let’s call it a day and review tomorrow.',
  },
  {
    id: 'exp-9',
    phrase: 'Off the top of my head',
    register: 'Everyday',
    meaning: 'From immediate memory without checking notes first.',
    example: 'Off the top of my head, I’d say around 60% of the class attended.',
  },
  {
    id: 'exp-10',
    phrase: 'Play it by ear',
    register: 'Small Talk',
    meaning: 'Decide what to do as a situation unfolds rather than planning rigidly.',
    example: 'Let’s finish the afternoon session first and play dinner by ear.',
  },
  {
    id: 'exp-11',
    phrase: 'Keep someone in the loop',
    register: 'Workplace',
    meaning: 'Keep someone informed and updated about ongoing progress.',
    example: 'Please keep me in the loop once the client confirms the date.',
  },
  {
    id: 'exp-12',
    phrase: 'Give someone the benefit of the doubt',
    register: 'Everyday',
    meaning: 'Assume someone has good intentions until proven otherwise.',
    example: 'He might just be stuck in traffic — let’s give him the benefit of the doubt.',
  },
  {
    id: 'exp-13',
    phrase: 'Make sense',
    register: 'Everyday',
    meaning: 'Be logical, clear, and easy to understand.',
    example: 'Your explanation of the ratio shortcut finally makes sense!',
  },
  {
    id: 'exp-14',
    phrase: 'In the long run',
    register: 'Everyday',
    meaning: 'Over a longer period of time in the future.',
    example: 'Speaking aloud for 15 minutes daily pays off hugely in the long run.',
  },
  {
    id: 'exp-15',
    phrase: 'At the end of the day',
    register: 'Everyday',
    meaning: 'When everything is considered; ultimately.',
    example: 'At the end of the day, clarity matters far more than fancy words.',
  },
  {
    id: 'exp-16',
    phrase: 'Bear in mind',
    register: 'Workplace',
    meaning: 'Remember or keep an important fact in consideration.',
    example: 'Bear in mind that we have negative marking on wrong guesses.',
  },
  {
    id: 'exp-17',
    phrase: 'Take a shot at',
    register: 'Small Talk',
    meaning: 'Try doing something, even if you aren’t 100% sure yet.',
    example: 'I haven’t solved a seating puzzle in months, but I’ll take a shot at it!',
  },
  {
    id: 'exp-18',
    phrase: 'Run out of',
    register: 'Everyday',
    meaning: 'Use up all of something (time, patience, battery, ideas).',
    example: 'I’m trying to improve my pace so I don’t run out of time in Quant.',
  },
];

export const FILL_BLANK_DRILLS: FillBlankItem[] = [
  {
    id: 'fb-1',
    context: 'Declining a last-minute meeting politely',
    speakerA: 'Hey, can we jump on a 45-minute call right now?',
    speakerBTemplate: 'I’m a bit _____ this morning — could we touch base at 4 PM instead?',
    options: ['swamped', 'hesitant', 'concise', 'spontaneous'],
    correctIndex: 0,
    explanation: '"Swamped" naturally means very busy or overloaded with tasks.',
  },
  {
    id: 'fb-2',
    context: 'Asking a speaker to explain further',
    speakerA: 'Our new strategy focuses on regional retention.',
    speakerBTemplate: 'That sounds promising. Could you _____ on how we’ll measure retention?',
    options: ['reassure', 'elaborate', 'clarify', 'wrap up'],
    correctIndex: 1,
    explanation: '"Elaborate on" means to give more detail about a point.',
  },
  {
    id: 'fb-3',
    context: 'Confirming everyone understands the plan',
    speakerA: 'Wait, are we submitting the report today or Friday?',
    speakerBTemplate: 'Friday at 5 PM. Let’s do a quick recap so everyone is _____.',
    options: ['off the hook', 'on the same page', 'calling it a day', 'cutting corners'],
    correctIndex: 1,
    explanation: '"On the same page" means sharing the exact same understanding.',
  },
  {
    id: 'fb-4',
    context: 'Checking a detail politely',
    speakerA: 'Send the invoice to the finance alias before noon.',
    speakerBTemplate: 'Just to _____, is that finance@company.com or billing@company.com?',
    options: ['resonate', 'clarify', 'acknowledge', 'hesitate'],
    correctIndex: 1,
    explanation: '"Just to clarify" is the cleanest spoken opener for verifying details.',
  },
  {
    id: 'fb-5',
    context: 'Encouraging a friend learning a new skill',
    speakerA: 'I keep making silly mistakes in Mental Math sprints.',
    speakerBTemplate: 'Don’t worry — practice for a week and you’ll _____ it quickly.',
    options: ['get the hang of', 'call it a day', 'break the ice', 'play it by ear'],
    correctIndex: 0,
    explanation: '"Get the hang of" means to learn the knack or become comfortable with something.',
  },
  {
    id: 'fb-6',
    context: 'Praising an accurate summary',
    speakerA: 'So the bottleneck isn’t traffic — it’s our checkout latency.',
    speakerBTemplate: 'That diagnosis is _____. Let’s focus on fixing checkout speed first.',
    options: ['pragmatic', 'spot-on', 'tactful', 'overwhelmed'],
    correctIndex: 1,
    explanation: '"Spot-on" means completely accurate or exactly right.',
  },
  {
    id: 'fb-7',
    context: 'Entering a Group Discussion smoothly',
    speakerA: 'AI tools definitely speed up first-draft writing.',
    speakerBTemplate: 'If I may _____ what Riya said, human editing is still vital for accuracy.',
    options: ['build on', 'cut to', 'figure out', 'wrap up'],
    correctIndex: 0,
    explanation: '"Build on" acknowledges the previous speaker while adding your own point.',
  },
  {
    id: 'fb-8',
    context: 'Finishing a long study session',
    speakerA: 'We’ve reviewed 60 flashcards and two full DI sets.',
    speakerBTemplate: 'Great progress! Let’s _____ and continue fresh tomorrow.',
    options: ['call it a day', 'break the ice', 'touch base', 'follow up'],
    correctIndex: 0,
    explanation: '"Call it a day" means deciding to stop working after making good progress.',
  },
  {
    id: 'fb-9',
    context: 'Giving an immediate estimate without notes',
    speakerA: 'Roughly how many chapters are left in Quant?',
    speakerBTemplate: '_____, I’d say three or four, though let me check the tracker.',
    options: ['On the same page', 'Off the top of my head', 'To cut to the chase', 'In the loop'],
    correctIndex: 1,
    explanation: '"Off the top of my head" means answering from memory without checking notes.',
  },
  {
    id: 'fb-10',
    context: 'Handling a complex question calmly',
    speakerA: 'Why did the regional sales dip in Q2?',
    speakerBTemplate: 'To _____ — two major distributors delayed restocking until July.',
    options: ['cut to the chase', 'break the ice', 'play it by ear', 'catch up'],
    correctIndex: 0,
    explanation: '"Cut to the chase" skips filler and gets straight to the core reason.',
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: 'cs-1',
    title: 'Case 1: You Don’t Know an Interview Answer',
    situation: 'During a live interview, the panel asks about a technical regulation you have never studied.',
    dilemma: 'How do you respond without bluffing or freezing in silence?',
    choices: [
      {
        label: 'Make up a vague guess and hope they don’t probe deeper.',
        tone: 'Risky / Dishonest',
        isBest: false,
        feedback: 'Interviewers spot bluffing instantly and lose trust in your other answers.',
      },
      {
        label: '"I haven’t worked directly with that regulation yet, but based on adjacent rules, here’s how I’d approach it — and I’d verify the exact clause right after."',
        tone: 'Honest & Structured',
        isBest: true,
        feedback: 'Admits the gap with zero panic, shows structured reasoning, and demonstrates ownership.',
      },
      {
        label: '"Sorry, I have no idea." (Stop talking completely)',
        tone: 'Too abrupt',
        isBest: false,
        feedback: 'Honest, but misses the chance to show how you think through unfamiliar problems.',
      },
    ],
    proTip: 'Formula: Admit cleanly + Reason from first principles + Offer how you’d verify.',
  },
  {
    id: 'cs-2',
    title: 'Case 2: Interrupted Mid-Sentence in a Group Discussion',
    situation: 'You are making an important point in an 8-person GD, and another candidate talks over you halfway through.',
    dilemma: 'How do you hold your ground professionally without shouting?',
    choices: [
      {
        label: 'Raise your voice louder and talk over them.',
        tone: 'Aggressive',
        isBest: false,
        feedback: 'Moderators penalize shouting matches and poor listening.',
      },
      {
        label: 'Pause briefly, keep calm eye contact, and say: "I’d love to hear your point right after I finish this thought in ten seconds."',
        tone: 'Assertive & Composed',
        isBest: true,
        feedback: 'Signals leadership, composure, and respect while reclaiming your turn.',
      },
      {
        label: 'Go silent for the rest of the discussion.',
        tone: 'Passive',
        isBest: false,
        feedback: 'Letting yourself get sidelined reduces your visible contribution.',
      },
    ],
    proTip: 'Lower your pitch slightly and put a short time cap ("in 10 seconds") to regain the floor.',
  },
  {
    id: 'cs-3',
    title: 'Case 3: Explaining a Missed Deadline to a Manager',
    situation: 'Your analysis will be 4 hours late because a client sent corrupt data.',
    dilemma: 'How do you communicate the delay?',
    choices: [
      {
        label: 'Wait until the deadline passes, then blame the client.',
        tone: 'Reactive / Blaming',
        isBest: false,
        feedback: 'Surprising stakeholders after a deadline breaks trust; blaming sounds defensive.',
      },
      {
        label: '"Quick heads-up: the source file arrived with missing rows, so I’m cleaning it now. I’ll deliver the final sheet by 4 PM instead of noon."',
        tone: 'Proactive & Solution-Focused',
        isBest: true,
        feedback: 'Communicates early, states the exact reason neutrally, and commits to a new ETA.',
      },
      {
        label: 'Send an incomplete, inaccurate draft just to hit noon.',
        tone: 'Careless',
        isBest: false,
        feedback: 'Fast wrong numbers create bigger rework for everyone.',
      },
    ],
    proTip: 'Never bring a delay without a clear new ETA.',
  },
  {
    id: 'cs-4',
    title: 'Case 4: Turning Awkward Silence Into Easy Conversation',
    situation: 'You are waiting in an elevator or lounge with a senior mentor after an event.',
    dilemma: 'How do you start a natural 30-second conversation?',
    choices: [
      {
        label: 'Stare at your phone silently to avoid awkwardness.',
        tone: 'Closed off',
        isBest: false,
        feedback: 'Safe, but misses an effortless networking moment.',
      },
      {
        label: '"I really enjoyed your point about simplifying metrics — what’s one mistake you see newcomers make most often?"',
        tone: 'Curious & Specific',
        isBest: true,
        feedback: 'Compliments something specific and asks an easy, open-ended question.',
      },
      {
        label: '"Can you refer me for a job right now?"',
        tone: 'Too transactional',
        isBest: false,
        feedback: 'Asking for favors in the first 10 seconds feels pushy.',
      },
    ],
    proTip: 'Anchor small talk to a shared context (the session, room, or topic) + ask "what" or "how".',
  },
];

export const SPOKEN_MCQS: SpokenMcqItem[] = [
  {
    id: 'sm-1',
    tag: 'Polite Requests',
    question: 'Which sounds most natural and polite when ordering at a café?',
    options: [
      'Give me one coffee fast.',
      'Could I please get a medium latte?',
      'I demand a latte from you.',
      'You make me one coffee now.',
    ],
    correctIndex: 1,
    explanation: '"Could I please get..." is warm, natural, and polite in everyday spoken English.',
  },
  {
    id: 'sm-2',
    tag: 'Natural Idioms',
    question: 'Your friend is stressed about a huge syllabus. What is the most natural encouragement?',
    options: [
      'Break a leg, you’ll get the hang of it step by step.',
      'Do not be hesitant, you are swamped.',
      'Let’s cut to the chase and call it a day.',
      'You are on the same page with your mistakes.',
    ],
    correctIndex: 0,
    explanation: '"Get the hang of it" naturally encourages someone that things will click with practice.',
  },
  {
    id: 'sm-3',
    tag: 'Workplace Clarity',
    question: 'Which phrase best replaces "I am very, very busy right now"?',
    options: [
      'I am extremely articulated today.',
      'I am a bit swamped at the moment.',
      'I am completely straightforward today.',
      'I am pragmatic right now.',
    ],
    correctIndex: 1,
    explanation: '"I am a bit swamped at the moment" sounds fluent and conversational.',
  },
  {
    id: 'sm-4',
    tag: 'Common Indian-English Trap',
    question: 'Which sentence is grammatically natural in global spoken English?',
    options: [
      'Please revert back to me by evening.',
      'Myself Rahul, I am from Delhi.',
      'Please get back to me by this evening.',
      'Let’s discuss about the agenda.',
    ],
    correctIndex: 2,
    explanation: 'Avoid "revert back", "Myself X", and "discuss about". Say "get back to me", "I’m Rahul", and "discuss the agenda".',
  },
  {
    id: 'sm-5',
    tag: 'Buying Time',
    question: 'What should you say instead of "uhhh..." when thinking of an answer?',
    options: [
      'Stop asking me hard things.',
      'That’s an interesting question — let me think for a second.',
      'My brain is currently empty.',
      'Wait, do not talk now.',
    ],
    correctIndex: 1,
    explanation: 'Pausing with "That’s an interesting question — let me think for a second" sounds poised and thoughtful.',
  },
  {
    id: 'sm-6',
    tag: 'Active Listening',
    question: 'How do you confirm you understood someone’s complex instruction?',
    options: [
      'Just to make sure I understood, you want X before Y, right?',
      'You explained badly, say it again.',
      'I am nodding even though I am lost.',
      'Elaborate your perspective immediately.',
    ],
    correctIndex: 0,
    explanation: 'Paraphrasing back ("Just to make sure I understood...") prevents miscommunication.',
  },
  {
    id: 'sm-7',
    tag: 'Collocations',
    question: 'Choose the natural spoken collocation: "Let’s _____ this meeting and send the notes."',
    options: ['wrap up', 'close down', 'finish off', 'cut out'],
    correctIndex: 0,
    explanation: '"Wrap up a meeting" is the standard idiomatic phrase for closing a discussion.',
  },
  {
    id: 'sm-8',
    tag: 'Polite Disagreement',
    question: 'Which opener softens disagreement respectfully?',
    options: [
      'You are totally wrong about that.',
      'I see where you’re coming from, though another angle is...',
      'Actually, nobody agrees with you.',
      'Listen to me because my logic is better.',
    ],
    correctIndex: 1,
    explanation: 'Validating the other person’s perspective first ("I see where you’re coming from") keeps discussions constructive.',
  },
];

export const SPEAKING_PROMPTS: SpeakingPromptItem[] = [
  {
    id: 'sp-1',
    topic: 'Describe a Skill You Are Mastering',
    cue: 'Speak aloud for 45 seconds: explain what you are learning, why it matters, and one hurdle you overcame.',
    starter: '"Right now, I am focused on improving..."',
    targetWords: ['Articulate', 'Straightforward', 'Get the hang of'],
  },
  {
    id: 'sp-2',
    topic: 'Express an Opinion Politely',
    cue: 'Speak aloud for 45 seconds: share whether remote study or classroom study works better, and acknowledge the other side.',
    starter: '"From my perspective, ... That said, I see where others are coming from..."',
    targetWords: ['Perspective', 'Acknowledge', 'Pragmatic'],
  },
  {
    id: 'sp-3',
    topic: 'Explain Your Daily Routine Concisely',
    cue: 'Speak aloud for 45 seconds: summarize your morning, work/study block, and evening wind-down cleanly.',
    starter: '"To keep my day structured, I usually start by..."',
    targetWords: ['Concise', 'Wrap up', 'Call it a day'],
  },
  {
    id: 'sp-4',
    topic: 'Handle a Tough Situation Calmly',
    cue: 'Speak aloud for 45 seconds: tell a short story about solving an unexpected problem under time pressure.',
    starter: '"A few months ago, I ran into an unexpected challenge when..."',
    targetWords: ['Reassure', 'Figure out', 'Pragmatic'],
  },
  {
    id: 'sp-5',
    topic: 'Recommend a Book, Movie, or Habit',
    cue: 'Speak aloud for 45 seconds: explain why someone else would enjoy it without giving spoilers.',
    starter: '"If you enjoy..., you should definitely check out..."',
    targetWords: ['Resonate', 'Spot-on', 'Elaborate'],
  },
  {
    id: 'sp-6',
    topic: 'Describe Your Ideal Weekend',
    cue: 'Speak aloud for 45 seconds: mix what you usually do with one spontaneous activity.',
    starter: '"On an ideal weekend, I like to wind down by..."',
    targetWords: ['Wind down', 'Spontaneous', 'Catch up'],
  },
  {
    id: 'sp-7',
    topic: 'Explain a Mistake You Learned From',
    cue: 'Speak aloud for 45 seconds: own the mistake briefly, then share what changed afterward.',
    starter: '"Looking back, one mistake that taught me a lot was when..."',
    targetWords: ['Accountable', 'Back on track', 'In the long run'],
  },
  {
    id: 'sp-8',
    topic: 'Pitch Yourself in 45 Seconds',
    cue: 'Speak aloud for 45 seconds: introduce your background, your key strength, and what you are aiming for next.',
    starter: '"Hi, I’m [Name] — currently focused on..."',
    targetWords: ['Concise', 'Articulate', 'Initiative'],
  },
  {
    id: 'sp-9',
    topic: 'Compare Two Cities or Study Spots',
    cue: 'Speak aloud for 45 seconds: compare a quiet library vs. a lively café using "more... than" and "as... as".',
    starter: '"If I had to choose between a library and a café, I’d say..."',
    targetWords: ['Perspective', 'Straightforward', 'Play it by ear'],
  },
  {
    id: 'sp-10',
    topic: 'Give Helpful Advice to a Beginner',
    cue: 'Speak aloud for 45 seconds: use "should" and "could" to advise someone starting exam prep from scratch.',
    starter: '"If you’re just getting started, the first thing you should do is..."',
    targetWords: ['Get the hang of', 'Prioritize', 'Bear in mind'],
  },
  {
    id: 'sp-11',
    topic: 'Talk About a Recent News or Tech Trend',
    cue: 'Speak aloud for 45 seconds: explain one trend in plain English as if talking to a friend over coffee.',
    starter: '"Think of it like this — in plain English, it basically means..."',
    targetWords: ['Clarify', 'Nuanced', 'Make sense'],
  },
  {
    id: 'sp-12',
    topic: 'Respond Politely to a Busy Week',
    cue: 'Speak aloud for 45 seconds: explain how you prioritize tasks when everything feels hectic.',
    starter: '"When my week gets hectic, I try not to feel overwhelmed by..."',
    targetWords: ['Hectic', 'Overwhelmed', 'Streamline'],
  },
  {
    id: 'sp-13',
    topic: 'Talk About Something You Used to Do',
    cue: 'Speak aloud for 45 seconds: use "used to + V1" for an old habit and "am used to + -ing" for your new routine.',
    starter: '"A few years ago, I used to..., whereas now I’m used to..."',
    targetWords: ['Resilient', 'Diligent', 'At the end of the day'],
  },
  {
    id: 'sp-14',
    topic: 'Thank Someone Who Helped You',
    cue: 'Speak aloud for 45 seconds: express sincere appreciation for a mentor, teacher, or friend.',
    starter: '"I genuinely appreciate how you helped me..."',
    targetWords: ['Genuinely', 'Acknowledge', 'Insightful'],
  },
  {
    id: 'sp-15',
    topic: 'Summarize Your Goals for Next Month',
    cue: 'Speak aloud for 45 seconds: state two concrete milestones you will achieve by the end of next month.',
    starter: '"By the end of next month, I’ll have completed..."',
    targetWords: ['Milestone', 'Feasible', 'Recap'],
  },
];
