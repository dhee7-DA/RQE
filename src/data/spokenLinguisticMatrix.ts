export interface VocabMatrixEntry {
  word: string;
  meaning: string;
  cue: string;
  template: string; // uses _____
  distractors: [string, string, string];
}

export interface IdiomMatrixEntry {
  phrase: string;
  meaning: string;
  template: string; // uses _____
  distractors: [string, string, string];
}

export interface CollocationUpgradeEntry {
  tag: string;
  awkward: string;
  natural: string;
  why: string;
}

export const VOCAB_MATRIX: VocabMatrixEntry[] = [
  { word: 'articulate', meaning: 'express ideas clearly in speech', cue: 'say clearly', template: 'Take a breath before you _____ your main point.', distractors: ['hesitate', 'postpone', 'mumble'] },
  { word: 'swamped', meaning: 'overloaded with work or tasks', cue: 'very busy', template: 'I’m a bit _____ this morning — can we sync at 4 PM?', distractors: ['relaxed', 'bored', 'vacant'] },
  { word: 'spot-on', meaning: 'completely accurate or exact', cue: 'very accurate', template: 'Your summary of the customer feedback was _____.', distractors: ['off-track', 'vague', 'careless'] },
  { word: 'pragmatic', meaning: 'practical and realistic', cue: 'practical', template: 'Given our tight deadline, a _____ plan works best.', distractors: ['fictional', 'stubborn', 'reckless'] },
  { word: 'concise', meaning: 'clear and brief in few words', cue: 'short and clear', template: 'Keep your self-introduction _____ — around 45 seconds.', distractors: ['endless', 'scattered', 'wordy'] },
  { word: 'tactful', meaning: 'polite when delivering hard feedback', cue: 'diplomatic', template: 'She found a _____ way to flag the math error.', distractors: ['blunt', 'harsh', 'rude'] },
  { word: 'clarify', meaning: 'make a point easy to understand', cue: 'make clear', template: 'Just to _____, are we meeting Tuesday or Wednesday?', distractors: ['confuse', 'ignore', 'delay'] },
  { word: 'elaborate', meaning: 'add helpful detail or examples', cue: 'explain more', template: 'Could you _____ on how you solved that bottleneck?', distractors: ['skip', 'conceal', 'shrink'] },
  { word: 'resonate', meaning: 'feel relatable and meaningful to listeners', cue: 'connect well', template: 'Real examples _____ much better than abstract jargon.', distractors: ['clash', 'fade', 'bore'] },
  { word: 'reassure', meaning: 'calm someone’s doubts or worries', cue: 'make calm', template: 'Let me _____ you that the file is safely backed up.', distractors: ['alarm', 'upset', 'startle'] },
  { word: 'candid', meaning: 'honest, open, and direct', cue: 'honest', template: 'Give me your _____ feedback on my practice intro.', distractors: ['fake', 'evasive', 'hollow'] },
  { word: 'delegate', meaning: 'assign a task cleanly to someone else', cue: 'hand off work', template: 'Good team leads _____ routine checks instead of doing all.', distractors: ['hoard', 'neglect', 'cancel'] },
  { word: 'prioritize', meaning: 'rank what matters most first', cue: 'order by importance', template: 'Let’s _____ the high-weightage chapters this week.', distractors: ['shuffle', 'forget', 'trivialize'] },
  { word: 'streamline', meaning: 'simplify a process so it flows faster', cue: 'make smoother', template: 'Adding shortcuts helped _____ our daily revision.', distractors: ['complicate', 'stall', 'tangle'] },
  { word: 'proactive', meaning: 'acting early before a problem grows', cue: 'acting ahead', template: 'Sending an early heads-up shows _____ ownership.', distractors: ['reactive', 'passive', 'tardy'] },
  { word: 'coherent', meaning: 'logical and easy to follow', cue: 'well-connected', template: 'Linking each point makes your speech sound _____.', distractors: ['choppy', 'random', 'jumbled'] },
  { word: 'nuanced', meaning: 'showing subtle awareness of details', cue: 'thoughtful', template: 'Her _____ answer balanced both cost and speed.', distractors: ['one-sided', 'crude', 'shallow'] },
  { word: 'feasible', meaning: 'realistic and possible to achieve', cue: 'doable', template: 'Finishing two mock reviews by Friday looks _____.', distractors: ['absurd', 'impossible', 'futile'] },
  { word: 'mitigate', meaning: 'reduce the severity of a risk', cue: 'lessen risk', template: 'A quick checklist helps _____ last-minute errors.', distractors: ['worsen', 'double', 'trigger'] },
  { word: 'expedite', meaning: 'speed up an important process', cue: 'speed up', template: 'Sharing the ID upfront will _____ the refund.', distractors: ['freeze', 'block', 'slow'] },
  { word: 'consensus', meaning: 'general agreement across a group', cue: 'team agreement', template: 'We reached a _____ on the launch date in ten minutes.', distractors: ['deadlock', 'dispute', 'split'] },
  { word: 'accountable', meaning: 'taking responsibility for outcomes', cue: 'responsible', template: 'Staying _____ builds instant trust with mentors.', distractors: ['evasive', 'reckless', 'absent'] },
  { word: 'transparent', meaning: 'open and clear about facts', cue: 'open', template: 'Being _____ about delays prevents surprises later.', distractors: ['secretive', 'shady', 'murky'] },
  { word: 'rapport', meaning: 'warm, comfortable connection with people', cue: 'friendly bond', template: 'Active listening builds quick _____ in interviews.', distractors: ['friction', 'distance', 'hostility'] },
  { word: 'poised', meaning: 'calm, composed, and self-assured', cue: 'calmly confident', template: 'Even after a tough question, she remained _____.', distractors: ['flustered', 'shaken', 'panicked'] },
  { word: 'assertive', meaning: 'confident without being aggressive', cue: 'firm and polite', template: 'An _____ tone lets you set boundaries respectfully.', distractors: ['timid', 'hostile', 'submissive'] },
  { word: 'succinct', meaning: 'briefly and clearly expressed', cue: 'crisp and short', template: 'A _____ two-line summary saves everyone time.', distractors: ['rambling', 'bloated', 'lengthy'] },
  { word: 'reiterate', meaning: 'repeat a key point for clarity', cue: 'state again', template: 'Let me _____ our top priority before we wrap up.', distractors: ['erase', 'contradict', 'omit'] },
  { word: 'paraphrase', meaning: 'restate someone’s idea in your own words', cue: 'restate simply', template: 'To confirm, let me _____ what you just shared.', distractors: ['misquote', 'ignore', 'interrupt'] },
  { word: 'improvise', meaning: 'speak or act smoothly without a script', cue: 'think on feet', template: 'Daily prompts train you to _____ when plans shift.', distractors: ['freeze', 'memorize', 'script'] },
  { word: 'versatile', meaning: 'able to adapt across many topics', cue: 'adaptable', template: 'Reading widely makes you a _____ conversationalist.', distractors: ['rigid', 'narrow', 'stuck'] },
  { word: 'ambiguous', meaning: 'unclear or open to multiple meanings', cue: 'unclear', template: 'Avoid _____ dates — say "Thursday at 3 PM" instead.', distractors: ['crystal-clear', 'exact', 'explicit'] },
  { word: 'bottleneck', meaning: 'the narrow step slowing everything down', cue: 'slowdown point', template: 'Pinpointing the _____ saved us two hours a week.', distractors: ['shortcut', 'catalyst', 'boost'] },
  { word: 'milestone', meaning: 'an important checkpoint in progress', cue: 'key checkpoint', template: 'Finishing Chapter 10 is a huge _____ this month.', distractors: ['detour', 'setback', 'dead-end'] },
  { word: 'acknowledge', meaning: 'recognize someone’s point or effort', cue: 'recognize', template: 'Always _____ the previous speaker before pivoting.', distractors: ['dismiss', 'talk over', 'blank'] },
  { word: 'perspective', meaning: 'a personal angle or point of view', cue: 'viewpoint', template: 'From a learner’s _____, audio playback helps a lot.', distractors: ['blindspot', 'prejudice', 'vacuum'] },
  { word: 'hesitant', meaning: 'unsure or slow to speak up', cue: 'unsure', template: 'I used to feel _____ in GDs until I practiced aloud.', distractors: ['eager', 'bold', 'decisive'] },
  { word: 'spontaneous', meaning: 'natural and unscripted in conversation', cue: 'natural', template: 'A _____ follow-up question keeps chats lively.', distractors: ['rehearsed', 'robotic', 'stiff'] },
  { word: 'overwhelmed', meaning: 'feeling overloaded by too much at once', cue: 'stressed out', template: 'When _____, break the goal into three tiny steps.', distractors: ['unbothered', 'idle', 'calm'] },
  { word: 'straightforward', meaning: 'simple, direct, and easy to follow', cue: 'simple', template: 'The registration steps were surprisingly _____.', distractors: ['twisted', 'cryptic', 'baffling'] },
  { word: 'diplomatic', meaning: 'handling sensitive topics gracefully', cue: 'tactful', template: 'He gave a _____ answer that avoided taking sides.', distractors: ['divisive', 'tactless', 'abrasive'] },
  { word: 'empathy', meaning: 'understanding how the other person feels', cue: 'understanding', template: 'Leading with _____ calms tense support calls fast.', distractors: ['apathy', 'coldness', 'indifference'] },
  { word: 'eloquent', meaning: 'fluent, vivid, and persuasive in speech', cue: 'well-spoken', template: 'Her _____ closing remark won the whole room.', distractors: ['halting', 'awkward', 'incoherent'] },
  { word: 'diligent', meaning: 'steady and thorough in daily effort', cue: 'hardworking', template: 'Being _____ for 20 minutes beats sporadic marathons.', distractors: ['sloppy', 'lazy', 'negligent'] },
  { word: 'meticulous', meaning: 'paying careful attention to small details', cue: 'detail-oriented', template: 'A _____ final check catches typos before sending.', distractors: ['careless', 'hasty', 'slapdash'] },
  { word: 'resilient', meaning: 'bouncing back quickly after a setback', cue: 'bouncing back', template: 'Staying _____ after a low mock score is key.', distractors: ['fragile', 'defeated', 'brittle'] },
  { word: 'adaptable', meaning: 'adjusting smoothly to new situations', cue: 'flexible', template: 'Travel taught me to stay _____ when flights delay.', distractors: ['inflexible', 'stubborn', 'rigid'] },
  { word: 'initiative', meaning: 'taking action proactively without waiting', cue: 'self-starter', template: 'Volunteering to summarize notes showed real _____.', distractors: ['hesitation', 'apathy', 'sloth'] },
  { word: 'benchmark', meaning: 'a standard used to measure performance', cue: 'reference standard', template: '85% accuracy is a solid _____ for timed drills.', distractors: ['guess', 'fluke', 'anomaly'] },
  { word: 'substantiate', meaning: 'back up a claim with real evidence', cue: 'prove with facts', template: 'Use one concrete number to _____ your argument.', distractors: ['fabricate', 'assume', 'exaggerate'] },
];

export const IDIOM_MATRIX: IdiomMatrixEntry[] = [
  { phrase: 'figure out', meaning: 'solve or understand after thinking', template: 'Give me five minutes — I’ll _____ why the total is off.', distractors: ['give up', 'break down', 'call off'] },
  { phrase: 'on the same page', meaning: 'sharing the exact same understanding', template: 'Let’s recap the dates so everyone is _____.', distractors: ['out of touch', 'at odds', 'off the rails'] },
  { phrase: 'wrap up', meaning: 'finish or close a session cleanly', template: 'Let’s _____ this topic and take a 5-minute break.', distractors: ['drag out', 'start over', 'put off'] },
  { phrase: 'get the hang of', meaning: 'become comfortable through practice', template: 'Speak daily and you’ll _____ natural pacing quickly.', distractors: ['lose touch with', 'run out of', 'miss out on'] },
  { phrase: 'touch base', meaning: 'briefly check in for an update', template: 'I’ll _____ with you tomorrow afternoon once I check.', distractors: ['lose sight', 'walk away', 'cut ties'] },
  { phrase: 'cut to the chase', meaning: 'skip filler and state the core point', template: 'To _____ — we need better accuracy before speed.', distractors: ['beat around', 'drag on', 'ramble on'] },
  { phrase: 'break the ice', meaning: 'start a friendly conversation warmly', template: 'A light question helps _____ before a group chat.', distractors: ['freeze out', 'shut down', 'clam up'] },
  { phrase: 'call it a day', meaning: 'stop working after making progress', template: 'We solved 50 drills — let’s _____ and rest.', distractors: ['pull all-nighters', 'start from scratch', 'drag it out'] },
  { phrase: 'off the top of my head', meaning: 'estimating from memory without notes', template: '_____, I’d say roughly 60% of seats were filled.', distractors: ['Behind my back', 'Under the rug', 'Out of breath'] },
  { phrase: 'play it by ear', meaning: 'decide flexibly as things unfold', template: 'Let’s finish the workshop first and _____ dinner.', distractors: ['lock it in', 'set in stone', 'stick strictly'] },
  { phrase: 'keep in the loop', meaning: 'keep someone updated on progress', template: 'Please _____ me once the client confirms.', distractors: ['leave out', 'shut out', 'hide from'] },
  { phrase: 'ballpark figure', meaning: 'a rough practical estimate', template: 'Just give me a _____ for how many days it’ll take.', distractors: ['wild guess', 'final invoice', 'zero chance'] },
  { phrase: 'silver lining', meaning: 'the bright side in a setback', template: 'The _____ of the rain delay was extra prep time.', distractors: ['dark cloud', 'dead end', 'red flag'] },
  { phrase: 'sleep on it', meaning: 'think overnight before deciding', template: 'It’s a big offer — I’d like to _____ before replying.', distractors: ['rush into it', 'coin toss', 'skip it'] },
  { phrase: 'that’s on me', meaning: 'taking direct ownership of a mistake', template: 'Oops, I attached the old sheet — _____, fixing now!', distractors: ['not my problem', 'blame them', 'pass the buck'] },
  { phrase: 'back on track', meaning: 'returning to steady progress', template: 'After one focused weekend, we’re right _____.', distractors: ['off course', 'stuck in mud', 'upside down'] },
  { phrase: 'out of the blue', meaning: 'happening completely unexpectedly', template: 'My college mentor called me _____ this morning!', distractors: ['as scheduled', 'every single day', 'on the dot'] },
  { phrase: 'hit the nail on the head', meaning: 'state the exact root truth', template: 'When you blamed latency, you _____.', distractors: ['missed the mark', 'went off topic', 'fumbled'] },
  { phrase: 'wrap my head around', meaning: 'finally understand something complex', template: 'It took two examples to _____ Bayes’ theorem.', distractors: ['forget about', 'brush aside', 'gloss over'] },
  { phrase: 'devil’s advocate', meaning: 'test an idea using counter-arguments', template: 'Let me play _____ — what if demand drops in Q4?', distractors: ['cheerleader', 'yes-man', 'bystander'] },
  { phrase: 'circle back', meaning: 'return to a topic later', template: 'Let’s _____ to pricing once we finalize scope.', distractors: ['abandon', 'bury', 'derail'] },
  { phrase: 'iron out', meaning: 'resolve small remaining details', template: 'We just need ten minutes to _____ the schedule.', distractors: ['stir up', 'complicate', 'mess up'] },
  { phrase: 'zero in on', meaning: 'focus tightly on one key target', template: 'Let’s _____ the two chapters costing us marks.', distractors: ['wander from', 'ignore', 'scatter across'] },
  { phrase: 'brush up on', meaning: 'refresh an old skill quickly', template: 'I’m taking a week to _____ conversational idioms.', distractors: ['forget', 'discard', 'neglect'] },
  { phrase: 'pan out', meaning: 'turn out successfully in the end', template: 'Hopefully the new study schedule will _____ well.', distractors: ['fall apart', 'fizzle out', 'backfire'] },
  { phrase: 'pull off', meaning: 'succeed at something challenging', template: 'With teamwork, we can _____ this launch by Friday.', distractors: ['botch', 'forfeit', 'give up'] },
  { phrase: 'bring up', meaning: 'mention or introduce a topic in talk', template: 'Glad you decided to _____ that concern early.', distractors: ['suppress', 'swallow', 'bury'] },
  { phrase: 'chip in', meaning: 'contribute ideas, effort, or money', template: 'Everyone can _____ one example for the deck.', distractors: ['opt out', 'sit back', 'free-ride'] },
  { phrase: 'rule out', meaning: 'eliminate an impossible option', template: 'Let’s _____ option C since it contradicts the clue.', distractors: ['lock in', 'bet on', 'assume'] },
  { phrase: 'boil down to', meaning: 'reduce to the single core point', template: 'Great speaking habits _____ clarity and listening.', distractors: ['branch into', 'wander away', 'obscure'] },
  { phrase: 'wind down', meaning: 'relax gradually after busy work', template: 'I read for 15 minutes at night to _____.', distractors: ['gear up', 'burn out', 'rush ahead'] },
  { phrase: 'read between the lines', meaning: 'sense implied unstated meaning', template: 'If you _____, their hesitation means budget is tight.', distractors: ['skim blindly', 'take literally', 'tune out'] },
  { phrase: 'jump the gun', meaning: 'act too early before things are ready', template: 'Don’t _____ — wait for the official confirmation.', distractors: ['lag behind', 'stall', 'hesitate'] },
  { phrase: 'on the fence', meaning: 'undecided between two choices', template: 'I’m still _____ about taking the morning or evening slot.', distractors: ['100% certain', 'locked in', 'resolved'] },
  { phrase: 'rain check', meaning: 'politely reschedule an invite for later', template: 'Busy tonight — can I take a _____ for Saturday?', distractors: ['hard no', 'cold shoulder', 'full refund'] },
  { phrase: 'good catch', meaning: 'thanking someone for spotting an error', template: 'Row 8 was missing a zero — _____!', distractors: ['who cares', 'bad luck', 'no biggie'] },
  { phrase: 'hand it over', meaning: 'pass the speaking turn smoothly', template: 'With that summary done, I’ll _____ to Kabir.', distractors: ['cut off', 'hang up', 'zone out'] },
  { phrase: 'break up', meaning: 'phone audio cutting out', template: 'You _____ for a second — could you repeat the street?', distractors: ['came through', 'spoke up', 'lit up'] },
  { phrase: 'tied up', meaning: 'busy and unavailable right now', template: 'Sorry I missed your call — I was _____ in a meeting.', distractors: ['wide free', 'chilling', 'idle'] },
  { phrase: 'reach out', meaning: 'contact someone for help or info', template: 'Feel free to _____ anytime if you have questions!', distractors: ['back off', 'clam up', 'tune out'] },
];

export const COLLOCATION_UPGRADES: CollocationUpgradeEntry[] = [
  { tag: 'Self-Intro', awkward: 'Myself Priya, I am from Delhi.', natural: 'Hi, I’m Priya — I’m based in Delhi.', why: 'Never open with "Myself [Name]". Use "I’m [Name]".' },
  { tag: 'Questions', awkward: 'I am having a doubt.', natural: 'I have a quick question.', why: 'Use "question" for learning queries; "doubt" implies suspicion.' },
  { tag: 'Replies', awkward: 'Please revert back ASAP.', natural: 'Could you get back to me by tomorrow?', why: '"Revert back" is redundant; "get back to me" is natural.' },
  { tag: 'Meetings', awkward: 'Let’s discuss about the plan.', natural: 'Let’s discuss the plan.', why: '"Discuss" never takes "about".' },
  { tag: 'Requests', awkward: 'Kindly do the needful.', natural: 'Could you please take care of this?', why: 'Specify the action warmly instead of dated memo phrasing.' },
  { tag: 'Time', awkward: 'Today morning I woke up early.', natural: 'I woke up early this morning.', why: 'Say "this morning / tonight", never "today morning / today night".' },
  { tag: 'Redundancy', awkward: 'Repeat the sentence again.', natural: 'Could you repeat that sentence, please?', why: '"Repeat" already means say again — drop "again".' },
  { tag: 'Family', awkward: 'He is my cousin brother.', natural: 'He’s my cousin.', why: '"Cousin" is gender-neutral in English.' },
  { tag: 'Travel', awkward: 'I am out of station today.', natural: 'I’m out of town today.', why: '"Out of town" is universally understood.' },
  { tag: 'Ordering', awkward: 'I ordered for a latte.', natural: 'I ordered a latte.', why: '"Order" takes a direct object without "for".' },
  { tag: 'Agreement', awkward: 'Even I also feel the same.', natural: 'I think so too! / Same here.', why: 'Avoid pairing "even" + "also" together.' },
  { tag: 'Education', awkward: 'I passed out of college in 2024.', natural: 'I graduated from college in 2024.', why: '"Passed out" means fainted! Use "graduated from".' },
  { tag: 'Polite Name', awkward: 'What is your good name?', natural: 'May I ask your name?', why: '"Good name" is literal translation; "May I ask your name?" is natural.' },
  { tag: 'Appliances', awkward: 'Open the light / close the fan.', natural: 'Turn on the light / turn off the fan.', why: 'Use "turn on/off" or "switch on/off" for electronics.' },
  { tag: 'Exams', awkward: 'I am giving my exam tomorrow.', natural: 'I’m taking my exam tomorrow.', why: 'Candidates "take" exams; teachers "give" them.' },
  { tag: 'Health', awkward: 'I am having a headache since morning.', natural: 'I’ve had a headache since this morning.', why: 'Use present perfect ("I’ve had") for ongoing symptoms.' },
  { tag: 'Suggestions', awkward: 'Do one thing — call him now.', natural: 'Here’s what we can do — let’s call him now.', why: '"Here’s what we can do" sounds collaborative rather than bossy.' },
  { tag: 'Time Ago', awkward: 'Three years back, I joined.', natural: 'Three years ago, I joined.', why: '"Years ago" is preferred in standard spoken English.' },
  { tag: 'Updates', awkward: 'Kindly intimate me once ready.', natural: 'Please let me know once it’s ready.', why: '"Let me know" / "keep me posted" is clear and modern.' },
  { tag: 'Fillers', awkward: 'Actually speaking, I prefer tea.', natural: 'Honestly, I prefer tea.', why: '"Actually speaking" is non-standard; say "Honestly" or "To be honest".' },
  { tag: 'Collocation', awkward: 'Let’s do a quick mistake check.', natural: 'Let’s make sure we didn’t make any mistakes.', why: 'You "make" a mistake (never "do" a mistake).' },
  { tag: 'Collocation', awkward: 'I did a big progress this week.', natural: 'I made great progress this week.', why: 'Progress pairs with "make" (make progress).' },
  { tag: 'Collocation', awkward: 'Can you make me a favor?', natural: 'Could you do me a favor?', why: 'Favors pair with "do" (do a favor).' },
  { tag: 'Collocation', awkward: 'I want to take a decision fast.', natural: 'I want to make a decision soon.', why: 'Decisions pair with "make" (or "reach a decision").' },
  { tag: 'Prepositions', awkward: 'She explained me the rule.', natural: 'She explained the rule to me.', why: '"Explain" requires "to" before the listener ("explain X to someone").' },
  { tag: 'Prepositions', awkward: 'We entered into the room quietly.', natural: 'We entered the room quietly.', why: '"Enter" (a physical room) takes a direct object without "into".' },
  { tag: 'Grammar', awkward: 'One of my friend is here.', natural: 'One of my friends is here.', why: '"One of my + Plural Noun + Singular Verb".' },
  { tag: 'Indirect Q', awkward: 'Tell me where is the station?', natural: 'Could you tell me where the station is?', why: 'Indirect questions use subject-before-verb order.' },
  { tag: 'Polite Tone', awkward: 'Send me the slides by 5 PM.', natural: 'Would you mind sending the slides by 5 PM?', why: '"Would you mind + -ing" softens direct commands.' },
  { tag: 'Comparatives', awkward: 'He is senior than me.', natural: 'He is senior to me.', why: '-ior comparatives (senior, junior, prior) take "to", not "than".' },
];
