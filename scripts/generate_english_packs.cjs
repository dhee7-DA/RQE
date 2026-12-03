#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'english');
const EXAMS = ['CAT', 'CLAT', 'CUET', 'IBPS PO', 'SSC CGL', 'UPSC CSAT', 'Judiciary'];

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${chapterId}.json`), JSON.stringify({ chapterId, mcqs }, null, 2) + '\n', 'utf8');
  return mcqs.length;
}

function genRC() {
  const topics = [
    ['urban transit', 'wide highways', 'pedestrian lanes and metro rail', 'cut emissions and boost local commerce'],
    ['public libraries', 'printed-only archives', 'digital learning hubs', 'bridge the rural literacy gap'],
    ['antibiotics', 'routine over-prescription', 'targeted stewardship programs', 'slow antimicrobial resistance'],
    ['mangrove forests', 'coastal concrete walls', 'natural mangrove restoration', 'absorb storm surges sustainably'],
    ['microgrids', 'centralized coal plants', 'decentralized solar microgrids', 'deliver reliable village electricity'],
  ];
  const mcqs = [];

  for (let i = 0; i < 25; i++) {
    const [sub, oldWay, newWay, goal] = topics[i % topics.length];
    mcqs.push({
      id: `rc-t1-q${i + 1}`,
      typeId: 'rc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Passage: "Historically, planners favored ${oldWay} for ${sub}. However, recent evidence shows ${newWay} can ${goal}."`],
      questionPrompt: 'What is the primary purpose of this passage?',
      options: [
        `To contrast older ${oldWay} with newer ${newWay} that ${goal}`,
        `To argue that ${oldWay} have zero drawbacks`,
        `To list historical dates unrelated to ${sub}`,
        `To claim ${newWay} are impossible to fund`,
      ],
      correctIndex: 0,
      explanation: `The contrast pivot "However" shifts from ${oldWay} to ${newWay} as a better way to ${goal}.`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 25; i++) {
    const [sub, , newWay, goal] = topics[i % topics.length];
    mcqs.push({
      id: `rc-t2-q${i + 1}`,
      typeId: 'rc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Hard',
      prompt: [`Passage: "Although ${newWay} help ${goal}, without community training, maintenance of ${sub} often stalls within two years."`],
      questionPrompt: 'Which inference is most logically supported?',
      options: [
        `Technical deployment of ${newWay} alone is insufficient for long-term ${sub} success without training.`,
        `${newWay} always fail within two months.`,
        `Training guarantees 100% zero maintenance cost forever.`,
        `No community has ever maintained ${sub}.`,
      ],
      correctIndex: 0,
      explanation: `Option 1 is a direct 1-step deduction from "without community training, maintenance stalls"; the other options use unsupported extremes ("always", "100%", "no community").`,
      svgKind: 'english-rc',
    });
  }

  const tones = [
    ['The results are promising, though funding gaps remain.', 'Pragmatic & Balanced', 'Furious', 'Sarcastic', 'Dogmatic'],
    ['Ignoring basic safety data is reckless and indefensible.', 'Strongly Critical', 'Laudatory', 'Indifferent', 'Nostalgic'],
    ['The researchers’ breakthrough sets a remarkable benchmark.', 'Laudatory / Appreciative', 'Cynical', 'Apathetic', 'Satirical'],
    ['Data from 40 districts shows a 12% rise in enrollment.', 'Objective & Analytical', 'Melancholic', 'Mocking', 'Alarmist'],
    ['Yet another committee was formed to study the committee’s report.', 'Satirical / Ironic', 'Reverent', 'Euphoric', 'Sanguine'],
  ];
  for (let i = 0; i < 25; i++) {
    const [sent, ans, d1, d2, d3] = tones[i % tones.length];
    mcqs.push({
      id: `rc-t3-q${i + 1}`,
      typeId: 'rc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Excerpt: "${sent}"`],
      questionPrompt: 'Which best describes the author’s tone?',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `Word choice and balance in "${sent}" directly reflect a ${ans} tone.`,
      svgKind: 'english-rc',
    });
  }

  return writePack('reading-comprehension', mcqs);
}

function genParaJumbles() {
  const mcqs = [];
  const sets = [
    ['A. However, it soon faced battery limits.', 'B. Electric aviation promises cleaner regional travel.', 'C. Engineers are now testing solid-state cells.', 'B'],
    ['A. These treaties reshaped maritime trade.', 'B. In the 16th century, spice routes expanded.', 'C. Consequently, port cities flourished.', 'B'],
    ['A. It helps regulate sleep cycles.', 'B. Melatonin is a hormone produced at dusk.', 'C. Bright screens at night suppress this release.', 'B'],
  ];
  for (let i = 0; i < 25; i++) {
    const [a, b, c, ans] = sets[i % sets.length];
    mcqs.push({
      id: `pj-t1-q${i + 1}`,
      typeId: 'pj-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [a, b, c],
      questionPrompt: 'Which sentence should be the OPENING sentence?',
      options: [ans, 'A', 'C', 'None of these'],
      correctIndex: 0,
      explanation: `Sentence ${ans} introduces the full subject independently without dangling pronouns ("it", "these") or pivots ("However").`,
      svgKind: 'english-pj',
    });
  }

  for (let i = 0; i < 25; i++) {
    const pairs = [
      ['P. This reform cut filing time in half.', 'Q. The ministry launched an online portal in 2023.', 'Q-P'],
      ['P. They pollinate over 70% of food crops.', 'Q. Honeybees play a vital ecological role.', 'Q-P'],
      ['P. Such delays erode investor confidence.', 'Q. Port clearances took up to three weeks.', 'Q-P'],
    ];
    const [p, q, ans] = pairs[i % pairs.length];
    mcqs.push({
      id: `pj-t2-q${i + 1}`,
      typeId: 'pj-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [p, q],
      questionPrompt: 'Identify the mandatory pair order:',
      options: [ans, 'P-Q', 'Cannot be paired', 'Either order'],
      correctIndex: 0,
      explanation: `Noun/premise in Q precedes the pronoun/demonstrative ("This", "They", "Such") in P ⇒ ${ans}.`,
      svgKind: 'english-pj',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `pj-t3-q${i + 1}`,
      typeId: 'pj-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [
        'A. Today, it connects millions of learners.',
        'B. The project began as a small village library.',
        'C. Later, volunteers digitized its catalog.',
      ],
      questionPrompt: 'Select the coherent chronological order:',
      options: ['B-C-A', 'A-B-C', 'C-B-A', 'B-A-C'],
      correctIndex: 0,
      explanation: `Origin ("began", B) → Expansion ("Later", C) → Present ("Today", A) = B-C-A.`,
      svgKind: 'english-pj',
    });
  }

  return writePack('para-jumbles', mcqs);
}

function genOddOneSummary() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `oos-t1-q${i + 1}`,
      typeId: 'oos-type-1',
      examTag: 'CAT / IBPS',
      difficulty: 'Moderate',
      prompt: [
        '1. Deep sleep consolidates procedural memory.',
        '2. Neural synapses strengthen during REM cycles.',
        '3. Espresso machines require regular descaling.',
        '4. Chronic sleep loss impairs cognitive recall.',
      ],
      questionPrompt: 'Which sentence is the ODD ONE OUT?',
      options: ['Sentence 3', 'Sentence 1', 'Sentence 2', 'Sentence 4'],
      correctIndex: 0,
      explanation: `Sentences 1, 2, 4 discuss sleep & memory; Sentence 3 shifts abruptly to espresso machines.`,
      svgKind: 'english-pj',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `oos-t2-q${i + 1}`,
      typeId: 'oos-type-2',
      examTag: 'CAT / CUET',
      difficulty: 'Moderate',
      prompt: [`"Automation speeds up routine data entry, yet human judgment remains essential for ambiguous edge cases."`],
      questionPrompt: 'Select the most accurate 1-sentence summary:',
      options: [
        'Automation accelerates routine work, but human judgment is still needed for complex exceptions.',
        'Automation has completely replaced all human workers.',
        'Human judgment is slower and therefore useless.',
        'Data entry cannot be automated at all.',
      ],
      correctIndex: 0,
      explanation: `Preserves both sides of the "yet" contrast without extreme distortion.`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `oos-t3-q${i + 1}`,
      typeId: 'oos-type-3',
      examTag: 'IBPS PO',
      difficulty: 'Moderate',
      prompt: [`"Plastic microfibers now enter marine food chains at alarming rates. Unless packaging standards tighten..."`],
      questionPrompt: 'Which concluding line best completes the paragraph?',
      options: [
        '...coastal ecosystems will face irreversible long-term damage.',
        '...marine biologists prefer freshwater lakes.',
        '...plastic was invented in the 20th century.',
        '...seafood prices dropped last Tuesday.',
      ],
      correctIndex: 0,
      explanation: `Directly completes the warning initiated by "Unless packaging standards tighten...".`,
      svgKind: 'english-pj',
    });
  }

  return writePack('odd-one-summary', mcqs);
}

function genCloze() {
  const mcqs = [];
  const fillers = [
    ['Despite his _____ schedule, he mentored every intern.', 'hectic', 'idle', 'vacant', 'lax'],
    ['The committee praised her _____ analysis of the budget.', 'lucid', 'murky', 'vague', 'hazy'],
    ['Because the evidence was _____, the case was dismissed.', 'flimsy', 'airtight', 'robust', 'solid'],
  ];
  for (let i = 0; i < 25; i++) {
    const [sent, ans, d1, d2, d3] = fillers[i % fillers.length];
    mcqs.push({
      id: `clz-t1-q${i + 1}`,
      typeId: 'clz-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [sent],
      questionPrompt: 'Choose the best word to fill the blank:',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `Context and tone polarity require "${ans}".`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `clz-t2-q${i + 1}`,
      typeId: 'clz-type-2',
      examTag: 'SSC / IBPS',
      difficulty: 'Moderate',
      prompt: [`"Wetlands _____ floodwaters during heavy monsoons and slowly recharge groundwater aquifers."`],
      questionPrompt: 'Select the contextually accurate verb:',
      options: ['absorb', 'ignite', 'shatter', 'evade'],
      correctIndex: 0,
      explanation: `Wetlands act as sponges that "absorb" floodwaters and recharge aquifers.`,
      svgKind: 'english-rc',
    });
  }

  const preps = [
    ['All employees must _____ with safety protocols.', 'comply', 'abide', 'adhere', 'conform'],
    ['We must _____ from spreading unverified rumors.', 'abstain', 'insist', 'rely', 'depend'],
    ['He was acquitted _____ all charges by the court.', 'of', 'from', 'with', 'at'],
  ];
  for (let i = 0; i < 25; i++) {
    const [sent, ans, d1, d2, d3] = preps[i % preps.length];
    mcqs.push({
      id: `clz-t3-q${i + 1}`,
      typeId: 'clz-type-3',
      examTag: 'IBPS PO',
      difficulty: 'Moderate',
      prompt: [sent],
      questionPrompt: 'Select the exact collocation:',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `Fixed collocation: "comply with", "abstain from", "acquitted of".`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('cloze-test', mcqs);
}

function genErrorSpotting() {
  const mcqs = [];
  const splits = [
    ['One of the players (A) / were injured (B) / during practice. (C) / No error (D)', 'Part (B) — use "was"', 'Part (A)', 'Part (C)', 'No error (D)'],
    ['The quality of these apples (A) / are very good (B) / this season. (C) / No error (D)', 'Part (B) — use "is"', 'Part (A)', 'Part (C)', 'No error (D)'],
    ['Neither of the two brothers (A) / have arrived (B) / at the station yet. (C) / No error (D)', 'Part (B) — use "has"', 'Part (A)', 'Part (C)', 'No error (D)'],
  ];
  for (let i = 0; i < 25; i++) {
    const [sent, ans, d1, d2, d3] = splits[i % splits.length];
    mcqs.push({
      id: `err-t1-q${i + 1}`,
      typeId: 'err-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [sent],
      questionPrompt: 'Identify the grammatical error:',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `Singular subject ("One", "The quality", "Neither") requires a singular verb.`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `err-t2-q${i + 1}`,
      typeId: 'err-type-2',
      examTag: 'IBPS / SSC',
      difficulty: 'Moderate',
      prompt: [`"Hardly had the train left the platform _____ it began to rain."`],
      questionPrompt: 'Select the correct correlative conjunction:',
      options: ['when', 'than', 'then', 'that'],
      correctIndex: 0,
      explanation: `"Hardly / Scarcely" always pairs with "when" (whereas "No sooner" pairs with "than").`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `err-t3-q${i + 1}`,
      typeId: 'err-type-3',
      examTag: 'CAT / SSC',
      difficulty: 'Moderate',
      prompt: [`Choose the grammatically parallel and non-redundant sentence:`],
      questionPrompt: 'Select the correct sentence:',
      options: [
        'She enjoys reading, sketching, and swimming.',
        'She enjoys reading, sketching, and to swim.',
        'She returned back the book yesterday.',
        'Please repeat the question again.',
      ],
      correctIndex: 0,
      explanation: `Option 1 maintains parallel gerunds (-ing) and avoids "return back" / "repeat again" redundancy.`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('error-spotting', mcqs);
}

function genSVA() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const mode = i % 2;
    mcqs.push({
      id: `sva-t1-q${i + 1}`,
      typeId: 'sva-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [
        mode === 0
          ? `"The manager, as well as the clerks, _____ attending the briefing."`
          : `"The number of applicants _____ risen sharply this year."`,
      ],
      questionPrompt: 'Choose the correct verb:',
      options: mode === 0 ? ['is', 'are', 'were', 'have'] : ['has', 'have', 'are', 'were'],
      correctIndex: 0,
      explanation:
        mode === 0
          ? `"as well as" agrees with the 1st subject ("The manager" = singular) ⇒ "is".`
          : `"The number of" is always singular ⇒ "has".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `sva-t2-q${i + 1}`,
      typeId: 'sva-type-2',
      examTag: 'SSC / CUET',
      difficulty: 'Moderate',
      prompt: [`"If she had left ten minutes earlier, she _____ the flight."`],
      questionPrompt: 'Complete the Type 3 conditional:',
      options: ['would have caught', 'will catch', 'would catch', 'caught'],
      correctIndex: 0,
      explanation: `If + had + V3 ⇒ would have + V3 ("would have caught").`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `sva-t3-q${i + 1}`,
      typeId: 'sva-type-3',
      examTag: 'CAT / CLAT',
      difficulty: 'Hard',
      prompt: [`Fix the dangling modifier: "Walking through the museum, the ancient sculptures amazed us."`],
      questionPrompt: 'Select the error-free revision:',
      options: [
        'Walking through the museum, we were amazed by the ancient sculptures.',
        'Walking through the museum, the sculptures amazed.',
        'Amazed, the museum walked through us.',
        'No correction needed.',
      ],
      correctIndex: 0,
      explanation: `The doer of "Walking" ("we") must appear immediately after the comma.`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('sva-tenses-modifiers', mcqs);
}

function genPrepositionsVoice() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const words = ['senior', 'junior', 'preferable', 'superior', 'prior'];
    const w = words[i % words.length];
    mcqs.push({
      id: `pv-t1-q${i + 1}`,
      typeId: 'pv-type-1',
      examTag: 'SSC / CUET',
      difficulty: 'Easy',
      prompt: [`"This model is ${w} _____ the older version."`],
      questionPrompt: 'Select the correct preposition:',
      options: ['to', 'than', 'from', 'with'],
      correctIndex: 0,
      explanation: `Latin comparatives (${w}) always take "to", never "than".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `pv-t2-q${i + 1}`,
      typeId: 'pv-type-2',
      examTag: 'SSC CGL',
      difficulty: 'Moderate',
      prompt: [`Convert to Passive Voice: "The chef is preparing dinner."`],
      questionPrompt: 'Select the correct passive form:',
      options: [
        'Dinner is being prepared by the chef.',
        'Dinner was prepared by the chef.',
        'Dinner has been prepared by the chef.',
        'Dinner is prepared by the chef.',
      ],
      correctIndex: 0,
      explanation: `Present Continuous ("is preparing") → "is being + V3 (prepared)".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `pv-t3-q${i + 1}`,
      typeId: 'pv-type-3',
      examTag: 'SSC / CUET',
      difficulty: 'Moderate',
      prompt: [`Convert to Indirect Speech: He said, "I will finish the report tomorrow."`],
      questionPrompt: 'Select the correct indirect form:',
      options: [
        'He said that he would finish the report the next day.',
        'He said that he will finish the report tomorrow.',
        'He said that he finished the report yesterday.',
        'He says that he would finish the report today.',
      ],
      correctIndex: 0,
      explanation: `will → would; tomorrow → the next day.`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('prepositions-voice', mcqs);
}

function genVocabulary() {
  const synList = [
    ['EPHEMERAL', 'Transient', 'Permanent', 'Eternal', 'Rigid'],
    ['PRAGMATIC', 'Practical', 'Dreamy', 'Reckless', 'Fanciful'],
    ['UBIQUITOUS', 'Omnipresent', 'Scarce', 'Hidden', 'Rare'],
    ['MITIGATE', 'Alleviate', 'Aggravate', 'Worsen', 'Amplify'],
    ['CANDID', 'Frank', 'Deceptive', 'Secretive', 'Guarded'],
  ];
  const antList = [
    ['BENEVOLENT', 'Malevolent', 'Kind', 'Generous', 'Charitable'],
    ['LUCID', 'Obscure', 'Clear', 'Transparent', 'Pellucid'],
    ['FRUGAL', 'Extravagant', 'Thrifty', 'Economical', 'Prudent'],
    ['VERBOSE', 'Concise', 'Wordy', 'Long-winded', 'Rambling'],
    ['AUDACIOUS', 'Timid', 'Bold', 'Fearless', 'Daring'],
  ];
  const mcqs = [];

  for (let i = 0; i < 25; i++) {
    const [w, ans, d1, d2, d3] = synList[i % synList.length];
    mcqs.push({
      id: `voc-t1-q${i + 1}`,
      typeId: 'voc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Target Word: ${w}`],
      questionPrompt: 'Select the closest SYNONYM:',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `${w} means ${ans.toLowerCase()}. The other options are opposite in meaning.`,
      svgKind: 'english-vocab',
    });
  }

  for (let i = 0; i < 25; i++) {
    const [w, ans, d1, d2, d3] = antList[i % antList.length];
    mcqs.push({
      id: `voc-t2-q${i + 1}`,
      typeId: 'voc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Target Word: ${w}`],
      questionPrompt: 'Select the exact ANTONYM:',
      options: [ans, d1, d2, d3],
      correctIndex: 0,
      explanation: `${w} means ${d1.toLowerCase()}, so its antonym is ${ans.toLowerCase()}.`,
      svgKind: 'english-vocab',
    });
  }

  for (let i = 0; i < 25; i++) {
    const mode = i % 2;
    mcqs.push({
      id: `voc-t3-q${i + 1}`,
      typeId: 'voc-type-3',
      examTag: 'CLAT / CAT',
      difficulty: 'Moderate',
      prompt: [
        mode === 0
          ? `"The new tax policy will _____ small businesses directly."`
          : `"An arbitrator must remain _____ when hearing both sides."`,
      ],
      questionPrompt: 'Select the contextually accurate word:',
      options: mode === 0 ? ['affect', 'effect', 'afflict', 'infect'] : ['disinterested', 'uninterested', 'biased', 'partial'],
      correctIndex: 0,
      explanation:
        mode === 0
          ? `"affect" is the verb (influence); "effect" is the noun (result).`
          : `"disinterested" means impartial/unbiased; "uninterested" means bored.`,
      svgKind: 'english-vocab',
    });
  }

  return writePack('vocabulary', mcqs);
}

function genRootsOneWord() {
  const mcqs = [];
  const roots = [
    ['BENEVOLENT', 'Well-wishing / Kind', 'Bene (good) + Vol (wish)'],
    ['CHRONOLOGY', 'Time-ordered sequence', 'Chron (time) + Logy (study)'],
    ['OMNISCIENT', 'All-knowing', 'Omni (all) + Sci (know)'],
    ['MISANTHROPE', 'Hater of mankind', 'Mis (hate) + Anthrop (human)'],
    ['LOQUACIOUS', 'Talkative', 'Loq (speak)'],
  ];
  for (let i = 0; i < 25; i++) {
    const [w, ans, breakdown] = roots[i % roots.length];
    mcqs.push({
      id: `root-t1-q${i + 1}`,
      typeId: 'root-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Decode the root structure of "${w}".`],
      questionPrompt: 'Select its exact meaning:',
      options: [ans, 'Fear of heights', 'Rule by elders', 'Short-lived'],
      correctIndex: 0,
      explanation: `Root breakdown: ${breakdown} ⇒ ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  const systems = [
    ['Government by the wealthy', 'Plutocracy'],
    ['Government by religious leaders', 'Theocracy'],
    ['Government by a few powerful people', 'Oligarchy'],
    ['Killing of a king', 'Regicide'],
    ['Lover of books', 'Bibliophile'],
  ];
  for (let i = 0; i < 25; i++) {
    const [phrase, ans] = systems[i % systems.length];
    mcqs.push({
      id: `root-t2-q${i + 1}`,
      typeId: 'root-type-2',
      examTag: 'SSC / CUET',
      difficulty: 'Moderate',
      prompt: [`One-word term for: "${phrase}"`],
      questionPrompt: 'Select the matching term:',
      options: [ans, 'Autocracy', 'Democracy', 'Anarchy'],
      correctIndex: 0,
      explanation: `${phrase} = ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  const ows = [
    ['One who never makes mistakes', 'Infallible'],
    ['One who is indifferent to pleasure or pain', 'Stoic'],
    ['One who helps others selflessly', 'Altruist'],
    ['That which cannot be avoided', 'Inevitable'],
    ['Open to more than one interpretation', 'Ambiguous'],
  ];
  for (let i = 0; i < 25; i++) {
    const [phrase, ans] = ows[i % ows.length];
    mcqs.push({
      id: `root-t3-q${i + 1}`,
      typeId: 'root-type-3',
      examTag: 'SSC / Judiciary',
      difficulty: 'Moderate',
      prompt: [`Substitute one word for: "${phrase}"`],
      questionPrompt: 'Select the correct word:',
      options: [ans, 'Invincible', 'Ephemeral', 'Cynic'],
      correctIndex: 0,
      explanation: `"${phrase}" is defined as ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  return writePack('roots-one-word', mcqs);
}

function genIdioms() {
  const mcqs = [];
  const idioms = [
    ['Burn the midnight oil', 'Work or study late into the night'],
    ['Spill the beans', 'Reveal a secret accidentally'],
    ['Bite the bullet', 'Face a painful situation bravely'],
    ['Hit the nail on the head', 'Be exactly right about something'],
    ['Once in a blue moon', 'Very rarely'],
  ];
  for (let i = 0; i < 25; i++) {
    const [idm, ans] = idioms[i % idioms.length];
    mcqs.push({
      id: `idm-t1-q${i + 1}`,
      typeId: 'idm-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Idiom: "${idm}"`],
      questionPrompt: 'Select its figurative meaning:',
      options: [ans, 'Take a literal shortcut', 'Cancel everything', 'Ignore the obvious'],
      correctIndex: 0,
      explanation: `"${idm}" figuratively means: ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  const phrasals = [
    ['The board decided to _____ the meeting until Monday.', 'put off'],
    ['Firefighters worked all night to _____ the blaze.', 'put out'],
    ['The concert was _____ due to the cyclone.', 'called off'],
    ['She refused to _____ such rude behavior.', 'put up with'],
    ['After hours of debate, the opposing side finally _____.', 'gave in'],
  ];
  for (let i = 0; i < 25; i++) {
    const [sent, ans] = phrasals[i % phrasals.length];
    mcqs.push({
      id: `idm-t2-q${i + 1}`,
      typeId: 'idm-type-2',
      examTag: 'IBPS / SSC',
      difficulty: 'Moderate',
      prompt: [sent],
      questionPrompt: 'Choose the correct phrasal verb:',
      options: [ans, 'put on', 'call in', 'give away'],
      correctIndex: 0,
      explanation: `Contextual phrasal verb fit: "${ans}".`,
      svgKind: 'english-vocab',
    });
  }

  const legal = [
    ['Bona fide', 'In good faith / Genuine'],
    ['Mala fide', 'In bad faith / Fraudulent'],
    ['Prima facie', 'At first sight / Based on initial impression'],
    ['Ultra vires', 'Beyond legal power or authority'],
    ['Ad hoc', 'Created for a specific, temporary purpose'],
  ];
  for (let i = 0; i < 25; i++) {
    const [term, ans] = legal[i % legal.length];
    mcqs.push({
      id: `idm-t3-q${i + 1}`,
      typeId: 'idm-type-3',
      examTag: 'CLAT / Judiciary',
      difficulty: 'Moderate',
      prompt: [`Legal / Foreign Phrase: "${term}"`],
      questionPrompt: 'Select the accurate meaning:',
      options: [ans, 'Permanent rule', 'By mutual consent only', 'Without any witness'],
      correctIndex: 0,
      explanation: `"${term}" means ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  return writePack('idioms-phrases', mcqs);
}

function main() {
  const counts = [
    genRC(),
    genParaJumbles(),
    genOddOneSummary(),
    genCloze(),
    genErrorSpotting(),
    genSVA(),
    genPrepositionsVoice(),
    genVocabulary(),
    genRootsOneWord(),
    genIdioms(),
  ];
  const total = counts.reduce((a, b) => a + b, 0);
  console.log(`Generated ${total} English MCQs across 10 packs.`);
}

main();
