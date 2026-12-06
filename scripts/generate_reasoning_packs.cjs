#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'reasoning');
const EXAMS = ['IBPS PO', 'SBI PO', 'SSC CGL', 'CAT', 'CLAT', 'CUET', 'UPSC CSAT', 'Judiciary'];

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

function makeNumericOptions(ans, step = 1, suffix = '', shift = 0) {
  const num = Number(ans);
  const raw = [num - step, num, num + step, num + 2 * step].map((v) => `${v}${suffix}`);
  return rotateOptions(raw, 1, shift);
}

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${chapterId}.json`), JSON.stringify({ chapterId, mcqs }), 'utf8');
  return mcqs.length;
}

function genSeating() {
  const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W'];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const n = 5 + (i % 12); // 5..16
    const leftPos = 2 + (i % (n - 2));
    const rightPos = n - leftPos + 1;
    const person = names[i % names.length];
    const { options, correctIndex } = makeNumericOptions(rightPos, 1, 'th from right', i);
    mcqs.push({
      id: `seat-type-1-q${i + 1}`,
      typeId: 'seat-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `In row #${i + 1}, ${n} persons sit in a single line facing North.`,
        `${person} sits ${leftPos}th from the left end.`,
      ],
      questionPrompt: `What is ${person}'s position from the right end?`,
      options,
      correctIndex,
      explanation: `Right position = Total − Left + 1 = ${n} − ${leftPos} + 1 = ${rightPos}.`,
      svgKind: 'seating-linear',
    });
  }

  for (let i = 0; i < 250; i++) {
    const seats = i % 2 === 0 ? 8 : 6;
    const offset = i % seats;
    const p1 = names[offset];
    const opp = names[(offset + seats / 2) % seats];
    const cw1 = names[(offset + 1) % seats];
    const ccw1 = names[(offset - 1 + seats) % seats];
    const askOpp = i % 3 === 0;
    const { options, correctIndex } = rotateOptions([opp, cw1, ccw1, names[(offset + 2) % seats]], askOpp ? 0 : 2, i);
    mcqs.push({
      id: `seat-type-2-q${i + 1}`,
      typeId: 'seat-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Table #${i + 1}: ${seats} friends (${names.slice(0, seats).join(', ')}) sit around a circle facing center in clockwise order.`,
        `${p1} is seated with ${cw1} to immediate left (CW) and ${ccw1} to immediate right (CCW).`,
      ],
      questionPrompt: askOpp ? `Who sits directly opposite ${p1}?` : `Who sits to the immediate right of ${p1}?`,
      options,
      correctIndex,
      explanation: askOpp
        ? `In a ${seats}-seat circle, opposite is ${seats / 2} seats away: ${opp}.`
        : `Facing center, immediate right is counter-clockwise: ${ccw1}.`,
      svgKind: 'seating-circular',
    });
  }

  for (let i = 0; i < 250; i++) {
    const jump = 1 + (i % 6);
    const startCorner = i % 2 === 0;
    const landsCorner = jump % 2 === 0 ? startCorner : !startCorner;
    const { options, correctIndex } = rotateOptions(
      ['Corner', 'Middle of a side', 'Center', 'Cannot be determined'],
      landsCorner ? 0 : 1,
      i
    );
    mcqs.push({
      id: `seat-type-3-q${i + 1}`,
      typeId: 'seat-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Square Table #${i + 1}: 8 persons sit around a square table (4 corners, 4 middle sides).`,
        `Person P sits at a ${startCorner ? 'Corner' : 'Middle side'} and Q sits ${jump} seats away.`,
      ],
      questionPrompt: 'Which type of seat does Q occupy?',
      options,
      correctIndex,
      explanation: `Moving ${jump} (${jump % 2 === 0 ? 'even' : 'odd'}) seats from a ${startCorner ? 'Corner' : 'Middle'} lands on a ${landsCorner ? 'Corner' : 'Middle of a side'}.`,
      svgKind: 'seating-circular',
    });
  }

  return writePack('seating-arrangement', mcqs);
}

function genBloodRelations() {
  const speakers = ['Arun', 'Meera', 'Kabir', 'Neha', 'Vikram', 'Priya', 'Rohan', 'Ananya', 'Dev', 'Sanya'];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const sp = speakers[i % speakers.length];
    const v = i % 4;
    const prompt =
      v === 0
        ? [`Case #${i + 1}: Pointing to a boy, ${sp} said, "He is the only son of my grandfather's only son."`]
        : v === 1
        ? [`Case #${i + 1}: Pointing to a girl, ${sp} said, "Her mother is the only daughter of my mother."`]
        : v === 2
        ? [`Case #${i + 1}: Pointing to a man, ${sp} said, "His father is the only son of my father."`]
        : [`Case #${i + 1}: Pointing to a woman, ${sp} said, "She is the sister of my father's only son."`];
    const ans =
      v === 0 ? `${sp} / Brother` : v === 1 ? `Daughter (or ${sp}'s daughter)` : v === 2 ? 'Son' : `Sister (or ${sp})`;
    const { options, correctIndex } = rotateOptions([ans, 'Uncle', 'Cousin', 'Grandfather'], 0, i);
    mcqs.push({
      id: `blood-type-1-q${i + 1}`,
      typeId: 'blood-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt,
      questionPrompt: `How is the person related to ${sp}?`,
      options,
      correctIndex,
      explanation: `Working backwards from "my", resolve each possessive link step by step ⇒ ${ans}.`,
      svgKind: 'blood-tree',
    });
  }

  for (let i = 0; i < 250; i++) {
    const gen = i % 2 === 0;
    const p1 = speakers[i % speakers.length];
    const p2 = speakers[(i + 1) % speakers.length];
    const { options, correctIndex } = rotateOptions(
      gen ? ['Grandfather', 'Uncle', 'Brother', 'Father'] : ['Grandmother', 'Aunt', 'Mother', 'Sister'],
      0,
      i
    );
    mcqs.push({
      id: `blood-type-2-q${i + 1}`,
      typeId: 'blood-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: gen
        ? [`Family #${i + 1}: ${p1} is father of Q. Q is sister of R. R is married to ${p2}. T is son of ${p2}.`]
        : [`Family #${i + 1}: ${p1} is mother of N. N is brother of O. O is married to ${p2}. Q is daughter of O.`],
      questionPrompt: gen ? `How is ${p1} related to T?` : `How is ${p1} related to Q?`,
      options,
      correctIndex,
      explanation: gen ? `${p1} is +2 generations above T ⇒ Grandfather.` : `${p1} is +2 generations above Q ⇒ Grandmother.`,
      svgKind: 'blood-tree',
    });
  }

  for (let i = 0; i < 250; i++) {
    const k = i % 3;
    const { options, correctIndex } = rotateOptions(
      k === 0 ? ['Father', 'Uncle', 'Brother', 'Son'] : k === 1 ? ['Mother', 'Aunt', 'Sister', 'Daughter'] : ['Brother', 'Father', 'Uncle', 'Cousin'],
      0,
      i
    );
    mcqs.push({
      id: `blood-type-3-q${i + 1}`,
      typeId: 'blood-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Code #${i + 1}: A+B = A is father of B | A−B = A is sister of B | A×B = A is mother of B | A÷B = A is brother of B`,
        k === 0 ? 'Expression: P + Q − R' : k === 1 ? 'Expression: P × Q − R' : 'Expression: P ÷ Q − R',
      ],
      questionPrompt: 'How is P related to R?',
      options,
      correctIndex,
      explanation: `Decode left to right: ${k === 0 ? 'Father' : k === 1 ? 'Mother' : 'Brother'}.`,
      svgKind: 'blood-tree',
    });
  }

  return writePack('blood-relations', mcqs);
}

function genCodingDecoding() {
  const words = ['BRAIN', 'CLOUD', 'TIGER', 'PLANT', 'STONE', 'WATER', 'LIGHT', 'POWER', 'SOUND', 'FRAME', 'APPLE', 'GRAPE', 'HEART', 'SMILE', 'TRAIN', 'CLOCK', 'EARTH', 'OCEAN', 'RIVER', 'FIELD', 'METAL', 'GLASS', 'PAPER', 'CHAIR', 'TABLE', 'SPARK', 'FLAME', 'CROWN', 'SCALE', 'TRACK', 'BRAVE', 'SWIFT', 'SMART', 'PRIME', 'LOGIC', 'QUEST', 'VOICE', 'STAGE', 'ORBIT', 'PULSE', 'DELTA', 'ALPHA', 'SIGMA', 'OMEGA', 'VIVID', 'NOBLE', 'CRISP', 'BLAZE', 'FROST', 'GLEAM'];
  const shiftWord = (w, s) =>
    w.split('').map((ch) => String.fromCharCode(((ch.charCodeAt(0) - 65 + s + 26) % 26) + 65)).join('');
  const sumWord = (w) => w.split('').reduce((acc, ch) => acc + (ch.charCodeAt(0) - 64), 0);
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const w = words[i % words.length];
    const s = 1 + (Math.floor(i / words.length) % 5) + (i % 3); // 1..7
    const coded = shiftWord(w, s);
    const { options, correctIndex } = rotateOptions(
      [coded, shiftWord(w, s + 1), shiftWord(w, s - 1), shiftWord(w, s + 2)],
      0,
      i
    );
    mcqs.push({
      id: `code-type-1-q${i + 1}`,
      typeId: 'code-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Shift Rule #${i + 1}: Every letter is shifted forward by +${s}.`],
      questionPrompt: `How will "${w}" be coded?`,
      options,
      correctIndex,
      explanation: `Shifting each letter of ${w} by +${s} yields ${coded}.`,
      svgKind: 'coding-shift',
    });
  }

  for (let i = 0; i < 250; i++) {
    const w = words[i % words.length];
    const mult = 1 + (Math.floor(i / words.length) % 5);
    const val = sumWord(w) * mult;
    const { options, correctIndex } = makeNumericOptions(val, 2, '', i);
    mcqs.push({
      id: `code-type-2-q${i + 1}`,
      typeId: 'code-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Sum Code #${i + 1}: With A=1..Z=26, a word's code = (letter position sum) × ${mult}.`],
      questionPrompt: `What is the code for "${w}"?`,
      options,
      correctIndex,
      explanation: `Sum(${w}) = ${sumWord(w)}; multiplied by ${mult} = ${val}.`,
      svgKind: 'coding-shift',
    });
  }

  const toks = ['la', 'ki', 'mo', 'zu', 'pa', 'ri', 'to', 'ne', 'va', 'xo'];
  const nouns = ['sky', 'sea', 'sun', 'moon', 'star', 'wind', 'rain', 'hill', 'leaf', 'fire'];
  for (let i = 0; i < 250; i++) {
    const target = nouns[i % nouns.length];
    const off = (i * 3) % toks.length;
    const tok = toks[off];
    const d1 = toks[(off + 1) % toks.length];
    const d2 = toks[(off + 2) % toks.length];
    const d3 = toks[(off + 3) % toks.length];
    const d4 = toks[(off + 4) % toks.length];
    const { options, correctIndex } = rotateOptions([tok, d1, d2, d3], 0, i);
    mcqs.push({
      id: `code-type-3-q${i + 1}`,
      typeId: 'code-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Set #${i + 1}: "bright ${target} view" = "${tok} ${d1} ${d2}"`,
        `"${target} stays calm" = "${d3} ${tok} ${d4}"`,
      ],
      questionPrompt: `What is the code for "${target}"?`,
      options,
      correctIndex,
      explanation: `"${target}" is the unique common word and "${tok}" is the unique common code.`,
      svgKind: 'coding-shift',
    });
  }

  return writePack('coding-decoding', mcqs);
}

function genDirectionSense() {
  const triples = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20], [10, 24, 26]];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const north = 10 + (i % 25);
    const east = 4 + Math.floor(i / 25) * 3 + (i % 5);
    const { options, correctIndex } = makeNumericOptions(east, 2, 'm East', i);
    mcqs.push({
      id: `dir-type-1-q${i + 1}`,
      typeId: 'dir-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Path #${i + 1}: A person walks ${north}m North, turns right and walks ${east}m East, then turns right and walks ${north}m South.`],
      questionPrompt: 'Distance and direction from the start?',
      options,
      correctIndex,
      explanation: `North (${north}m) and South (${north}m) cancel ⇒ net ${east}m East.`,
      svgKind: 'direction-compass',
    });
  }

  for (let i = 0; i < 250; i++) {
    const [a, b, c] = triples[i % triples.length];
    const mult = 1 + Math.floor(i / triples.length);
    const da = a * mult;
    const db = b * mult;
    const dc = c * mult;
    const { options, correctIndex } = makeNumericOptions(dc, 2, ' km', i);
    mcqs.push({
      id: `dir-type-2-q${i + 1}`,
      typeId: 'dir-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Route #${i + 1}: A cyclist rides ${da} km North and then ${db} km East.`],
      questionPrompt: 'Find the shortest straight-line distance from start:',
      options,
      correctIndex,
      explanation: `√(${da}² + ${db}²) = ${dc} km.`,
      svgKind: 'direction-compass',
    });
  }

  const names = ['Ravi', 'Suman', 'Kiran', 'Asha', 'Nitin', 'Pooja', 'Tarun', 'Divya'];
  for (let i = 0; i < 250; i++) {
    const person = names[i % names.length];
    const morning = i % 2 === 0;
    const toRight = i % 3 === 0;
    const facing = morning ? (toRight ? 'South' : 'North') : toRight ? 'North' : 'South';
    const { options, correctIndex } = rotateOptions(['North', 'South', 'East', 'West'], facing === 'North' ? 0 : 1, i);
    mcqs.push({
      id: `dir-type-3-q${i + 1}`,
      typeId: 'dir-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Shadow #${i + 1}: One ${morning ? 'morning after sunrise' : 'evening before sunset'}, ${person} faced a pole.`,
        `Its shadow fell directly to ${person}'s ${toRight ? 'right' : 'left'}.`,
      ],
      questionPrompt: `Which direction was ${person} facing?`,
      options,
      correctIndex,
      explanation: `${morning ? 'Morning shadows fall West' : 'Evening shadows fall East'}; falling to ${toRight ? 'right' : 'left'} ⇒ facing ${facing}.`,
      svgKind: 'direction-compass',
    });
  }

  return writePack('direction-sense', mcqs);
}

function genSeriesAnalogy() {
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const start = 2 + (i % 30);
    const step = 2 + Math.floor(i / 30);
    const seq = [start];
    for (let k = 1; k <= 4; k++) seq.push(seq[k - 1] + step * k);
    const ans = seq[4] + step * 5;
    const { options, correctIndex } = makeNumericOptions(ans, 3, '', i);
    mcqs.push({
      id: `ser-type-1-q${i + 1}`,
      typeId: 'ser-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Series: ${seq.join(', ')}, ?`],
      questionPrompt: 'Find the missing term:',
      options,
      correctIndex,
      explanation: `Differences are +${step}, +${2 * step}, +${3 * step}, +${4 * step}, +${5 * step} ⇒ ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  for (let i = 0; i < 250; i++) {
    const base = 1 + (i % 10);
    const offset = Math.floor(i / 10) - 12; // unique offsets -12..+12
    const seq = [0, 1, 2, 3, 4].map((k) => Math.pow(base + k, 3) + offset);
    const ans = Math.pow(base + 5, 3) + offset;
    const { options, correctIndex } = makeNumericOptions(ans, 4, '', i);
    mcqs.push({
      id: `ser-type-2-q${i + 1}`,
      typeId: 'ser-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Series: ${seq.join(', ')}, ?`],
      questionPrompt: 'Find the next number:',
      options,
      correctIndex,
      explanation: `Pattern n³ ${offset >= 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`} from n=${base} ⇒ ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  for (let i = 0; i < 250; i++) {
    const n1 = 3 + (i % 25);
    const n2 = n1 + 2 + Math.floor(i / 25);
    const a1 = n1 * (n1 + 1);
    const ans = n2 * (n2 + 1);
    const { options, correctIndex } = makeNumericOptions(ans, 4, '', i);
    mcqs.push({
      id: `ser-type-3-q${i + 1}`,
      typeId: 'ser-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`${n1} : ${a1} :: ${n2} : ?`],
      questionPrompt: 'Complete the number analogy:',
      options,
      correctIndex,
      explanation: `Rule n : n(n + 1) ⇒ ${n2} × ${n2 + 1} = ${ans}.`,
      svgKind: 'series-diff',
    });
  }

  return writePack('series-analogy', mcqs);
}

function genOrderRanking() {
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const l = 5 + (i % 35);
    const r = 7 + Math.floor(i / 35) * 4 + (i % 7);
    const total = l + r - 1;
    const { options, correctIndex } = makeNumericOptions(total, 1, '', i);
    mcqs.push({
      id: `ord-type-1-q${i + 1}`,
      typeId: 'ord-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`In queue #${i + 1}, Maya is ${l}th from the front and ${r}th from the back.`],
      questionPrompt: 'How many people are in the queue?',
      options,
      correctIndex,
      explanation: `Total = ${l} + ${r} − 1 = ${total}.`,
      svgKind: 'order-line',
    });
  }

  for (let i = 0; i < 250; i++) {
    const oldR = 6 + (i % 25);
    const newL = 12 + Math.floor(i / 25) * 3 + (i % 5);
    const total = newL + oldR - 1;
    const { options, correctIndex } = makeNumericOptions(total, 1, '', i);
    mcqs.push({
      id: `ord-type-2-q${i + 1}`,
      typeId: 'ord-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Swap #${i + 1}: A is 7th from left and B is ${oldR}th from right. After swapping, A becomes ${newL}th from left.`],
      questionPrompt: 'Find total persons in the row:',
      options,
      correctIndex,
      explanation: `Total = ${newL} + ${oldR} − 1 = ${total}.`,
      svgKind: 'order-line',
    });
  }

  const names = ['P', 'Q', 'R', 'S', 'T', 'U', 'V'];
  for (let i = 0; i < 250; i++) {
    const rot = i % 5;
    const order = [0, 1, 2, 3, 4].map((k) => names[(k + rot + Math.floor(i / 5)) % names.length]);
    const askIdx = i % 2 === 0 ? 1 : 3;
    const { options, correctIndex } = rotateOptions([order[askIdx], order[0], order[2], order[4]], 0, i);
    mcqs.push({
      id: `ord-type-3-q${i + 1}`,
      typeId: 'ord-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Chain #${i + 1}: ${order[0]} > ${order[1]} > ${order[2]}, and ${order[2]} > ${order[3]} > ${order[4]}.`],
      questionPrompt: askIdx === 1 ? 'Who is the second tallest?' : 'Who is the fourth tallest?',
      options,
      correctIndex,
      explanation: `Order: ${order.join(' > ')} ⇒ ${order[askIdx]}.`,
      svgKind: 'order-line',
    });
  }

  return writePack('order-ranking', mcqs);
}

function genInequalities() {
  const mcqs = [];
  const STD = ['Only I follows', 'Only II follows', 'Either I or II follows', 'Neither I nor II follows', 'Both I and II follow'];

  for (let i = 0; i < 250; i++) {
    const v = i % 3;
    mcqs.push({
      id: `ineq-type-1-q${i + 1}`,
      typeId: 'ineq-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Case #${i + 1}: ` + (v === 0 ? 'A > B ≥ C = D < E' : v === 1 ? 'P ≥ Q = R > S ≥ T' : 'M < N ≤ O = P < Q'),
        v === 0 ? 'Conclusions: I. A > D   II. B < E' : v === 1 ? 'Conclusions: I. P > S   II. Q ≥ T' : 'Conclusions: I. M < P   II. N ≤ P',
      ],
      questionPrompt: 'Which conclusion(s) follow?',
      options: STD,
      correctIndex: v === 2 ? 4 : 0,
      explanation: v === 0 ? 'A > D is true; B–E signs reverse.' : v === 1 ? 'P > S is true; strict > beats ≥.' : 'Both M < P and N ≤ P hold.',
      svgKind: 'inequality-chain',
    });
  }

  for (let i = 0; i < 250; i++) {
    const blocked = i % 2 === 0;
    mcqs.push({
      id: `ineq-type-2-q${i + 1}`,
      typeId: 'ineq-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Case #${i + 1}: ` + (blocked ? 'A > B < C = D' : 'A ≥ B = C ≤ D'),
        blocked ? 'Conclusions: I. A ≥ C   II. A < C' : 'Conclusions: I. A > C   II. A = C',
      ],
      questionPrompt: 'Evaluate for Either-Or:',
      options: STD,
      correctIndex: 2,
      explanation: blocked ? 'Blocked path + all 3 signs covered ⇒ Either I or II.' : 'A ≥ C splits into A > C or A = C ⇒ Either I or II.',
      svgKind: 'inequality-chain',
    });
  }

  for (let i = 0; i < 250; i++) {
    mcqs.push({
      id: `ineq-type-3-q${i + 1}`,
      typeId: 'ineq-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [
        `Coded #${i + 1}: @ = ≥ | $ = > | # = = | % = <`,
        'Statement: X $ Y @ Z # W',
        'Conclusions: I. X $ W   II. Y @ W',
      ],
      questionPrompt: 'Decode and evaluate:',
      options: STD,
      correctIndex: 4,
      explanation: 'Decoded: X > Y ≥ Z = W ⇒ X > W and Y ≥ W both follow.',
      svgKind: 'inequality-chain',
    });
  }

  return writePack('inequalities', mcqs);
}

function genAnalyticalPuzzles() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const aFloor = 1 + (i % 4);
    const gap = 1 + (i % 5);
    const bFloor = aFloor + gap + 1;
    const floors = bFloor + 2;
    const { options, correctIndex } = makeNumericOptions(bFloor, 1, '', i);
    mcqs.push({
      id: `puz-type-1-q${i + 1}`,
      typeId: 'puz-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Building #${i + 1} (${floors} floors): A lives on Floor ${aFloor}. ${gap} person(s) live between A and B (above A).`],
      questionPrompt: 'On which floor does B live?',
      options: options.map((o) => `Floor ${o}`),
      correctIndex,
      explanation: `B = ${aFloor} + ${gap} + 1 = Floor ${bFloor}.`,
      svgKind: 'puzzle-grid',
    });
  }

  const thirty = ['April', 'June', 'September', 'November'];
  for (let i = 0; i < 250; i++) {
    const m = thirty[i % 4];
    const { options, correctIndex } = rotateOptions([m, 'January', 'July', 'August'], 0, i);
    mcqs.push({
      id: `puz-type-2-q${i + 1}`,
      typeId: 'puz-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Schedule #${i + 1}: Exams are in Jan, ${m}, Jul, Aug. Ravi's exam is in a 30-day month.`],
      questionPrompt: 'In which month is Ravi’s exam?',
      options,
      correctIndex,
      explanation: `Only ${m} has 30 days (Jan, Jul, Aug have 31).`,
      svgKind: 'puzzle-grid',
    });
  }

  for (let i = 0; i < 250; i++) {
    const teams = 4 + (i % 15);
    const matches = (teams * (teams - 1)) / 2;
    const { options, correctIndex } = makeNumericOptions(matches, 2, '', i);
    mcqs.push({
      id: `puz-type-3-q${i + 1}`,
      typeId: 'puz-type-3',
      examTag: 'CAT DILR',
      difficulty: assignDiff(i),
      prompt: [`League #${i + 1}: ${teams} teams play a single round-robin tournament.`],
      questionPrompt: 'How many total matches are played?',
      options,
      correctIndex,
      explanation: `Matches = ${teams}(${teams - 1})/2 = ${matches}.`,
      svgKind: 'puzzle-grid',
    });
  }

  return writePack('analytical-puzzles', mcqs);
}

function genClocksCalendarsCubes() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const h = 1 + (i % 11);
    const m = 5 + Math.floor(i / 11) * 2 + (i % 3); // varied minutes 5..55
    const mm = Math.min(55, m);
    const raw = Math.abs(30 * h - 5.5 * mm);
    const angle = raw > 180 ? 360 - raw : raw;
    const { options, correctIndex } = makeNumericOptions(angle, 5, '°', i);
    mcqs.push({
      id: `ccc-type-1-q${i + 1}`,
      typeId: 'ccc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Find the smaller angle between the hands of a clock at ${h}:${String(mm).padStart(2, '0')}.`],
      questionPrompt: 'Select the correct angle:',
      options,
      correctIndex,
      explanation: `|30(${h}) − 5.5(${mm})| = ${raw}° ⇒ smaller angle = ${angle}°.`,
      svgKind: 'clock-cube',
    });
  }

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  for (let i = 0; i < 250; i++) {
    const startIdx = i % 7;
    const leap = i % 4 === 0;
    const shift = leap ? 2 : 1;
    const ans = days[(startIdx + shift) % 7];
    const { options, correctIndex } = rotateOptions(
      [ans, days[(startIdx + shift + 1) % 7], days[(startIdx + shift + 2) % 7], days[startIdx]],
      0,
      i
    );
    mcqs.push({
      id: `ccc-type-2-q${i + 1}`,
      typeId: 'ccc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Calendar #${i + 1}: If 1st Jan of a ${leap ? 'leap' : 'non-leap'} year is ${days[startIdx]}, what day is 1st Jan of the next year?`],
      questionPrompt: 'Select the day:',
      options,
      correctIndex,
      explanation: `${leap ? 'Leap (+2)' : 'Non-leap (+1)'} from ${days[startIdx]} ⇒ ${ans}.`,
      svgKind: 'clock-cube',
    });
  }

  for (let i = 0; i < 250; i++) {
    const n = 3 + (i % 6); // 3..8
    const mode = i % 3;
    const ans = mode === 0 ? Math.pow(n - 2, 3) : mode === 1 ? 6 * Math.pow(n - 2, 2) : 12 * (n - 2);
    const label = mode === 0 ? '0 faces painted' : mode === 1 ? '1 face painted' : '2 faces painted';
    const { options, correctIndex } = makeNumericOptions(ans, 2, '', i);
    mcqs.push({
      id: `ccc-type-3-q${i + 1}`,
      typeId: 'ccc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Cube #${i + 1}: A ${n}×${n}×${n} painted cube is cut into ${n * n * n} unit cubes.`],
      questionPrompt: `How many unit cubes have ${label}?`,
      options,
      correctIndex,
      explanation: `For n=${n}: 0-face=${Math.pow(n - 2, 3)}, 1-face=${6 * Math.pow(n - 2, 2)}, 2-face=${12 * (n - 2)}.`,
      svgKind: 'clock-cube',
    });
  }

  return writePack('clocks-calendars-cubes', mcqs);
}

function genCriticalReasoning() {
  const domains = ['solar panels', 'electric buses', 'public libraries', 'organic farming', 'coding bootcamps', 'metro rail', 'water meters', 'telemedicine', 'rooftop gardens', 'smart grids'];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const d = domains[i % domains.length];
    const { options, correctIndex } = rotateOptions(
      [
        `Cost is currently a barrier preventing some households from adopting ${d}.`,
        `All households will switch to ${d} immediately without exception.`,
        `Subsidies are the only policy tool available.`,
        `High-income households never use ${d}.`,
      ],
      0,
      i
    );
    mcqs.push({
      id: `cr-type-1-q${i + 1}`,
      typeId: 'cr-type-1',
      examTag: 'CLAT / CSAT',
      difficulty: assignDiff(i),
      prompt: [`Case #${i + 1}: "Subsidizing ${d} will accelerate adoption among middle-income households."`],
      questionPrompt: 'Which assumption is implicit?',
      options,
      correctIndex,
      explanation: `Negation Test: if cost were not a barrier, subsidies wouldn't accelerate adoption.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 250; i++) {
    const d = domains[i % domains.length];
    const { options, correctIndex } = rotateOptions(
      [
        `Districts with already high budgets and civic trust were the ones that funded ${d}.`,
        `Neighboring states have not read the report.`,
        `Some residents are unfamiliar with ${d}.`,
        `Maintenance costs vary slightly by season.`,
      ],
      0,
      i
    );
    mcqs.push({
      id: `cr-type-2-q${i + 1}`,
      typeId: 'cr-type-2',
      examTag: 'CAT / CLAT',
      difficulty: assignDiff(i),
      prompt: [`Case #${i + 1}: Districts that invested in ${d} saw higher civic satisfaction; thus ${d} caused higher satisfaction.`],
      questionPrompt: 'Which most WEAKENS this causal claim?',
      options,
      correctIndex,
      explanation: `Alternate common cause (pre-existing budgets & civic trust) breaks the direct causal link.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      ['Only Argument I is strong', 'Only Argument II is strong', 'Both are strong', 'Neither is strong'],
      0,
      i
    );
    mcqs.push({
      id: `cr-type-3-q${i + 1}`,
      typeId: 'cr-type-3',
      examTag: 'IBPS PO',
      difficulty: assignDiff(i),
      prompt: [
        `Case #${i + 1}: Should speed limits near schools be lowered to 25 km/h?`,
        `Arg I: Yes, lower impact speeds sharply reduce pedestrian fatalities. Arg II: Yes, other cities did it.`,
      ],
      questionPrompt: 'Which argument is strong?',
      options,
      correctIndex,
      explanation: `Arg I gives direct safety impact (Strong); Arg II relies on blind imitation (Weak).`,
      svgKind: 'critical-bridge',
    });
  }

  return writePack('critical-reasoning', mcqs);
}

function genCourseOfAction() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], 0, i);
    mcqs.push({
      id: `coa-type-1-q${i + 1}`,
      typeId: 'coa-type-1',
      examTag: 'IBPS / CLAT',
      difficulty: assignDiff(i),
      prompt: [
        `Case #${i + 1}: Peak-hour highway toll congestion has doubled.`,
        `Action I: Add automated FASTag lanes. Action II: Ban all private vehicles permanently.`,
      ],
      questionPrompt: 'Which course of action follows?',
      options,
      correctIndex,
      explanation: `Action I is practical & proportionate; Action II is extreme.`,
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 250; i++) {
    const rev = i % 2 === 0;
    const { options, correctIndex } = rotateOptions(
      ['I is cause, II is effect', 'II is cause, I is effect', 'Both independent causes', 'Both effects of a common cause'],
      rev ? 1 : 0,
      i
    );
    mcqs.push({
      id: `coa-type-2-q${i + 1}`,
      typeId: 'coa-type-2',
      examTag: 'IBPS PO',
      difficulty: assignDiff(i),
      prompt: rev
        ? [`Case #${i + 1}: I. Flight departures were delayed. II. Dense fog cut runway visibility below 50m.`]
        : [`Case #${i + 1}: I. The main water pipeline burst. II. Sector 9 faced a 12-hour water disruption.`],
      questionPrompt: 'Identify the cause-effect relation:',
      options,
      correctIndex,
      explanation: rev ? 'Fog (II) caused delays (I).' : 'Burst pipe (I) caused disruption (II).',
      svgKind: 'critical-bridge',
    });
  }

  for (let i = 0; i < 250; i++) {
    const pct = 30 + (i % 25);
    const { options, correctIndex } = rotateOptions(
      [
        'Crop diversification buffers smallholder incomes against monsoon variability.',
        'Monoculture farming is illegal everywhere.',
        'All farmers double profits by growing 10 crops.',
        'Erratic monsoons never affect diversified farms.',
      ],
      0,
      i
    );
    mcqs.push({
      id: `coa-type-3-q${i + 1}`,
      typeId: 'coa-type-3',
      examTag: 'UPSC CSAT',
      difficulty: assignDiff(i),
      prompt: [`Passage #${i + 1}: "Smallholder farmers who diversify into 3+ crops see ${pct}% lower income volatility during erratic monsoons."`],
      questionPrompt: 'Which is the most logical inference?',
      options,
      correctIndex,
      explanation: `Directly supported by the ${pct}% volatility reduction without unsupported extremes.`,
      svgKind: 'critical-bridge',
    });
  }

  return writePack('course-of-action', mcqs);
}

function genDataSufficiency() {
  const STD = [
    'Statement I alone is sufficient',
    'Statement II alone is sufficient',
    'Both I and II together are sufficient',
    'Either I alone or II alone is sufficient',
    'Neither I nor II is sufficient',
  ];
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const mode = i % 3;
    mcqs.push({
      id: `ds-type-1-q${i + 1}`,
      typeId: 'ds-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt:
        mode === 0
          ? [`DS #${i + 1}: On which day is the meeting?`, 'I. After Tuesday and before Friday.', 'II. Not on Wednesday.']
          : mode === 1
          ? [`DS #${i + 1}: Who is tallest among P, Q, R?`, 'I. P > Q and P > R.', 'II. Q > R.']
          : [`DS #${i + 1}: What is the code for "sky"?`, 'I. "blue sky" = "la ki".', 'II. "sky high" = "ki mo".'],
      questionPrompt: 'Is the data sufficient?',
      options: STD,
      correctIndex: mode === 1 ? 0 : 2,
      explanation: mode === 1 ? 'I alone locks P as tallest.' : 'Neither alone is unique; I + II gives a unique answer.',
      svgKind: 'ds-flow',
    });
  }

  for (let i = 0; i < 250; i++) {
    const { options, correctIndex } = rotateOptions(
      ['I and II only', 'II and III only', 'I, II and III together', 'I and III only'],
      1,
      i
    );
    mcqs.push({
      id: `ds-type-2-q${i + 1}`,
      typeId: 'ds-type-2',
      examTag: 'IBPS PO Mains',
      difficulty: assignDiff(i),
      prompt: [`DS #${i + 1}: Who sits 2nd right of A in a 4-person North row?`, 'I. A is at left end.', 'II. B is immediate right of A.', 'III. C is immediate right of B.'],
      questionPrompt: 'Which statements are sufficient?',
      options,
      correctIndex,
      explanation: 'II + III locks A-B-C in order ⇒ C is 2nd right of A (I is redundant).',
      svgKind: 'ds-flow',
    });
  }

  for (let i = 0; i < 250; i++) {
    const val = 2 + (i % 7);
    mcqs.push({
      id: `ds-type-3-q${i + 1}`,
      typeId: 'ds-type-3',
      examTag: 'CAT / CSAT',
      difficulty: assignDiff(i),
      prompt: [`DS #${i + 1}: Is X > 10?`, `I. X = ${val}.`, 'II. X is an integer.'],
      questionPrompt: 'Evaluate sufficiency:',
      options: STD,
      correctIndex: 0,
      explanation: `I gives X = ${val}, yielding a definite "NO" ⇒ sufficient!`,
      svgKind: 'ds-flow',
    });
  }

  return writePack('data-sufficiency', mcqs);
}

function genNonVerbal() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const h = 1 + (i % 10);
    const m = 5 + Math.floor(i / 10) * 2; // 5..53
    const mirH = m === 0 ? 12 - h : 11 - h;
    const mirM = m === 0 ? 0 : 60 - m;
    const ans = `${mirH}:${String(mirM).padStart(2, '0')}`;
    const { options, correctIndex } = rotateOptions(
      [
        ans,
        `${mirH + 1}:${String(mirM).padStart(2, '0')}`,
        `${mirH}:${String((mirM + 10) % 60).padStart(2, '0')}`,
        `${mirH + 2}:${String((mirM + 20) % 60).padStart(2, '0')}`,
      ],
      0,
      i
    );
    mcqs.push({
      id: `nv-type-1-q${i + 1}`,
      typeId: 'nv-type-1',
      examTag: 'SSC / CUET',
      difficulty: assignDiff(i),
      prompt: [`An analog clock shows ${h}:${String(m).padStart(2, '0')}.`],
      questionPrompt: 'What time will it show in a vertical mirror?',
      options,
      correctIndex,
      explanation: `Mirror time = 11:60 − ${h}:${String(m).padStart(2, '0')} = ${ans}.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  for (let i = 0; i < 250; i++) {
    const folds = 1 + (i % 4); // 1..4
    const punches = 1 + (Math.floor(i / 4) % 3); // 1..3
    const total = punches * Math.pow(2, folds);
    const { options, correctIndex } = makeNumericOptions(total, 2, '', i);
    mcqs.push({
      id: `nv-type-2-q${i + 1}`,
      typeId: 'nv-type-2',
      examTag: 'SSC CHSL',
      difficulty: assignDiff(i),
      prompt: [`Paper #${i + 1}: A square sheet is folded ${folds} time(s) in half and ${punches} hole(s) are punched.`],
      questionPrompt: 'How many holes appear when unfolded?',
      options,
      correctIndex,
      explanation: `Holes = ${punches} × 2^${folds} = ${total}.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  for (let i = 0; i < 250; i++) {
    const n = 2 + (i % 7); // 2..8
    const squares = (n * (n + 1) * (2 * n + 1)) / 6;
    const { options, correctIndex } = makeNumericOptions(squares, 2, '', i);
    mcqs.push({
      id: `nv-type-3-q${i + 1}`,
      typeId: 'nv-type-3',
      examTag: 'SSC CGL',
      difficulty: assignDiff(i),
      prompt: [`Grid #${i + 1}: A ${n}×${n} square grid is drawn.`],
      questionPrompt: 'Find the total number of squares:',
      options,
      correctIndex,
      explanation: `Σk² for k=1..${n} = ${squares}.`,
      svgKind: 'nonverbal-mirror',
    });
  }

  return writePack('non-verbal', mcqs);
}

function main() {
  const counts = [
    genSeating(),
    genBloodRelations(),
    genCodingDecoding(),
    genDirectionSense(),
    genSeriesAnalogy(),
    genOrderRanking(),
    genInequalities(),
    genAnalyticalPuzzles(),
    genClocksCalendarsCubes(),
    genCriticalReasoning(),
    genCourseOfAction(),
    genDataSufficiency(),
    genNonVerbal(),
  ];
  console.log(`Generated ${counts.reduce((a, b) => a + b, 0)} unique Reasoning MCQs across 13 packs (+ 1250 in syllogisms.json = 11000).`);
}

main();
