#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const DATA_ROOT = path.join(__dirname, '..', 'public', 'data');
const PILLARS = ['reasoning', 'quant', 'english'];

let total = 0;
let schemaErrors = 0;
let dupOptionErrors = 0;
let dupPromptErrors = 0;
const indexCounts = [0, 0, 0, 0, 0];
const diffCounts = { Easy: 0, Moderate: 0, Hard: 0 };
const samples = [];

for (const pillar of PILLARS) {
  const dir = path.join(DATA_ROOT, pillar);
  for (const file of fs.readdirSync(dir).sort()) {
    if (!file.endsWith('.json')) continue;
    const pack = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    const ids = new Set();
    const promptsByType = new Map();
    for (const m of pack.mcqs) {
      total++;
      if (!m.id || ids.has(m.id)) {
        schemaErrors++;
        if (samples.length < 10) samples.push(`Duplicate/missing id in ${file}: ${m.id}`);
      }
      ids.add(m.id);

      if (!Array.isArray(m.options) || m.options.length < 2 || m.correctIndex < 0 || m.correctIndex >= m.options.length) {
        schemaErrors++;
        if (samples.length < 10) samples.push(`Invalid options/correctIndex in ${file}: ${m.id}`);
      } else {
        indexCounts[m.correctIndex] = (indexCounts[m.correctIndex] || 0) + 1;
        const normOpts = m.options.map((o) => String(o).trim().toLowerCase());
        if (new Set(normOpts).size !== normOpts.length) {
          dupOptionErrors++;
          if (samples.length < 10) samples.push(`Duplicate option in ${file} (${m.id}): ${JSON.stringify(m.options)}`);
        }
      }

      if (diffCounts[m.difficulty] !== undefined) diffCounts[m.difficulty]++;
      else schemaErrors++;

      const typeKey = m.typeId || 'unknown';
      if (!promptsByType.has(typeKey)) promptsByType.set(typeKey, new Set());
      const typePrompts = promptsByType.get(typeKey);
      const normPrompt = `${String(m.prompt || '').trim()}||${String(m.subPrompt || '').trim()}`.replace(/\s+/g, ' ').toLowerCase();
      if (typePrompts.has(normPrompt)) {
        dupPromptErrors++;
        if (samples.length < 10) samples.push(`Duplicate prompt in ${file} (${m.id}, ${typeKey}): ${normPrompt.slice(0, 80)}`);
      }
      typePrompts.add(normPrompt);
    }
  }
}

console.log(`Total MCQs audited: ${total}`);
console.log(`Schema/ID errors:   ${schemaErrors}`);
console.log(`Duplicate options:  ${dupOptionErrors}`);
console.log(`Duplicate prompts:  ${dupPromptErrors}`);
console.log(`Difficulty split:   ${JSON.stringify(diffCounts)}`);
console.log(`CorrectIndex dist:  ${JSON.stringify(indexCounts)}`);
if (samples.length > 0) {
  console.log('Sample issues:');
  samples.forEach((s) => console.log(' -', s));
}
