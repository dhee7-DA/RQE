export interface TransformDrillItem {
  id: string;
  source: string;
  targetType: 'Question (?)' | 'Negative (Not)' | 'Passive Voice' | 'Past Tense';
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export const TRANSFORM_DRILLS: TransformDrillItem[] = [
  {
    id: 'tr-1',
    source: 'She finished the mock test on time.',
    targetType: 'Question (?)',
    options: [
      'Did she finish the mock test on time?',
      'Did she finished the mock test on time?',
      'Does she finished the mock test on time?',
      'Was she finish the mock test on time?',
    ],
    correctIndex: 0,
    explanation: 'Simple Past questions always use "Did + Subject + V1" ("finish", not "finished").',
  },
  {
    id: 'tr-2',
    source: 'He speaks English fluently at work.',
    targetType: 'Negative (Not)',
    options: [
      'He doesn’t speak English fluently at work.',
      'He don’t speak English fluently at work.',
      'He doesn’t speaks English fluently at work.',
      'He not speak English fluently at work.',
    ],
    correctIndex: 0,
    explanation: 'With He/She/It, Simple Present negative uses "doesn’t + V1" (drop the -s on "speak").',
  },
  {
    id: 'tr-3',
    source: 'They are reviewing the slides now.',
    targetType: 'Question (?)',
    options: [
      'Are they reviewing the slides now?',
      'Do they reviewing the slides now?',
      'Is they reviewing the slides now?',
      'Were they review the slides now?',
    ],
    correctIndex: 0,
    explanation: 'Present Continuous questions simply move "Are/Is/Am" before the subject.',
  },
  {
    id: 'tr-4',
    source: 'Someone sent the final report yesterday.',
    targetType: 'Passive Voice',
    options: [
      'The final report was sent yesterday.',
      'The final report is send yesterday.',
      'The final report were sent yesterday.',
      'The final report sent yesterday.',
    ],
    correctIndex: 0,
    explanation: 'Simple Past Passive uses "was/were + V3" ("was sent").',
  },
  {
    id: 'tr-5',
    source: 'You have already checked the totals.',
    targetType: 'Question (?)',
    options: [
      'Have you already checked the totals?',
      'Did you already checked the totals?',
      'Do you have already check the totals?',
      'Are you already checked the totals?',
    ],
    correctIndex: 0,
    explanation: 'Present Perfect questions move "Have/Has" before the subject ("Have you... checked?").',
  },
  {
    id: 'tr-6',
    source: 'I used to skip morning reading.',
    targetType: 'Negative (Not)',
    options: [
      'I didn’t use to skip morning reading.',
      'I didn’t used to skip morning reading.',
      'I wasn’t use to skip morning reading.',
      'I don’t used to skip morning reading.',
    ],
    correctIndex: 0,
    explanation: 'After "didn’t", drop the -d: "didn’t use to + V1".',
  },
  {
    id: 'tr-7',
    source: 'She can articulate complex ideas clearly.',
    targetType: 'Question (?)',
    options: [
      'Can she articulate complex ideas clearly?',
      'Does she can articulate complex ideas clearly?',
      'Can she articulates complex ideas clearly?',
      'Is she can articulate complex ideas clearly?',
    ],
    correctIndex: 0,
    explanation: 'Modal verbs (Can/Could/Would/Should) invert directly before the subject — never add "Does".',
  },
  {
    id: 'tr-8',
    source: 'The team will announce the results tomorrow.',
    targetType: 'Passive Voice',
    options: [
      'The results will be announced tomorrow.',
      'The results will announced tomorrow.',
      'The results are be announced tomorrow.',
      'The results would announce tomorrow.',
    ],
    correctIndex: 0,
    explanation: 'Future Passive uses "will be + V3" ("will be announced").',
  },
  {
    id: 'tr-9',
    source: 'I wake up at 6 AM every weekday.',
    targetType: 'Past Tense',
    options: [
      'I woke up at 6 AM yesterday.',
      'I waked up at 6 AM yesterday.',
      'I was wake up at 6 AM yesterday.',
      'I have woke up at 6 AM yesterday.',
    ],
    correctIndex: 0,
    explanation: 'Irregular Simple Past of "wake" is "woke" (V2).',
  },
  {
    id: 'tr-10',
    source: 'We have to submit the assignment tonight.',
    targetType: 'Question (?)',
    options: [
      'Do we have to submit the assignment tonight?',
      'Have we to submit the assignment tonight?',
      'Are we have to submit the assignment tonight?',
      'Did we had to submit the assignment tonight?',
    ],
    correctIndex: 0,
    explanation: '"Have to" (obligation) forms questions with "Do/Does/Did + Subject + have to".',
  },
];
