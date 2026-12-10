import type { ConversationScenario } from './spokenEnglishData';

export const EXTRA_CONVERSATION_SCENARIOS: ConversationScenario[] = [
  {
    id: 'conv-airport',
    title: 'Airport Check-In & Gate Boarding',
    context: 'Smooth luggage check, seat preference, and boarding clarity.',
    register: 'Everyday',
    keyPhrases: ['Is it possible to get...', 'Where does boarding start?', 'Just to double-check...'],
    dialogue: [
      { speaker: 'Agent', line: 'Good morning! May I see your passport and boarding pass?' },
      {
        speaker: 'You',
        line: 'Here you go. Just to double-check, is a window seat still available on this flight?',
      },
      { speaker: 'Agent', line: 'Let me check — yes, 14A is open. Are you checking any bags today?' },
      {
        speaker: 'You',
        line: 'Just this carry-on. Thanks for switching my seat — which gate should I head to?',
      },
    ],
  },
  {
    id: 'conv-hotel',
    title: 'Hotel Check-In & Resolving a Room Issue',
    context: 'Polite, firm problem-solving when a room isn’t right.',
    register: 'Everyday',
    keyPhrases: ['I hate to bother you, but...', 'Would it be possible to swap...', 'Really appreciate your help!'],
    dialogue: [
      { speaker: 'You', line: 'Hi, I just checked into Room 408. I hate to bother you, but the AC seems to be blowing warm air.' },
      { speaker: 'Reception', line: 'I’m so sorry about that! Let me send maintenance right up.' },
      {
        speaker: 'You',
        line: 'Since I have an early call tomorrow, would it be possible to move to a quieter room instead?',
      },
      { speaker: 'Reception', line: 'Certainly — I can move you to 512 right away.' },
    ],
  },
  {
    id: 'conv-doctor',
    title: 'Clinic & Doctor Consultation',
    context: 'Describing symptoms, duration, and asking about side effects clearly.',
    register: 'Everyday',
    keyPhrases: ['It started about...', 'It gets worse when...', 'Are there any side effects I should watch for?'],
    dialogue: [
      { speaker: 'Doctor', line: 'What brings you in today?' },
      {
        speaker: 'You',
        line: 'I’ve had a persistent sore throat and mild fatigue for the last three days, and it gets worse in the evening.',
      },
      { speaker: 'Doctor', line: 'Any fever or allergies to medication?' },
      {
        speaker: 'You',
        line: 'No allergies. If you prescribe anything, are there any side effects like drowsiness I should watch for?',
      },
    ],
  },
  {
    id: 'conv-support',
    title: 'Customer Support & Billing Dispute',
    context: 'Staying calm, stating facts, and getting a clear resolution.',
    register: 'Professional',
    keyPhrases: ['I noticed a discrepancy...', 'Here’s my reference number...', 'What’s the timeline for the refund?'],
    dialogue: [
      { speaker: 'Support', line: 'Thanks for calling support. How can I help today?' },
      {
        speaker: 'You',
        line: 'Hi! I noticed a duplicate charge on my statement from Tuesday. I have the transaction ID ready whenever you need it.',
      },
      { speaker: 'Support', line: 'Got it — I see the duplicate entry and I’m reversing it now.' },
      {
        speaker: 'You',
        line: 'Thanks for sorting that out! Roughly how many business days will the refund take to reflect?',
      },
    ],
  },
  {
    id: 'conv-salary',
    title: 'Salary & Offer Expectation Discussion',
    context: 'Discussing compensation professionally without sounding awkward.',
    register: 'Interview / GD',
    keyPhrases: ['Based on the scope of the role...', 'I’m targeting a range around...', 'Open to looking at the full package...'],
    dialogue: [
      { speaker: 'Recruiter', line: 'What are your compensation expectations for this role?' },
      {
        speaker: 'You',
        line: 'Based on the responsibilities we discussed and market benchmarks, I’m targeting a range around X to Y.',
      },
      {
        speaker: 'You',
        line: 'That said, I’m really excited about the team and open to looking at the total package, including learning and growth.',
      },
    ],
  },
  {
    id: 'conv-restaurant',
    title: 'Restaurant Dining & Dietary Requests',
    context: 'Asking about ingredients and splitting checks naturally.',
    register: 'Everyday',
    keyPhrases: ['Does this dish contain...', 'Could we get that on the side?', 'Could we split the bill?'],
    dialogue: [
      { speaker: 'Server', line: 'Are you ready to order, or do you need a few more minutes?' },
      {
        speaker: 'You',
        line: 'Almost ready! Quick question — does the pesto pasta contain peanuts or tree nuts?',
      },
      { speaker: 'Server', line: 'It has pine nuts, yes.' },
      {
        speaker: 'You',
        line: 'Good to know — I’ll go with the grilled herb bowl instead, with the dressing on the side please.',
      },
    ],
  },
  {
    id: 'conv-store-return',
    title: 'Returning or Exchanging an Item',
    context: 'Clear, polite retail exchange conversation.',
    register: 'Everyday',
    keyPhrases: ['I picked this up yesterday, and...', 'I have the receipt right here.', 'Would store credit work?'],
    dialogue: [
      { speaker: 'You', line: 'Hi! I picked up these headphones yesterday, and the left side isn’t charging properly.' },
      { speaker: 'Clerk', line: 'Sorry about that. Do you happen to have the receipt?' },
      {
        speaker: 'You',
        line: 'Yes, I have it right here. If you have another pair in stock, I’d love to do a quick exchange.',
      },
    ],
  },
  {
    id: 'conv-mentor',
    title: 'Asking a Mentor for Guidance',
    context: 'Respecting a mentor’s time by coming prepared with specific questions.',
    register: 'Professional',
    keyPhrases: ['I’ve narrowed it down to two options...', 'What would you prioritize if you were in my shoes?', 'Thanks for the candid advice!'],
    dialogue: [
      {
        speaker: 'You',
        line: 'Thanks for sparing 15 minutes! I’ve narrowed my prep strategy down to two options and wanted your perspective.',
      },
      { speaker: 'Mentor', line: 'Sure — lay out both options for me.' },
      {
        speaker: 'You',
        line: 'Option A is taking three mocks a week; Option B is two mocks plus deep mistake-vault review. What would you prioritize in my shoes?',
      },
    ],
  },
  {
    id: 'conv-reunion',
    title: 'Catching Up With an Old Friend',
    context: 'Warm, genuine reconnection without interview-style questioning.',
    register: 'Casual',
    keyPhrases: ['It feels like ages!', 'What’s been keeping you busy lately?', 'We shouldn’t leave it so long next time!'],
    dialogue: [
      { speaker: 'Friend', line: 'Whoa, it feels like ages since we last hung out!' },
      {
        speaker: 'You',
        line: 'I know, right? You haven’t changed a bit! What’s been keeping you busy these past few months?',
      },
      { speaker: 'Friend', line: 'Moved into a new apartment and started evening guitar lessons.' },
      {
        speaker: 'You',
        line: 'That’s awesome! Let’s grab coffee next weekend — we shouldn’t leave it so long next time.',
      },
    ],
  },
  {
    id: 'conv-explain-simple',
    title: 'Explaining Complex Ideas Simply',
    context: 'Translating technical concepts into everyday analogies.',
    register: 'Professional',
    keyPhrases: ['Think of it like...', 'In plain English, it means...', 'Does that analogy make sense?'],
    dialogue: [
      { speaker: 'Client', line: 'Why do we need caching if our database is already fast?' },
      {
        speaker: 'You',
        line: 'Think of it like keeping your favorite pen on your desk instead of walking to the supply closet every time you need to write a note.',
      },
      {
        speaker: 'You',
        line: 'In plain English, caching saves the most frequent answers right at your fingertips so everything feels instant.',
      },
    ],
  },
  {
    id: 'conv-apology',
    title: 'Owning a Mistake Without Over-Explaining',
    context: 'Direct, mature apology followed immediately by the fix.',
    register: 'Professional',
    keyPhrases: ['That’s on me —', 'I’ve already corrected...', 'Going forward, I’ll...'],
    dialogue: [
      { speaker: 'Lead', line: 'The client deck went out with last month’s revenue slide.' },
      {
        speaker: 'You',
        line: 'That’s on me — I missed swapping Slide 6 before exporting. I’ve already sent them the corrected version with a brief note.',
      },
      {
        speaker: 'You',
        line: 'Going forward, I’ll run a two-minute version check before any external send.',
      },
    ],
  },
  {
    id: 'conv-host',
    title: 'Welcoming Guests Warmly',
    context: 'Making visitors or new teammates feel immediately comfortable.',
    register: 'Casual',
    keyPhrases: ['Make yourself at home!', 'Can I get you water or coffee?', 'Glad you could make it!'],
    dialogue: [
      { speaker: 'You', line: 'Hey, welcome in! Glad you could make it despite the traffic.' },
      { speaker: 'Guest', line: 'Thanks so much for having me — lovely space!' },
      {
        speaker: 'You',
        line: 'Please make yourself at home! Can I get you some water, tea, or coffee while we get set up?',
      },
    ],
  },
];
