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

// 50 base noun triples × 5 domain adjectives = 250 completely unique triples per type
const BASE_TRIPLES = [
  ['pens', 'books', 'tables'], ['roses', 'flowers', 'trees'], ['cats', 'dogs', 'birds'],
  ['rivers', 'lakes', 'oceans'], ['stars', 'planets', 'moons'], ['apples', 'mangoes', 'bananas'],
  ['chairs', 'sofas', 'beds'], ['cars', 'buses', 'trains'], ['cups', 'plates', 'spoons'],
  ['lions', 'tigers', 'bears'], ['keys', 'locks', 'doors'], ['rings', 'bangles', 'chains'],
  ['clouds', 'rains', 'storms'], ['lamps', 'bulbs', 'lights'], ['coins', 'notes', 'wallets'],
  ['shirts', 'coats', 'jackets'], ['songs', 'poems', 'stories'], ['hills', 'mountains', 'valleys'],
  ['boats', 'ships', 'yachts'], ['breads', 'cakes', 'pastries'], ['drums', 'flutes', 'guitars'],
  ['hawks', 'eagles', 'falcons'], ['stones', 'bricks', 'walls'], ['pages', 'chapters', 'novels'],
  ['gates', 'fences', 'gardens'], ['forks', 'knives', 'bowls'], ['trucks', 'vans', 'jeeps'],
  ['hats', 'caps', 'helmets'], ['pins', 'needles', 'threads'], ['desks', 'benches', 'stools'],
  ['frogs', 'toads', 'turtles'], ['pearls', 'gems', 'diamonds'], ['drums', 'bells', 'horns'],
  ['oaks', 'pines', 'cedars'], ['plums', 'pears', 'peaches'], ['maps', 'charts', 'atlases'],
  ['wires', 'cables', 'plugs'], ['tents', 'cabins', 'lodges'], ['clips', 'staples', 'folders'],
  ['nets', 'ropes', 'anchors'], ['tiles', 'slates', 'roofs'], ['jars', 'bottles', 'flasks'],
  ['gloves', 'socks', 'boots'], ['trains', 'trams', 'metros'], ['sparrows', 'robins', 'swans'],
  ['coins', 'tokens', 'medals'], ['wheels', 'axles', 'gears'], ['desks', 'tables', 'counters'],
  ['chalks', 'markers', 'erasers'], ['badges', 'ribbons', 'trophies'],
];

const ADJ = ['', 'red ', 'old ', 'new ', 'fine '];

function getTriple(i) {
  const [a, b, c] = BASE_TRIPLES[i % BASE_TRIPLES.length];
  const adj = ADJ[Math.floor(i / BASE_TRIPLES.length) % ADJ.length];
  return [adj + a, b, c];
}

function assignDiff(i) {
  if (i < 85) return 'Easy';
  if (i < 170) return 'Moderate';
  return 'Hard';
}

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function buildType1() {
  const patterns = [
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `All ${b} are ${c}.`],
      subPrompt: [`I. All ${a} are ${c}.`, `II. All ${c} are ${a}.`],
      correctIndex: 0,
      explanation: `Since ${a} ⊆ ${b} ⊆ ${c}, every ${a} is definitely in ${c} (I is true). However, ${c} can be larger than ${a} (II is false).`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. Some ${a} are ${c}.`, `II. Some ${b} are ${a}.`],
      correctIndex: 1,
      explanation: `With minimum overlap, ${c} overlaps ${b} outside ${a}, so I is false. Since all ${a} are inside ${b}, "Some ${b} are ${a}" is true (II follows).`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. No ${a} is ${c}.`, `II. Some ${b} are not ${c}.`],
      correctIndex: 4,
      explanation: `${a} ⊆ ${b} and ${b} ∩ ${c} = ∅ forces "No ${a} is ${c}" (I) and "Some ${b} are not ${c}" (II).`,
    }),
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. Some ${a} are ${c}.`, `II. All ${c} are ${b}.`],
      correctIndex: 3,
      explanation: `Two "Some" statements yield no definite overlap between ${a} and ${c} (I false) nor "All ${c} are ${b}" (II false).`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `No ${b} is ${c}.`, `Some ${c} are items.`],
      subPrompt: [`I. No ${a} is ${c}.`, `II. Some items are not ${b}.`],
      correctIndex: 4,
      explanation: `${a} ⊆ ${b} and ${b} ∩ ${c} = ∅ ⇒ No ${a} is ${c} (I). Items that are ${c} cannot be ${b} (II).`,
    }),
  ];

  return Array.from({ length: 250 }, (_, i) => {
    const [a, b, c] = getTriple(i);
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-type-1-q${i + 1}`,
      typeId: 'syl-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: p.prompt,
      subPrompt: p.subPrompt,
      questionPrompt: 'Which of the given conclusions definitely follows?',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType2() {
  const patterns = [
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. Some ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 2,
      explanation: `Both I and II are individually uncertain and form a "Some + No" complementary pair ⇒ Either I or II.`,
    }),
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. All ${a} are ${c}.`, `II. Some ${a} are not ${c}.`],
      correctIndex: 2,
      explanation: `Both I and II are individually uncertain with identical subject-predicate order (${a}, ${c}) ⇒ Either I or II ("All + Some not").`,
    }),
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. All ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 3,
      explanation: `"All + No" is NOT a complementary Either-Or pair; both can be false simultaneously ⇒ Neither follows.`,
    }),
    (a, b, c) => ({
      prompt: [`No ${a} is ${b}.`, `Some ${b} are ${c}.`],
      subPrompt: [`I. Some ${c} are ${a}.`, `II. No ${c} is ${a}.`],
      correctIndex: 2,
      explanation: `Both I and II are individually uncertain and form a "Some + No" Either-Or pair.`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. Some ${a} are ${c}.`, `II. No ${a} is ${c}.`],
      correctIndex: 1,
      explanation: `II ("No ${a} is ${c}") is definitely TRUE from the statements, so Either-Or does not apply ⇒ Only II follows.`,
    }),
  ];

  return Array.from({ length: 250 }, (_, i) => {
    const [a, b, c] = getTriple(i);
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-type-2-q${i + 1}`,
      typeId: 'syl-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: p.prompt,
      subPrompt: p.subPrompt,
      questionPrompt: 'Evaluate for definite truth or complementary Either-Or:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType3() {
  const patterns = [
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 1,
      explanation: `The ${a} in ${b} can never be ${c} (I false), while ${c} can sit inside the non-${b} part of ${a} (II true).`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `Some ${b} are not ${c}.`],
      subPrompt: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 4,
      explanation: `Another part of ${b} can stay outside ${c}, allowing ${a} ⊆ ${c} (I) or ${c} ⊆ ${a} (II) ⇒ Both follow.`,
    }),
    (a, b, c) => ({
      prompt: [`All ${a} are ${b}.`, `All ${b} are ${c}.`],
      subPrompt: [`I. All ${a} being ${c} is a possibility.`, `II. All ${c} being ${a} is a possibility.`],
      correctIndex: 1,
      explanation: `"All ${a} are ${c}" is already definitely true (certainty kills possibility, I false), while ${c} = ${a} is possible (II true).`,
    }),
    (a, b, c) => ({
      prompt: [`Some ${a} are ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. Some ${a} can never be ${c}.`, `II. No ${a} is ${c} is a possibility.`],
      correctIndex: 4,
      explanation: `${a}∩${b} can never be ${c} (I true), and ${a} can be completely disjoint from ${c} (II true).`,
    }),
    (a, b, c) => ({
      prompt: [`No ${a} is ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. All ${a} being ${c} is a possibility.`, `II. Some ${a} being ${c} is a possibility.`],
      correctIndex: 4,
      explanation: `No direct restriction exists between ${a} and ${c}, so both partial and full overlap are possible.`,
    }),
  ];

  return Array.from({ length: 250 }, (_, i) => {
    const [a, b, c] = getTriple(i);
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-type-3-q${i + 1}`,
      typeId: 'syl-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: p.prompt,
      subPrompt: p.subPrompt,
      questionPrompt: 'Test each possibility and "can never be" conclusion:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType4() {
  const patterns = [
    (a, b, c) => ({
      prompt: [`Only a few ${a} are ${b}.`, `All ${b} are ${c}.`],
      subPrompt: [`I. All ${a} being ${b} is a possibility.`, `II. All ${b} being ${a} is a possibility.`],
      correctIndex: 1,
      explanation: `"Only a few ${a} are ${b}" means Some ${a} are not ${b} (I false), while All ${b} can be inside ${a} (II true).`,
    }),
    (a, b, c) => ({
      prompt: [`Only a few ${a} are ${b}.`, `All ${b} are ${c}.`],
      subPrompt: [`I. All ${a} being ${c} is a possibility.`, `II. Some ${a} are ${c}.`],
      correctIndex: 4,
      explanation: `${a}∩${b} ⊆ ${c} makes II true, and the ${a} outside ${b} can still sit inside ${c} (I true).`,
    }),
    (a, b, c) => ({
      prompt: [`Only ${a} are ${b}.`, `Some ${a} are ${c}.`],
      subPrompt: [`I. No ${b} is ${c}.`, `II. Some ${c} being ${b} is a possibility.`],
      correctIndex: 0,
      explanation: `"Only ${a} are ${b}" locks ${b} exclusively inside ${a} ⇒ No ${b} is ${c} (I true; II impossible).`,
    }),
    (a, b, c) => ({
      prompt: [`Only a few ${a} are ${b}.`, `Only a few ${b} are ${c}.`],
      subPrompt: [`I. Some ${a} are not ${b}.`, `II. All ${c} being ${b} is a possibility.`],
      correctIndex: 4,
      explanation: `"Only a few" guarantees "Some not" (I true) and allows the reverse "All ${c} being ${b}" possibility (II true).`,
    }),
    (a, b, c) => ({
      prompt: [`Only a few ${a} are ${b}.`, `No ${b} is ${c}.`],
      subPrompt: [`I. Some ${a} are not ${c}.`, `II. All ${a} being ${c} is a possibility.`],
      correctIndex: 0,
      explanation: `${a} that are ${b} can never be ${c} (I true; II impossible).`,
    }),
  ];

  return Array.from({ length: 250 }, (_, i) => {
    const [a, b, c] = getTriple(i);
    const p = patterns[i % patterns.length](a, b, c);
    return {
      id: `syl-type-4-q${i + 1}`,
      typeId: 'syl-type-4',
      examTag: EXAMS[(i + 3) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: p.prompt,
      subPrompt: p.subPrompt,
      questionPrompt: 'Unpack "Only a few" / "Only" and evaluate conclusions:',
      options: STD_OPTIONS,
      correctIndex: p.correctIndex,
      explanation: p.explanation,
      svgKind: 'syl-statement',
    };
  });
}

function buildType5() {
  return Array.from({ length: 250 }, (_, i) => {
    const [a, b, c] = getTriple(i);
    const isCoded = i % 2 === 1;
    if (!isCoded) {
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
        id: `syl-type-5-q${i + 1}`,
        typeId: 'syl-type-5',
        examTag: EXAMS[(i + 4) % EXAMS.length],
        difficulty: assignDiff(i),
        prompt: [`Conclusion I: Some ${a} are ${b}.`, `Conclusion II: No ${a} is ${c}.`],
        subPrompt: ['Find the statement set from which BOTH conclusions definitely follow:'],
        questionPrompt: 'Select the matching statement set (Reverse Syllogism):',
        options,
        correctIndex: correctOpt,
        explanation: `"All ${a} are ${b}" yields "Some ${a} are ${b}" (I), and "No ${b} is ${c}" forces "No ${a} is ${c}" (II).`,
        svgKind: 'syl-type-5',
      };
    }

    return {
      id: `syl-type-5-q${i + 1}`,
      typeId: 'syl-type-5',
      examTag: EXAMS[(i + 4) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        'Legend: X @ Y = All X are Y | X # Y = Some X are Y | X $ Y = No X is Y',
        `Statements: ${cap(a)} @ ${b}. ${cap(b)} $ ${c}.`,
      ],
      subPrompt: [`I. ${cap(a)} $ ${c}.`, `II. ${cap(b)} # ${a}.`],
      questionPrompt: 'Decode the symbols and identify which conclusions follow:',
      options: STD_OPTIONS,
      correctIndex: 4,
      explanation: `Decoded: "All ${a} are ${b}" and "No ${b} is ${c}" ⇒ Both "No ${a} is ${c}" and "Some ${b} are ${a}" follow.`,
      svgKind: 'syl-statement',
    };
  });
}

function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const mcqs = [...buildType1(), ...buildType2(), ...buildType3(), ...buildType4(), ...buildType5()];
  fs.writeFileSync(OUT_FILE, JSON.stringify({ chapterId: 'syllogisms', mcqs }), 'utf8');
  console.log(`Generated ${mcqs.length} unique Syllogism MCQs in ${OUT_FILE}`);
}

main();
