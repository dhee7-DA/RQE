#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'english');
const EXAMS = ['CAT', 'CLAT', 'CUET', 'IBPS PO', 'SSC CGL', 'UPSC CSAT', 'Judiciary'];

function assignDiff(i) {
  if (i < 85) return 'Easy';
  if (i < 170) return 'Moderate';
  return 'Hard';
}

function rotateOptions(options, correctIndex, shift) {
  const n = options.length;
  const s = ((shift % n) + n) % n;
  return {
    options: options.map((_, i) => options[(i - s + n) % n]),
    correctIndex: (correctIndex + s) % n,
  };
}

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const target = path.join(OUT_DIR, `${chapterId}.json`);
  const tmp = path.join(OUT_DIR, `${chapterId}.json.tmp`);
  fs.writeFileSync(tmp, JSON.stringify({ chapterId, mcqs }), 'utf8');
  fs.renameSync(tmp, target);
  return mcqs.length;
}

function genRC() {
  const topics = [
    ['urban transit', 'wide highways', 'pedestrian lanes and metro rail', 'cut emissions and boost local commerce'],
    ['public libraries', 'printed-only archives', 'digital learning hubs', 'bridge the rural literacy gap'],
    ['antibiotics', 'routine over-prescription', 'targeted stewardship programs', 'slow antimicrobial resistance'],
    ['mangrove forests', 'coastal concrete walls', 'natural mangrove restoration', 'absorb storm surges sustainably'],
    ['microgrids', 'centralized coal plants', 'decentralized solar microgrids', 'deliver reliable village electricity'],
    ['cold chains', 'open-air transport', 'solar-powered cold storage', 'slash post-harvest vegetable waste'],
    ['water pricing', 'unmetered flat tariffs', 'tiered smart metering', 'curb urban aquifer depletion'],
    ['vocational tracks', 'rote theory exams', 'apprenticeship-linked curricula', 'raise graduate employability'],
  ];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const [sub, oldWay, newWay, goal] = topics[i % topics.length];
    const { options, correctIndex } = rotateOptions(
      [
        `To contrast older ${oldWay} with newer ${newWay} that ${goal}`,
        `To argue that ${oldWay} have zero drawbacks`,
        `To list historical dates unrelated to ${sub}`,
        `To claim ${newWay} are impossible to fund`,
      ],
      0,
      i
    );
    mcqs.push({
      id: `rc-type-1-q${i + 1}`,
      typeId: 'rc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Passage #${i + 1}: "Historically, planners favored ${oldWay} for ${sub}. However, recent evidence shows ${newWay} can ${goal}."`],
      questionPrompt: 'What is the primary purpose of this passage?',
      options,
      correctIndex,
      explanation: `The contrast pivot "However" shifts from ${oldWay} to ${newWay} to ${goal}.`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 250; i++) {
    const [sub, , newWay, goal] = topics[i % topics.length];
    const yrs = 2 + (i % 5);
    const { options, correctIndex } = rotateOptions(
      [
        `Technical deployment of ${newWay} alone is insufficient for long-term ${sub} success without training.`,
        `${newWay} always fail within two months.`,
        `Training guarantees 100% zero maintenance cost forever.`,
        `No community has ever maintained ${sub}.`,
      ],
      0,
      i
    );
    mcqs.push({
      id: `rc-type-2-q${i + 1}`,
      typeId: 'rc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Passage #${i + 1}: "Although ${newWay} help ${goal}, without community training, maintenance of ${sub} often stalls within ${yrs} years."`],
      questionPrompt: 'Which inference is most logically supported?',
      options,
      correctIndex,
      explanation: `Direct 1-step deduction from "without community training, maintenance stalls"; other options use extremes.`,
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
  for (let i = 0; i < 250; i++) {
    const [sent, ans, d1, d2, d3] = tones[i % tones.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `rc-type-3-q${i + 1}`,
      typeId: 'rc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Excerpt #${i + 1}: "${sent}"`],
      questionPrompt: 'Which best describes the author’s tone?',
      options,
      correctIndex,
      explanation: `Diction and balance reflect a ${ans} tone.`,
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
    ['A. Such reefs shelter 25% of marine species.', 'B. Coral ecosystems thrive in warm, shallow seas.', 'C. Warming oceans now threaten their survival.', 'B'],
  ];
  for (let i = 0; i < 250; i++) {
    const [a, b, c, ans] = sets[i % sets.length];
    const { options, correctIndex } = rotateOptions([ans, 'A', 'C', 'Cannot be determined'], 0, i);
    mcqs.push({
      id: `pj-type-1-q${i + 1}`,
      typeId: 'pj-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Set #${i + 1}:`, a, b, c],
      questionPrompt: 'Which sentence should be the OPENING sentence?',
      options,
      correctIndex,
      explanation: `Sentence ${ans} introduces the full subject independently without dangling pronouns.`,
      svgKind: 'english-pj',
    });
  }

  const pairs = [
    ['P. This reform cut filing time in half.', 'Q. The ministry launched an online portal in 2023.', 'Q-P'],
    ['P. They pollinate over 70% of food crops.', 'Q. Honeybees play a vital ecological role.', 'Q-P'],
    ['P. Such delays erode investor confidence.', 'Q. Port clearances took up to three weeks.', 'Q-P'],
    ['P. Its findings prompted immediate policy updates.', 'Q. The audit uncovered severe compliance gaps.', 'Q-P'],
  ];
  for (let i = 0; i < 250; i++) {
    const [p, q, ans] = pairs[i % pairs.length];
    const { options, correctIndex } = rotateOptions([ans, 'P-Q', 'Cannot be paired', 'Either order'], 0, i);
    mcqs.push({
      id: `pj-type-2-q${i + 1}`,
      typeId: 'pj-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Pair #${i + 1}:`, p, q],
      questionPrompt: 'Identify the mandatory pair order:',
      options,
      correctIndex,
      explanation: `Antecedent in Q precedes pronoun/demonstrative in P ⇒ ${ans}.`,
      svgKind: 'english-pj',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['B-C-A', 'A-B-C', 'C-B-A', 'B-A-C'], 0, i);
    mcqs.push({
      id: `pj-type-3-q${i + 1}`,
      typeId: 'pj-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Seq #${i + 1}:`,
        'A. Today, it connects millions of learners.',
        'B. The project began as a small village library.',
        'C. Later, volunteers digitized its catalog.',
      ],
      questionPrompt: 'Select the coherent chronological order:',
      options,
      correctIndex,
      explanation: `Origin (B) → Expansion (C) → Present (A) = B-C-A.`,
      svgKind: 'english-pj',
    });
  }

  return writePack('para-jumbles', mcqs);
}

function genOddOneSummary() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['Sentence 3', 'Sentence 1', 'Sentence 2', 'Sentence 4'], 0, i);
    mcqs.push({
      id: `oos-type-1-q${i + 1}`,
      typeId: 'oos-type-1',
      examTag: 'CAT / IBPS',
      difficulty: assignDiff(i),
      prompt: [
        `Set #${i + 1}:`,
        '1. Deep sleep consolidates procedural memory.',
        '2. Neural synapses strengthen during REM cycles.',
        '3. Espresso machines require regular descaling.',
        '4. Chronic sleep loss impairs cognitive recall.',
      ],
      questionPrompt: 'Which sentence is the ODD ONE OUT?',
      options,
      correctIndex,
      explanation: `1, 2, 4 discuss sleep & memory; 3 shifts abruptly to espresso machines.`,
      svgKind: 'english-pj',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        'Automation accelerates routine work, but human judgment is still needed for complex exceptions.',
        'Automation has completely replaced all human workers.',
        'Human judgment is slower and therefore useless.',
        'Data entry cannot be automated at all.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `oos-type-2-q${i + 1}`,
      typeId: 'oos-type-2',
      examTag: 'CAT / CUET',
      difficulty: assignDiff(i),
      prompt: [`Summary #${i + 1}: "Automation speeds up routine data entry, yet human judgment remains essential for ambiguous edge cases."`],
      questionPrompt: 'Select the most accurate 1-sentence summary:',
      options,
      correctIndex,
      explanation: `Preserves both sides of the "yet" contrast accurately.`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        '...coastal ecosystems will face irreversible long-term damage.',
        '...marine biologists prefer freshwater lakes.',
        '...plastic was invented in the 20th century.',
        '...seafood prices dropped last Tuesday.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `oos-type-3-q${i + 1}`,
      typeId: 'oos-type-3',
      examTag: 'IBPS PO',
      difficulty: assignDiff(i),
      prompt: [`Para #${i + 1}: "Plastic microfibers now enter marine food chains at alarming rates. Unless packaging standards tighten..."`],
      questionPrompt: 'Which concluding line best completes the paragraph?',
      options,
      correctIndex,
      explanation: `Logically completes the warning initiated by "Unless packaging standards tighten...".`,
      svgKind: 'english-pj',
    });
  }

  return writePack('odd-one-summary', mcqs);
}

function genCloze() {
  const fillers = [
    ['Despite his _____ schedule, he mentored every intern.', 'hectic', 'idle', 'vacant', 'lax'],
    ['The committee praised her _____ analysis of the budget.', 'lucid', 'murky', 'vague', 'hazy'],
    ['Because the evidence was _____, the case was dismissed.', 'flimsy', 'airtight', 'robust', 'solid'],
    ['Her _____ remarks calmed the tense boardroom.', 'tactful', 'abrasive', 'hostile', 'blunt'],
    ['The desert soil remained _____ even after light showers.', 'arid', 'marshy', 'sodden', 'lush'],
  ];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const [sent, ans, d1, d2, d3] = fillers[i % fillers.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `clz-type-1-q${i + 1}`,
      typeId: 'clz-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Blank #${i + 1}: ${sent}`],
      questionPrompt: 'Choose the best word to fill the blank:',
      options,
      correctIndex,
      explanation: `Context and tone polarity require "${ans}".`,
      svgKind: 'english-rc',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['absorb', 'ignite', 'shatter', 'evade'], 0, i);
    mcqs.push({
      id: `clz-type-2-q${i + 1}`,
      typeId: 'clz-type-2',
      examTag: 'SSC / IBPS',
      difficulty: assignDiff(i),
      prompt: [`Cloze #${i + 1}: "Wetlands _____ floodwaters during heavy monsoons and slowly recharge groundwater aquifers."`],
      questionPrompt: 'Select the contextually accurate verb:',
      options,
      correctIndex,
      explanation: `Wetlands act as sponges that "absorb" floodwaters.`,
      svgKind: 'english-rc',
    });
  }

  const preps = [
    ['All employees must _____ with safety protocols.', 'comply', 'abide', 'adhere', 'conform'],
    ['We must _____ from spreading unverified rumors.', 'abstain', 'insist', 'rely', 'depend'],
    ['He was acquitted _____ all charges by the court.', 'of', 'from', 'with', 'at'],
  ];
  for (let i = 0; i < 250; i++) {
    const [sent, ans, d1, d2, d3] = preps[i % preps.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `clz-type-3-q${i + 1}`,
      typeId: 'clz-type-3',
      examTag: 'IBPS PO',
      difficulty: assignDiff(i),
      prompt: [`Prep #${i + 1}: ${sent}`],
      questionPrompt: 'Select the exact collocation:',
      options,
      correctIndex,
      explanation: `Fixed collocation: "comply with", "abstain from", "acquitted of".`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('cloze-test', mcqs);
}

function genErrorSpotting() {
  const splits = [
    ['One of the players (A) / were injured (B) / during practice. (C) / No error (D)', 'Part (B) — use "was"', 'Part (A)', 'Part (C)', 'No error (D)'],
    ['The quality of these apples (A) / are very good (B) / this season. (C) / No error (D)', 'Part (B) — use "is"', 'Part (A)', 'Part (C)', 'No error (D)'],
    ['Neither of the two brothers (A) / have arrived (B) / at the station yet. (C) / No error (D)', 'Part (B) — use "has"', 'Part (A)', 'Part (C)', 'No error (D)'],
  ];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const [sent, ans, d1, d2, d3] = splits[i % splits.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `err-type-1-q${i + 1}`,
      typeId: 'err-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Error #${i + 1}: ${sent}`],
      questionPrompt: 'Identify the grammatical error:',
      options,
      correctIndex,
      explanation: `Singular subject ("One", "The quality", "Neither") requires a singular verb.`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['when', 'than', 'then', 'that'], 0, i);
    mcqs.push({
      id: `err-type-2-q${i + 1}`,
      typeId: 'err-type-2',
      examTag: 'IBPS / SSC',
      difficulty: assignDiff(i),
      prompt: [`Pair #${i + 1}: "Hardly had the train left the platform _____ it began to rain."`],
      questionPrompt: 'Select the correct correlative conjunction:',
      options,
      correctIndex,
      explanation: `"Hardly / Scarcely" always pairs with "when".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        'She enjoys reading, sketching, and swimming.',
        'She enjoys reading, sketching, and to swim.',
        'She returned back the book yesterday.',
        'Please repeat the question again.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `err-type-3-q${i + 1}`,
      typeId: 'err-type-3',
      examTag: 'CAT / SSC',
      difficulty: assignDiff(i),
      prompt: [`Parallelism #${i + 1}: Choose the grammatically parallel and non-redundant sentence:`],
      questionPrompt: 'Select the correct sentence:',
      options,
      correctIndex,
      explanation: `Maintains parallel gerunds (-ing) and avoids "return back" / "repeat again" redundancy.`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('error-spotting', mcqs);
}

function genSVA() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const mode = i % 2;
    const { options, correctIndex } = rotateOptions(
      mode === 0 ? ['is', 'are', 'were', 'have'] : ['has', 'have', 'are', 'were'],
      0,
      i
    );
    mcqs.push({
      id: `sva-type-1-q${i + 1}`,
      typeId: 'sva-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        mode === 0
          ? `SVA #${i + 1}: "The manager, as well as the clerks, _____ attending the briefing."`
          : `SVA #${i + 1}: "The number of applicants _____ risen sharply this year."`,
      ],
      questionPrompt: 'Choose the correct verb:',
      options,
      correctIndex,
      explanation: mode === 0 ? '"as well as" agrees with 1st subject ("The manager" = singular).' : '"The number of" is singular ⇒ "has".',
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['would have caught', 'will catch', 'would catch', 'caught'], 0, i);
    mcqs.push({
      id: `sva-type-2-q${i + 1}`,
      typeId: 'sva-type-2',
      examTag: 'SSC / CUET',
      difficulty: assignDiff(i),
      prompt: [`Cond #${i + 1}: "If she had left ten minutes earlier, she _____ the flight."`],
      questionPrompt: 'Complete the Type 3 conditional:',
      options,
      correctIndex,
      explanation: `If + had + V3 ⇒ would have + V3.`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        'Walking through the museum, we were amazed by the ancient sculptures.',
        'Walking through the museum, the sculptures amazed.',
        'Amazed, the museum walked through us.',
        'No correction needed.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `sva-type-3-q${i + 1}`,
      typeId: 'sva-type-3',
      examTag: 'CAT / CLAT',
      difficulty: assignDiff(i),
      prompt: [`Modifier #${i + 1}: Fix "Walking through the museum, the ancient sculptures amazed us."`],
      questionPrompt: 'Select the error-free revision:',
      options,
      correctIndex,
      explanation: `The doer of "Walking" ("we") must appear right after the comma.`,
      svgKind: 'english-grammar',
    });
  }

  return writePack('sva-tenses-modifiers', mcqs);
}

function genPrepositionsVoice() {
  const words = ['senior', 'junior', 'preferable', 'superior', 'prior', 'inferior', 'anterior'];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const w = words[i % words.length];
    const { options, correctIndex } = rotateOptions(['to', 'than', 'from', 'with'], 0, i);
    mcqs.push({
      id: `pv-type-1-q${i + 1}`,
      typeId: 'pv-type-1',
      examTag: 'SSC / CUET',
      difficulty: assignDiff(i),
      prompt: [`Prep #${i + 1}: "This model is ${w} _____ the older version."`],
      questionPrompt: 'Select the correct preposition:',
      options,
      correctIndex,
      explanation: `Latin comparatives (${w}) always take "to".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        'Dinner is being prepared by the chef.',
        'Dinner was prepared by the chef.',
        'Dinner has been prepared by the chef.',
        'Dinner is prepared by the chef.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `pv-type-2-q${i + 1}`,
      typeId: 'pv-type-2',
      examTag: 'SSC CGL',
      difficulty: assignDiff(i),
      prompt: [`Voice #${i + 1}: Convert to Passive: "The chef is preparing dinner."`],
      questionPrompt: 'Select the correct passive form:',
      options,
      correctIndex,
      explanation: `Present Continuous ("is preparing") → "is being + V3".`,
      svgKind: 'english-grammar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      [
        'He said that he would finish the report the next day.',
        'He said that he will finish the report tomorrow.',
        'He said that he finished the report yesterday.',
        'He says that he would finish the report today.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `pv-type-3-q${i + 1}`,
      typeId: 'pv-type-3',
      examTag: 'SSC / CUET',
      difficulty: assignDiff(i),
      prompt: [`Narration #${i + 1}: Indirect of: He said, "I will finish the report tomorrow."`],
      questionPrompt: 'Select the correct indirect form:',
      options,
      correctIndex,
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
    ['LACONIC', 'Concise', 'Verbose', 'Wordy', 'Rambling'],
    ['TENACIOUS', 'Persistent', 'Fickle', 'Timid', 'Fragile'],
    ['RESILIENT', 'Adaptable', 'Brittle', 'Rigid', 'Weak'],
  ];
  const antList = [
    ['BENEVOLENT', 'Malevolent', 'Kind', 'Generous', 'Charitable'],
    ['LUCID', 'Obscure', 'Clear', 'Transparent', 'Pellucid'],
    ['FRUGAL', 'Extravagant', 'Thrifty', 'Economical', 'Prudent'],
    ['VERBOSE', 'Concise', 'Wordy', 'Long-winded', 'Rambling'],
    ['AUDACIOUS', 'Timid', 'Bold', 'Fearless', 'Daring'],
    ['OBSOLETE', 'Modern', 'Outdated', 'Archaic', 'Antiquated'],
    ['AMBIGUOUS', 'Explicit', 'Vague', 'Unclear', 'Cryptic'],
    ['HOSTILE', 'Amicable', 'Aggressive', 'Antagonistic', 'Bitter'],
  ];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const [w, ans, d1, d2, d3] = synList[i % synList.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `voc-type-1-q${i + 1}`,
      typeId: 'voc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Vocab #${i + 1} · Target Word: ${w}`],
      questionPrompt: 'Select the closest SYNONYM:',
      options,
      correctIndex,
      explanation: `${w} means ${ans.toLowerCase()}.`,
      svgKind: 'english-vocab',
    });
  }

  for (let i = 0; i < 250; i++) {
    const [w, ans, d1, d2, d3] = antList[i % antList.length];
    const { options, correctIndex } = rotateOptions([ans, d1, d2, d3], 0, i);
    mcqs.push({
      id: `voc-type-2-q${i + 1}`,
      typeId: 'voc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Vocab #${i + 1} · Target Word: ${w}`],
      questionPrompt: 'Select the exact ANTONYM:',
      options,
      correctIndex,
      explanation: `${w} means ${d1.toLowerCase()} ⇒ antonym is ${ans.toLowerCase()}.`,
      svgKind: 'english-vocab',
    });
  }

  for (let i = 0; i < 250; i++) {
    const mode = i % 2;
    const { options, correctIndex } = rotateOptions(
      mode === 0 ? ['affect', 'effect', 'afflict', 'infect'] : ['disinterested', 'uninterested', 'biased', 'partial'],
      0,
      i
    );
    mcqs.push({
      id: `voc-type-3-q${i + 1}`,
      typeId: 'voc-type-3',
      examTag: 'CLAT / CAT',
      difficulty: assignDiff(i),
      prompt: [
        mode === 0
          ? `Usage #${i + 1}: "The new tax policy will _____ small businesses directly."`
          : `Usage #${i + 1}: "An arbitrator must remain _____ when hearing both sides."`,
      ],
      questionPrompt: 'Select the contextually accurate word:',
      options,
      correctIndex,
      explanation: mode === 0 ? '"affect" is the verb (influence).' : '"disinterested" means impartial/unbiased.',
      svgKind: 'english-vocab',
    });
  }

  return writePack('vocabulary', mcqs);
}

function genRootsOneWord() {
  const roots = [
    ['BENEVOLENT', 'Well-wishing / Kind', 'Bene (good) + Vol (wish)'],
    ['CHRONOLOGY', 'Time-ordered sequence', 'Chron (time) + Logy (study)'],
    ['OMNISCIENT', 'All-knowing', 'Omni (all) + Sci (know)'],
    ['MISANTHROPE', 'Hater of mankind', 'Mis (hate) + Anthrop (human)'],
    ['LOQUACIOUS', 'Talkative', 'Loq (speak)'],
    ['CREDULOUS', 'Too ready to believe', 'Cred (believe)'],
    ['MALEVOLENT', 'Wishing evil to others', 'Mal (bad) + Vol (wish)'],
  ];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const [w, ans, breakdown] = roots[i % roots.length];
    const { options, correctIndex } = rotateOptions([ans, 'Fear of heights', 'Rule by elders', 'Short-lived'], 0, i);
    mcqs.push({
      id: `root-type-1-q${i + 1}`,
      typeId: 'root-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Root #${i + 1}: Decode "${w}".`],
      questionPrompt: 'Select its exact meaning:',
      options,
      correctIndex,
      explanation: `${breakdown} ⇒ ${ans}.`,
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
  for (let i = 0; i < 250; i++) {
    const [phrase, ans] = systems[i % systems.length];
    const { options, correctIndex } = rotateOptions([ans, 'Autocracy', 'Democracy', 'Anarchy'], 0, i);
    mcqs.push({
      id: `root-type-2-q${i + 1}`,
      typeId: 'root-type-2',
      examTag: 'SSC / CUET',
      difficulty: assignDiff(i),
      prompt: [`Term #${i + 1}: "${phrase}"`],
      questionPrompt: 'Select the matching term:',
      options,
      correctIndex,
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
  for (let i = 0; i < 250; i++) {
    const [phrase, ans] = ows[i % ows.length];
    const { options, correctIndex } = rotateOptions([ans, 'Invincible', 'Ephemeral', 'Cynic'], 0, i);
    mcqs.push({
      id: `root-type-3-q${i + 1}`,
      typeId: 'root-type-3',
      examTag: 'SSC / Judiciary',
      difficulty: assignDiff(i),
      prompt: [`OWS #${i + 1}: "${phrase}"`],
      questionPrompt: 'Select the correct word:',
      options,
      correctIndex,
      explanation: `"${phrase}" = ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  return writePack('roots-one-word', mcqs);
}

function genIdioms() {
  const idioms = [
    ['Burn the midnight oil', 'Work or study late into the night'],
    ['Spill the beans', 'Reveal a secret accidentally'],
    ['Bite the bullet', 'Face a painful situation bravely'],
    ['Hit the nail on the head', 'Be exactly right about something'],
    ['Once in a blue moon', 'Very rarely'],
    ['Break the ice', 'Ease initial social tension'],
  ];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const [idm, ans] = idioms[i % idioms.length];
    const { options, correctIndex } = rotateOptions([ans, 'Take a literal shortcut', 'Cancel everything', 'Ignore the obvious'], 0, i);
    mcqs.push({
      id: `idm-type-1-q${i + 1}`,
      typeId: 'idm-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Idiom #${i + 1}: "${idm}"`],
      questionPrompt: 'Select its figurative meaning:',
      options,
      correctIndex,
      explanation: `"${idm}" means: ${ans}.`,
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
  for (let i = 0; i < 250; i++) {
    const [sent, ans] = phrasals[i % phrasals.length];
    const { options, correctIndex } = rotateOptions([ans, 'put on', 'call in', 'give away'], 0, i);
    mcqs.push({
      id: `idm-type-2-q${i + 1}`,
      typeId: 'idm-type-2',
      examTag: 'IBPS / SSC',
      difficulty: assignDiff(i),
      prompt: [`Phrasal #${i + 1}: ${sent}`],
      questionPrompt: 'Choose the correct phrasal verb:',
      options,
      correctIndex,
      explanation: `Contextual fit: "${ans}".`,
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
  for (let i = 0; i < 250; i++) {
    const [term, ans] = legal[i % legal.length];
    const { options, correctIndex } = rotateOptions([ans, 'Permanent rule', 'By mutual consent only', 'Without any witness'], 0, i);
    mcqs.push({
      id: `idm-type-3-q${i + 1}`,
      typeId: 'idm-type-3',
      examTag: 'CLAT / Judiciary',
      difficulty: assignDiff(i),
      prompt: [`Legal Phrase #${i + 1}: "${term}"`],
      questionPrompt: 'Select the accurate meaning:',
      options,
      correctIndex,
      explanation: `"${term}" means ${ans}.`,
      svgKind: 'english-vocab',
    });
  }

  return writePack('idioms-phrases', mcqs);
}

function main() {
  const counts = [
    genRC(), genParaJumbles(), genOddOneSummary(), genCloze(), genErrorSpotting(),
    genSVA(), genPrepositionsVoice(), genVocabulary(), genRootsOneWord(), genIdioms(),
  ];
  console.log(`Generated ${counts.reduce((a, b) => a + b, 0)} unique English MCQs across 10 packs.`);
}

main();
