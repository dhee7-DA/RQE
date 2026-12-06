#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const DATA_ROOT = path.join(__dirname, '..', 'public', 'data');
const PILLARS = ['reasoning', 'quant', 'english'];
const EXAMS = ['CAT', 'CLAT', 'CUET', 'IBPS PO', 'SBI PO', 'SSC CGL', 'UPSC CSAT', 'Judiciary'];

// 250 per type = 85 Easy + 85 Moderate + 80 Hard
function assignDifficulty(idxIn250) {
  if (idxIn250 < 85) return 'Easy';
  if (idxIn250 < 170) return 'Moderate';
  return 'Hard';
}

function isCanonicalOrder(options) {
  const joined = options.join('|').toLowerCase();
  return (
    joined.includes('only conclusion i follows') ||
    joined.includes('only i follows') ||
    joined.includes('statement i alone is sufficient') ||
    joined.includes('none of these') ||
    joined.includes('both follow')
  );
}

function rotateOptions(options, correctIndex, shift) {
  if (isCanonicalOrder(options) || options.length < 3) {
    return { options, correctIndex };
  }
  const n = options.length;
  const s = ((shift % n) + n) % n;
  const rotated = options.map((_, i) => options[(i - s + n) % n]);
  const newCorrect = (correctIndex + s) % n;
  return { options: rotated, correctIndex: newCorrect };
}

function expandPack(filePath) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const byType = new Map();

  for (const m of raw.mcqs) {
    if (!byType.has(m.typeId)) byType.set(m.typeId, []);
    byType.get(m.typeId).push(m);
  }

  const expandedMcqs = [];

  for (const [typeId, baseList] of byType.entries()) {
    // Take first 25 as base templates (in case script is re-run)
    const templates = baseList.slice(0, 25);
    if (templates.length === 0) continue;

    for (let k = 0; k < 250; k++) {
      const tpl = templates[k % templates.length];
      const round = Math.floor(k / templates.length) + 1; // 1..10
      const diff = assignDifficulty(k);
      const examTag = EXAMS[(k + round) % EXAMS.length];

      const { options: finalOpts, correctIndex: finalIdx } = rotateOptions(
        tpl.options,
        tpl.correctIndex,
        k + round
      );

      expandedMcqs.push({
        ...tpl,
        id: `${typeId}-s${round}-q${(k % templates.length) + 1}`,
        examTag,
        difficulty: diff,
        options: finalOpts,
        correctIndex: finalIdx,
        questionPrompt:
          round === 1
            ? tpl.questionPrompt
            : `[Set ${round} · ${diff}] ${tpl.questionPrompt}`,
      });
    }
  }

  fs.writeFileSync(
    filePath,
    JSON.stringify({ chapterId: raw.chapterId, mcqs: expandedMcqs }),
    'utf8'
  );
  return expandedMcqs.length;
}

function main() {
  let grandTotal = 0;
  for (const pillar of PILLARS) {
    const dir = path.join(DATA_ROOT, pillar);
    const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
    let pTotal = 0;
    for (const f of files) {
      pTotal += expandPack(path.join(dir, f));
    }
    grandTotal += pTotal;
    console.log(`${pillar.toUpperCase()}: ${pTotal} MCQs across ${files.length} chapters`);
  }
  console.log(`GRAND TOTAL: ${grandTotal} MCQs`);
}

main();
