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
  register: 'Professional' | 'Casual' | 'Interview / GD';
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
        line: 'Sure! I’m currently preparing for management and aptitude exams while building strong analytical and communication skills.',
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
];
