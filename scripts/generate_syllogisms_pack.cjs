#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'reasoning');
const OUT_FILE = path.join(OUT_DIR, 'syllogisms.json');

const STD_OPTIONS = [
  'Only Conclusion I follows',
  'Only Conclusion II follows',
  'Either Conclusion I or II follows',
  'Neither Conclusion I nor II follows',
  'Both Conclusions I and II follow',
];

const EXAMS = ['IBPS PO', 'SBI PO', 'SSC CGL', 'CAT', 'CLAT', 'CUET', 'UPSC CSAT', 'Judiciary'];

// 25 unique triples of nouns for clean, unambiguous syllogism scenarios
const NOUN_SETS = [
  ['pens', 'books', 'tables'],
  ['roses', 'flowers', 'trees'],
  ['cats', 'dogs', 'birds'],
  ['rivers', 'lakes', 'oceans'],
  ['stars', 'planets', 'moons'],
  ['apples', 'mangoes', 'bananas'],
  ['chairs', 'sofas', 'beds'],
  ['cars', 'buses', 'trains'],
  ['cups', 'plates', 'spoons'],
  ['lions', 'tigers', 'bears'],
  ['keys', 'locks', 'doors'],
  ['rings', 'bangles', 'chains'],
  ['clouds', 'rains', 'storms'],
  ['lamps', 'bulbs', 'lights'],
  ['coins', 'notes', 'wallets'],
  ['shirts', 'coats', 'jackets'],
  ['songs', 'poems', 'stories'],
  ['hills', 'mountains', 'valleys'],
  ['boats', 'ships', 'yachts'],
  ['breads', 'cakes', 'pastries'],
  ['drums', 'flutes', 'guitars'],
  ['hawks', 'eagles', 'falcons'],
  ['stones', 'bricks', 'walls'],
  ['pages', 'chapters', 'novels'],
  ['gates', 'fences', 'gardens'],
];

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function buildType1() {
  // Type 1: Basic 2 & 3-Statement Definite Conclusions (25 unique MCQs)
  // Using 5 distinct logically verified deduction patterns across 25 noun sets
  const patterns = [
    // P0: All A are B. All B are C. -> I: All A are C (T), II: All C are A (F) -> Only I (0)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `All ${b} are ${c}.`],
      conclusions: [`I. All ${a} are ${c}.`, `II. All ${c} are ${a}.`],
      correctIndex: 0,
      difficulty: 'Easy',
      explanation: `Since ${a} ⊆ ${b} ⊆ ${c}, every ${a} is definitely in ${c} (I is true). However, ${c} can be larger than ${a}, so "All ${c} are ${a}" is not definite (II is false).`,
    }),
    // P1: All A are B. Some B are C. -> I: Some A are C (F), II: Some B are A (T) -> Only II (1)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. Some ${a} are ${c}.`, `II. Some ${b} are ${a}.`],
      correctIndex: 1,
      difficulty: 'Easy',
      explanation: `With minimum overlap, ${c} overlaps ${b} outside ${a}, so I is false. Since all ${a} are inside ${b}, "Some ${b} are ${a}" is definitely true (II follows).`,
    }),
    // P2: All A are B. No B is C. -> I: No A is C (T), II: Some B are not C (T) -> Both (4)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. No ${a} is ${c}.`, `II. Some ${b} are not ${c}.`],
      correctIndex: 4,
      difficulty: 'Moderate',
      explanation: `Because ${a} is completely inside ${b} and ${b} has zero overlap with ${c}, ${a} cannot touch ${c} (I is true). Also, "No ${b} is ${c}" directly implies "Some ${b} are not ${c}" (II is true).`,
    }),
    // P3: Some A are B. Some B are C. -> I: Some A are C (F), II: All C are B (F) -> Neither (3)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. Some ${a} are ${c}.`, `II. All ${c} are ${b}.`],
      correctIndex: 3,
      difficulty: 'Easy',
      explanation: `Two "Some" statements do not guarantee any overlap between ${a} and ${c} (I is false), nor that all ${c} are inside ${b} (II is false).`,
    }),
    // P4: All A are B. No B is C. Some C are D. -> I: No A is C (T), II: Some C are not B (T) -> Both (4)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `No ${b} is ${c}.`, `Some ${c} are items.`],
      conclusions: [`I. No ${a} is ${c}.`, `II. Some items are not ${b}.`],
      correctIndex: 4,
      difficulty: 'Hard',
      explanation: `${a} ⊆ ${b} and ${b} ∩ ${c} = ∅ gives "No ${a} is ${c}" (I is true). The items that are ${c} cannot be ${b}, so "Some items are not ${b}" is definitely true (II is true).`,
    }),
  ];

  return NOUN_SETS.map(([a, b, c], i) => {
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-t1-q${i + 1}`,
      typeId: 'syl-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: p.difficulty,
      prompt: p.statements,
      subPrompt: p.conclusions,
      questionPrompt: 'Which of the given conclusions definitely follows?',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType2() {
  // Type 2: Either-Or Complementary Pairs (25 unique MCQs)
  const patterns = [
    // P0: Some A are B. Some B are C. -> Some A are C + No A is C -> Either-Or (2)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. Some ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 2,
      difficulty: 'Moderate',
      explanation: `Both I and II are individually uncertain, share the same terms (${a}, ${c}), and form a complementary "Some + No" pair. Hence, Either I or II follows.`,
    }),
    // P1: Some A are B. Some B are C. -> All A are C + Some A are not C -> Either-Or (2)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. All ${a} are ${c}.`, `II. Some ${a} are not ${c}.`],
      correctIndex: 2,
      difficulty: 'Moderate',
      explanation: `Both I and II are individually false in the basic diagram, have identical subject-predicate order (${a}, ${c}), and form a valid "All + Some not" complementary pair.`,
    }),
    // P2: Trap! All A are C + No A is C -> Neither (3)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. All ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 3,
      difficulty: 'Hard',
      explanation: `"All + No" is NOT a complementary Either-Or pair! Both can be false simultaneously when only some ${a} are ${c}. Therefore, Neither I nor II follows.`,
    }),
    // P3: No A is B. Some B are C. -> Some C are A + No C is A -> Either-Or (2)
    (a, b, c) => ({
      statements: [`No ${a} is ${b}.`, `Some ${b} are ${c}.`],
      conclusions: [`I. Some ${c} are ${a}.`, `II. No ${c} is ${a}.`],
      correctIndex: 2,
      difficulty: 'Moderate',
      explanation: `We only know some ${c} (those in ${b}) are not ${a}. The remaining ${c} may or may not touch ${a}. Thus both I and II are individually uncertain and form a "Some + No" Either-Or pair.`,
    }),
    // P4: All A are B. No B is C. -> Some A are C + No A is C -> Only II (1) (NOT Either-Or because II is definitely true!)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. Some ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 1,
      difficulty: 'Hard',
      explanation: `Trap check: Even though I and II look like "Some + No", II ("No ${a} is ${c}") is DEFINITELY TRUE from the statements! Either-Or requires BOTH to be individually uncertain. So Only II follows.`,
    }),
  ];

  return NOUN_SETS.map(([a, b, c], i) => {
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-t2-q${i + 1}`,
      typeId: 'syl-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: p.difficulty,
      prompt: p.statements,
      subPrompt: p.conclusions,
      questionPrompt: 'Evaluate for definite truth or complementary Either-Or:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType3() {
  // Type 3: Possibility & Can-Never-Be Cases (25 unique MCQs)
  const patterns = [
    // P0: Some A are B. No B is C. -> I: All A being C is a possibility (F), II: All C being A is a possibility (T) -> Only II (1)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 1,
      difficulty: 'Moderate',
      explanation: `The ${a} that are ${b} can never be ${c}, so "All ${a} being ${c}" is impossible (I is false). There is no restriction on ${c} going completely inside the non-${b} part of ${a} (II is true).`,
    }),
    // P1: All A are B. Some B are not C. -> I: All A being C is a possibility (T), II: All C being A is a possibility (T) -> Both (4)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `Some ${b} are not ${c}.`],
      conclusions: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 4,
      difficulty: 'Hard',
      explanation: `"Some ${b} are not ${c}" does not mean ${a} is outside ${c}; another part of ${b} can be outside ${c}, allowing ${a} ⊆ ${c} (I is true) or ${c} ⊆ ${a} (II is true).`,
    }),
    // P2: All A are B. All B are C. -> I: All A being C is a possibility (F - certainty kills possibility), II: All C being A is a possibility (T) -> Only II (1)
    (a, b, c) => ({
      statements: [`All ${a} are ${b}.`, `All ${b} are ${c}.`],
      conclusions: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 1,
      difficulty: 'Moderate',
      explanation: `"All ${a} are ${c}" is already 100% definitely true, and certainty kills possibility (I is false). Meanwhile, ${c} could equal ${a} in size, making "All ${c} being ${a}" possible (II is true).`,
    }),
    // P3: Some A are B. No B is C. -> I: Some A can never be C (T), II: No A is C is a possibility (T) -> Both (4)
    (a, b, c) => ({
      statements: [`Some ${a} are ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. Some ${a} can never be ${c}.`, `II. No ${a} is ${c} is a possibility.`],
      correctIndex: 4,
      difficulty: 'Hard',
      explanation: `The ${a} that overlap ${b} can never be ${c} (I is true). Also, since we are not forced to overlap the rest of ${a} with ${c}, "No ${a} is ${c}" is a valid diagram (II is true).`,
    }),
    // P4: No A is B. No B is C. -> I: All A being C is a possibility (T), II: Some A are C is a possibility (T) -> Both (4)
    (a, b, c) => ({
      statements: [`No ${a} is ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. All ${a} being ${c} is a possibility.`, `II. Some ${a} being ${c} is a possibility.`],
      correctIndex: 4,
      difficulty: 'Easy',
      explanation: `There is no negative restriction between ${a} and ${c} directly; both are merely separate from ${b}. Thus ${a} and ${c} can overlap partially or fully (Both I and II follow).`,
    }),
  ];

  return NOUN_SETS.map(([a, b, c], i) => {
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-t3-q${i + 1}`,
      typeId: 'syl-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: p.difficulty,
      prompt: p.statements,
      subPrompt: p.conclusions,
      questionPrompt: 'Test each possibility and "can never be" conclusion:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType4() {
  // Type 4: "Only a Few" & "Only" Statements (25 unique MCQs)
  const patterns = [
    // P0: Only a few A are B. All B are C. -> I: All A being B is a possibility (F), II: All B being A is a possibility (T) -> Only II (1)
    (a, b, c) => ({
      statements: [`Only a few ${a} are ${b}.`, `All ${b} are ${c}.`],
      conclusions: [`I. All ${a} being ${b} is a possibility.`, `II. All ${b} being ${a} is a possibility.`],
      correctIndex: 1,
      difficulty: 'Moderate',
      explanation: `"Only a few ${a} are ${b}" means Some ${a} are ${b} AND Some ${a} are NOT ${b}. Thus All ${a} can never be ${b} (I is false), while All ${b} can be inside ${a} (II is true).`,
    }),
    // P1: Only a few A are B. All B are C. -> I: All A being C is a possibility (T), II: Some A are C (T) -> Both (4)
    (a, b, c) => ({
      statements: [`Only a few ${a} are ${b}.`, `All ${b} are ${c}.`],
      conclusions: [`I. All ${a} being ${c} is a possibility.`, `II. Some ${a} are ${c}.`],
      correctIndex: 4,
      difficulty: 'Hard',
      explanation: `The ${a} that are ${b} are inside ${c}, so "Some ${a} are ${c}" is definitely true (II). The ${a} outside ${b} can still sit inside ${c}, so "All ${a} being ${c}" is possible (I).`,
    }),
    // P2: Only A are B. Some A are C. -> I: No B is C (T), II: Some C being B is a possibility (F) -> Only I (0)
    (a, b, c) => ({
      statements: [`Only ${a} are ${b}.`, `Some ${a} are ${c}.`],
      conclusions: [`I. No ${b} is ${c}.`, `II. Some ${c} being ${b} is a possibility.`],
      correctIndex: 0,
      difficulty: 'Hard',
      explanation: `"Only ${a} are ${b}" locks ${b} exclusively inside ${a} — ${b} cannot touch any other element ${c}. Thus "No ${b} is ${c}" is definitely true (I), and II is impossible.`,
    }),
    // P3: Only a few A are B. Only a few B are C. -> I: Some A are not B (T), II: All C being B is a possibility (T) -> Both (4)
    (a, b, c) => ({
      statements: [`Only a few ${a} are ${b}.`, `Only a few ${b} are ${c}.`],
      conclusions: [`I. Some ${a} are not ${b}.`, `II. All ${c} being ${b} is a possibility.`],
      correctIndex: 4,
      difficulty: 'Moderate',
      explanation: `"Only a few ${a} are ${b}" directly implies "Some ${a} are not ${b}" (I is true). From "Only a few ${b} are ${c}", All ${b} cannot be ${c}, but All ${c} CAN be ${b} (II is true).`,
    }),
    // P4: Only a few A are B. No B is C. -> I: Some A are not C (T), II: All A being C is a possibility (F) -> Only I (0)
    (a, b, c) => ({
      statements: [`Only a few ${a} are ${b}.`, `No ${b} is ${c}.`],
      conclusions: [`I. Some ${a} are not ${c}.`, `II. All ${a} being ${c} is a possibility.`],
      correctIndex: 0,
      difficulty: 'Moderate',
      explanation: `Since some ${a} are ${b} and no ${b} is ${c}, those ${a} can never be ${c}. So I is definitely true and II is impossible.`,
    }),
  ];

  return NOUN_SETS.map(([a, b, c], i) => {
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-t4-q${i + 1}`,
      typeId: 'syl-type-4',
      examTag: EXAMS[(i + 3) % EXAMS.length],
      difficulty: p.difficulty,
      prompt: p.statements,
      subPrompt: p.conclusions,
      questionPrompt: 'Unpack "Only a few" / "Only" and evaluate conclusions:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType5() {
  // Type 5: Reverse & Coded Syllogisms (25 unique MCQs)
  return NOUN_SETS.map(([a, b, c], i) => {
    const isCoded = i % 2 === 1;
    if (!isCoded) {
      // Reverse Syllogism
      const correctOpt = i % 4;
      const goodSet = `All ${a} are ${b}. No ${b} is ${c}.`;
      const badSets = [
        `Some ${a} are ${b}. Some ${b} are ${c}.`,
        `All ${b} are ${a}. No ${a} is ${c}.`,
        `Some ${a} are not ${b}. All ${b} are ${c}.`,
        `No ${a} is ${b}. All ${b} are ${c}.`,
      ];
      const options = [];
      let badIdx = 0;
      for (let k = 0; k < 4; k++) {
        options.push(k === correctOpt ? goodSet : badSets[badIdx++]);
      }
      return {
        id: `syl-t5-q${i + 1}`,
        typeId: 'syl-type-5',
        examTag: EXAMS[(i + 4) % EXAMS.length],
        difficulty: 'Hard',
        prompt: [
          `Conclusion I: Some ${a} are ${b}.`,
          `Conclusion II: No ${a} is ${c}.`,
        ],
        subPrompt: ['Find the statement set from which BOTH conclusions definitely follow:'],
        questionPrompt: 'Select the matching statement set (Reverse Syllogism):',
        options,
        correctIndex: correctOpt,
        explanation: `"All ${a} are ${b}" yields "Some ${a} are ${b}" (I), and combined with "No ${b} is ${c}" forces "No ${a} is ${c}" (II). Other sets lack either the positive link or the negative barrier on all ${a}.`,
        svgKind: 'syl-type-5',
      };
    }

    // Coded Syllogism
    // Legend: @ = All, # = Some, $ = No, % = Some Not
    return {
      id: `syl-t5-q${i + 1}`,
      typeId: 'syl-type-5',
      examTag: EXAMS[(i + 4) % EXAMS.length],
      difficulty: 'Hard',
      prompt: [
        'Legend: X @ Y = All X are Y | X # Y = Some X are Y | X $ Y = No X is Y',
        `Statements: ${cap(a)} @ ${b}. ${cap(b)} $ ${c}.`,
      ],
      subPrompt: [`I. ${cap(a)} $ ${c}.`, `II. ${cap(b)} # ${a}.`],
      questionPrompt: 'Decode the symbols and identify which conclusions follow:',
      options: STD_OPTIONS,
      correctIndex: 4,
      explanation: `Decoding: "All ${a} are ${b}" and "No ${b} is ${c}". Thus "No ${a} is ${c}" (${cap(a)} $ ${c}) is true, and "Some ${b} are ${a}" (${cap(b)} # ${a}) is also true. Both follow.`,
      svgKind: 'syl-statement',
    };
  });
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const mcqs = [
    ...buildType1(),
    ...buildType2(),
    ...buildType3(),
    ...buildType4(),
    ...buildType5(),
  ];

  const payload = {
    chapterId: 'syllogisms',
    mcqs,
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(`Generated ${mcqs.length} MCQs in ${OUT_FILE}`);
}

main();
