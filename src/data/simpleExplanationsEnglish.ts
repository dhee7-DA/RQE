import type { SimpleTopicGuide } from './simpleExplanationsQuant';

export const ENGLISH_SIMPLE_GUIDES: Record<string, SimpleTopicGuide> = {
  'rc-type-1': {
    plainEnglish:
      'Main Idea asks: "If this passage were a newspaper article, what would the headline be?" Don’t pick an option that only summarizes ONE paragraph or adds a tiny detail—pick the umbrella thought that covers the whole passage.',
    quickSteps: [
      'Read the 1st and last sentences carefully—authors usually announce their thesis there.',
      'Eliminate options that are Too Narrow (just 1 example) or Too Broad (bigger than the passage).',
      'Watch transition words ("However", "Yet")—the author’s real point comes AFTER the pivot!',
    ],
    whyItWorks:
      'Good essays follow a strict blueprint: Topic introduction → Supporting evidence or counterview → Author’s core takeaway.',
    easyExamples: [
      {
        title: 'Umbrella vs Detail',
        question: 'Passage discusses electric buses, metro lines, and bike lanes cutting city smog. Main Idea?',
        steps: ['"Electric buses" alone is too narrow.', '"Green transit options cut urban pollution" covers all three!'],
        answer: 'Green transit cuts urban pollution',
      },
      {
        title: 'The "However" Pivot',
        question: '"Plastic is cheap and light. However, single-use bags clog rivers for centuries." Main point?',
        steps: ['The sentence before "However" is a concession.', 'After "However" is the real point: plastic’s environmental cost!'],
        answer: 'Environmental harm of single-use plastic',
      },
      {
        title: 'Too-Broad Trap',
        question: 'Passage is about tea farming in Assam. Is "History of global agriculture" the main idea?',
        steps: ['Way too broad! Look for "Assam tea cultivation".'],
        answer: 'Too broad — reject',
      },
    ],
  },
  'rc-type-2': {
    plainEnglish:
      'An Inference MUST be 100% forced by what the author wrote—never invent outside real-world facts! Meanwhile, Author’s Tone checks the emotional temperature: is the writer angry (critical), neutral (objective), joking (satirical), or balanced (pragmatic)?',
    quickSteps: [
      'Cross out extreme words ("always", "never", "all", "proves") unless the passage used them.',
      'Spot loaded adjectives to nail Tone ("shortsighted" = critical; "unfortunately" = concerned).',
    ],
    whyItWorks:
      'Exam makers design wrong inference traps using real-world truth that was NEVER mentioned in the text.',
    easyExamples: [
      {
        title: 'Must-Be-True Inference',
        question: '"Only students wearing ID cards entered the lab." Can we infer Priya had an ID card if she was inside the lab?',
        steps: ['Without an ID card, entry was impossible.', 'Yes, 100% forced by the text!'],
        answer: 'Yes — valid inference',
      },
      {
        title: 'Spot Objective Tone',
        question: '"GDP grew 6.4% while exports fell 1.2%." What is the tone?',
        steps: ['Pure numbers, zero emotional adjectives.', 'Objective / Analytical!'],
        answer: 'Objective / Analytical',
      },
      {
        title: 'Spot Pragmatic Tone',
        question: '"The new tax is complex, yet ignoring the deficit would hurt growth worse." Tone?',
        steps: ['Acknowledges downsides while favoring practical action.', 'Pragmatic!'],
        answer: 'Pragmatic',
      },
    ],
  },
  'rc-type-3': {
    plainEnglish:
      '"Contextual Vocab" doesn’t test dictionary memory—it tests whether a replacement word fits smoothly into THAT exact sentence! For Legal Reasoning RC, apply the stated rule mechanically without adding moral opinions.',
    quickSteps: [
      'Plug each option directly into the sentence blank and read aloud mentally.',
      'For Legal RC: Principle + Facts → Decision (ignore personal sympathy).',
    ],
    whyItWorks:
      'Many English words have 3+ meanings (like "check", "sanction", "minute"); context locks only ONE.',
    easyExamples: [
      {
        title: 'Second Meaning of "Check"',
        question: '"New dams help CHECK seasonal flooding." Nearest meaning of CHECK?',
        steps: ['Here "check" means hold back / curb, NOT inspect!', 'Answer = Restraining / Curbing.'],
        answer: 'Curb / Restrain',
      },
      {
        title: 'Contrast Clue',
        question: '"Unlike her LOQUACIOUS twin, Maya rarely spoke." What does loquacious mean?',
        steps: ['"Unlike" flips "rarely spoke".', 'Means Talkative!'],
        answer: 'Talkative',
      },
      {
        title: 'Legal Rule Application',
        question: 'Rule: Entering fenced land without consent is trespass. Tom stepped inside for a lost ball. Trespass?',
        steps: ['No exception for lost balls is in the rule.', 'Unauthorized entry occurred ⇒ Yes, trespass.'],
        answer: 'Yes — meets the rule',
      },
    ],
  },
  'pj-type-1': {
    plainEnglish:
      'Para-Jumbles are like assembling a comic strip! First find the "Opener" sentence (introduces the topic cleanly without saying "He", "This", or "However"), then glue pairs together with Pronoun → Noun chains.',
    quickSteps: [
      'Opener NEVER starts with a blind pronoun ("It", "They", "This") or contrast word ("But", "Therefore").',
      'Connect full names BEFORE short names ("Ratan Tata" → "Tata" → "He").',
    ],
    whyItWorks:
      'Writers cannot legally refer to "this crisis" or "he" until they have first named which crisis or person they mean.',
    easyExamples: [
      {
        title: 'Noun → Pronoun Link',
        question: 'Order: (A) She won gold. (B) Mary Kom boxed in 2012.',
        steps: ['"Mary Kom" must come before "She".', 'Order = B → A!'],
        answer: 'BA',
      },
      {
        title: 'Full Name → Last Name',
        question: 'Order: (A) Einstein later revised it. (B) Albert Einstein published relativity in 1905.',
        steps: ['Full name ("Albert Einstein") introduces the person before "Einstein".', 'Order = B → A!'],
        answer: 'BA',
      },
      {
        title: '"However" Pivot Check',
        question: 'Can "However, sales dropped in May." be sentence #1?',
        steps: ['"However" needs a prior sentence to contrast against.', 'Never sentence #1!'],
        answer: 'No — cannot open',
      },
    ],
  },
  'pj-type-2': {
    plainEnglish:
      'Some sentences form unbreakable "Mandatory Pairs"—like Cause followed by Effect, Question followed by Answer, or "First ... Second". Lock those pairs first instead of guessing all 4 positions at once!',
    quickSteps: [
      'General Statement → Specific Example ("For instance...").',
      'Acronym Introduction → Short Form ("World Health Organization (WHO)" → "WHO").',
    ],
    whyItWorks:
      'Eliminating every option that breaks 1 mandatory pair usually leaves only 1 correct answer!',
    easyExamples: [
      {
        title: 'Acronym Anchor',
        question: 'Pair: (A) RBI cut rates. (B) The Reserve Bank of India (RBI) met on Friday.',
        steps: ['Full form + acronym in B must precede bare "RBI" in A.', 'Mandatory Pair = BA!'],
        answer: 'BA',
      },
      {
        title: 'Cause → Effect Pair',
        question: 'Pair: (A) Hence streets flooded. (B) Heavy rain hit for 6 hours.',
        steps: ['"Hence" signals result after cause.', 'Pair = BA!'],
        answer: 'BA',
      },
      {
        title: 'Chronology Anchor',
        question: 'Pair: (A) In 2020 it scaled globally. (B) Founded in 2015, the app started small.',
        steps: ['2015 comes before 2020.', 'Pair = BA!'],
        answer: 'BA',
      },
    ],
  },
  'pj-type-3': {
    plainEnglish:
      'Sentence Insertion ("Where does sentence X fit?") is solved by checking both sides of the blank: what came RIGHT BEFORE it, and what comes RIGHT AFTER it!',
    quickSteps: [
      'Check if Sentence X has "this", "such", or "however"—it MUST touch what it refers to.',
      'Verify the sentence AFTER the blank flows naturally from Sentence X.',
    ],
    whyItWorks:
      'Paragraphs rely on lexical cohesion: each sentence hands a baton to the very next sentence.',
    easyExamples: [
      {
        title: 'Pointer Word "This"',
        question: 'Sentence: "This shift cut fuel costs by 30%." After which line does it fit?',
        steps: ['Look for the line describing a CHANGE or transition (e.g. "Firms switched to solar").', 'Place immediately after it!'],
        answer: 'Right after the shift/change line',
      },
      {
        title: '"However" Contrast Slot',
        question: 'Sentence: "However, critics point to high battery cost." Where does it go?',
        steps: ['Right AFTER a sentence praising EVs/batteries!'],
        answer: 'Between praise & rebuttal',
      },
      {
        title: 'Topic Switch Test',
        question: 'If a line starts a brand-new example unrelated to the conclusion, put it at the end?',
        steps: ['Examples sit in the middle; broad summary stays at the end.'],
        answer: 'Keep examples before conclusion',
      },
    ],
  },
  'oos-type-1': {
    plainEnglish:
      '"Odd One Out" gives 4 or 5 sentences: 3 belong to one tight paragraph and 1 goes off on a slightly different tangent (often sharing the same keyword as bait!).',
    quickSteps: [
      'Spot the shared story/argument linking 3 sentences together.',
      'Beware of "Keyword Bait"—an odd sentence often repeats the main noun ("AI", "Coffee") while talking about a totally different subtopic!',
    ],
    whyItWorks:
      'Test setters copy 3 consecutive sentences from an article and drop in 1 unrelated line from another article on the same subject.',
    easyExamples: [
      {
        title: 'Spot the Keyword Bait',
        question: '(A) Coffee grows in humid hills. (B) Farmers harvest ripe red cherries. (C) Espresso machines need 9-bar pressure.',
        steps: ['A and B are about COFFEE FARMING.', 'C switches to cafe brewing machines ⇒ C is Odd One Out!'],
        answer: 'C (Off-topic shift)',
      },
      {
        title: 'Pronoun孤 Orphan Test',
        question: 'If Sentence D cannot link to A, B, or C before/after anywhere cleanly, D is out!',
        steps: ['Try placing every sentence in sequence; the orphan drops out.'],
        answer: 'Orphan sentence',
      },
      {
        title: 'Tone Clash',
        question: 'Two lines praise sleep science objectively; one line markets a mattress brand.',
        steps: ['The promotional line breaks both topic and tone ⇒ Odd One Out!'],
        answer: 'Promotional line',
      },
    ],
  },
  'oos-type-2': {
    plainEnglish:
      '"Paragraph Summary" is Main Idea on a tiny 5-line paragraph: include ALL major parts of the paragraph without dropping the ending twist or adding outside guesses.',
    quickSteps: [
      'Check if the paragraph has Problem + Solution (or Claim + Counterclaim)—your summary MUST include BOTH halves!',
      'Reject options that invent reasons not in the paragraph.',
    ],
    whyItWorks:
      'CAT summary traps almost always get half the paragraph right and quietly distort or omit the second half.',
    easyExamples: [
      {
        title: 'Both Halves Check',
        question: 'Paragraph: "Remote work boosts focus, yet isolates juniors from mentoring." Best summary?',
        steps: ['Must mention BOTH higher focus AND mentoring isolation!'],
        answer: 'Option covering both focus & isolation',
      },
      {
        title: 'No Outside Facts',
        question: 'Summary adds "so offices will close by 2030" when passage never gave a year.',
        steps: ['Unstated future prediction = automatic elimination!'],
        answer: 'Reject unstated prediction',
      },
      {
        title: 'Example vs Principle',
        question: 'Paragraph gives an anecdote about Apple/Nokia to prove firms must adapt. Summary mentions Nokia?',
        steps: ['No! Good summaries generalize the lesson ("firms must adapt"), skipping minor examples.'],
        answer: 'Capture the core lesson',
      },
    ],
  },
  'oos-type-3': {
    plainEnglish:
      '"Paragraph Completion" asks you to write the final closing line! The last sentence MUST respect the direction of the second-to-last sentence—never jump backwards or introduce a brand-new character.',
    quickSteps: [
      'Match pronoun & logical flow from the final sentence before the blank.',
      'Look for a concluding wrap-up, contrast resolution, or logical consequence.',
    ],
    whyItWorks:
      'A closing line closes the loop opened by the first sentence or resolves the tension in the penultimate line.',
    easyExamples: [
      {
        title: 'Continue "Therefore..."',
        question: '"Solar costs have plunged 80%, and grid storage is booming. ____"',
        steps: ['Positive momentum in both clauses ⇒ closing line should forecast clean-energy adoption!'],
        answer: 'Natural positive conclusion',
      },
      {
        title: 'Flip After "Yet"',
        question: '"Vaccines exist for decades. Yet rural cold-chain gaps persist, ____"',
        steps: ['Expect a consequence of those gaps (e.g., "leaving remote clinics underserved").'],
        answer: 'Logical consequence of gaps',
      },
      {
        title: 'Zero New Jargon',
        question: 'Paragraph discusses honeybees; Option D suddenly talks about Mars rovers.',
        steps: ['Abrupt subject jump at the final line is always wrong!'],
        answer: 'Reject off-topic closure',
      },
    ],
  },
  'clz-type-1': {
    plainEnglish:
      'Cloze Test is a paragraph with blanks! Always read the ENTIRE paragraph once quickly BEFORE filling Blank #1—later sentences often give away the exact answer to earlier blanks!',
    quickSteps: [
      'Skim the whole paragraph first to grab tone (+ vs −).',
      'Check Grammar fit (plural verb? past tense? preposition?) right around the blank.',
    ],
    whyItWorks:
      'Grammar cuts 4 options down to 1 or 2 even before you weigh subtle vocabulary differences.',
    easyExamples: [
      {
        title: 'Grammar Pronoun Clue',
        question: '"The team celebrates ___ victory." Options: its / their / it’s / her.',
        steps: ['"Team" as one singular unit takes possessive "its" (no apostrophe!).'],
        answer: 'its',
      },
      {
        title: 'Tense Consistency',
        question: '"Yesterday he ___ to market and bought apples." Options: goes / went / gone.',
        steps: ['"Yesterday" + "bought" lock Simple Past tense ⇒ "went"!'],
        answer: 'went',
      },
      {
        title: 'Tone Alignment',
        question: '"After years of drought, rains brought welcome ___." Options: relief / ruin / famine.',
        steps: ['"Welcome" demands a positive noun ⇒ "relief"!'],
        answer: 'relief',
      },
    ],
  },
  'clz-type-2': {
    plainEnglish:
      'Fixed Prepositions & Collocations are natural English word partnerships—like "pay attention" (not "give attention") or "cope with" (never "cope up with")!',
    quickSteps: [
      'Memorize high-frequency partners: Cope WITH, Comprise [no OF], Prefer TO, Abide BY.',
      'Check what preposition sits RIGHT AFTER the blank!',
    ],
    whyItWorks:
      'Prepositions in English follow idiomatic usage rather than literal translation from other languages.',
    easyExamples: [
      {
        title: 'Follow the Preposition',
        question: '"She was accused ___ theft." Options: for / of / with.',
        steps: ['"Accused" ALWAYS partners with "of".'],
        answer: 'of',
      },
      {
        title: 'Strong Collocation',
        question: '"We must ___ this golden opportunity." Options: seize / catch / lift.',
        steps: ['Natural English collocation is "seize an opportunity"!'],
        answer: 'seize',
      },
      {
        title: 'No "Up" in Cope',
        question: '"How do you cope ___ stress?" Options: with / up with.',
        steps: ['"Cope up with" is a famous exam error; always "cope with"!'],
        answer: 'with',
      },
    ],
  },
  'clz-type-3': {
    plainEnglish:
      'Double-Blank Fillers let you test TWO blanks at once—if you aren’t sure of Blank 1, check Blank 2 first because one mismatch kills the whole pair instantly!',
    quickSteps: [
      'Spot contrast triggers ("Although", "Despite") or support triggers ("Because", "And").',
      'Eliminate by whichever blank feels 100% obvious first.',
    ],
    whyItWorks:
      'Conjunctions act like traffic signs: "Although" demands opposite ideas; "So" demands matching direction.',
    easyExamples: [
      {
        title: 'Although Opposite Pair',
        question: '"Although the exam was ___, Ravi stayed ___."',
        steps: ['"Although" splits opposite feelings: Tough + Calm (not Easy + Calm!).'],
        answer: 'tough ... calm',
      },
      {
        title: 'Because Support Pair',
        question: '"Because funds were ___, the project was ___."',
        steps: ['Matching cause → effect: scarce ... delayed!'],
        answer: 'scarce ... delayed',
      },
      {
        title: 'Fast Blank-2 Filter',
        question: '"Her speech was ___ and inspired ___ applause." Options: (A) dull / wild (B) stirring / thunderous.',
        steps: ['"Inspired" requires positive noun → "thunderous applause" knocks out A!'],
        answer: 'stirring ... thunderous',
      },
    ],
  },
  'err-type-1': {
    plainEnglish:
      'Some nouns LOOK singular ("cattle", "police", "people") yet are PLURAL! Other nouns LOOK plural ("news", "physics", "mathematics") yet are SINGULAR! And "advice", "luggage", "furniture" NEVER take "-s"!',
    quickSteps: [
      'Uncountables with NO plural "-s": advice, information, luggage, furniture, scenery.',
      '"Physics / News / Measles" look plural but take Singular "is/was".',
      '100% same numeral form in "A five-mile walk" (hyphenated adjectives stay singular!).',
    ],
    easyExamples: [
      {
        title: 'Uncountable Trap',
        question: 'Fix: "He gave me many advices."',
        steps: ['"Advice" never takes an "-s".', 'Correct: "some advice" or "pieces of advice".'],
        answer: 'some advice / pieces of advice',
      },
      {
        title: '"News" Takes Singular',
        question: 'Is "The news are shocking" correct?',
        steps: ['"News" is always singular!', 'Use "The news IS shocking."'],
        answer: 'The news is shocking',
      },
      {
        title: 'Hyphen Adjective stays Singular',
        question: 'Fix: "A five-rupees note."',
        steps: ['Before a noun ("note"), unit stays singular.', '"A five-rupee note."'],
        answer: 'five-rupee note',
      },
    ],
  },
  'err-type-2': {
    plainEnglish:
      'Subject vs Object Pronouns: "I / he / she / who" DO the action; "me / him / her / whom" RECEIVE the action (and always follow prepositions like "between you and ME")!',
    quickSteps: [
      '"Between you and ME" (never "between you and I"!).',
      '"It is I" / "He runs faster than I (do)".',
      '"Each other" = 2 people | "One another" = 3+ people.',
    ],
    easyExamples: [
      {
        title: 'Between You and Me',
        question: 'Fix: "Just between you and I, the test is easy."',
        steps: ['After preposition "between", use object pronoun.', '"Between you and ME."'],
        answer: 'between you and me',
      },
      {
        title: 'Good Manners Order (2-3-1)',
        question: 'Standard positive pronoun order for You, He, and Me?',
        steps: ['2nd person → 3rd person → 1st person: "You, he, and I"!'],
        answer: 'You, he, and I',
      },
      {
        title: 'Who vs Whom Quick Hack',
        question: 'Test: "___ did you call?" (he or him?)',
        steps: ['You called HIM ("him" ends in m ⇒ use WHO-m!).', 'Answer = Whom!'],
        answer: 'Whom',
      },
    ],
  },
  'err-type-3': {
    plainEnglish:
      'Redundancy means repeating the exact same meaning twice (like "return back", "repeat again", "cousin brother", "final conclusion")—good English deletes the duplicate word!',
    quickSteps: [
      'Drop duplicate words: return back → return; revert back → revert; repeat again → repeat.',
      'Remember: "Cousin" never needs "brother/sister" after it; "Suppose if" → just "Suppose" or "If".',
    ],
    easyExamples: [
      {
        title: 'Return Already Means Back',
        question: 'Fix: "Please return back my book."',
        steps: ['"Re-" already means back.', 'Just say "Please return my book."'],
        answer: 'Please return my book',
      },
      {
        title: 'No Cousin Brother',
        question: 'Fix: "He is my cousin brother."',
        steps: ['Never add brother/sister after cousin.', '"He is my cousin."'],
        answer: 'He is my cousin',
      },
      {
        title: 'Free Gift Trap',
        question: 'What is redundant in "a free gift" or "past history"?',
        steps: ['All gifts are free; all history is in the past!', 'Just "gift" / "history".'],
        answer: 'gift / history',
      },
    ],
  },
  'sva-type-1': {
    plainEnglish:
      'Subjects and verbs MUST match in number (Singular ↔ Singular, Plural ↔ Plural). Ignore extra phrases stuck between commas, and remember "Along with / As well as" looks ONLY at the 1st Subject, whereas "Neither...nor" looks at the NEAREST Subject!',
    quickSteps: [
      'Along with / As well as / In addition to → Verb matches 1st Subject.',
      'Neither...nor / Either...or / Not only...but also → Verb matches Nearest Subject.',
      'Each / Everyone / One of the [Plural Noun] → Always SINGULAR verb.',
    ],
    easyExamples: [
      {
        title: 'As Well As Rule',
        question: '"The captain, as well as the players, ___ ready." (is / are)',
        steps: ['Match the 1st subject ("The captain" = Singular).', 'Use IS!'],
        answer: 'is',
      },
      {
        title: 'Neither...Nor Nearest',
        question: '"Neither the teacher nor the students ___ absent." (was / were)',
        steps: ['Nearest subject to the blank is "students" (Plural).', 'Use WERE!'],
        answer: 'were',
      },
      {
        title: 'One of the + Singular Verb',
        question: '"One of my friends ___ in Delhi." (lives / live)',
        steps: ['Subject is "ONE" (Singular), not "friends"!', 'Use LIVES!'],
        answer: 'lives',
      },
    ],
  },
  'sva-type-2': {
    plainEnglish:
      'Match Tenses to Time Clues! "Since + specific start point (2019)" and "For + duration (2 hours)" demand Perfect Continuous ("has been working"), NEVER plain "is working"! Conditionals have strict 3-tier verb pairs.',
    quickSteps: [
      'Type 1 (Real): If + Simple Present ⇒ will + V1.',
      'Type 2 (Unreal Present): If + were / V2 ⇒ would + V1.',
      'Type 3 (Unreal Past): If + had + V3 ⇒ would have + V3.',
    ],
    easyExamples: [
      {
        title: 'Since / For Tense Trap',
        question: 'Fix: "It is raining since 8 AM."',
        steps: ['"Since 8 AM" requires Perfect Continuous.', '"It HAS BEEN raining since 8 AM."'],
        answer: 'has been raining',
      },
      {
        title: 'Type 3 Conditional',
        question: 'Complete: "If he had studied harder, he ___ passed."',
        steps: ['"had + V3" pairs ONLY with "would have + V3".', 'Answer = "would have passed"!'],
        answer: 'would have',
      },
      {
        title: 'Unreal "If I Were"',
        question: 'Which is right: "If I was a bird" or "If I were a bird"?',
        steps: ['Hypothetical wishes always use plural "WERE"!'],
        answer: 'If I were',
      },
    ],
  },
  'sva-type-3': {
    plainEnglish:
      'A Dangling Modifier happens when an opening "-ing" action has the wrong person right after the comma! Say "Walking down the road, a tree hit him" and it sounds like THE TREE was walking!',
    quickSteps: [
      'Check WHO does the opening "-ing / Having + V3" phrase—that exact person MUST sit right after the comma.',
      'In comparisons, compare Apples to Apples ("Climate of Shimla is cooler than THAT of Delhi", not "than Delhi"!).',
    ],
    easyExamples: [
      {
        title: 'Dangling Modifier Fix',
        question: 'Fix: "Walking in the park, a dog bit him."',
        steps: ['Was the dog walking in the park, or HE? HE was!', 'Fix: "While he was walking in the park, a dog bit him."'],
        answer: 'Align subject after comma',
      },
      {
        title: 'Compare Like With Like',
        question: 'Fix: "The roads of Mumbai are wider than Pune."',
        steps: ['Compare ROADS to ROADS, not roads to a city!', '"...wider than THOSE OF Pune."'],
        answer: 'those of Pune',
      },
      {
        title: 'Correlative Pair Balance',
        question: 'Pair "No sooner" and "Hardly" properly.',
        steps: ['No sooner ... THAN | Hardly / Scarcely ... WHEN.'],
        answer: 'No sooner...than | Hardly...when',
      },
    ],
  },
  'pv-type-1': {
    plainEnglish:
      'Latin comparatives ending in "-ior" (Senior, Junior, Superior, Inferior, Prior) and "Prefer" NEVER use "than"—they ALWAYS take "TO"! Also use "Beside" = next to, "Besides" = in addition to.',
    quickSteps: [
      'Senior / Junior / Prefer / Prior → ALWAYS use "to".',
      'Divide Among (3+) vs Between (2); Beside (next to) vs Besides (in addition to).',
      '"Enter [room]" / "Discuss [topic]" / "Comprise [parts]" take NO extra preposition.',
    ],
    easyExamples: [
      {
        title: 'Senior Takes To',
        question: 'Fix: "He is senior than me."',
        steps: ['Latin "-ior" adjectives always take "to".', '"He is senior TO me."'],
        answer: 'senior to me',
      },
      {
        title: 'No "Of" After Comprise',
        question: 'Fix: "The book comprises of five chapters."',
        steps: ['"Comprise" already means "consists of"—never write "comprises of"!', '"The book comprises five chapters."'],
        answer: 'comprises five chapters',
      },
      {
        title: 'Beside vs Besides',
        question: 'Pick: "___ English, she speaks French." (Beside / Besides)',
        steps: ['"In addition to" = Besides (with an s)!'],
        answer: 'Besides',
      },
    ],
  },
  'pv-type-2': {
    plainEnglish:
      'Active Voice: Subject DOES the action ("Ram kicked the ball"). Passive Voice: Subject RECEIVES the action ("The ball WAS KICKED by Ram"). Remember: NEVER change the tense (Present stays Present, Past stays Past) when converting!',
    quickSteps: [
      'Flip Object → Subject, add matching "be" verb + V3, add "by Actor".',
      'Keep exact same tense (Simple Past "wrote" → "was written", NOT "had been written").',
    ],
    easyExamples: [
      {
        title: 'Simple Present Swap',
        question: 'Passive of: "Cats chase mice."',
        steps: ['Object "Mice" becomes plural Subject; Present "chase" → "are chased".', '"Mice are chased by cats."'],
        answer: 'Mice are chased by cats',
      },
      {
        title: 'Continuous "-ing" Keeps "Being"',
        question: 'Passive of: "She is painting a wall."',
        steps: ['Continuous tense always uses "BEING + V3".', '"A wall is being painted by her."'],
        answer: 'A wall is being painted by her',
      },
      {
        title: 'Order Command ("Let")',
        question: 'Passive of: "Open the door."',
        steps: ['Imperative orders start with "Let + Object + be + V3".', '"Let the door be opened."'],
        answer: 'Let the door be opened',
      },
    ],
  },
  'pv-type-3': {
    plainEnglish:
      'Reported Speech reports what someone said earlier! When the reporting verb is in the past ("He SAID..."), push all inside verbs 1 step backward into the past ("am" → "was", "will" → "would", "today" → "that day")—EXCEPT universal truths!',
    quickSteps: [
      'Now → Then | Today → That day | Tomorrow → The next day | Yesterday → The day before.',
      'Universal truths ("Sun rises in East") NEVER shift tense.',
      'Questions become normal Subject-before-Verb order without question marks!',
    ],
    easyExamples: [
      {
        title: 'Present → Past Backshift',
        question: 'Direct: He said, "I am happy." Reported?',
        steps: ['"am" shifts back to "was"; "I" becomes "he".', '"He said that he was happy."'],
        answer: 'He said that he was happy',
      },
      {
        title: 'Universal Truth Stays Same',
        question: 'Teacher said, "The Earth orbits the Sun." Reported?',
        steps: ['Scientific fact stays in Simple Present!', '"Teacher said that the Earth orbits the Sun."'],
        answer: 'orbits (stays Present)',
      },
      {
        title: 'Question Order Fix',
        question: 'He asked, "Where are you going?" Reported?',
        steps: ['Flip "are you" to statement order "I was going" (using "where").', '"He asked where I was going."'],
        answer: 'He asked where I was going',
      },
    ],
  },
  'voc-type-1': {
    plainEnglish:
      'Think of Synonyms/Antonyms by "word charge" (+, −, or Neutral) FIRST! If the given word is clearly POSITIVE (like "Benevolent" = kind), you can immediately eliminate negative options for a Synonym (or positive options for an Antonym)!',
    quickSteps: [
      'Tag the word Positive (+), Negative (−), or Neutral first.',
      'Synonym shares exact charge AND part of speech (Verb ↔ Verb, Adj ↔ Adj).',
    ],
    easyExamples: [
      {
        title: 'Polarity Shortcut',
        question: 'Synonym of GENEROUS (+): (A) Stingy (−) (B) Charitable (+) (C) Cruel (−).',
        steps: ['Only B has positive (+) charge!', 'Charitable!'],
        answer: 'Charitable',
      },
      {
        title: 'Antonym Flip',
        question: 'Antonym of EPHEMERAL (short-lived): (A) Brief (B) Fleeting (C) Eternal.',
        steps: ['Brief & Fleeting are synonyms.', 'Opposite = Eternal!'],
        answer: 'Eternal',
      },
      {
        title: 'Degree Match',
        question: 'Synonym of FURIOUS (very angry): "Mildly annoyed" or "Enraged"?',
        steps: ['Match intensity as well as meaning ⇒ "Enraged"!'],
        answer: 'Enraged',
      },
    ],
  },
  'voc-type-2': {
    plainEnglish:
      'Confusable word pairs differ by just 1 or 2 letters! Hook each pair with a tiny memory trick: "Affect = Action (Verb)", "Effect = End-result (Noun)", "Stationary = Parked (A for At rest)", "Stationery = Envelopes (E)".',
    quickSteps: [
      'Affect (Verb) vs Effect (Noun); Advice (Noun) vs Advise (Verb).',
      'Disinterested (Fair/Neutral) vs Uninterested (Bored).',
      'Stationary (Still) vs Stationery (Paper/Pens).',
    ],
    easyExamples: [
      {
        title: 'Affect vs Effect',
        question: '"Rain will ___ the match." (affect / effect)',
        steps: ['Blank needs a VERB after "will".', 'Affect = Action Verb ⇒ "affect"!'],
        answer: 'affect',
      },
      {
        title: 'E for Envelopes',
        question: 'Pick paper/pens store: "Buy pens at the ___ shop." (stationary / stationery)',
        steps: ['StationEry = Envelopes & Erasers!'],
        answer: 'stationery',
      },
      {
        title: 'Fair Judge Word',
        question: '"A judge must remain ___." (disinterested / uninterested)',
        steps: ['Fair & unbiased = disinterested!'],
        answer: 'disinterested',
      },
    ],
  },
  'voc-type-3': {
    plainEnglish:
      'Phrasal Verbs combine a simple verb ("Look", "Put", "Call") + a small preposition to create a completely new meaning ("Put off" = Postpone; "Call off" = Cancel)!',
    quickSteps: [
      'Call OFF = Cancel | Put OFF = Postpone | Put OUT = Extinguish.',
      'Look INTO = Investigate | Look UP TO = Admire | Give IN = Surrender.',
    ],
    easyExamples: [
      {
        title: 'Call Off vs Put Off',
        question: 'Bad weather forced us to ___ the match until next Sunday.',
        steps: ['Moved to later date = Postpone = "put off" (cancelled completely = "called off").'],
        answer: 'put off',
      },
      {
        title: 'Look Into Meaning',
        question: '"Police will look into the case." Meaning?',
        steps: ['"Look into" = Investigate!'],
        answer: 'Investigate',
      },
      {
        title: 'Give Up vs Give In',
        question: '"Don’t ___ on your dreams!" (give up / give in)',
        steps: ['Stop trying / quit = "give up" (surrender to someone = "give in").'],
        answer: 'give up',
      },
    ],
  },
  'root-type-1': {
    plainEnglish:
      'Greek & Latin roots act like LEGO bricks: once you learn 15 common roots ("Bene = Good", "Mal = Bad", "Chron = Time", "Logy = Study"), you can decode hundreds of unfamiliar exam words on sight!',
    quickSteps: [
      'Bene (Good), Mal (Bad), Phil (Love), Mis (Hate), Chron (Time), Bio (Life).',
      'Suffix "-cracy" = Rule by; "-phobia" = Fear of; "-cide" = Killing.',
    ],
    easyExamples: [
      {
        title: 'Decode "Malicious"',
        question: 'Using root MAL, what charge does "Malicious" have?',
        steps: ['Mal = Bad / Evil (like Malice, Malevolent).', 'Definitely Negative — wishing harm!'],
        answer: 'Intending harm (Negative)',
      },
      {
        title: 'Decode "Chronometer"',
        question: 'CHRON (Time) + METER (Measure) = ?',
        steps: ['Instrument that measures time precisely (a high-accuracy clock!).'],
        answer: 'Precision timepiece',
      },
      {
        title: 'Decode "Bibliophile"',
        question: 'BIBLIO (Book) + PHIL (Love) = ?',
        steps: ['A lover / collector of books!'],
        answer: 'Book lover',
      },
    ],
  },
  'root-type-2': {
    plainEnglish:
      'One-Word Substitutions pack an entire sentence into 1 crisp word! Group them by endings: "-phobia" (fears), "-cracy" (governments), "-ist" (people), "-logy" (studies).',
    quickSteps: [
      'Polyglot = speaks many languages; Panacea = cure-all; Ephemeral = short-lived.',
      'Autocracy = 1 ruler; Democracy = people; Plutocracy = wealthy; Oligarchy = few.',
    ],
    easyExamples: [
      {
        title: 'Cure for All Ills',
        question: 'One word for "A remedy for all diseases"?',
        steps: ['Pan = All + Akos = Cure ⇒ Panacea!'],
        answer: 'Panacea',
      },
      {
        title: 'Rule by Wealthy',
        question: 'Government ruled by the rich?',
        steps: ['Pluto = Wealth + Cracy = Rule ⇒ Plutocracy!'],
        answer: 'Plutocracy',
      },
      {
        title: 'Handwriting / Bad Writing',
        question: 'Word for "Person who walks in sleep"?',
        steps: ['Somn (Sleep) + Ambul (Walk) ⇒ Somnambulist!'],
        answer: 'Somnambulist',
      },
    ],
  },
  'root-type-3': {
    plainEnglish:
      'Law exams (CLAT / Judiciary) love short Latin phrases! Remember just 6 core maxims and you’ll recognize them effortlessly in passages and MCQs.',
    quickSteps: [
      'Bona fide = Good faith | Mala fide = Bad faith.',
      'De facto = In reality | De jure = By law.',
      'Prima facie = At first glance | Ultra vires = Beyond legal authority.',
    ],
    easyExamples: [
      {
        title: 'Good Faith Contract',
        question: 'What is a "bona fide buyer"?',
        steps: ['Bona = Good, Fide = Faith.', 'An honest buyer acting in good faith!'],
        answer: 'Honest / in good faith',
      },
      {
        title: 'In Fact vs By Law',
        question: 'Distinguish "de facto leader" from "de jure leader".',
        steps: ['De facto = exercises power in fact; De jure = holds title by law.'],
        answer: 'In fact vs By law',
      },
      {
        title: 'Beyond Legal Powers',
        question: 'A city council passes a law outside its legal authority. Latin term?',
        steps: ['Ultra = Beyond, Vires = Powers ⇒ Ultra vires!'],
        answer: 'Ultra vires',
      },
    ],
  },
  'idm-type-1': {
    plainEnglish:
      'Never take an idiom literally! "Spill the beans" has nothing to do with vegetables—visualize the funny picture behind it (someone accidentally spilling a secret jar of beans = revealing a secret)!',
    quickSteps: [
      'Never pick an option that just repeats the literal physical object.',
      'Plug the figurative meaning back into the sentence to verify tone.',
    ],
    easyExamples: [
      {
        title: 'Visualize the Story',
        question: 'What does "Bite the bullet" mean?',
        steps: ['Historically soldiers bit a bullet during surgery to endure pain bravely.', 'Means face something tough with courage!'],
        answer: 'Endure pain/difficulty bravely',
      },
      {
        title: 'Secret Revealed',
        question: 'What does "Spill the beans" mean?',
        steps: ['Accidentally reveal a secret!'],
        answer: 'Reveal a secret',
      },
      {
        title: 'Rare Event',
        question: '"Once in a blue moon" means:',
        steps: ['A blue moon happens rarely ⇒ Very rarely!'],
        answer: 'Very rarely',
      },
    ],
  },
  'idm-type-2': {
    plainEnglish:
      'Proverbs are centuries-old 1-line life lessons ("A stitch in time saves nine" = fix small problems early before they grow huge).',
    quickSteps: [
      'Focus on the practical moral lesson, never the literal animals/tools mentioned.',
    ],
    easyExamples: [
      {
        title: 'Early Action Moral',
        question: 'Meaning of "A stitch in time saves nine"?',
        steps: ['Sewing 1 tiny tear now prevents 9 stitches later.', 'Fix small issues early!'],
        answer: 'Timely action prevents bigger trouble',
      },
      {
        title: 'Don’t Judge Outer Cover',
        question: '"All that glitters is not gold" warns against:',
        steps: ['Shiny appearance can hide low real value.', 'Appearance can be deceptive!'],
        answer: 'Appearances can deceive',
      },
      {
        title: 'Action Over Talk',
        question: '"Actions speak louder than words" means:',
        steps: ['What you DO matters far more than what you promise.'],
        answer: 'Deeds matter more than promises',
      },
    ],
  },
  'idm-type-3': {
    plainEnglish:
      'Same word, different roles! Depending on how you use "Fast", it can be a Noun ("keep a fast"), Verb ("fast on Monday"), Adjective ("a fast car"), or Adverb ("runs fast")!',
    quickSteps: [
      'Look at the word’s JOB in that sentence, not just spelling.',
      'Adjective describes a Noun; Adverb describes a Verb/Adjective/Action.',
    ],
    easyExamples: [
      {
        title: 'Identify "Fast" Role',
        question: 'In "She runs FAST", what part of speech is FAST?',
        steps: ['It describes HOW she runs (a Verb).', 'Adverb!'],
        answer: 'Adverb',
      },
      {
        title: 'Verb vs Noun ("Light")',
        question: 'In "LIGHT the lamp", what part of speech is LIGHT?',
        steps: ['It is the action command ("Turn on / ignite").', 'Verb!'],
        answer: 'Verb',
      },
      {
        title: 'Preposition vs Conjunction ("Before")',
        question: 'In "Arrive BEFORE noon", is BEFORE a preposition or conjunction?',
        steps: ['Followed only by a noun ("noon"), not a full clause ⇒ Preposition!'],
        answer: 'Preposition',
      },
    ],
  },
};
