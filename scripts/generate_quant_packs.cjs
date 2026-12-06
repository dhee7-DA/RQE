#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'quant');
const EXAMS = ['CAT', 'IBPS PO', 'SBI PO', 'SSC CGL', 'CUET', 'UPSC CSAT', 'CLAT QT'];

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

function numOpts(ans, step = 2, suffix = '', shift = 0) {
  const n = Number(ans);
  const raw = [n - step, n, n + step, n + 2 * step].map((v) => `${Number(v.toFixed(2))}${suffix}`);
  return rotateOptions(raw, 1, shift);
}

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const target = path.join(OUT_DIR, `${chapterId}.json`);
  const tmp = path.join(OUT_DIR, `${chapterId}.json.tmp`);
  fs.writeFileSync(tmp, JSON.stringify({ chapterId, mcqs }), 'utf8');
  fs.renameSync(tmp, target);
  return mcqs.length;
}

function genPercentages() {
  const mcqs = [];
  const pctPairs = [
    [25, 20], [20, 16.67], [50, 33.33], [100, 50], [10, 9.09], [60, 37.5], [150, 60], [300, 75],
  ];
  for (let i = 0; i < 250; i++) {
    const [more, less] = pctPairs[i % pctPairs.length];
    const base = 100 + Math.floor(i / 8) * 10 + (i % 5) * 2;
    const val = Number((base * (1 + more / 100)).toFixed(2));
    const { options, correctIndex } = numOpts(less, 2, '%', i);
    mcqs.push({
      id: `pct-type-1-q${i + 1}`,
      typeId: 'pct-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`A's score (${val}) is ${more}% more than B's score (${base}).`],
      questionPrompt: `By what percentage is B's score less than A's?`,
      options,
      correctIndex,
      explanation: `Reverse % = [${more} / (100 + ${more})] × 100 = ${less}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const x = 5 + (i % 45); // 5..49
    const loss = Number(((x * x) / 100).toFixed(2));
    const { options, correctIndex } = numOpts(loss, 1, '% decrease', i);
    mcqs.push({
      id: `pct-type-2-q${i + 1}`,
      typeId: 'pct-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Item #${i + 1}: A price is increased by ${x}% and then decreased by ${x}%.`],
      questionPrompt: 'What is the net percentage change?',
      options,
      correctIndex,
      explanation: `Equal +${x}% and −${x}% yields a net decrease of (${x}²/100)% = ${loss}% decrease.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const a = 50 + (i % 35);
    const b = 45 + (Math.floor(i / 35) * 4) + (i % 5);
    const failBoth = 5 + (i % 15);
    const passAtLeast = 100 - failBoth;
    const both = a + b - passAtLeast;
    const { options, correctIndex } = numOpts(both, 4, '%', i);
    mcqs.push({
      id: `pct-type-3-q${i + 1}`,
      typeId: 'pct-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Cohort #${i + 1}: ${a}% passed in Quant, ${b}% passed in English, and ${failBoth}% failed in both.`],
      questionPrompt: 'What % passed in both subjects?',
      options,
      correctIndex,
      explanation: `At least 1 pass = 100 − ${failBoth} = ${passAtLeast}%. Both = ${a} + ${b} − ${passAtLeast} = ${both}%.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('percentages', mcqs);
}

function genProfitLoss() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const spCount = 10 + (i % 25);
    const pPct = 10 + Math.floor(i / 25) * 5; // 10, 15, ..., 55
    const cpCount = Math.round(spCount * (1 + pPct / 100));
    const actualPct = Number((((cpCount - spCount) / spCount) * 100).toFixed(2));
    const { options, correctIndex } = numOpts(actualPct, 4, '%', i);
    mcqs.push({
      id: `pl-type-1-q${i + 1}`,
      typeId: 'pl-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Lot #${i + 1}: Cost price of ${cpCount} articles equals selling price of ${spCount} articles.`],
      questionPrompt: 'Find the profit percentage:',
      options,
      correctIndex,
      explanation: `Profit% = [(${cpCount} − ${spCount}) / ${spCount}] × 100 = ${actualPct}%.`,
      svgKind: 'quant-bar',
    });
  }

  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  for (let i = 0; i < 250; i++) {
    const d = 5 + (i % 25); // 5..29
    const p = 10 + Math.floor(i / 25) * 5; // 10..55
    const cp = 100 - d;
    const mp = 100 + p;
    const div = gcd(cp, mp);
    const ans = `${cp / div} : ${mp / div}`;
    const { options, correctIndex } = rotateOptions(
      [ans, `${mp / div} : ${cp / div}`, `${d} : ${p}`, `${cp / div + 1} : ${mp / div + 2}`],
      0,
      i
    );
    mcqs.push({
      id: `pl-type-2-q${i + 1}`,
      typeId: 'pl-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Lot #${i + 1}: A trader allows ${d}% discount on MP and earns ${p}% profit.`],
      questionPrompt: 'Find the ratio CP : MP:',
      options,
      correctIndex,
      explanation: `CP / MP = (100 − ${d}) / (100 + ${p}) = ${cp} / ${mp} = ${ans}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const actual = 500 + (i % 50) * 8; // 500..892
    const pPct = Number((((1000 - actual) / actual) * 100).toFixed(2));
    const { options, correctIndex } = numOpts(pPct, 5, '%', i);
    mcqs.push({
      id: `pl-type-3-q${i + 1}`,
      typeId: 'pl-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Seller #${i + 1} claims to sell at CP but uses a ${actual}g weight instead of 1000g.`],
      questionPrompt: 'Find actual profit percentage:',
      options,
      correctIndex,
      explanation: `Profit% = [(1000 − ${actual}) / ${actual}] × 100 = ${pPct}%.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('profit-loss', mcqs);
}

function genRatioMixtures() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const x = 2 + (i % 63);
    const mult = [4, 9, 16, 25][Math.floor(i / 63) % 4];
    const n1 = x;
    const n2 = mult * x;
    const ans = x * Math.sqrt(mult);
    const { options, correctIndex } = numOpts(ans, 2, '', i);
    mcqs.push({
      id: `rat-type-1-q${i + 1}`,
      typeId: 'rat-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Find the mean proportional between ${n1} and ${n2}.`],
      questionPrompt: 'Select the mean proportional:',
      options,
      correctIndex,
      explanation: `Mean proportional = √(${n1} × ${n2}) = ${ans}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const capA = (2 + (i % 10)) * 1000;
    const capB = (3 + (Math.floor(i / 10) % 10)) * 1000;
    const totalProfit = (capA + capB) * (2 + (i % 5));
    const shareA = Math.round((totalProfit * capA) / (capA + capB));
    const { options, correctIndex } = numOpts(shareA, 1000, '', i);
    mcqs.push({
      id: `rat-type-2-q${i + 1}`,
      typeId: 'rat-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Partner #${i + 1}: A invests ₹${capA} and B invests ₹${capB} for 12 months. Total profit is ₹${totalProfit}.`],
      questionPrompt: `What is A's share of profit?`,
      options: options.map((o) => `₹${o}`),
      correctIndex,
      explanation: `A's share = ${totalProfit} × (${capA}/${capA + capB}) = ₹${shareA}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const vol = 20 + (i % 25) * 5;
    const pct = 10 + Math.floor(i / 25) * 2;
    const rep = Number(((vol * pct) / 100).toFixed(2));
    const left = Number((vol * Math.pow(1 - pct / 100, 2)).toFixed(2));
    const { options, correctIndex } = numOpts(left, 2, ' L', i);
    mcqs.push({
      id: `rat-type-3-q${i + 1}`,
      typeId: 'rat-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Cask #${i + 1}: From ${vol} L pure milk, ${rep} L is drawn and replaced with water twice.`],
      questionPrompt: 'How much milk remains?',
      options,
      correctIndex,
      explanation: `Milk = ${vol} × (1 − ${rep}/${vol})² = ${left} L.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('ratio-mixtures', mcqs);
}

function genTimeWork() {
  const coprimePairs = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [4, 5], [1, 6]];
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const [p, q] = coprimePairs[i % 10];
    const k = 1 + Math.floor(i / 10);
    const a = k * p * (p + q);
    const b = k * q * (p + q);
    const ans = k * p * q;
    const { options, correctIndex } = numOpts(ans, 2, ' days', i);
    mcqs.push({
      id: `tw-type-1-q${i + 1}`,
      typeId: 'tw-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`A completes a job in ${a} days and B completes it in ${b} days.`],
      questionPrompt: 'In how many days will they finish together?',
      options,
      correctIndex,
      explanation: `Combined time = (${a} × ${b}) / (${a} + ${b}) = ${ans} days.`,
      svgKind: 'quant-work',
    });
  }

  for (let i = 0; i < 250; i++) {
    const m2 = 4 + (i % 10);
    const k = 2 + (i % 5);
    const m1 = m2 * k;
    const d1 = 5 + Math.floor(i / 10);
    const d2 = d1 * k;
    const { options, correctIndex } = numOpts(d2, 3, ' days', i);
    mcqs.push({
      id: `tw-type-2-q${i + 1}`,
      typeId: 'tw-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Project #${i + 1}: ${m1} workers finish a wall in ${d1} days. How many days will ${m2} workers take?`],
      questionPrompt: 'Select the required days:',
      options,
      correctIndex,
      explanation: `M₁D₁ = M₂D₂ ⇒ ${m1} × ${d1} = ${m2} × D₂ ⇒ D₂ = ${d2} days.`,
      svgKind: 'quant-work',
    });
  }

  for (let i = 0; i < 250; i++) {
    const fill = 4 + (i % 50);
    const empty = fill * 2;
    const { options, correctIndex } = numOpts(empty, 4, ' hrs', i);
    mcqs.push({
      id: `tw-type-3-q${i + 1}`,
      typeId: 'tw-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Tank #${i + 1}: Pipe A fills in ${fill} hrs while Pipe B empties in ${empty} hrs.`],
      questionPrompt: 'If both open together, time to fill?',
      options,
      correctIndex,
      explanation: `Net rate = 1/${fill} − 1/${empty} = 1/${empty}/hr ⇒ ${empty} hrs.`,
      svgKind: 'quant-work',
    });
  }

  return writePack('time-work', mcqs);
}

function genTSD() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const u = 20 + (i % 25) * 2;
    const v = u + 20;
    const avg = Number(((2 * u * v) / (u + v)).toFixed(2));
    const { options, correctIndex } = numOpts(avg, 2, ' km/h', i);
    mcqs.push({
      id: `tsd-type-1-q${i + 1}`,
      typeId: 'tsd-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Trip #${i + 1}: A car goes from X to Y at ${u} km/h and returns at ${v} km/h.`],
      questionPrompt: 'Find average speed:',
      options,
      correctIndex,
      explanation: `2uv/(u+v) = (2 × ${u} × ${v}) / (${u + v}) = ${avg} km/h.`,
      svgKind: 'quant-tsd',
    });
  }

  for (let i = 0; i < 250; i++) {
    const speedKmh = 18 * (2 + (i % 6)); // 36..126
    const speedMs = (speedKmh * 5) / 18;
    const time = 5 + Math.floor(i / 6);
    const len = speedMs * time;
    const { options, correctIndex } = numOpts(time, 2, ' s', i);
    mcqs.push({
      id: `tsd-type-2-q${i + 1}`,
      typeId: 'tsd-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Train #${i + 1}: A ${len}m long train runs at ${speedKmh} km/h.`],
      questionPrompt: 'Time to cross a stationary pole?',
      options,
      correctIndex,
      explanation: `${speedKmh} km/h = ${speedMs} m/s ⇒ ${len}/${speedMs} = ${time} s.`,
      svgKind: 'quant-tsd',
    });
  }

  for (let i = 0; i < 250; i++) {
    const u = 8 + (i % 20);
    const s = 2 + Math.floor(i / 20);
    const d = u + 2 * s;
    const { options, correctIndex } = numOpts(s, 1, ' km/h', i);
    mcqs.push({
      id: `tsd-type-3-q${i + 1}`,
      typeId: 'tsd-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Boat #${i + 1}: Downstream speed is ${d} km/h and upstream speed is ${u} km/h.`],
      questionPrompt: 'Find stream speed:',
      options,
      correctIndex,
      explanation: `s = (${d} − ${u}) / 2 = ${s} km/h.`,
      svgKind: 'quant-tsd',
    });
  }

  return writePack('tsd-boats-trains', mcqs);
}

function genSICI() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const t = [2, 4, 5, 8, 10, 20, 25][i % 7];
    const n = 2 + (Math.floor(i / 7) % 5);
    const r = Number(((100 * (n - 1)) / t).toFixed(2));
    const { options, correctIndex } = numOpts(r, 2, '%', i);
    mcqs.push({
      id: `sici-type-1-q${i + 1}`,
      typeId: 'sici-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`SI #${i + 1}: A sum becomes ${n} times itself in ${t} years at Simple Interest.`],
      questionPrompt: 'Find annual rate %:',
      options,
      correctIndex,
      explanation: `R = 100(${n - 1}) / ${t} = ${r}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const r = 2 + (i % 25);
    const eff = Number((2 * r + (r * r) / 100).toFixed(2));
    const { options, correctIndex } = numOpts(eff, 1, '%', i);
    mcqs.push({
      id: `sici-type-2-q${i + 1}`,
      typeId: 'sici-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`CI #${i + 1}: Effective 2-year Compound Interest rate at ${r}% p.a. compounded annually?`],
      questionPrompt: 'Select effective rate %:',
      options,
      correctIndex,
      explanation: `2(${r}) + ${r}²/100 = ${eff}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const p = (1 + (i % 25)) * 1000;
    const r = 5 + Math.floor(i / 25) * 2;
    const diff = Number(((p * r * r) / 10000).toFixed(2));
    const { options, correctIndex } = numOpts(diff, 15, '', i);
    mcqs.push({
      id: `sici-type-3-q${i + 1}`,
      typeId: 'sici-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Diff #${i + 1}: Find CI − SI on ₹${p} at ${r}% p.a. for 2 years.`],
      questionPrompt: 'Select the difference:',
      options: options.map((o) => `₹${o}`),
      correctIndex,
      explanation: `Diff₂ = ${p} × (${r}/100)² = ₹${diff}.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('si-ci', mcqs);
}

function genAveragesAges() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const n = 5 + (i % 20);
    const oldAvg = 15 + (i % 10);
    const inc = 1 + Math.floor(i / 20) % 4;
    const newcomer = oldAvg + inc * (n + 1);
    const { options, correctIndex } = numOpts(newcomer, 2, '', i);
    mcqs.push({
      id: `avg-type-1-q${i + 1}`,
      typeId: 'avg-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Class #${i + 1}: Average age of ${n} students is ${oldAvg}. When 1 teacher joins, average rises by ${inc}.`],
      questionPrompt: 'Find the teacher’s age:',
      options,
      correctIndex,
      explanation: `${oldAvg} + (${inc} × ${n + 1}) = ${newcomer}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const mid = 10 + i * 2;
    const largest = mid + 4;
    const { options, correctIndex } = numOpts(largest, 2, '', i);
    mcqs.push({
      id: `avg-type-2-q${i + 1}`,
      typeId: 'avg-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Average of 5 consecutive even numbers is ${mid}.`],
      questionPrompt: 'Find the largest number:',
      options,
      correctIndex,
      explanation: `Middle = ${mid} ⇒ largest = ${mid} + 4 = ${largest}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 250; i++) {
    const k = 2 + (i % 15);
    const aPres = 3 * k;
    const { options, correctIndex } = numOpts(aPres, 3, ' yrs', i);
    mcqs.push({
      id: `avg-type-3-q${i + 1}`,
      typeId: 'avg-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Ages #${i + 1}: Present age ratio A:B = 3:4. After ${k} years, ratio becomes 4:5.`],
      questionPrompt: `What is A's present age?`,
      options,
      correctIndex,
      explanation: `1 part = ${k} yrs ⇒ A = 3 × ${k} = ${aPres} yrs.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('averages-ages', mcqs);
}

function genNumberSystem() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const d1 = 1 + (i % 8);
    const d2 = (i * 3) % 9;
    const d3 = 1 + (Math.floor(i / 8) % 8);
    const sumFixed = d1 + d2 + d3;
    const x = (9 - (sumFixed % 9)) % 9;
    const { options, correctIndex } = numOpts(x, 1, '', i);
    mcqs.push({
      id: `ns-type-1-q${i + 1}`,
      typeId: 'ns-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`If the 4-digit number ${d1}${d2}x${d3} (#${i + 1}) is divisible by 9:`],
      questionPrompt: 'Find the digit x (0–8):',
      options,
      correctIndex,
      explanation: `Digit sum = ${sumFixed} + x divisible by 9 ⇒ x = ${x}.`,
      svgKind: 'quant-number',
    });
  }

  for (let i = 0; i < 250; i++) {
    const base = [2, 3, 7, 8][i % 4];
    const pow = 15 + i;
    const rem = pow % 4 === 0 ? 4 : pow % 4;
    const unit = Math.pow(base, rem) % 10;
    const { options, correctIndex } = numOpts(unit, 1, '', i);
    mcqs.push({
      id: `ns-type-2-q${i + 1}`,
      typeId: 'ns-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Find the unit digit of ${base}^${pow}.`],
      questionPrompt: 'Select the unit digit:',
      options,
      correctIndex,
      explanation: `${pow} mod 4 = ${pow % 4} (use ${rem}) ⇒ unit digit of ${base}^${rem} is ${unit}.`,
      svgKind: 'quant-number',
    });
  }

  for (let i = 0; i < 250; i++) {
    const hcf = 3 + (i % 50);
    const mA = 2 + Math.floor(i / 50);
    const mB = mA + 1;
    const n1 = hcf * mA;
    const n2 = hcf * mB;
    const lcm = hcf * mA * mB;
    const { options, correctIndex } = numOpts(n2, 4, '', i);
    mcqs.push({
      id: `ns-type-3-q${i + 1}`,
      typeId: 'ns-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`HCF of two numbers is ${hcf} and LCM is ${lcm}. One number is ${n1}.`],
      questionPrompt: 'Find the other number:',
      options,
      correctIndex,
      explanation: `(${hcf} × ${lcm}) / ${n1} = ${n2}.`,
      svgKind: 'quant-number',
    });
  }

  return writePack('number-system', mcqs);
}

function genAlgebra() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const k = 3 + i;
    const ans = k * k - 2;
    const { options, correctIndex } = numOpts(ans, 2, '', i);
    mcqs.push({
      id: `alg-type-1-q${i + 1}`,
      typeId: 'alg-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`If x + 1/x = ${k}:`],
      questionPrompt: 'Find x² + 1/x²:',
      options,
      correctIndex,
      explanation: `${k}² − 2 = ${ans}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 250; i++) {
    const r1 = 1 + (i % 15);
    const r2 = r1 + 1 + Math.floor(i / 15);
    const b = r1 + r2;
    const c = r1 * r2;
    const { options, correctIndex } = rotateOptions(
      [`${r1} and ${r2}`, `${r1 - 1} and ${r2 + 2}`, `-${r1} and -${r2}`, `${r1 + 1} and ${r2 + 1}`],
      0,
      i
    );
    mcqs.push({
      id: `alg-type-2-q${i + 1}`,
      typeId: 'alg-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Solve: x² − ${b}x + ${c} = 0.`],
      questionPrompt: 'What are the roots?',
      options,
      correctIndex,
      explanation: `Sum = ${b}, Product = ${c} ⇒ roots ${r1}, ${r2}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 250; i++) {
    const m = 2 + (i % 30);
    const k = m * m;
    const minVal = 2 * m;
    const { options, correctIndex } = numOpts(minVal, 2, '', i);
    mcqs.push({
      id: `alg-type-3-q${i + 1}`,
      typeId: 'alg-type-3',
      examTag: 'CAT',
      difficulty: assignDiff(i),
      prompt: [`For real x > 0 (Case #${i + 1}):`],
      questionPrompt: `Find minimum value of (x + ${k}/x):`,
      options,
      correctIndex,
      explanation: `2√${k} = ${minVal}.`,
      svgKind: 'quant-algebra',
    });
  }

  return writePack('algebra', mcqs);
}

function genGeometry() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const a = 2 + (i % 12);
    const b = a + 1 + Math.floor(i / 12);
    const ratio = `${a * a} : ${b * b}`;
    const { options, correctIndex } = rotateOptions(
      [ratio, `${a} : ${b}`, `${a * 2} : ${b * 2}`, `${a * a * a} : ${b * b * b}`],
      0,
      i
    );
    mcqs.push({
      id: `geo-type-1-q${i + 1}`,
      typeId: 'geo-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Two similar triangles have corresponding sides in the ratio ${a} : ${b}.`],
      questionPrompt: 'What is the ratio of their areas?',
      options,
      correctIndex,
      explanation: `Area ratio = (${a}/${b})² = ${ratio}.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 250; i++) {
    const angA = 20 + (i % 140);
    const angC = 180 - angA;
    const { options, correctIndex } = numOpts(angC, 5, '°', i);
    mcqs.push({
      id: `geo-type-2-q${i + 1}`,
      typeId: 'geo-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Cyclic Quad #${i + 1}: In cyclic quadrilateral ABCD, ∠A = ${angA}°.`],
      questionPrompt: 'Find ∠C:',
      options,
      correctIndex,
      explanation: `180° − ${angA}° = ${angC}°.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 250; i++) {
    const n = 4 + (i % 25);
    const diag = (n * (n - 3)) / 2;
    const { options, correctIndex } = numOpts(diag, 3, '', i);
    mcqs.push({
      id: `geo-type-3-q${i + 1}`,
      typeId: 'geo-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Polygon #${i + 1}: Consider a regular polygon with ${n} sides.`],
      questionPrompt: 'How many diagonals does it have?',
      options,
      correctIndex,
      explanation: `${n}(${n - 3})/2 = ${diag}.`,
      svgKind: 'quant-geo',
    });
  }

  return writePack('geometry', mcqs);
}

function genMensuration() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const d1 = 6 + (i % 20) * 2;
    const d2 = 8 + Math.floor(i / 20) * 2;
    const area = (d1 * d2) / 2;
    const { options, correctIndex } = numOpts(area, 6, ' cm²', i);
    mcqs.push({
      id: `men-type-1-q${i + 1}`,
      typeId: 'men-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`The diagonals of a rhombus measure ${d1} cm and ${d2} cm.`],
      questionPrompt: 'Find its area:',
      options,
      correctIndex,
      explanation: `½ × ${d1} × ${d2} = ${area} cm².`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 250; i++) {
    const r = 7 * (1 + (i % 3));
    const h = 3 + Math.floor(i / 3);
    const vol = Math.round((22 / 7) * r * r * h);
    const { options, correctIndex } = numOpts(vol, 154, ' cm³', i);
    mcqs.push({
      id: `men-type-2-q${i + 1}`,
      typeId: 'men-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`A right circular cylinder has radius ${r} cm and height ${h} cm (π = 22/7).`],
      questionPrompt: 'Find its volume:',
      options,
      correctIndex,
      explanation: `(22/7) × ${r}² × ${h} = ${vol} cm³.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 250; i++) {
    const r = 1 + (i % 5);
    const k = 2 + (Math.floor(i / 5) % 6); // 2..7
    const R = r * k;
    const count = Math.pow(k, 3);
    const { options, correctIndex } = numOpts(count, 4, '', i);
    mcqs.push({
      id: `men-type-3-q${i + 1}`,
      typeId: 'men-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Melt #${i + 1}: A sphere of radius ${R} cm is melted into spheres of radius ${r} cm.`],
      questionPrompt: 'How many small spheres are formed?',
      options,
      correctIndex,
      explanation: `(${R}/${r})³ = ${k}³ = ${count}.`,
      svgKind: 'quant-geo',
    });
  }

  return writePack('mensuration', mcqs);
}

function genPCProbability() {
  const words = ['APPLE', 'INDIA', 'LEVEL', 'PAPER', 'DIGIT', 'SMART', 'BRAIN', 'LOGIC', 'MATHS', 'TRAIN', 'STATE', 'CLASS', 'GREEN', 'SWEET', 'SPEED', 'STEEL', 'TRUST', 'RIVER', 'STONE', 'CLOUD'];
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const countPerms = (w) => {
    const freq = {};
    for (const c of w) freq[c] = (freq[c] || 0) + 1;
    let denom = 1;
    for (const k of Object.keys(freq)) denom *= fact(freq[k]);
    return fact(w.length) / denom;
  };
  const mcqs = [];

  for (let i = 0; i < 250; i++) {
    const w = words[i % words.length];
    const ans = countPerms(w);
    const { options, correctIndex } = numOpts(ans, 10, '', i);
    mcqs.push({
      id: `pc-type-1-q${i + 1}`,
      typeId: 'pc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Perm #${i + 1}: Distinct arrangements of the letters of "${w}".`],
      questionPrompt: 'How many distinct words can be formed?',
      options,
      correctIndex,
      explanation: `${w.length}! divided by repeated letter factorials = ${ans}.`,
      svgKind: 'quant-pc',
    });
  }

  for (let i = 0; i < 250; i++) {
    const n = 4 + (i % 25);
    const handshakes = (n * (n - 1)) / 2;
    const { options, correctIndex } = numOpts(handshakes, 3, '', i);
    mcqs.push({
      id: `pc-type-2-q${i + 1}`,
      typeId: 'pc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Meet #${i + 1}: At a meeting of ${n} people, everyone shakes hands with everyone else once.`],
      questionPrompt: 'Total handshakes?',
      options,
      correctIndex,
      explanation: `${n}C2 = ${n}(${n - 1})/2 = ${handshakes}.`,
      svgKind: 'quant-pc',
    });
  }

  const sums = [[7, '1/6'], [9, '1/9'], [10, '1/12'], [11, '1/18'], [12, '1/36'], [8, '5/36'], [6, '5/36']];
  for (let i = 0; i < 250; i++) {
    const [target, prob] = sums[i % sums.length];
    const { options, correctIndex } = rotateOptions([prob, '1/4', '1/8', '7/36'], 0, i);
    mcqs.push({
      id: `pc-type-3-q${i + 1}`,
      typeId: 'pc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Dice Roll #${i + 1}: Two fair six-sided dice are rolled.`],
      questionPrompt: `Probability of getting sum = ${target}?`,
      options,
      correctIndex,
      explanation: `Favorable pairs out of 36 ⇒ ${prob}.`,
      svgKind: 'quant-pc',
    });
  }

  return writePack('pc-probability', mcqs);
}

function genProgressionsLogs() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const a = 2 + (i % 10);
    const d = 2 + (Math.floor(i / 10) % 5);
    const n = 6 + (Math.floor(i / 50) % 5);
    const tn = a + (n - 1) * d;
    const { options, correctIndex } = numOpts(tn, 3, '', i);
    mcqs.push({
      id: `pls-type-1-q${i + 1}`,
      typeId: 'pls-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Find the ${n}th term of AP: ${a}, ${a + d}, ${a + 2 * d}, ...`],
      questionPrompt: 'Select the term:',
      options,
      correctIndex,
      explanation: `${a} + (${n - 1})×${d} = ${tn}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 250; i++) {
    const a = 4 + i * 2;
    const sInf = 2 * a;
    const { options, correctIndex } = numOpts(sInf, 4, '', i);
    mcqs.push({
      id: `pls-type-2-q${i + 1}`,
      typeId: 'pls-type-2',
      examTag: 'CAT',
      difficulty: assignDiff(i),
      prompt: [`Find S∞ of GP: ${a}, ${a / 2}, ${a / 4}, ...`],
      questionPrompt: 'Select infinite sum:',
      options,
      correctIndex,
      explanation: `S∞ = ${a} / (1 − 0.5) = ${sInf}.`,
      svgKind: 'quant-algebra',
    });
  }

  const logBases = [[2, 3], [2, 5], [2, 7], [3, 5], [3, 7], [5, 7], [2, 11], [3, 11], [5, 11], [7, 11]];
  for (let i = 0; i < 250; i++) {
    const p1 = 1 + (i % 5);
    const p2 = 1 + (Math.floor(i / 5) % 5);
    const [b1, b2] = logBases[Math.floor(i / 25) % 10];
    const ans = p1 + p2;
    const { options, correctIndex } = numOpts(ans, 1, '', i);
    mcqs.push({
      id: `pls-type-3-q${i + 1}`,
      typeId: 'pls-type-3',
      examTag: 'CAT / CUET',
      difficulty: assignDiff(i),
      prompt: [`Evaluate: log_${b1}(${Math.pow(b1, p1)}) + log_${b2}(${Math.pow(b2, p2)}).`],
      questionPrompt: 'Select the value:',
      options,
      correctIndex,
      explanation: `${p1} + ${p2} = ${ans}.`,
      svgKind: 'quant-algebra',
    });
  }

  return writePack('progressions-logs-sets', mcqs);
}

function genDI() {
  const mcqs = [];
  for (let i = 0; i < 250; i++) {
    const oldV = 100 + (i % 25) * 20;
    const pct = 10 + Math.floor(i / 25) * 5;
    const newV = Math.round(oldV * (1 + pct / 100));
    const { options, correctIndex } = numOpts(pct, 5, '%', i);
    mcqs.push({
      id: `di-type-1-q${i + 1}`,
      typeId: 'di-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Company revenue grew from ₹${oldV} Cr in 2024 to ₹${newV} Cr in 2025.`],
      questionPrompt: 'Find the percentage growth:',
      options,
      correctIndex,
      explanation: `[(${newV} − ${oldV}) / ${oldV}] × 100 = ${pct}%.`,
      svgKind: 'quant-di',
    });
  }

  for (let i = 0; i < 250; i++) {
    const pct = 5 + (i % 45); // 5%..49%
    const deg = Number((pct * 3.6).toFixed(1));
    const { options, correctIndex } = numOpts(pct, 4, '%', i);
    mcqs.push({
      id: `di-type-2-q${i + 1}`,
      typeId: 'di-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: assignDiff(i),
      prompt: [`Chart #${i + 1}: In a pie chart, the central angle for Education is ${deg}°.`],
      questionPrompt: 'What % of total budget is Education?',
      options,
      correctIndex,
      explanation: `${deg}° / 3.6 = ${pct}%.`,
      svgKind: 'quant-di',
    });
  }

  for (let i = 0; i < 250; i++) {
    const total = 200 + i * 20;
    const boys = total * 0.6;
    const girls = total * 0.4;
    const chess = Math.round(boys * 0.5 + girls * 0.25);
    const { options, correctIndex } = numOpts(chess, 20, '', i);
    mcqs.push({
      id: `di-type-3-q${i + 1}`,
      typeId: 'di-type-3',
      examTag: 'CLAT QT / IBPS',
      difficulty: assignDiff(i),
      prompt: [`Caselet #${i + 1}: Of ${total} students, 60% are boys. 50% of boys and 25% of girls play chess.`],
      questionPrompt: 'How many total students play chess?',
      options,
      correctIndex,
      explanation: `Boys = ${boys} (50% = ${boys * 0.5}), Girls = ${girls} (25% = ${girls * 0.25}) ⇒ ${chess}.`,
      svgKind: 'quant-di',
    });
  }

  return writePack('data-interpretation', mcqs);
}

function main() {
  const counts = [
    genPercentages(), genProfitLoss(), genRatioMixtures(), genTimeWork(),
    genTSD(), genSICI(), genAveragesAges(), genNumberSystem(),
    genAlgebra(), genGeometry(), genMensuration(), genPCProbability(),
    genProgressionsLogs(), genDI(),
  ];
  console.log(`Generated ${counts.reduce((a, b) => a + b, 0)} unique Quant MCQs across 14 packs.`);
}

main();
