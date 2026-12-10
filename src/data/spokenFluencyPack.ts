export type FluencyCategory =
  | 'Openers'
  | 'Opinions'
  | 'Reactions'
  | 'Disagree'
  | 'Clarify & Pause'
  | 'Storytelling'
  | 'Follow-Ups'
  | 'Closings';

export interface FluencyChunk {
  id: string;
  category: FluencyCategory;
  phrase: string;
  whenToUse: string;
  example: string;
}

export const FLUENCY_CATEGORIES: FluencyCategory[] = [
  'Openers',
  'Opinions',
  'Reactions',
  'Disagree',
  'Clarify & Pause',
  'Storytelling',
  'Follow-Ups',
  'Closings',
];

export const FLUENCY_CHUNKS: FluencyChunk[] = [
  // 1. Openers (8)
  { id: 'fl-1', category: 'Openers', phrase: 'Hey, how’s your week going so far?', whenToUse: 'Warm opener with a friend or coworker', example: 'Hey Alex, how’s your week going so far?' },
  { id: 'fl-2', category: 'Openers', phrase: 'Long time no see — what’s new with you?', whenToUse: 'Reconnecting casually', example: 'Long time no see — what’s new with you lately?' },
  { id: 'fl-3', category: 'Openers', phrase: 'Do you have two quick minutes?', whenToUse: 'Checking availability before asking a question', example: 'Hi Maya, do you have two quick minutes to review this?' },
  { id: 'fl-4', category: 'Openers', phrase: 'Have I caught you at a bad time?', whenToUse: 'Polite phone or desk opener', example: 'Hey Kabir, have I caught you at a bad time?' },
  { id: 'fl-5', category: 'Openers', phrase: 'What brought you here today?', whenToUse: 'Starting conversation at an event or class', example: 'Hi, I’m Rohan — what brought you to today’s workshop?' },
  { id: 'fl-6', category: 'Openers', phrase: 'Thanks so much for making time for this.', whenToUse: 'Opening a scheduled call or mentor chat', example: 'Thanks so much for making time for this call today.' },
  { id: 'fl-7', category: 'Openers', phrase: 'I wanted to pick your brain about...', whenToUse: 'Asking someone respectfully for advice', example: 'I wanted to pick your brain about how you prepared for interviews.' },
  { id: 'fl-8', category: 'Openers', phrase: 'How’s everything on your end?', whenToUse: 'Checking in warmly on Zoom or phone', example: 'Good morning! How’s everything going on your end?' },

  // 2. Opinions (8)
  { id: 'fl-9', category: 'Opinions', phrase: 'The way I see it...', whenToUse: 'Sharing your view calmly', example: 'The way I see it, consistency beats cramming.' },
  { id: 'fl-10', category: 'Opinions', phrase: 'From my perspective...', whenToUse: 'Framing an opinion without sounding pushy', example: 'From my perspective, a 10-minute daily habit is easier to sustain.' },
  { id: 'fl-11', category: 'Opinions', phrase: 'In my experience...', whenToUse: 'Backing up an opinion with lived experience', example: 'In my experience, speaking aloud builds confidence fastest.' },
  { id: 'fl-12', category: 'Opinions', phrase: 'I tend to think that...', whenToUse: 'Softening a personal opinion', example: 'I tend to think that clear words work better than jargon.' },
  { id: 'fl-13', category: 'Opinions', phrase: 'If you ask me...', whenToUse: 'Casual, friendly opinion share', example: 'If you ask me, both options have strong pros and cons.' },
  { id: 'fl-14', category: 'Opinions', phrase: 'What stands out to me is...', whenToUse: 'Highlighting the most important point', example: 'What stands out to me is how much faster the second method is.' },
  { id: 'fl-15', category: 'Opinions', phrase: 'Looking at the big picture...', whenToUse: 'Zooming out in a discussion', example: 'Looking at the big picture, accuracy matters more than rushing.' },
  { id: 'fl-16', category: 'Opinions', phrase: 'Personally, I’d lean toward...', whenToUse: 'Choosing between two options gently', example: 'Personally, I’d lean toward finishing the summary first.' },

  // 3. Reactions & Agreement (8)
  { id: 'fl-17', category: 'Reactions', phrase: 'That makes total sense.', whenToUse: 'Showing you understand and agree', example: 'Oh, that makes total sense — thanks for explaining!' },
  { id: 'fl-18', category: 'Reactions', phrase: 'Fair point — I hadn’t thought of that.', whenToUse: 'Welcoming a smart counter-point', example: 'Fair point — I hadn’t thought about the weekend traffic.' },
  { id: 'fl-19', category: 'Reactions', phrase: 'I couldn’t agree more.', whenToUse: 'Strong, natural agreement', example: 'I couldn’t agree more with your point on pacing.' },
  { id: 'fl-20', category: 'Reactions', phrase: 'That’s a great way to put it.', whenToUse: 'Complimenting someone’s clear phrasing', example: 'That’s a great way to put it — super clear.' },
  { id: 'fl-21', category: 'Reactions', phrase: 'You’re spot-on about that.', whenToUse: 'Confirming someone is 100% right', example: 'You’re spot-on about why that slide felt crowded.' },
  { id: 'fl-22', category: 'Reactions', phrase: 'Tell me about it!', whenToUse: 'Casual empathy when someone shares a struggle', example: 'Traffic was crazy! — Tell me about it, took me an hour!' },
  { id: 'fl-23', category: 'Reactions', phrase: 'Good for you!', whenToUse: 'Warmly celebrating someone’s win', example: 'You finished all five mocks? Good for you!' },
  { id: 'fl-24', category: 'Reactions', phrase: 'No wonder!', whenToUse: 'Reacting when a reason suddenly explains everything', example: 'You slept at 2 AM? No wonder you’re tired!' },

  // 4. Disagreeing Politely (8)
  { id: 'fl-25', category: 'Disagree', phrase: 'I see where you’re coming from, though...', whenToUse: 'Softest way to disagree respectfully', example: 'I see where you’re coming from, though we should double-check the cost.' },
  { id: 'fl-26', category: 'Disagree', phrase: 'That’s true up to a point, but...', whenToUse: 'Partial agreement before a counter-view', example: 'That’s true up to a point, but speed without accuracy hurts us.' },
  { id: 'fl-27', category: 'Disagree', phrase: 'Another angle to consider is...', whenToUse: 'Offering an alternative without saying "you’re wrong"', example: 'Another angle to consider is how new users will read this.' },
  { id: 'fl-28', category: 'Disagree', phrase: 'I’m not completely sold on that yet.', whenToUse: 'Expressing polite skepticism', example: 'I like the idea, though I’m not completely sold on the timeline yet.' },
  { id: 'fl-29', category: 'Disagree', phrase: 'Respectfully, I look at it a bit differently.', whenToUse: 'Formal meeting or GD disagreement', example: 'Respectfully, I look at the data a bit differently.' },
  { id: 'fl-30', category: 'Disagree', phrase: 'Could we meet halfway on this?', whenToUse: 'Proposing a compromise', example: 'Could we meet halfway and run a 24-hour test first?' },
  { id: 'fl-31', category: 'Disagree', phrase: 'I hear what you’re saying, however...', whenToUse: 'Validating the speaker before pivoting', example: 'I hear what you’re saying; however, budget is capped this month.' },
  { id: 'fl-32', category: 'Disagree', phrase: 'Wait — wouldn’t that create a risk if...?', whenToUse: 'Raising a concern as a gentle question', example: 'Wait — wouldn’t that slow things down during peak hours?' },

  // 5. Clarify & Pause (8)
  { id: 'fl-33', category: 'Clarify & Pause', phrase: 'Just to make sure I understood...', whenToUse: 'Confirming instructions without sounding lost', example: 'Just to make sure I understood, we submit by 5 PM Friday?' },
  { id: 'fl-34', category: 'Clarify & Pause', phrase: 'Sorry, I didn’t quite catch that.', whenToUse: 'Asking someone to repeat clearly', example: 'Sorry, I didn’t quite catch that last number.' },
  { id: 'fl-35', category: 'Clarify & Pause', phrase: 'What I’m trying to say is...', whenToUse: 'Resetting cleanly if you tangled your words', example: 'Sorry — what I’m trying to say is that we need clearer steps.' },
  { id: 'fl-36', category: 'Clarify & Pause', phrase: 'Let me think about that for a second.', whenToUse: 'Replacing "umm" with a poised pause', example: 'That’s a thoughtful question — let me think about that for a second.' },
  { id: 'fl-37', category: 'Clarify & Pause', phrase: 'Off the top of my head...', whenToUse: 'Giving a quick estimate from memory', example: 'Off the top of my head, I’d say around fifteen minutes.' },
  { id: 'fl-38', category: 'Clarify & Pause', phrase: 'Could you give me a quick example?', whenToUse: 'Turning abstract talk into concrete clarity', example: 'Could you give me a quick example of how that works?' },
  { id: 'fl-39', category: 'Clarify & Pause', phrase: 'In plain English, does that mean...?', whenToUse: 'Translating jargon calmly', example: 'So in plain English, does that mean we’re ahead of schedule?' },
  { id: 'fl-40', category: 'Clarify & Pause', phrase: 'Let me rephrase that.', whenToUse: 'Self-correcting mid-sentence smoothly', example: 'Let me rephrase that — our main goal is consistency.' },

  // 6. Storytelling & Connectors (8)
  { id: 'fl-41', category: 'Storytelling', phrase: 'So what happened was...', whenToUse: 'Starting a short real-life story smoothly', example: 'So what happened was, the train got delayed right before my interview.' },
  { id: 'fl-42', category: 'Storytelling', phrase: 'To make a long story short...', whenToUse: 'Jumping to the punchline without rambling', example: 'To make a long story short, we fixed it in ten minutes.' },
  { id: 'fl-43', category: 'Storytelling', phrase: 'On top of that...', whenToUse: 'Adding a second supporting detail', example: 'The guide was clear — and on top of that, it had audio examples.' },
  { id: 'fl-44', category: 'Storytelling', phrase: 'The funny thing is...', whenToUse: 'Sharing an unexpected or amusing twist', example: 'The funny thing is, I bumped into my old classmate at the gate.' },
  { id: 'fl-45', category: 'Storytelling', phrase: 'Turned out that...', whenToUse: 'Explaining the surprising outcome', example: 'It turned out that the question was much simpler than it looked.' },
  { id: 'fl-46', category: 'Storytelling', phrase: 'At the end of the day...', whenToUse: 'Wrapping up with the main lesson', example: 'At the end of the day, daily practice beats last-minute stress.' },
  { id: 'fl-47', category: 'Storytelling', phrase: 'For example, just yesterday...', whenToUse: 'Supporting any claim with a quick story', example: 'For example, just yesterday I used that exact phrase on a call.' },
  { id: 'fl-48', category: 'Storytelling', phrase: 'Before I knew it...', whenToUse: 'Describing how fast time passed', example: 'Before I knew it, I had spoken for two full minutes without stopping!' },

  // 7. Follow-Up Questions (8)
  { id: 'fl-49', category: 'Follow-Ups', phrase: 'How did that go?', whenToUse: 'Keeping any conversation alive effortlessly', example: 'You had a presentation yesterday — how did that go?' },
  { id: 'fl-50', category: 'Follow-Ups', phrase: 'What got you into that?', whenToUse: 'Showing genuine curiosity about hobbies/work', example: 'Oh, you play chess? What got you into that?' },
  { id: 'fl-51', category: 'Follow-Ups', phrase: 'What’s been the highlight of your week?', whenToUse: 'Better than "How are you?"', example: 'So far, what’s been the highlight of your week?' },
  { id: 'fl-52', category: 'Follow-Ups', phrase: 'How did you feel about it?', whenToUse: 'Deepening casual conversation naturally', example: 'How did you feel about the new format?' },
  { id: 'fl-53', category: 'Follow-Ups', phrase: 'What’s next on your plate?', whenToUse: 'Asking about upcoming plans warmly', example: 'Now that finals are over, what’s next on your plate?' },
  { id: 'fl-54', category: 'Follow-Ups', phrase: 'Would you recommend it?', whenToUse: 'Easy follow-up on books, cafés, courses, movies', example: 'Sounds cool — would you recommend it to a beginner?' },
  { id: 'fl-55', category: 'Follow-Ups', phrase: 'How long have you been doing that?', whenToUse: 'Great Present Perfect Continuous practice!', example: 'How long have you been learning Spanish?' },
  { id: 'fl-56', category: 'Follow-Ups', phrase: 'What was the toughest part?', whenToUse: 'Inviting an interesting story', example: 'What was the toughest part of building that project?' },

  // 8. Closings (8)
  { id: 'fl-57', category: 'Closings', phrase: 'I really appreciate your time.', whenToUse: 'Warm professional or mentor closing', example: 'Thanks again — I really appreciate your time today.' },
  { id: 'fl-58', category: 'Closings', phrase: 'I’ll let you get back to your day.', whenToUse: 'Polite, respectful exit on a busy call', example: 'Great catching up! I’ll let you get back to your day.' },
  { id: 'fl-59', category: 'Closings', phrase: 'Keep me posted!', whenToUse: 'Friendly way to ask for an update later', example: 'Best of luck with the interview — keep me posted!' },
  { id: 'fl-60', category: 'Closings', phrase: 'Let’s catch up again soon.', whenToUse: 'Warm closing with friends or peers', example: 'This was fun — let’s catch up again soon!' },
  { id: 'fl-61', category: 'Closings', phrase: 'Have a great rest of your day!', whenToUse: 'Universal friendly goodbye', example: 'Thanks for your help — have a great rest of your day!' },
  { id: 'fl-62', category: 'Closings', phrase: 'Take care and talk soon.', whenToUse: 'Natural sign-off for calls or chats', example: 'Awesome, see you Thursday. Take care and talk soon!' },
  { id: 'fl-63', category: 'Closings', phrase: 'Feel free to reach out anytime.', whenToUse: 'Leaving the door open helpfully', example: 'If any questions come up, feel free to reach out anytime.' },
  { id: 'fl-64', category: 'Closings', phrase: 'Looking forward to next time!', whenToUse: 'Upbeat closing after a good chat', example: 'Really enjoyed talking — looking forward to next time!' },
];
