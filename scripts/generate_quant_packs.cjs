#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const OUT_DIR = path.join(__dirname, '..', 'public', 'data', 'quant');
const EXAMS = ['CAT', 'IBPS PO', 'SBI PO', 'SSC CGL', 'CUET', 'UPSC CSAT', 'CLAT QT'];

function writePack(chapterId, mcqs) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `${chapterId}.json`), JSON.stringify({ chapterId, mcqs }, null, 2) + '\n', 'utf8');
  return mcqs.length;
}

function numOpts(ans, step = 2, suffix = '') {
  const n = Number(ans);
  const raw = [n - step, n, n + step, n + 2 * step];
  return { options: raw.map((v) => `${v}${suffix}`), correctIndex: 1 };
}

function genPercentages() {
  const mcqs = [];
  const pctPairs = [
    [25, 20], [20, 16.67], [50, 33.33], [100, 50], [10, 9.09],
  ];
  for (let i = 0; i < 25; i++) {
    const [more, less] = pctPairs[i % pctPairs.length];
    const base = 100 + (i % 5) * 20;
    const val = Math.round(base * (1 + more / 100));
    const { options, correctIndex } = numOpts(less, 2, '%');
    mcqs.push({
      id: `pct-t1-q${i + 1}`,
      typeId: 'pct-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`A's score (${val}) is ${more}% more than B's score (${base}).`],
      questionPrompt: `By what percentage is B's score less than A's?`,
      options,
      correctIndex,
      explanation: `Reverse % = [${more} / (100 + ${more})] × 100 = ${less}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const x = 10 + (i % 5) * 5; // 10, 15, 20, 25, 30
    const loss = (x * x) / 100;
    const { options, correctIndex } = numOpts(loss, 1, '% decrease');
    mcqs.push({
      id: `pct-t2-q${i + 1}`,
      typeId: 'pct-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A price is first increased by ${x}% and then decreased by ${x}%.`],
      questionPrompt: 'What is the net percentage change?',
      options,
      correctIndex,
      explanation: `Equal +${x}% and −${x}% always yields a net decrease of (${x}²/100)% = ${loss}% decrease.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const a = 55 + (i % 4) * 5;
    const b = 50 + (i % 3) * 5;
    const failBoth = 10;
    const passAtLeastOne = 100 - failBoth;
    const both = a + b - passAtLeastOne;
    const { options, correctIndex } = numOpts(both, 5, '%');
    mcqs.push({
      id: `pct-t3-q${i + 1}`,
      typeId: 'pct-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`In an exam, ${a}% passed in Quant, ${b}% passed in English, and ${failBoth}% failed in both.`],
      questionPrompt: 'What % of students passed in both subjects?',
      options,
      correctIndex,
      explanation: `At least 1 pass = 100 − ${failBoth} = ${passAtLeastOne}%. Both = ${a} + ${b} − ${passAtLeastOne} = ${both}%.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('percentages', mcqs);
}

function genProfitLoss() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const spCount = 10 + (i % 5) * 2;
    const cpCount = spCount + Math.round(spCount * (0.2 + (i % 3) * 0.1));
    const pPct = Math.round(((cpCount - spCount) / spCount) * 100);
    const { options, correctIndex } = numOpts(pPct, 5, '%');
    mcqs.push({
      id: `pl-t1-q${i + 1}`,
      typeId: 'pl-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`The cost price of ${cpCount} articles equals the selling price of ${spCount} articles.`],
      questionPrompt: 'Find the profit percentage:',
      options,
      correctIndex,
      explanation: `Profit% = [(${cpCount} − ${spCount}) / ${spCount}] × 100 = ${pPct}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const d = 10 + (i % 3) * 10; // 10, 20, 30
    const p = 20 + (i % 2) * 5; // 20, 25
    const cp = 100 - d;
    const mp = 100 + p;
    const g = (a, b) => (b === 0 ? a : g(b, a % b));
    const div = g(cp, mp);
    const ans = `${cp / div} : ${mp / div}`;
    mcqs.push({
      id: `pl-t2-q${i + 1}`,
      typeId: 'pl-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A trader allows ${d}% discount on Marked Price and still earns ${p}% profit.`],
      questionPrompt: 'Find the ratio CP : MP:',
      options: [ans, `${mp / div} : ${cp / div}`, `${d} : ${p}`, `1 : 2`],
      correctIndex: 0,
      explanation: `CP / MP = (100 − D) / (100 + P) = ${cp} / ${mp} = ${ans}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const actual = [800, 750, 900, 500, 600][i % 5];
    const pPct = Math.round(((1000 - actual) / actual) * 1000) / 10;
    const { options, correctIndex } = numOpts(pPct, 5, '%');
    mcqs.push({
      id: `pl-t3-q${i + 1}`,
      typeId: 'pl-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A dishonest seller claims to sell at Cost Price but uses a ${actual}g weight instead of 1000g.`],
      questionPrompt: 'Find his actual profit percentage:',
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
  for (let i = 0; i < 25; i++) {
    const a = 2 + (i % 4);
    const b = 3 + (i % 3);
    const c = 4 + (i % 5);
    const x = 2 + (i % 6);
    const n1 = x;
    const n2 = 4 * x;
    const ans = 2 * x;
    const { options, correctIndex } = numOpts(ans, 2);
    mcqs.push({
      id: `rat-t1-q${i + 1}`,
      typeId: 'rat-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Find the mean proportional between ${n1} and ${n2} (given a=${a}, b=${b}, c=${c} context).`],
      questionPrompt: 'Select the mean proportional:',
      options,
      correctIndex,
      explanation: `Mean proportional = √(${n1} × ${n2}) = √(${n1 * n2}) = ${ans}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const capA = (2 + (i % 4)) * 1000;
    const capB = (3 + (i % 3)) * 1000;
    const totalProfit = 10000 + i * 500;
    const partA = capA * 12;
    const partB = capB * 12;
    const shareA = Math.round((totalProfit * partA) / (partA + partB));
    const { options, correctIndex } = numOpts(shareA, 500, '');
    mcqs.push({
      id: `rat-t2-q${i + 1}`,
      typeId: 'rat-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A invests ₹${capA} and B invests ₹${capB} for 12 months. Total profit is ₹${totalProfit}.`],
      questionPrompt: `What is A's approximate share of profit (in ₹)?`,
      options: options.map((o) => `₹${o}`),
      correctIndex,
      explanation: `Profit ratio = ${capA}:${capB}. A's share = ${totalProfit} × (${capA}/${capA + capB}) ≈ ₹${shareA}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const vol = 40 + (i % 4) * 10;
    const rep = vol * 0.1;
    const left = Number((vol * 0.81).toFixed(2));
    const { options, correctIndex } = numOpts(left, 2, ' L');
    mcqs.push({
      id: `rat-t3-q${i + 1}`,
      typeId: 'rat-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Hard',
      prompt: [`From ${vol} L of pure milk, ${rep} L is drawn and replaced with water, and the process is repeated once more.`],
      questionPrompt: 'How much milk remains in the container?',
      options,
      correctIndex,
      explanation: `Remaining milk = ${vol} × (1 − ${rep}/${vol})² = ${vol} × 0.81 = ${left} L.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('ratio-mixtures', mcqs);
}

function genTimeWork() {
  const pairs = [
    [10, 15, 6], [12, 24, 8], [20, 30, 12], [15, 30, 10], [12, 36, 9],
  ];
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const mult = 1 + Math.floor(i / 5);
    const [a, b, ans] = pairs[i % 5].map((v) => v * mult);
    const { options, correctIndex } = numOpts(ans, 2, ' days');
    mcqs.push({
      id: `tw-t1-q${i + 1}`,
      typeId: 'tw-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`A completes a task in ${a} days and B completes it in ${b} days.`],
      questionPrompt: 'In how many days will they finish working together?',
      options,
      correctIndex,
      explanation: `Using LCM(${a}, ${b}): Combined time = (${a} × ${b}) / (${a} + ${b}) = ${ans} days.`,
      svgKind: 'quant-work',
    });
  }

  for (let i = 0; i < 25; i++) {
    const m1 = 10 + (i % 5) * 2;
    const d1 = 12 + (i % 3) * 3;
    const m2 = 6 + (i % 4) * 2;
    const d2 = Number(((m1 * d1) / m2).toFixed(1));
    const { options, correctIndex } = numOpts(d2, 2, ' days');
    mcqs.push({
      id: `tw-t2-q${i + 1}`,
      typeId: 'tw-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`If ${m1} workers can finish a project in ${d1} days, how many days will ${m2} workers take?`],
      questionPrompt: 'Select the required days:',
      options,
      correctIndex,
      explanation: `M₁D₁ = M₂D₂ ⇒ ${m1} × ${d1} = ${m2} × D₂ ⇒ D₂ = ${d2} days.`,
      svgKind: 'quant-work',
    });
  }

  for (let i = 0; i < 25; i++) {
    const fill = 10 + (i % 5) * 2;
    const empty = fill * 2;
    const netTime = empty;
    const { options, correctIndex } = numOpts(netTime, 4, ' hrs');
    mcqs.push({
      id: `tw-t3-q${i + 1}`,
      typeId: 'tw-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Pipe A fills a tank in ${fill} hrs while Pipe B empties it in ${empty} hrs.`],
      questionPrompt: 'If both are opened together, in how many hours will the tank fill?',
      options,
      correctIndex,
      explanation: `Net rate = 1/${fill} − 1/${empty} = 1/${empty} per hr ⇒ ${netTime} hrs.`,
      svgKind: 'quant-work',
    });
  }

  return writePack('time-work', mcqs);
}

function genTSD() {
  const mcqs = [];
  const speedPairs = [
    [40, 60, 48], [30, 60, 40], [20, 30, 24], [60, 90, 72], [50, 75, 60],
  ];
  for (let i = 0; i < 25; i++) {
    const [u, v, avg] = speedPairs[i % 5];
    const { options, correctIndex } = numOpts(avg, 2, ' km/h');
    mcqs.push({
      id: `tsd-t1-q${i + 1}`,
      typeId: 'tsd-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`A car travels from X to Y at ${u} km/h and returns at ${v} km/h.`],
      questionPrompt: 'Find the average speed for the entire journey:',
      options,
      correctIndex,
      explanation: `Average speed = 2uv / (u + v) = (2 × ${u} × ${v}) / (${u} + ${v}) = ${avg} km/h.`,
      svgKind: 'quant-tsd',
    });
  }

  for (let i = 0; i < 25; i++) {
    const speedKmh = 36 + (i % 5) * 18; // 36, 54, 72, 90, 108
    const speedMs = (speedKmh * 5) / 18;
    const len = speedMs * (10 + (i % 6));
    const time = len / speedMs;
    const { options, correctIndex } = numOpts(time, 2, ' s');
    mcqs.push({
      id: `tsd-t2-q${i + 1}`,
      typeId: 'tsd-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A ${len}m long train runs at ${speedKmh} km/h.`],
      questionPrompt: 'How long does it take to cross a stationary pole?',
      options,
      correctIndex,
      explanation: `Speed = ${speedKmh} × 5/18 = ${speedMs} m/s. Time = ${len} / ${speedMs} = ${time} s.`,
      svgKind: 'quant-tsd',
    });
  }

  for (let i = 0; i < 25; i++) {
    const d = 16 + i;
    const u = 10 + (i % 5);
    const stream = (d - u) / 2;
    const { options, correctIndex } = numOpts(stream, 1, ' km/h');
    mcqs.push({
      id: `tsd-t3-q${i + 1}`,
      typeId: 'tsd-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A boat's speed downstream is ${d} km/h and upstream is ${u} km/h.`],
      questionPrompt: 'Find the speed of the stream:',
      options,
      correctIndex,
      explanation: `Stream speed = (Downstream − Upstream) / 2 = (${d} − ${u}) / 2 = ${stream} km/h.`,
      svgKind: 'quant-tsd',
    });
  }

  return writePack('tsd-boats-trains', mcqs);
}

function genSICI() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const t = [4, 5, 8, 10, 20][i % 5];
    const n = 2 + (i % 3);
    const r = (100 * (n - 1)) / t;
    const { options, correctIndex } = numOpts(r, 2.5, '%');
    mcqs.push({
      id: `sici-t1-q${i + 1}`,
      typeId: 'sici-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`A sum becomes ${n} times itself in ${t} years at Simple Interest.`],
      questionPrompt: 'Find the annual rate of interest:',
      options,
      correctIndex,
      explanation: `R = 100(n − 1)/T = 100(${n - 1})/${t} = ${r}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const r = [5, 10, 12, 15, 20][i % 5];
    const eff = 2 * r + (r * r) / 100;
    const { options, correctIndex } = numOpts(eff, 1, '%');
    mcqs.push({
      id: `sici-t2-q${i + 1}`,
      typeId: 'sici-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Find the effective 2-year Compound Interest rate at ${r}% per annum compounded annually.`],
      questionPrompt: 'Select the effective rate %:',
      options,
      correctIndex,
      explanation: `Effective 2-yr CI% = 2r + r²/100 = ${2 * r} + ${(r * r) / 100} = ${eff}%.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const p = (1 + (i % 5)) * 5000;
    const r = 10;
    const diff = (p * r * r) / 10000;
    const { options, correctIndex } = numOpts(diff, 25, '');
    mcqs.push({
      id: `sici-t3-q${i + 1}`,
      typeId: 'sici-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Find the difference between CI and SI on ₹${p} at ${r}% p.a. for 2 years.`],
      questionPrompt: 'Select the difference (in ₹):',
      options: options.map((o) => `₹${o}`),
      correctIndex,
      explanation: `Diff₂ = P(R/100)² = ${p} × (10/100)² = ₹${diff}.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('si-ci', mcqs);
}

function genAveragesAges() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const n = 8 + (i % 6);
    const oldAvg = 18 + (i % 5);
    const inc = 1 + (i % 3);
    const newcomer = oldAvg + inc * (n + 1);
    const { options, correctIndex } = numOpts(newcomer, 2);
    mcqs.push({
      id: `avg-t1-q${i + 1}`,
      typeId: 'avg-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Average age of ${n} students is ${oldAvg} years. When 1 teacher joins, the average increases by ${inc} years.`],
      questionPrompt: 'Find the teacher’s age:',
      options,
      correctIndex,
      explanation: `Newcomer = Old Avg + (ΔAvg × New Count) = ${oldAvg} + (${inc} × ${n + 1}) = ${newcomer}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const mid = 20 + i * 2;
    const largest = mid + 4;
    const { options, correctIndex } = numOpts(largest, 2);
    mcqs.push({
      id: `avg-t2-q${i + 1}`,
      typeId: 'avg-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`The average of 5 consecutive even numbers is ${mid}.`],
      questionPrompt: 'Find the largest of these 5 numbers:',
      options,
      correctIndex,
      explanation: `Middle (3rd) number = ${mid}, so the 5 numbers are ${mid - 4}, ${mid - 2}, ${mid}, ${mid + 2}, ${largest}.`,
      svgKind: 'quant-bar',
    });
  }

  for (let i = 0; i < 25; i++) {
    const k = 4 + (i % 6);
    const aPres = 3 * k;
    const { options, correctIndex } = numOpts(aPres, 3, ' yrs');
    mcqs.push({
      id: `avg-t3-q${i + 1}`,
      typeId: 'avg-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Present age ratio of A:B is 3:4. After ${k} years, the ratio becomes 4:5.`],
      questionPrompt: `What is A's present age?`,
      options,
      correctIndex,
      explanation: `1 ratio part = ${k} years ⇒ A's present age = 3 × ${k} = ${aPres} yrs.`,
      svgKind: 'quant-bar',
    });
  }

  return writePack('averages-ages', mcqs);
}

function genNumberSystem() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const d1 = 2 + (i % 5);
    const d2 = 3 + (i % 4);
    const d3 = 4 + (i % 3);
    const sumFixed = d1 + d2 + d3;
    const x = (9 - (sumFixed % 9)) % 9;
    const { options, correctIndex } = numOpts(x, 1);
    mcqs.push({
      id: `ns-t1-q${i + 1}`,
      typeId: 'ns-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`If the 4-digit number ${d1}${d2}x${d3} is divisible by 9:`],
      questionPrompt: 'Find the digit x (0–8):',
      options,
      correctIndex,
      explanation: `Sum of digits = ${sumFixed} + x must be divisible by 9 ⇒ x = ${x}.`,
      svgKind: 'quant-number',
    });
  }

  for (let i = 0; i < 25; i++) {
    const base = [2, 3, 7, 8][i % 4];
    const pow = 21 + i;
    const rem = pow % 4 === 0 ? 4 : pow % 4;
    const unit = Math.pow(base, rem) % 10;
    const { options, correctIndex } = numOpts(unit, 1);
    mcqs.push({
      id: `ns-t2-q${i + 1}`,
      typeId: 'ns-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Find the unit digit of ${base}^${pow}.`],
      questionPrompt: 'Select the unit digit:',
      options,
      correctIndex,
      explanation: `${pow} mod 4 = ${pow % 4} (use ${rem}). Unit digit of ${base}^${rem} is ${unit}.`,
      svgKind: 'quant-number',
    });
  }

  for (let i = 0; i < 25; i++) {
    const hcf = 6 + (i % 5) * 2;
    const n1 = hcf * 2;
    const n2 = hcf * 3;
    const lcm = (n1 * n2) / hcf;
    const { options, correctIndex } = numOpts(n2, 4);
    mcqs.push({
      id: `ns-t3-q${i + 1}`,
      typeId: 'ns-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`HCF of two numbers is ${hcf} and their LCM is ${lcm}. One number is ${n1}.`],
      questionPrompt: 'Find the other number:',
      options,
      correctIndex,
      explanation: `Other number = (HCF × LCM) / First = (${hcf} × ${lcm}) / ${n1} = ${n2}.`,
      svgKind: 'quant-number',
    });
  }

  return writePack('number-system', mcqs);
}

function genAlgebra() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const k = 3 + (i % 8);
    const ans = k * k - 2;
    const { options, correctIndex } = numOpts(ans, 2);
    mcqs.push({
      id: `alg-t1-q${i + 1}`,
      typeId: 'alg-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`If x + 1/x = ${k}:`],
      questionPrompt: 'Find the value of x² + 1/x²:',
      options,
      correctIndex,
      explanation: `x² + 1/x² = k² − 2 = ${k}² − 2 = ${ans}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 25; i++) {
    const r1 = 2 + (i % 5);
    const r2 = r1 + 2;
    const b = r1 + r2;
    const c = r1 * r2;
    mcqs.push({
      id: `alg-t2-q${i + 1}`,
      typeId: 'alg-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Solve the quadratic equation: x² − ${b}x + ${c} = 0.`],
      questionPrompt: 'What are the roots?',
      options: [`${r1} and ${r2}`, `${r1 - 1} and ${r2 + 1}`, `-${r1} and -${r2}`, `${r1} and ${r2 + 2}`],
      correctIndex: 0,
      explanation: `Sum = ${b} = ${r1} + ${r2} and Product = ${c} = ${r1} × ${r2} ⇒ roots are ${r1}, ${r2}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 25; i++) {
    const m = 2 + (i % 6);
    const k = m * m;
    const minVal = 2 * m;
    const { options, correctIndex } = numOpts(minVal, 2);
    mcqs.push({
      id: `alg-t3-q${i + 1}`,
      typeId: 'alg-type-3',
      examTag: 'CAT',
      difficulty: 'Hard',
      prompt: [`For any real x > 0:`],
      questionPrompt: `Find the minimum value of (x + ${k}/x):`,
      options,
      correctIndex,
      explanation: `By AM ≥ GM: x + ${k}/x ≥ 2√(${k}) = 2 × ${m} = ${minVal}.`,
      svgKind: 'quant-algebra',
    });
  }

  return writePack('algebra', mcqs);
}

function genGeometry() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const a = 2 + (i % 4);
    const b = a + 1 + (i % 2);
    const ratio = `${a * a} : ${b * b}`;
    mcqs.push({
      id: `geo-t1-q${i + 1}`,
      typeId: 'geo-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Two similar triangles have corresponding sides in the ratio ${a} : ${b}.`],
      questionPrompt: 'What is the ratio of their areas?',
      options: [ratio, `${a} : ${b}`, `${a * 2} : ${b * 2}`, `${a * a * a} : ${b * b * b}`],
      correctIndex: 0,
      explanation: `Area ratio of similar triangles = (Side ratio)² = ${a}² : ${b}² = ${ratio}.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 25; i++) {
    const angA = 50 + i * 2;
    const angC = 180 - angA;
    const { options, correctIndex } = numOpts(angC, 5, '°');
    mcqs.push({
      id: `geo-t2-q${i + 1}`,
      typeId: 'geo-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`In a cyclic quadrilateral ABCD, ∠A = ${angA}°.`],
      questionPrompt: 'Find ∠C:',
      options,
      correctIndex,
      explanation: `Opposite angles of a cyclic quadrilateral sum to 180° ⇒ ∠C = 180 − ${angA} = ${angC}°.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 25; i++) {
    const n = 5 + (i % 8); // 5..12
    const diag = (n * (n - 3)) / 2;
    const { options, correctIndex } = numOpts(diag, 2);
    mcqs.push({
      id: `geo-t3-q${i + 1}`,
      typeId: 'geo-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Consider a regular polygon with ${n} sides.`],
      questionPrompt: 'How many diagonals does it have?',
      options,
      correctIndex,
      explanation: `Diagonals = n(n − 3)/2 = ${n}(${n - 3})/2 = ${diag}.`,
      svgKind: 'quant-geo',
    });
  }

  return writePack('geometry', mcqs);
}

function genMensuration() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const d1 = 10 + (i % 5) * 2;
    const d2 = 12 + (i % 4) * 2;
    const area = (d1 * d2) / 2;
    const { options, correctIndex } = numOpts(area, 6, ' cm²');
    mcqs.push({
      id: `men-t1-q${i + 1}`,
      typeId: 'men-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`The diagonals of a rhombus measure ${d1} cm and ${d2} cm.`],
      questionPrompt: 'Find its area:',
      options,
      correctIndex,
      explanation: `Area of rhombus = ½ × d₁ × d₂ = ½ × ${d1} × ${d2} = ${area} cm².`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 25; i++) {
    const r = 7;
    const h = 5 + i;
    const vol = 154 * h;
    const { options, correctIndex } = numOpts(vol, 154, ' cm³');
    mcqs.push({
      id: `men-t2-q${i + 1}`,
      typeId: 'men-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A right circular cylinder has radius ${r} cm and height ${h} cm (π = 22/7).`],
      questionPrompt: 'Find its volume:',
      options,
      correctIndex,
      explanation: `V = πr²h = (22/7) × 7 × 7 × ${h} = 154 × ${h} = ${vol} cm³.`,
      svgKind: 'quant-geo',
    });
  }

  for (let i = 0; i < 25; i++) {
    const k = 2 + (i % 4); // 2..5
    const r = 2;
    const R = r * k;
    const count = Math.pow(k, 3);
    const { options, correctIndex } = numOpts(count, 4);
    mcqs.push({
      id: `men-t3-q${i + 1}`,
      typeId: 'men-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`A solid sphere of radius ${R} cm is melted to form identical small spheres of radius ${r} cm.`],
      questionPrompt: 'How many small spheres are formed?',
      options,
      correctIndex,
      explanation: `Volume is conserved: Count = (R/r)³ = (${R}/${r})³ = ${k}³ = ${count}.`,
      svgKind: 'quant-geo',
    });
  }

  return writePack('mensuration', mcqs);
}

function genPCProbability() {
  const mcqs = [];
  const words = ['APPLE', 'INDIA', 'LEVEL', 'PAPER', 'DIGIT', 'SMART', 'BRAIN', 'LOGIC', 'MATHS', 'TRAIN'];
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const countPerms = (w) => {
    const freq = {};
    for (const c of w) freq[c] = (freq[c] || 0) + 1;
    let denom = 1;
    for (const k of Object.keys(freq)) denom *= fact(freq[k]);
    return fact(w.length) / denom;
  };

  for (let i = 0; i < 25; i++) {
    const w = words[i % words.length];
    const ans = countPerms(w);
    const { options, correctIndex } = numOpts(ans, 10);
    mcqs.push({
      id: `pc-t1-q${i + 1}`,
      typeId: 'pc-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Consider all distinct arrangements of the letters of "${w}".`],
      questionPrompt: 'How many distinct words can be formed?',
      options,
      correctIndex,
      explanation: `Divide ${w.length}! by factorials of repeated letters to get ${ans}.`,
      svgKind: 'quant-pc',
    });
  }

  for (let i = 0; i < 25; i++) {
    const n = 6 + (i % 7); // 6..12
    const handshakes = (n * (n - 1)) / 2;
    const { options, correctIndex } = numOpts(handshakes, 3);
    mcqs.push({
      id: `pc-t2-q${i + 1}`,
      typeId: 'pc-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`At a conference of ${n} people, every person shakes hands with every other person once.`],
      questionPrompt: 'Total number of handshakes?',
      options,
      correctIndex,
      explanation: `Handshakes = ${n}C2 = ${n}(${n - 1})/2 = ${handshakes}.`,
      svgKind: 'quant-pc',
    });
  }

  for (let i = 0; i < 25; i++) {
    const sums = [
      [7, '1/6'], [9, '1/9'], [10, '1/12'], [11, '1/18'], [12, '1/36'],
    ];
    const [target, prob] = sums[i % 5];
    mcqs.push({
      id: `pc-t3-q${i + 1}`,
      typeId: 'pc-type-3',
      examTag: EXAMS[(i + 2) % EXAMS.length],
      difficulty: 'Moderate',
      prompt: [`Two fair six-sided dice are rolled simultaneously.`],
      questionPrompt: `What is the probability of getting a sum of ${target}?`,
      options: [prob, '1/4', '1/8', '5/36'],
      correctIndex: 0,
      explanation: `Count pairs summing to ${target} out of 36 total outcomes ⇒ ${prob}.`,
      svgKind: 'quant-pc',
    });
  }

  return writePack('pc-probability', mcqs);
}

function genProgressionsLogs() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const a = 2 + (i % 5);
    const d = 3 + (i % 4);
    const n = 10 + (i % 6);
    const tn = a + (n - 1) * d;
    const { options, correctIndex } = numOpts(tn, 3);
    mcqs.push({
      id: `pls-t1-q${i + 1}`,
      typeId: 'pls-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Find the ${n}th term of the AP: ${a}, ${a + d}, ${a + 2 * d}, ...`],
      questionPrompt: 'Select the correct term:',
      options,
      correctIndex,
      explanation: `T_${n} = a + (n − 1)d = ${a} + (${n - 1})×${d} = ${tn}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 25; i++) {
    const a = 6 + i * 2;
    const sInf = 2 * a;
    const { options, correctIndex } = numOpts(sInf, 4);
    mcqs.push({
      id: `pls-t2-q${i + 1}`,
      typeId: 'pls-type-2',
      examTag: 'CAT',
      difficulty: 'Moderate',
      prompt: [`Find the sum to infinity of the GP: ${a}, ${a / 2}, ${a / 4}, ...`],
      questionPrompt: 'Select S∞:',
      options,
      correctIndex,
      explanation: `Here a = ${a} and r = 1/2 ⇒ S∞ = a / (1 − 1/2) = 2a = ${sInf}.`,
      svgKind: 'quant-algebra',
    });
  }

  for (let i = 0; i < 25; i++) {
    const p1 = 2 + (i % 4);
    const p2 = 2 + ((i + 1) % 3);
    const ans = p1 + p2;
    const { options, correctIndex } = numOpts(ans, 1);
    mcqs.push({
      id: `pls-t3-q${i + 1}`,
      typeId: 'pls-type-3',
      examTag: 'CAT / CUET',
      difficulty: 'Moderate',
      prompt: [`Evaluate: log₂(${Math.pow(2, p1)}) + log₃(${Math.pow(3, p2)}).`],
      questionPrompt: 'Select the value:',
      options,
      correctIndex,
      explanation: `log₂(2^${p1}) + log₃(3^${p2}) = ${p1} + ${p2} = ${ans}.`,
      svgKind: 'quant-algebra',
    });
  }

  return writePack('progressions-logs-sets', mcqs);
}

function genDI() {
  const mcqs = [];
  for (let i = 0; i < 25; i++) {
    const oldV = 200 + (i % 5) * 50;
    const pct = 10 + (i % 4) * 5;
    const newV = Math.round(oldV * (1 + pct / 100));
    const { options, correctIndex } = numOpts(pct, 5, '%');
    mcqs.push({
      id: `di-t1-q${i + 1}`,
      typeId: 'di-type-1',
      examTag: EXAMS[i % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`Company revenue grew from ₹${oldV} Cr in 2024 to ₹${newV} Cr in 2025.`],
      questionPrompt: 'Find the percentage growth:',
      options,
      correctIndex,
      explanation: `% Growth = [(${newV} − ${oldV}) / ${oldV}] × 100 = ${pct}%.`,
      svgKind: 'quant-di',
    });
  }

  for (let i = 0; i < 25; i++) {
    const deg = [36, 54, 72, 90, 108, 144][i % 6];
    const pct = deg / 3.6;
    const { options, correctIndex } = numOpts(pct, 5, '%');
    mcqs.push({
      id: `di-t2-q${i + 1}`,
      typeId: 'di-type-2',
      examTag: EXAMS[(i + 1) % EXAMS.length],
      difficulty: 'Easy',
      prompt: [`In a pie chart, the central angle for Education is ${deg}°.`],
      questionPrompt: 'What percentage of total budget does Education represent?',
      options,
      correctIndex,
      explanation: `% = (${deg}° / 360°) × 100 = ${deg} / 3.6 = ${pct}%.`,
      svgKind: 'quant-di',
    });
  }

  for (let i = 0; i < 25; i++) {
    const total = 400 + (i % 4) * 100;
    const boysPct = 60;
    const boys = (total * boysPct) / 100;
    const girls = total - boys;
    const chess = Math.round(boys * 0.5 + girls * 0.25);
    const { options, correctIndex } = numOpts(chess, 20);
    mcqs.push({
      id: `di-t3-q${i + 1}`,
      typeId: 'di-type-3',
      examTag: 'CLAT QT / IBPS',
      difficulty: 'Moderate',
      prompt: [`Caselet: Of ${total} students, 60% are boys. 50% of boys and 25% of girls play chess.`],
      questionPrompt: 'How many total students play chess?',
      options,
      correctIndex,
      explanation: `Boys = ${boys} (50% = ${boys * 0.5}), Girls = ${girls} (25% = ${girls * 0.25}). Total = ${chess}.`,
      svgKind: 'quant-di',
    });
  }

  return writePack('data-interpretation', mcqs);
}

function main() {
  const counts = [
    genPercentages(),
    genProfitLoss(),
    genRatioMixtures(),
    genTimeWork(),
    genTSD(),
    genSICI(),
    genAveragesAges(),
    genNumberSystem(),
    genAlgebra(),
    genGeometry(),
    genMensuration(),
    genPCProbability(),
    genProgressionsLogs(),
    genDI(),
  ];
  const total = counts.reduce((a, b) => a + b, 0);
  console.log(`Generated ${total} Quant MCQs across 14 packs.`);
}

main();
