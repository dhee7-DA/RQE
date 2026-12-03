#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'reasoning');
const EXAMS = ['IBPS PO', 'SBI PO', 'SSC CGL', 'CAT', 'CLAT', 'CUET', 'UPSC CSAT', 'Judiciary'];

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const file = path.join(OUT_DIR, `${chapterId}.json`);
  fs.writeFileSync(file, JSON.stringify({ chapterId, mcqs }, null, 2) + '\n', 'utf8');
  return mcqs.length;
}

function makeNumericOptions(ans, step = 1) {
  const num = Number(ans);
  const opts = [num - step, num, num + step, num + 2 * step];
  return { options: opts.map(String), correctIndex: 1 };
}

function genSeating() {
  const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const mcqs = [];

  // Type 1: Linear Row (25 MCQs)
  for (let i = 0; i < 25; i++) {
    const n = 5 + (i % 4); // 5 to 8 people
    const leftPos = 2 + (i % (n - 2));
    const rightPos = n - leftPos + 1;
    const { options, correctIndex } = makeNumericOptions(rightPos, 1);
    mcqs.push({
      id: `seat-t1-q${i + 1}`,
      typeId: 'seat-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: i % 3 === 0 ? 'Easy' : i % 3 === 1 ? 'Moderate' : 'Hard',
      prompt: [
        `${n} persons (${names.slice(0, n).join(', ')}) sit in a single row facing North.`,
        `${names[i % n]} sits ${leftPos}${leftPos === 2 ? 'nd' : leftPos === 3 ? 'rd' : 'th'} from the left end.`,
      ],
      questionPrompt: `What is ${names[i % n]}'s position from the right end?`,
      options: options.map((o) => `${o}th from right`),
      correctIndex,
      explanation: `In a row of ${n} persons facing North, Right position = Total − Left + 1 = ${n} − ${leftPos} + 1 = ${rightPos}.`,
      svgKind: 'seating-linear',
    });
  }

  // Type 2: Circular Table (25 MCQs)
  for (let i = 0; i < 25; i++) {
    const seats = i % 2 === 0 ? 8 : 6;
    const p1 = names[i % seats];
    const opp = names[(i + seats / 2) % seats];
    const right1 = names[(i + 1) % seats];
    const left1 = names[(i - 1 + seats) % seats];
    const askOpposite = i % 2 === 0;
    mcqs.push({
      id: `seat-t2-q${i + 1}`,
      typeId: 'seat-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: i % 3 === 0 ? 'Easy' : 'Moderate',
      prompt: [
        `${seats} friends (${names.slice(0, seats).join(', ')}) sit around a circular table facing the center in clockwise order.`,
        `${p1} is at 12 o'clock; ${right1} is immediate left (clockwise) and ${left1} is immediate right (CCW).`,
      ],
      questionPrompt: askOpposite
        ? `Who sits directly opposite to ${p1}?`
        : `Who sits to the immediate right of ${p1} (facing center)?`,
      options: [opp, right1, left1, names[(i + 2) % seats]],
      correctIndex: askOpposite ? 0 : 2,
      explanation: askOpposite
        ? `In a ${seats}-seat circle, the opposite seat is ${seats / 2} positions away: ${opp}.`
        : `Facing the center, immediate right is counter-clockwise, which is ${left1}.`,
      svgKind: 'seating-circular',
    });
  }

  // Type 3: Square Table (25 MCQs)
  for (let i = 0; i < 25; i++) {
    const jump = 1 + (i % 4);
    const startCorner = i % 2 === 0;
    const landsCorner = jump % 2 === 0 ? startCorner : !startCorner;
    mcqs.push({
      id: `seat-t3-q${i + 1}`,
      typeId: 'seat-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [
        `8 persons sit around a square table (4 at corners, 4 at middle of sides).`,
        `Person P sits at a ${startCorner ? 'Corner' : 'Middle side'} and Q sits ${jump} seats away.`,
      ],
      questionPrompt: 'Which type of seat does Q occupy?',
      options: ['Corner', 'Middle of a side', 'Cannot be determined', 'Opposite center'],
      correctIndex: landsCorner ? 0 : 1,
      explanation: `Corners and middle sides alternate around the 8-seat square. Moving ${jump} (${jump % 2 === 0 ? 'even' : 'odd'}) seats from a ${startCorner ? 'Corner' : 'Middle'} lands on a ${landsCorner ? 'Corner' : 'Middle of a side'}.`,
      svgKind: 'seating-circular',
    });
  }

  return writePack('seating-arrangement', mcqs);
}

function genBloodRelations() {
  const mcqs = [];
  const speakers = ['Arun', 'Meera', 'Kabir', 'Neha', 'Vikram', 'Priya'];

  // Type 1: Pointing
  for (let i = 0; i < 25; i++) {
    const sp = speakers[i % speakers.length];
    const variant = i % 3;
    const prompt =
      variant === 0
        ? [`Pointing to a boy, ${sp} said, "He is the only son of my grandfather's only son."`]
        : variant === 1
        ? [`Pointing to a woman, ${sp} said, "Her mother is the only daughter of my mother."`]
        : [`Pointing to a man, ${sp} said, "His father is the only son of my father."`];
    const ans =
      variant === 0
        ? `${sp} himself / Brother`
        : variant === 1
        ? `Daughter (or ${sp}'s daughter)`
        : `Son`;
    mcqs.push({
      id: `blood-t1-q${i + 1}`,
      typeId: 'blood-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: variant === 1 ? 'Moderate' : 'Easy',
      prompt,
      questionPrompt: `How is the person in the photograph related to ${sp}?`,
      options: [ans, 'Uncle', 'Cousin', 'Grandfather'],
      correctIndex: 0,
      explanation: `Working backwards from "my": resolve each "of" link step by step to get ${ans}.`,
      svgKind: 'blood-tree',
    });
  }

  // Type 2: Family Tree
  for (let i = 0; i < 25; i++) {
    const gen = i % 2 === 0;
    mcqs.push({
      id: `blood-t2-q${i + 1}`,
      typeId: 'blood-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: gen
        ? [`P is the father of Q. Q is the sister of R. R is married to S. T is the son of S.`]
        : [`M is the mother of N. N is the brother of O. O is married to P. Q is the daughter of O.`],
      questionPrompt: gen ? 'How is P related to T?' : 'How is M related to Q?',
      options: gen
        ? ['Maternal/Paternal Grandfather', 'Uncle', 'Brother', 'Father']
        : ['Grandmother', 'Aunt', 'Mother', 'Sister'],
      correctIndex: 0,
      explanation: gen
        ? `P is parent of R, and T is child of R & S ⇒ P is T's Grandfather (+2 generation).`
        : `M is mother of O, and Q is daughter of O ⇒ M is Q's Grandmother (+2 generation).`,
      svgKind: 'blood-tree',
    });
  }

  // Type 3: Coded
  for (let i = 0; i < 25; i++) {
    const k = i % 2;
    mcqs.push({
      id: `blood-t3-q${i + 1}`,
      typeId: 'blood-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Hard',
      prompt: [
        'Legend: A + B = A is father of B | A − B = A is sister of B | A × B = A is mother of B',
        k === 0 ? 'Expression: P + Q − R' : 'Expression: P × Q − R',
      ],
      questionPrompt: 'How is P related to R?',
      options: k === 0 ? ['Father', 'Uncle', 'Brother', 'Grandfather'] : ['Mother', 'Aunt', 'Sister', 'Grandmother'],
      correctIndex: 0,
      explanation:
        k === 0
          ? `P is father of Q, and Q is sister of R (same parents) ⇒ P is R's Father.`
          : `P is mother of Q, and Q is sister of R (same parents) ⇒ P is R's Mother.`,
      svgKind: 'blood-tree',
    });
  }

  return writePack('blood-relations', mcqs);
}

function genCodingDecoding() {
  const words = ['BRAIN', 'CLOUD', 'TIGER', 'PLANT', 'STONE', 'WATER', 'LIGHT', 'POWER', 'SOUND', 'FRAME', 'APPLE', 'GRAPE', 'HEART', 'SMILE', 'TRAIN', 'CLOCK', 'EARTH', 'OCEAN', 'RIVER', 'FIELD', 'METAL', 'GLASS', 'PAPER', 'CHAIR', 'TABLE'];
  const shiftWord = (w, s) =>
    w
      .split('')
      .map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s + 26) % 26) + 65))
      .join('');
  const sumWord = (w) => w.split('').reduce((acc, ch) => acc + (ch.charCodeAt(0) - 64), 0);

  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const w = words[i];
    const s = 1 + (i % 5);
    const coded = shiftWord(w, s);
    mcqs.push({
      id: `code-t1-q${i + 1}`,
      typeId: 'code-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: i % 3 === 0 ? 'Easy' : 'Moderate',
      prompt: [`In a code language, every letter is shifted by +${s}.`],
      questionPrompt: `How will "${w}" be coded?`,
      options: [coded, shiftWord(w, s + 1), shiftWord(w, s - 1), shiftWord(w, -s)],
      correctIndex: 0,
      explanation: `Shifting each letter of ${w} forward by +${s} in the alphabet gives ${coded}.`,
      svgKind: 'coding-shift',
    });
  }

  for (let i = 0; i < 25; i++) {
    const w = words[(i + 5) % words.length];
    const val = sumWord(w);
    const { options, correctIndex } = makeNumericOptions(val, 2);
    mcqs.push({
      id: `code-t2-q${i + 1}`,
      typeId: 'code-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`If A=1, B=2, ..., Z=26 and a word's code equals the sum of its letter positions:`],
      questionPrompt: `What is the code for "${w}"?`,
      options,
      correctIndex,
      explanation: `Summing the A=1..Z=26 positions of ${w} (${w.split('').map((c) => `${c}=${c.charCodeAt(0) - 64}`).join(' + ')}) gives ${val}.`,
      svgKind: 'coding-shift',
    });
  }

  const codeTokens = ['la', 'ki', 'mo', 'zu', 'pa', 'ri', 'to', 'ne'];
  for (let i = 0; i < 25; i++) {
    const tok = codeTokens[i % codeTokens.length];
    const other1 = codeTokens[(i + 1) % codeTokens.length];
    const other2 = codeTokens[(i + 2) % codeTokens.length];
    const other3 = codeTokens[(i + 3) % codeTokens.length];
    mcqs.push({
      id: `code-t3-q${i + 1}`,
      typeId: 'code-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [
        `"bright sky today" = "${tok} ${other1} ${other2}"`,
        `"today is sunny" = "${other3} ${tok} ${codeTokens[(i + 4) % codeTokens.length]}"`,
      ],
      questionPrompt: 'What is the code for "today"?',
      options: [tok, other1, other2, other3],
      correctIndex: 0,
      explanation: `"today" is the only common word across both sentences, and "${tok}" is the only common code.`,
      svgKind: 'coding-shift',
    });
  }

  return writePack('coding-decoding', mcqs);
}

function genDirectionSense() {
  const triples = [
    [3, 4, 5],
    [5, 12, 13],
    [6, 8, 10],
    [8, 15, 17],
    [7, 24, 25],
    [9, 12, 15],
  ];
  const mcqs = [];

  for (let i = 0; i < 25; i++) {
    const north = 10 + i;
    const east = 5 + (i % 8);
    const south = north;
    const { options, correctIndex } = makeNumericOptions(east, 2);
    mcqs.push({
      id: `dir-t1-q${i + 1}`,
      typeId: 'dir-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [
        `A person walks ${north}m North, turns right and walks ${east}m East, then turns right and walks ${south}m South.`,
      ],
      questionPrompt: 'How far and in which direction is the person from the starting point?',
      options: options.map((o) => `${o}m East`),
      correctIndex,
      explanation: `North (${north}m) and South (${south}m) cancel out (Δy = 0). Net displacement = ${east}m East.`,
      svgKind: 'direction-compass',
    });
  }

  for (let i = 0; i < 25; i++) {
    const [a, b, c] = triples[i % triples.length];
    const mult = 1 + Math.floor(i / triples.length);
    const da = a * mult;
    const db = b * mult;
    const dc = c * mult;
    const { options, correctIndex } = makeNumericOptions(dc, 2);
    mcqs.push({
      id: `dir-t2-q${i + 1}`,
      typeId: 'dir-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A cyclist rides ${da} km North and then ${db} km East.`],
      questionPrompt: 'What is the shortest straight-line distance from the start?',
      options: options.map((o) => `${o} km`),
      correctIndex,
      explanation: `By Pythagoras theorem: √(${da}² + ${db}²) = √(${da * da} + ${db * db}) = ${dc} km.`,
      svgKind: 'direction-compass',
    });
  }

  for (let i = 0; i < 25; i++) {
    const morning = i % 2 === 0;
    const toRight = i % 3 === 0;
    // Morning (shadow W): shadow to Right -> facing South; to Left -> facing North
    // Evening (shadow E): shadow to Right -> facing North; to Left -> facing South
    const facing = morning ? (toRight ? 'South' : 'North') : toRight ? 'North' : 'South';
    mcqs.push({
      id: `dir-t3-q${i + 1}`,
      typeId: 'dir-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [
        `One ${morning ? 'morning after sunrise' : 'evening before sunset'}, Ravi stood facing a pole.`,
        `The shadow of the pole fell exactly to Ravi's ${toRight ? 'right' : 'left'}.`,
      ],
      questionPrompt: 'Which direction was Ravi facing?',
      options: ['North', 'South', 'East', 'West'],
      correctIndex: facing === 'North' ? 0 : 1,
      explanation: `${morning ? 'Morning shadows fall West' : 'Evening shadows fall East'}. Since it fell to Ravi's ${toRight ? 'right' : 'left'}, Ravi was facing ${facing}.`,
      svgKind: 'direction-compass',
    });
  }

  return writePack('direction-sense', mcqs);
}

function genSeriesAnalogy() {
  const mcqs = [];

  // Type 1: Arithmetic / Increasing Diff
  for (let i = 0; i < 25; i++) {
    const start = 3 + i;
    const step = 2 + (i % 4);
    const seq = [start];
    for (let k = 1; k <= 4; k++) {
      seq.push(seq[k - 1] + step * k);
    }
    const ans = seq[4] + step * 5;
    const { options, correctIndex } = makeNumericOptions(ans, 3);
    mcqs.push({
      id: `ser-t1-q${i + 1}`,
      typeId: 'ser-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Series: ${seq.join(', ')}, ?`],
      questionPrompt: 'Find the missing term:',
      options,
      correctIndex,
      explanation: `Differences increase by +${step}: +${step}, +${2 * step}, +${3 * step}, +${4 * step}, so next is +${5 * step} ⇒ ${seq[4]} + ${5 * step} = ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  // Type 2: Cubes / Squares
  for (let i = 0; i < 25; i++) {
    const offset = (i % 5) - 2; // -2..+2
    const base = 1 + (i % 4);
    const seq = [0, 1, 2, 3, 4].map((k) => Math.pow(base + k, 3) + offset);
    const ans = Math.pow(base + 5, 3) + offset;
    const { options, correctIndex } = makeNumericOptions(ans, 4);
    mcqs.push({
      id: `ser-t2-q${i + 1}`,
      typeId: 'ser-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Series: ${seq.join(', ')}, ?`],
      questionPrompt: 'Find the missing number:',
      options,
      correctIndex,
      explanation: `Pattern is n³ ${offset >= 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`} starting at n=${base}. Next is ${base + 5}³ ${offset >= 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`} = ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  // Type 3: Number Analogy n : n(n+1)
  for (let i = 0; i < 25; i++) {
    const n1 = 5 + i;
    const n2 = n1 + 3;
    const a1 = n1 * (n1 + 1);
    const ans = n2 * (n2 + 1);
    const { options, correctIndex } = makeNumericOptions(ans, 4);
    mcqs.push({
      id: `ser-t3-q${i + 1}`,
      typeId: 'ser-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`${n1} : ${a1} :: ${n2} : ?`],
      questionPrompt: 'Select the number that completes the analogy:',
      options,
      correctIndex,
      explanation: `Rule is n : n(n + 1). Since ${n1} × ${n1 + 1} = ${a1}, ${n2} × ${n2 + 1} = ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  return writePack('series-analogy', mcqs);
}

function genOrderRanking() {
  const mcqs = [];

  for (let i = 0; i < 25; i++) {
    const l = 8 + i;
    const r = 12 + (i % 9);
    const total = l + r - 1;
    const { options, correctIndex } = makeNumericOptions(total, 1);
    mcqs.push({
      id: `ord-t1-q${i + 1}`,
      typeId: 'ord-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`In a queue, Maya is ${l}th from the front and ${r}th from the back.`],
      questionPrompt: 'How many people are in the queue?',
      options,
      correctIndex,
      explanation: `Total = Front + Back − 1 = ${l} + ${r} − 1 = ${total}.`,
      svgKind: 'order-line',
    });
  }

  for (let i = 0; i < 25; i++) {
    const oldR = 10 + (i % 7);
    const newL = 16 + i;
    const total = newL + oldR - 1;
    const { options, correctIndex } = makeNumericOptions(total, 1);
    mcqs.push({
      id: `ord-t2-q${i + 1}`,
      typeId: 'ord-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A is 9th from left and B is ${oldR}th from right. After swapping seats, A becomes ${newL}th from left.`],
      questionPrompt: 'Find the total number of persons in the row:',
      options,
      correctIndex,
      explanation: `A's new seat was ${oldR}th from right and is now ${newL}th from left ⇒ Total = ${newL} + ${oldR} − 1 = ${total}.`,
      svgKind: 'order-line',
    });
  }

  for (let i = 0; i < 25; i++) {
    const names = ['P', 'Q', 'R', 'S', 'T'];
    const rot = i % 5;
    const order = [0, 1, 2, 3, 4].map((k) => names[(k + rot) % 5]);
    mcqs.push({
      id: `ord-t3-q${i + 1}`,
      typeId: 'ord-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`${order[0]} > ${order[1]} > ${order[2]}, and ${order[2]} > ${order[3]} > ${order[4]}.`],
      questionPrompt: 'Who is the second tallest?',
      options: [order[1], order[0], order[2], order[3]],
      correctIndex: 0,
      explanation: `Full descending order is ${order.join(' > ')}. Hence second tallest is ${order[1]}.`,
      svgKind: 'order-line',
    });
  }

  return writePack('order-ranking', mcqs);
}

function genInequalities() {
  const mcqs = [];
  const STD = ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows', 'Both I and II follow'];

  for (let i = 0; i < 25; i++) {
    const variant = i % 3;
    mcqs.push({
      id: `ineq-t1-q${i + 1}`,
      typeId: 'ineq-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [
        variant === 0
          ? 'Statement: A > B ≥ C = D < E'
          : variant === 1
          ? 'Statement: P ≥ Q = R > S ≥ T'
          : 'Statement: M < N ≤ O = P < Q',
        variant === 0
          ? 'Conclusions: I. A > D   II. B < E'
          : variant === 1
          ? 'Conclusions: I. P > S   II. Q ≥ T'
          : 'Conclusions: I. M < P   II. N ≤ P',
      ],
      questionPrompt: 'Which conclusion(s) follow?',
      options: STD,
      correctIndex: variant === 0 ? 0 : variant === 1 ? 0 : 4,
      explanation:
        variant === 0
          ? `A > B ≥ C = D gives A > D (I true). Between B and E, signs reverse (≥ vs <), so II is false.`
          : variant === 1
          ? `P ≥ Q = R > S gives P > S (I true). Between Q and T, strict > appears (R > S), so Q > T, making Q ≥ T false.`
          : `M < N ≤ O = P gives M < P (I true), and N ≤ O = P gives N ≤ P (II true).`,
      svgKind: 'inequality-chain',
    });
  }

  for (let i = 0; i < 25; i++) {
    const blocked = i % 2 === 0;
    mcqs.push({
      id: `ineq-t2-q${i + 1}`,
      typeId: 'ineq-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [
        blocked ? 'Statement: A > B < C = D' : 'Statement: A ≥ B = C ≤ D',
        blocked ? 'Conclusions: I. A ≥ C   II. A < C' : 'Conclusions: I. A > C   II. A = C',
      ],
      questionPrompt: 'Evaluate for Either-Or:',
      options: STD,
      correctIndex: 2,
      explanation: blocked
        ? `Path A to C is blocked, and I & II together cover all 3 signs (>, =, <) ⇒ Either I or II.`
        : `Path A to C gives A ≥ C, which splits cleanly into A > C or A = C ⇒ Either I or II.`,
      svgKind: 'inequality-chain',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `ineq-t3-q${i + 1}`,
      typeId: 'ineq-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Hard',
      prompt: [
        'Legend: @ = ≥ | $ = > | # = = | % = <',
        'Statement: X $ Y @ Z # W',
        'Conclusions: I. X $ W   II. Y @ W',
      ],
      questionPrompt: 'Decode and evaluate:',
      options: STD,
      correctIndex: 4,
      explanation: `Decoded: X > Y ≥ Z = W. Thus X > W (I true) and Y ≥ W (II true) ⇒ Both follow.`,
      svgKind: 'inequality-chain',
    });
  }

  return writePack('inequalities', mcqs);
}

function genAnalyticalPuzzles() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const floors = 6 + (i % 3);
    const aFloor = 2;
    const gap = 2 + (i % 2);
    const bFloor = aFloor + gap + 1;
    const { options, correctIndex } = makeNumericOptions(bFloor, 1);
    mcqs.push({
      id: `puz-t1-q${i + 1}`,
      typeId: 'puz-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`In a ${floors}-floor building (1=bottom), A lives on Floor ${aFloor}. Exactly ${gap} persons live between A and B.`],
      questionPrompt: 'On which floor does B live?',
      options: options.map((o) => `Floor ${o}`),
      correctIndex,
      explanation: `${gap} persons between A(${aFloor}) and B ⇒ B = ${aFloor} + ${gap} + 1 = Floor ${bFloor}.`,
      svgKind: 'puzzle-grid',
    });
  }

  const thirtyMonths = ['April', 'June', 'September', 'November'];
  for (let i = 0; i < 25; i++) {
    const m = thirtyMonths[i % 4];
    mcqs.push({
      id: `puz-t2-q${i + 1}`,
      typeId: 'puz-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Interviews are scheduled in Jan, ${m}, Jul, and Aug. Ravi's interview is in a 30-day month.`],
      questionPrompt: 'In which month is Ravi’s interview?',
      options: [m, 'January', 'July', 'August'],
      correctIndex: 0,
      explanation: `Jan (31), Jul (31), Aug (31) all have 31 days. Only ${m} has 30 days.`,
      svgKind: 'puzzle-grid',
    });
  }

  for (let i = 0; i < 25; i++) {
    const teams = 4 + (i % 7);
    const matches = (teams * (teams - 1)) / 2;
    const { options, correctIndex } = makeNumericOptions(matches, 2);
    mcqs.push({
      id: `puz-t3-q${i + 1}`,
      typeId: 'puz-type-3',
      examTag: 'CAT DILR',
      difficulty: 'Moderate',
      prompt: [`In a single round-robin tournament with ${teams} teams, each team plays every other team once.`],
      questionPrompt: 'How many total matches are played?',
      options,
      correctIndex,
      explanation: `Total matches = N(N − 1)/2 = ${teams} × ${teams - 1} / 2 = ${matches}.`,
      svgKind: 'puzzle-grid',
    });
  }

  return writePack('analytical-puzzles', mcqs);
}

function genClocksCalendarsCubes() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const h = 1 + (i % 11);
    const m = (i % 4) * 10 + 10; // 10, 20, 30, 40
    const raw = Math.abs(30 * h - 5.5 * m);
    const angle = raw > 180 ? 360 - raw : raw;
    const { options, correctIndex } = makeNumericOptions(angle, 5);
    mcqs.push({
      id: `ccc-t1-q${i + 1}`,
      typeId: 'ccc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Find the smaller angle between the hour and minute hands at ${h}:${String(m).padStart(2, '0')}.`],
      questionPrompt: 'Select the correct angle:',
      options: options.map((o) => `${o}°`),
      correctIndex,
      explanation: `|30(${h}) − 5.5(${m})| = |${30 * h} − ${5.5 * m}| = ${raw}°. Smaller angle = ${angle}°.`,
      svgKind: 'clock-cube',
    });
  }

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  for (let i = 0; i < 25; i++) {
    const startIdx = i % 7;
    const leap = i % 4 === 0;
    const shift = leap ? 2 : 1;
    const ans = days[(startIdx + shift) % 7];
    mcqs.push({
      id: `ccc-t2-q${i + 1}`,
      typeId: 'ccc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`If 1st Jan of a ${leap ? 'leap' : 'non-leap'} year is ${days[startIdx]}, what day is 1st Jan of the next year?`],
      questionPrompt: 'Select the day:',
      options: [ans, days[(startIdx + shift + 1) % 7], days[(startIdx + shift + 2) % 7], days[startIdx]],
      correctIndex: 0,
      explanation: `A ${leap ? 'leap year has 2 odd days' : 'non-leap year has 1 odd day'}, so ${days[startIdx]} + ${shift} = ${ans}.`,
      svgKind: 'clock-cube',
    });
  }

  for (let i = 0; i < 25; i++) {
    const n = 3 + (i % 5); // 3..7
    const mode = i % 3; // 0: 0-face, 1: 1-face, 2: 2-face
    const ans =
      mode === 0
        ? Math.pow(n - 2, 3)
        : mode === 1
        ? 6 * Math.pow(n - 2, 2)
        : 12 * (n - 2);
    const label = mode === 0 ? '0 faces painted' : mode === 1 ? 'exactly 1 face painted' : 'exactly 2 faces painted';
    const { options, correctIndex } = makeNumericOptions(ans, 2);
    mcqs.push({
      id: `ccc-t3-q${i + 1}`,
      typeId: 'ccc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A ${n}×${n}×${n} painted cube is cut into ${n * n * n} unit cubes.`],
      questionPrompt: `How many unit cubes have ${label}?`,
      options,
      correctIndex,
      explanation: `For n=${n}: 0-face = (n−2)³ = ${Math.pow(n - 2, 3)}, 1-face = 6(n−2)² = ${6 * Math.pow(n - 2, 2)}, 2-face = 12(n−2) = ${12 * (n - 2)}.`,
      svgKind: 'clock-cube',
    });
  }

  return writePack('clocks-calendars-cubes', mcqs);
}

function genCriticalReasoning() {
  const mcqs = [];
  const domains = ['solar panels', 'electric buses', 'public libraries', 'organic farming', 'coding bootcamps'];

  for (let i = 0; i < 25; i++) {
    const d = domains[i % domains.length];
    mcqs.push({
      id: `cr-t1-q${i + 1}`,
      typeId: 'cr-type-1',
      examTag: 'CLAT / CSAT',
      difficulty: 'Moderate',
      prompt: [`Statement: "Subsidizing ${d} will accelerate adoption among middle-income households."`],
      questionPrompt: 'Which assumption is implicit in this statement?',
      options: [
        `Cost is currently a barrier preventing some middle-income households from adopting ${d}.`,
        `All households will immediately switch to ${d} without any other support.`,
        `Subsidies are the only policy tool available to governments.`,
        `High-income households never use ${d}.`,
      ],
      correctIndex: 0,
      explanation: `Apply Negation Test: if cost were NOT a barrier, subsidies wouldn't accelerate adoption. Extreme options ("all", "only", "never") fail.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 25; i++) {
    const d = domains[i % domains.length];
    mcqs.push({
      id: `cr-t2-q${i + 1}`,
      typeId: 'cr-type-2',
      examTag: 'CAT / CLAT',
      difficulty: 'Hard',
      prompt: [`Argument: Districts that invested in ${d} saw higher civic satisfaction; therefore, ${d} directly caused higher satisfaction.`],
      questionPrompt: 'Which of the following most WEAKENS this causal claim?',
      options: [
        `Districts with already high civic trust and budgets were the ones that chose to fund ${d}.`,
        `Neighboring states have not yet reviewed the report.`,
        `Some residents are unaware of how ${d} operate.`,
        `Maintenance costs of ${d} vary by season.`,
      ],
      correctIndex: 0,
      explanation: `Option 1 introduces an alternate common cause (pre-existing civic trust & budget), breaking the direct causal claim.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `cr-t3-q${i + 1}`,
      typeId: 'cr-type-3',
      examTag: 'IBPS PO',
      difficulty: 'Moderate',
      prompt: [
        `Should urban speed limits near schools be lowered to 25 km/h?`,
        `Arg I: Yes, lower impact speeds drastically reduce pedestrian fatalities. Arg II: Yes, European cities did it.`,
      ],
      questionPrompt: 'Which argument is strong?',
      options: ['Only Argument I is strong', 'Only Argument II is strong', 'Both are strong', 'Neither is strong'],
      correctIndex: 0,
      explanation: `Arg I provides direct, evidence-based safety impact (Strong). Arg II relies on blind imitation (Weak).`,
      svgKind: 'critical-bridge',
    });
  }

  return writePack('critical-reasoning', mcqs);
}

function genCourseOfAction() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `coa-t1-q${i + 1}`,
      typeId: 'coa-type-1',
      examTag: 'IBPS / CLAT',
      difficulty: 'Moderate',
      prompt: [
        `Problem: Traffic congestion at the main highway toll plaza has doubled during peak hours.`,
        `Action I: Add dedicated automated FASTag lanes and clear bottlenecks. Action II: Ban all private vehicles from the highway permanently.`,
      ],
      questionPrompt: 'Which course of action follows?',
      options: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'],
      correctIndex: 0,
      explanation: `Action I directly and practically mitigates toll congestion; Action II is extreme and disproportionate.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 25; i++) {
    const rev = i % 2 === 0;
    mcqs.push({
      id: `coa-t2-q${i + 1}`,
      typeId: 'coa-type-2',
      examTag: 'IBPS PO',
      difficulty: 'Moderate',
      prompt: rev
        ? [`I. Flight departures were delayed across the city.`, `II. Dense winter fog reduced runway visibility below 50m.`]
        : [`I. The municipal water pipeline burst near Sector 9.`, `II. Residents in Sector 9 faced a 12-hour water supply disruption.`],
      questionPrompt: 'Identify the cause-and-effect relationship:',
      options: [
        'I is the cause and II is its effect',
        'II is the cause and I is its effect',
        'Both are independent causes',
        'Both are effects of a common cause',
      ],
      correctIndex: rev ? 1 : 0,
      explanation: rev
        ? `Dense fog (II) caused flight delays (I).`
        : `Pipeline burst (I) caused water supply disruption (II).`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `coa-t3-q${i + 1}`,
      typeId: 'coa-type-3',
      examTag: 'UPSC CSAT',
      difficulty: 'Hard',
      prompt: [`Passage: "Smallholder farmers who diversify into 3 or more crops experience 40% lower income volatility during erratic monsoons."`],
      questionPrompt: 'Which is the most logical inference?',
      options: [
        'Crop diversification can buffer smallholder farm incomes against monsoon variability.',
        'Monoculture farming is illegal in monsoon-dependent regions.',
        'All farmers will double their profits by growing 10 crops.',
        'Erratic monsoons never affect diversified farms.',
      ],
      correctIndex: 0,
      explanation: `Option 1 is directly supported by the 40% lower volatility finding without extreme words ("never", "all", "illegal").`,
      svgKind: 'critical-bridge',
    });
  }

  return writePack('course-of-action', mcqs);
}

function genDataSufficiency() {
  const mcqs = [];
  const STD = [
    'Statement I alone is sufficient',
    'Statement II alone is sufficient',
    'Both I and II together are sufficient',
    'Either I alone or II alone is sufficient',
    'Neither I nor II is sufficient',
  ];

  for (let i = 0; i < 25; i++) {
    const mode = i % 3;
    mcqs.push({
      id: `ds-t1-q${i + 1}`,
      typeId: 'ds-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt:
        mode === 0
          ? ['Question: On which day is the meeting?', 'I. After Tuesday and before Friday.', 'II. Not on Wednesday.']
          : mode === 1
          ? ['Question: Who is tallest among P, Q, R?', 'I. P is taller than Q and R.', 'II. Q is taller than R.']
          : ['Question: What is the code for "sky"?', 'I. "blue sky" = "la ki".', 'II. "sky high" = "ki mo".'],
      questionPrompt: 'Is the data sufficient?',
      options: STD,
      correctIndex: mode === 1 ? 0 : 2,
      explanation:
        mode === 1
          ? `Statement I alone places P above both Q and R ⇒ P is tallest (I alone sufficient).`
          : `Neither statement alone gives a unique answer, but combining I + II isolates the single unique answer.`,
      svgKind: 'ds-flow',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `ds-t2-q${i + 1}`,
      typeId: 'ds-type-2',
      examTag: 'IBPS PO Mains',
      difficulty: 'Hard',
      prompt: ['Question: Who sits 2nd to the right of A in a 4-person North-facing row?', 'I. A is at the extreme left.', 'II. B is immediate right of A.', 'III. C is immediate right of B.'],
      questionPrompt: 'Which statements are sufficient?',
      options: ['I and II only', 'II and III only', 'I, II and III together', 'I and III only'],
      correctIndex: 1,
      explanation: `II + III gives A - B - C in order (facing North), so C is 2nd to the right of A! Statement I is redundant.`,
      svgKind: 'ds-flow',
    });
  }

  for (let i = 0; i < 25; i++) {
    mcqs.push({
      id: `ds-t3-q${i + 1}`,
      typeId: 'ds-type-3',
      examTag: 'CAT / CSAT',
      difficulty: 'Hard',
      prompt: ['Question: Is X > 10?', 'I. X = 4.', 'II. X is an even integer.'],
      questionPrompt: 'Evaluate sufficiency:',
      options: STD,
      correctIndex: 0,
      explanation: `Statement I gives X = 4, which yields a definite "NO" to "Is X > 10?" — a definite NO is 100% sufficient!`,
      svgKind: 'ds-flow',
    });
  }

  return writePack('data-sufficiency', mcqs);
}

function genNonVerbal() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const h = 1 + (i % 10);
    const m = 10 + (i % 4) * 10;
    const mirH = m === 0 ? 12 - h : 11 - h;
    const mirM = m === 0 ? 0 : 60 - m;
    const ans = `${mirH}:${String(mirM).padStart(2, '0')}`;
    mcqs.push({
      id: `nv-t1-q${i + 1}`,
      typeId: 'nv-type-1',
      examTag: 'SSC / CUET',
      difficulty: 'Easy',
      prompt: [`An analog clock shows ${h}:${String(m).padStart(2, '0')}.`],
      questionPrompt: 'What time will it show in a vertical mirror?',
      options: [ans, `${mirH + 1}:${String(mirM).padStart(2, '0')}`, `${mirH}:${String((mirM + 10) % 60).padStart(2, '0')}`, `${12 - h}:${String(m).padStart(2, '0')}`],
      correctIndex: 0,
      explanation: `Mirror time = 11:60 − ${h}:${String(m).padStart(2, '0')} = ${ans}.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  for (let i = 0; i < 25; i++) {
    const folds = 1 + (i % 3); // 1, 2, 3
    const punches = 1 + (i % 2);
    const total = punches * Math.pow(2, folds);
    const { options, correctIndex } = makeNumericOptions(total, 2);
    mcqs.push({
      id: `nv-t2-q${i + 1}`,
      typeId: 'nv-type-2',
      examTag: 'SSC CHSL',
      difficulty: 'Moderate',
      prompt: [`A square sheet is folded ${folds} time(s) in half and ${punches} hole(s) are punched away from the fold lines.`],
      questionPrompt: 'How many holes will appear when fully unfolded?',
      options,
      correctIndex,
      explanation: `Each fold doubles layers: ${punches} × 2^${folds} = ${total} holes.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  for (let i = 0; i < 25; i++) {
    const n = 2 + (i % 4); // 2..5
    const squares = (n * (n + 1) * (2 * n + 1)) / 6;
    const { options, correctIndex } = makeNumericOptions(squares, 2);
    mcqs.push({
      id: `nv-t3-q${i + 1}`,
      typeId: 'nv-type-3',
      examTag: 'SSC CGL',
      difficulty: 'Moderate',
      prompt: [`A ${n}×${n} square grid is drawn.`],
      questionPrompt: 'Find the total number of squares in the grid:',
      options,
      correctIndex,
      explanation: `Total squares in an n×n grid = Σk² (k=1..${n}) = ${squares}.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  return writePack('non-verbal', mcqs);
}

function main() {
  const counts = [
    ['seating-arrangement', genSeating()],
    ['blood-relations', genBloodRelations()],
    ['coding-decoding', genCodingDecoding()],
    ['direction-sense', genDirectionSense()],
    ['series-analogy', genSeriesAnalogy()],
    ['order-ranking', genOrderRanking()],
    ['inequalities', genInequalities()],
    ['analytical-puzzles', genAnalyticalPuzzles()],
    ['clocks-calendars-cubes', genClocksCalendarsCubes()],
    ['critical-reasoning', genCriticalReasoning()],
    ['course-of-action', genCourseOfAction()],
    ['data-sufficiency', genDataSufficiency()],
    ['non-verbal', genNonVerbal()],
  ];
  const total = counts.reduce((s, [, c]) => s + c, 0);
  console.log(`Generated ${total} Reasoning MCQs across 13 packs (+ 125 in syllogisms.json = ${total + 125} total).`);
}

main();
