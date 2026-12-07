import type { PillarId } from '../types/rqe';

export interface SplitPaneQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SplitPaneSet {
  id: string;
  pillar: PillarId;
  examTag: string;
  title: string;
  kind: 'rc-passage' | 'di-chart' | 'dilr-puzzle';
  paragraphs?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
  chartBars?: { label: string; value: number }[];
  chartUnit?: string;
  questions: SplitPaneQuestion[];
}

export const SPLIT_PANE_SETS: SplitPaneSet[] = [
  {
    id: 'sp-rc-urban',
    pillar: 'english',
    examTag: 'CAT / CLAT VARC',
    title: 'Urban Heat Islands & Sponge Cities',
    kind: 'rc-passage',
    paragraphs: [
      'For much of the twentieth century, municipal engineering treated rainwater as a nuisance to be expelled as rapidly as possible. Impervious asphalt roads and concrete storm drains succeeded in clearing surface puddles, yet they severed the natural hydrological cycle: aquifers went unreplenished while downstream rivers suffered flash floods.',
      'In contrast, the "sponge city" paradigm—pioneered across several Asian and European metropolises—reimagines urban surfaces as permeable ecosystems. Bioswales, porous pavements, and restored wetlands detain monsoon runoff where it falls, cooling ambient air through evapotranspiration and cutting peak drainage loads by up to 40 percent.',
      'Critics warn that retrofitting dense heritage districts is capital-intensive and requires coordination across water, transport, and housing departments. Nevertheless, as extreme rainfall events intensify, the cost of inaction—measured in flooded transit and heatwave mortality—far exceeds the upfront investment.',
    ],
    questions: [
      {
        id: 'sp-rc-u-1',
        question: 'What is the primary purpose of the passage?',
        options: [
          'To contrast older concrete drainage with the ecological and economic merits of sponge cities',
          'To argue that asphalt roads should be banned globally',
          'To prove that heritage districts cannot be modernized',
          'To claim that evapotranspiration increases flash floods',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 1 outlines old concrete drainage; Paragraph 2 introduces sponge cities; Paragraph 3 weighs costs vs inaction.',
      },
      {
        id: 'sp-rc-u-2',
        question: 'According to the passage, why did 20th-century storm drains worsen downstream flooding?',
        options: [
          'They expelled rainwater rapidly over impervious surfaces without local detention or infiltration',
          'They used porous pavements that collapsed under heavy traffic',
          'They increased evapotranspiration rates above safe limits',
          'They were managed jointly by housing and water departments',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 1 explicitly links impervious asphalt and rapid expulsion to unreplenished aquifers and downstream flash floods.',
      },
      {
        id: 'sp-rc-u-3',
        question: 'Which best describes the author’s tone in the final paragraph?',
        options: [
          'Pragmatic and persuasive',
          'Dismissive and satirical',
          'Indifferent and detached',
          'Nostalgic for 20th-century concrete',
        ],
        correctIndex: 0,
        explanation: 'The author acknowledges implementation challenges ("capital-intensive") while arguing inaction is costlier.',
      },
      {
        id: 'sp-rc-u-4',
        question: 'It can be inferred that a key obstacle to sponge-city retrofits is:',
        options: [
          'Inter-departmental silos and high upfront capital requirements',
          'Lack of any proven reduction in peak drainage loads',
          'Opposition from downstream river communities',
          'Absence of extreme rainfall events in heritage districts',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 3 notes retrofits are "capital-intensive and require coordination across water, transport, and housing departments."',
      },
    ],
  },
  {
    id: 'sp-rc-ai-law',
    pillar: 'english',
    examTag: 'CLAT / Judiciary RC',
    title: 'Algorithmic Accountability & Due Process',
    kind: 'rc-passage',
    paragraphs: [
      'When courts and welfare agencies delegate screening decisions to proprietary algorithms, efficiency gains often obscure constitutional risks. Unlike human officials who must record reasons for rejecting a claim, opaque scoring models frequently output a bare risk score without disclosing which variables drove the outcome.',
      'Legal scholars argue that procedural fairness—the right to know the case against oneself and to contest errors—cannot be waived merely because a calculation is automated. Transparency does not require publishing trade-secret source code to the general public; rather, it demands auditable explanations of input weights and periodic bias testing.',
      'Several jurisdictions now mandate "algorithmic impact assessments" before public bodies deploy automated tools. Where such safeguards exist, error rates drop sharply and public trust rises without sacrificing administrative speed.',
    ],
    questions: [
      {
        id: 'sp-rc-a-1',
        question: 'What core tension does the passage highlight?',
        options: [
          'Administrative efficiency of algorithms versus procedural fairness and explainability',
          'Human judges versus private software engineers’ salaries',
          'Open-source licensing versus criminal sentencing lengths',
          'Manual paperwork speed versus internet bandwidth',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 1 contrasts efficiency gains with opaque scoring and constitutional/procedural risks.',
      },
      {
        id: 'sp-rc-a-2',
        question: 'How does the author address concerns about trade secrets?',
        options: [
          'By noting transparency requires auditable explanations and bias testing, not public code dumps',
          'By recommending all proprietary software be outlawed',
          'By stating trade secrets override due process',
          'By proposing that welfare agencies stop using computers',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 2 explicitly distinguishes public source-code disclosure from auditable explanations and bias testing.',
      },
      {
        id: 'sp-rc-a-3',
        question: 'What effect of algorithmic impact assessments is mentioned in Paragraph 3?',
        options: [
          'Error rates fall and public trust improves while preserving speed',
          'Administrative processing slows down by 50%',
          'All human officials are replaced by auditors',
          'Bias testing becomes unnecessary',
        ],
        correctIndex: 0,
        explanation: 'Last sentence: "error rates drop sharply and public trust rises without sacrificing administrative speed."',
      },
      {
        id: 'sp-rc-a-4',
        question: 'The word "opaque" in Paragraph 1 most nearly means:',
        options: ['Non-transparent / Unexplained', 'Fragile', 'Rapid', 'Outdated'],
        correctIndex: 0,
        explanation: 'Context: outputs a bare score "without disclosing which variables drove the outcome."',
      },
    ],
  },
  {
    id: 'sp-rc-csat-soil',
    pillar: 'english',
    examTag: 'UPSC CSAT RC',
    title: 'Soil Carbon & Regenerative Agronomy',
    kind: 'rc-passage',
    paragraphs: [
      'Intensive tillage and bare-fallow cycles accelerate the oxidation of soil organic matter, releasing stored carbon into the atmosphere while stripping topsoil of its water-holding capacity. Over decades, farmers compensate with heavier synthetic fertilizer doses, trapping yields in a cycle of rising input costs.',
      'Regenerative practices—such as cover cropping, zero-till seeding, and crop residue retention—reverse this depletion by feeding soil microbes. Even a 1 percent rise in soil organic carbon can help an acre retain thousands of extra liters of rainwater, buffering crops against mid-season dry spells.',
    ],
    questions: [
      {
        id: 'sp-rc-s-1',
        question: 'Which is the most logical inference from the passage?',
        options: [
          'Improving soil organic carbon can enhance drought resilience and reduce input dependence',
          'Synthetic fertilizers completely eliminate soil microbes within one season',
          'Zero-till seeding works only in arid deserts',
          'Tillage increases rainwater retention in topsoil',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 2 links higher soil organic carbon to extra rainwater retention and buffering against dry spells.',
      },
      {
        id: 'sp-rc-s-2',
        question: 'Why does intensive tillage trap farmers in rising input costs?',
        options: [
          'It depletes organic matter and water retention, forcing heavier fertilizer use',
          'It doubles the price of cover-crop seeds',
          'It prevents rainfall from reaching the ground',
          'It eliminates all atmospheric carbon',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 1 explains oxidation of organic matter leads farmers to compensate with heavier synthetic fertilizer doses.',
      },
      {
        id: 'sp-rc-s-3',
        question: 'Which practice is NOT listed as regenerative in Paragraph 2?',
        options: ['Bare-fallow cycling', 'Cover cropping', 'Zero-till seeding', 'Crop residue retention'],
        correctIndex: 0,
        explanation: 'Bare-fallow cycles are cited in Paragraph 1 as accelerating soil depletion.',
      },
      {
        id: 'sp-rc-s-4',
        question: 'The primary tone of the passage is:',
        options: ['Informative and analytical', 'Satirical', 'Belligerent', 'Speculative'],
        correctIndex: 0,
        explanation: 'Presents cause-and-effect agronomic mechanisms objectively.',
      },
    ],
  },
  {
    id: 'sp-di-revenue',
    pillar: 'quant',
    examTag: 'IBPS PO / CAT DI',
    title: 'Quarterly Digital Payments Volume (₹ Cr)',
    kind: 'di-chart',
    chartUnit: '₹ Cr',
    chartBars: [
      { label: 'Q1', value: 240 },
      { label: 'Q2', value: 300 },
      { label: 'Q3', value: 360 },
      { label: 'Q4', value: 450 },
    ],
    tableHeaders: ['Quarter', 'UPI (₹ Cr)', 'Cards (₹ Cr)', 'Total (₹ Cr)'],
    tableRows: [
      ['Q1', '160', '80', '240'],
      ['Q2', '210', '90', '300'],
      ['Q3', '270', '90', '360'],
      ['Q4', '350', '100', '450'],
    ],
    questions: [
      {
        id: 'sp-di-r-1',
        question: 'What was the percentage growth in Total Volume from Q1 to Q4?',
        options: ['87.5%', '75.0%', '62.5%', '90.0%'],
        correctIndex: 0,
        explanation: '(450 − 240) / 240 × 100 = 210 / 240 × 100 = 7/8 × 100 = 87.5%.',
      },
      {
        id: 'sp-di-r-2',
        question: 'In Q3, UPI accounted for what percentage of Total Volume?',
        options: ['75%', '70%', '80%', '66.67%'],
        correctIndex: 0,
        explanation: '270 / 360 × 100 = 3/4 × 100 = 75%.',
      },
      {
        id: 'sp-di-r-3',
        question: 'What is the ratio of total Cards volume across all 4 quarters to Q4 UPI volume?',
        options: ['36 : 35', '35 : 36', '9 : 10', '1 : 1'],
        correctIndex: 0,
        explanation: 'Total Cards = 80 + 90 + 90 + 100 = 360. Q4 UPI = 350 ⇒ 360 : 350 = 36 : 35.',
      },
      {
        id: 'sp-di-r-4',
        question: 'Which quarter recorded the highest absolute quarter-on-quarter increase in Total Volume?',
        options: ['Q4 (+90 Cr)', 'Q2 (+60 Cr)', 'Q3 (+60 Cr)', 'Q1'],
        correctIndex: 0,
        explanation: 'Q1→Q2: +60; Q2→Q3: +60; Q3→Q4: 450 − 360 = +90 Cr.',
      },
    ],
  },
  {
    id: 'sp-di-energy',
    pillar: 'quant',
    examTag: 'SSC CGL / CLAT QT',
    title: 'State Power Generation Mix (MW)',
    kind: 'di-chart',
    chartUnit: 'MW',
    chartBars: [
      { label: 'Solar', value: 450 },
      { label: 'Wind', value: 300 },
      { label: 'Hydro', value: 250 },
      { label: 'Thermal', value: 500 },
    ],
    tableHeaders: ['Source', 'Capacity (MW)', 'Share (%)', 'Target 2027 (MW)'],
    tableRows: [
      ['Solar', '450', '30%', '720'],
      ['Wind', '300', '20%', '450'],
      ['Hydro', '250', '16.67%', '300'],
      ['Thermal', '500', '33.33%', '400'],
    ],
    questions: [
      {
        id: 'sp-di-e-1',
        question: 'What is the combined share of Renewables (Solar + Wind + Hydro) in total current capacity?',
        options: ['66.67%', '60.0%', '50.0%', '75.0%'],
        correctIndex: 0,
        explanation: 'Total = 450+300+250+500 = 1500 MW. Renewables = 1000 MW ⇒ 1000/1500 = 66.67%.',
      },
      {
        id: 'sp-di-e-2',
        question: 'What is the planned percentage growth in Solar capacity by 2027?',
        options: ['60%', '50%', '45%', '75%'],
        correctIndex: 0,
        explanation: '(720 − 450) / 450 × 100 = 270 / 450 × 100 = 60%.',
      },
      {
        id: 'sp-di-e-3',
        question: 'In a pie chart of current capacity, what central angle represents Wind?',
        options: ['72°', '60°', '90°', '108°'],
        correctIndex: 0,
        explanation: 'Wind share = 20% ⇒ 20 × 3.6° = 72°.',
      },
      {
        id: 'sp-di-e-4',
        question: 'Find the ratio of 2027 Solar target to 2027 Thermal target:',
        options: ['9 : 5', '5 : 9', '3 : 2', '7 : 4'],
        correctIndex: 0,
        explanation: '720 : 400 = 72 : 40 = 9 : 5.',
      },
    ],
  },
  {
    id: 'sp-dilr-schedule',
    pillar: 'reasoning',
    examTag: 'CAT DILR / IBPS PO',
    title: '6-City Seminar Scheduling Matrix',
    kind: 'dilr-puzzle',
    paragraphs: [
      'Six speakers — A, B, C, D, E, and F — deliver seminars in 6 consecutive months: Jan, Feb, Mar, Apr, May, and Jun (one speaker per month).',
      'Clue 1: B speaks in a 30-day month, immediately before E.',
      'Clue 2: Exactly two speakers are scheduled between A and D, with A before D.',
      'Clue 3: C speaks in Jan. F does not speak in Jun.',
    ],
    tableHeaders: ['Month', 'Days', 'Constraint'],
    tableRows: [
      ['Jan', '31', 'C (Fixed)'],
      ['Feb', '28', '—'],
      ['Mar', '31', '—'],
      ['Apr', '30', '30-day candidate'],
      ['May', '31', '—'],
      ['Jun', '30', 'Not F'],
    ],
    questions: [
      {
        id: 'sp-dilr-s-1',
        question: 'Since B is in a 30-day month immediately before E, which month MUST B occupy?',
        options: ['April', 'June', 'February', 'March'],
        correctIndex: 0,
        explanation: '30-day months are April and June. June has no month after it for E, so B MUST be in April (and E in May).',
      },
      {
        id: 'sp-dilr-s-2',
        question: 'In which month does D speak?',
        options: ['June', 'May', 'March', 'February'],
        correctIndex: 0,
        explanation: 'With C=Jan, B=Apr, E=May, open slots are Feb, Mar, Jun. Mar(3) to Jun(6) has 2 gaps (Apr, May) ⇒ A=March, D=June!',
      },
      {
        id: 'sp-dilr-s-3',
        question: 'Who speaks in February?',
        options: ['F', 'A', 'D', 'E'],
        correctIndex: 0,
        explanation: 'Remaining open slot is February, occupied by F (matches "F not in June").',
      },
      {
        id: 'sp-dilr-s-4',
        question: 'How many speakers are scheduled between F and E?',
        options: ['Two (A and B)', 'One (B)', 'Three', 'None'],
        correctIndex: 0,
        explanation: 'F=Feb and E=May ⇒ March (A) and April (B) are between them (2 speakers).',
      },
    ],
  },
  {
    id: 'sp-dilr-floors',
    pillar: 'reasoning',
    examTag: 'IBPS PO / SBI PO',
    title: '5-Floor Apartment & Profession Puzzle',
    kind: 'dilr-puzzle',
    paragraphs: [
      'Five friends — P, Q, R, S, and T — live on floors 1 to 5 (1 = ground, 5 = top). Each has a unique profession: Doctor, Pilot, Chef, Lawyer, Teacher.',
      'Clue 1: The Pilot lives on Floor 4. R is a Lawyer and lives on Floor 1.',
      'Clue 2: P lives immediately above the Doctor. Q lives on an even floor.',
      'Clue 3: T is a Chef and lives on the topmost floor. S is not a Pilot.',
    ],
    tableHeaders: ['Floor', 'Person', 'Profession'],
    tableRows: [
      ['5 (Top)', 'T', 'Chef'],
      ['4', 'Q (Even)', 'Pilot'],
      ['3', 'P', 'Teacher'],
      ['2', 'S', 'Doctor'],
      ['1 (Ground)', 'R', 'Lawyer'],
    ],
    questions: [
      {
        id: 'sp-dilr-f-1',
        question: 'Who lives on Floor 4?',
        options: ['Q (Pilot)', 'S (Doctor)', 'P (Teacher)', 'T (Chef)'],
        correctIndex: 0,
        explanation: 'Pilot = Floor 4. Q lives on an even floor (2 or 4), and S is not Pilot; checking P above Doctor locks Floor 2 = S(Doctor), Floor 3 = P, Floor 4 = Q(Pilot).',
      },
      {
        id: 'sp-dilr-f-2',
        question: 'What is P’s profession?',
        options: ['Teacher', 'Doctor', 'Pilot', 'Lawyer'],
        correctIndex: 0,
        explanation: 'Only remaining profession for P on Floor 3 is Teacher.',
      },
      {
        id: 'sp-dilr-f-3',
        question: 'Who lives between R and P?',
        options: ['S (Doctor)', 'Q (Pilot)', 'T (Chef)', 'Nobody'],
        correctIndex: 0,
        explanation: 'R is on Floor 1, P is on Floor 3 ⇒ Floor 2 is S (Doctor).',
      },
      {
        id: 'sp-dilr-f-4',
        question: 'Which pair of (Floor, Person) is correctly matched?',
        options: ['Floor 2 — S', 'Floor 3 — Q', 'Floor 5 — P', 'Floor 1 — S'],
        correctIndex: 0,
        explanation: 'Floor 2 is occupied by S (Doctor).',
      },
    ],
  },
  {
    id: 'sp-rc-algo-fairness',
    pillar: 'english',
    examTag: 'CLAT / CAT VARC',
    title: 'Algorithmic Fairness & Due Process',
    kind: 'rc-passage',
    paragraphs: [
      'When municipal agencies deploy automated scoring tools to prioritize housing inspections or flag benefit claims, efficiency gains often mask an opacity problem: residents affected by an adverse score rarely know which variable tipped the scale.',
      'Legal scholars argue that procedural fairness does not require banning statistical models outright; instead, it demands contestable explanations—meaning citizens must receive plain-language reasons and a timely human review pathway.',
      'Critics inside vendors warn that exposing exact weights allows gaming. Regulators counter that high-stakes public decisions—unlike ad clicks—carry statutory due-process duties that outweigh proprietary secrecy.',
    ],
    questions: [
      {
        id: 'sp-rc-ai-1',
        question: 'What remedy do legal scholars propose in Paragraph 2?',
        options: [
          'Plain-language reasons and human review pathways',
          'A permanent global ban on all scoring algorithms',
          'Publishing raw source code only for ad networks',
          'Transferring housing inspections back to private vendors',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 2 explicitly calls for contestable explanations—plain-language reasons plus human review.',
      },
      {
        id: 'sp-rc-ai-2',
        question: 'Why do software vendors resist disclosing exact model weights?',
        options: [
          'They fear users could game the system',
          'They claim due-process duties forbid disclosure',
          'They believe human reviewers are slower than ads',
          'Municipal agencies prohibited explanations',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 3 notes vendors warn that exposing exact weights allows gaming.',
      },
      {
        id: 'sp-rc-ai-3',
        question: 'How do regulators distinguish public agency scoring from advertising systems?',
        options: [
          'Public decisions carry statutory due-process duties',
          'Ad clicks rely on human review',
          'Public agencies never use statistical models',
          'Advertising is regulated more strictly than housing',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 3 contrasts public decisions (statutory due-process duties) with ad clicks.',
      },
    ],
  },
  {
    id: 'sp-rc-sleep',
    pillar: 'english',
    examTag: 'CAT / CUET / CSAT',
    title: 'Circadian Architecture & Memory Consolidation',
    kind: 'rc-passage',
    paragraphs: [
      'Far from being a passive power-off mode, human sleep alternates between slow-wave stages and rapid eye movement (REM) cycles every ninety minutes. Slow-wave sleep transfers fragile daytime memories from the hippocampus to long-term neocortical networks.',
      'REM sleep then cross-links those newly stored facts with older concepts, which explains why stubborn problem breakthroughs frequently occur after a full night of rest rather than during midnight cramming.',
      'Pulling all-nighters before analytical exams backfires twice: prefrontal attention degrades sharply, and the consolidation transfer needed for complex transfer questions never completes.',
    ],
    questions: [
      {
        id: 'sp-rc-sl-1',
        question: 'Which brain role is attributed to slow-wave sleep?',
        options: [
          'Transferring fragile memories to long-term neocortical networks',
          'Triggering rapid eye movement every 10 minutes',
          'Replacing the hippocampus during waking hours',
          'Eliminating prefrontal attention permanently',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 1 states slow-wave sleep moves fragile memories to neocortical networks.',
      },
      {
        id: 'sp-rc-sl-2',
        question: 'Why does the author advise against all-nighters before analytical exams?',
        options: [
          'Attention drops and memory consolidation remains incomplete',
          'REM cycles stop forever after one sleepless night',
          'Cramming improves prefrontal attention too much',
          'Slow-wave sleep lasts longer than 90 minutes',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 3 cites sharp drop in prefrontal attention plus incomplete consolidation.',
      },
      {
        id: 'sp-rc-sl-3',
        question: 'What role does REM sleep play according to Paragraph 2?',
        options: [
          'Cross-linking new facts with older concepts',
          'Turning off the neocortex',
          'Preventing creative breakthroughs',
          'Shortening attention spans',
        ],
        correctIndex: 0,
        explanation: 'Paragraph 2 credits REM sleep with cross-linking new facts with existing knowledge.',
      },
    ],
  },
  {
    id: 'sp-di-ev-sales',
    pillar: 'quant',
    examTag: 'IBPS PO / SSC DI',
    title: 'EV Two-Wheeler Deliveries by Quarter (Thousands)',
    kind: 'di-chart',
    chartUnit: 'Thousand Units',
    chartBars: [
      { label: 'Q1', value: 40 },
      { label: 'Q2', value: 50 },
      { label: 'Q3', value: 75 },
      { label: 'Q4', value: 100 },
    ],
    questions: [
      {
        id: 'sp-di-ev-1',
        question: 'What is the percentage increase in deliveries from Q1 to Q3?',
        options: ['87.5%', '75%', '50%', '62.5%'],
        correctIndex: 0,
        explanation: 'Increase = 75 − 40 = 35 on base 40 ⇒ (35/40)×100 = 87.5%.',
      },
      {
        id: 'sp-di-ev-2',
        question: 'What is the ratio of combined Q1 + Q2 deliveries to Q4 deliveries?',
        options: ['9 : 10', '4 : 5', '3 : 4', '10 : 9'],
        correctIndex: 0,
        explanation: 'Q1 + Q2 = 40 + 50 = 90; Q4 = 100 ⇒ 90 : 100 = 9 : 10.',
      },
      {
        id: 'sp-di-ev-3',
        question: 'What is the quarterly average deliveries across the 4 quarters?',
        options: ['66.25k', '62.5k', '70k', '65k'],
        correctIndex: 0,
        explanation: 'Total = 40 + 50 + 75 + 100 = 265k ⇒ 265 / 4 = 66.25k.',
      },
    ],
  },
  {
    id: 'sp-di-expenses',
    pillar: 'quant',
    examTag: 'CAT / IBPS Mains DI',
    title: 'Quarterly Firm Revenue vs Operating Cost (₹ Crore)',
    kind: 'di-chart',
    tableHeaders: ['Department', 'Revenue (₹ Cr)', 'Cost (₹ Cr)', 'Headcount'],
    tableRows: [
      ['Cloud Ops', '120', '80', '40'],
      ['Fintech', '150', '100', '50'],
      ['EdTech', '90', '60', '30'],
      ['Logistics', '140', '110', '70'],
    ],
    questions: [
      {
        id: 'sp-di-exp-1',
        question: 'Which department achieved the highest profit-to-revenue margin %?',
        options: [
          'Three tied at 33.33% (Cloud, Fintech, EdTech)',
          'Logistics only',
          'Fintech strictly highest',
          'Cloud Ops strictly highest',
        ],
        correctIndex: 0,
        explanation: 'Cloud = 40/120 = 33.33%; Fintech = 50/150 = 33.33%; EdTech = 30/90 = 33.33%; Logistics = 30/140 ≈ 21.4%.',
      },
      {
        id: 'sp-di-exp-2',
        question: 'What is the Revenue per employee in Cloud Ops?',
        options: ['₹3 Cr', '₹2.5 Cr', '₹4 Cr', '₹2 Cr'],
        correctIndex: 0,
        explanation: '120 / 40 = ₹3 Cr per employee.',
      },
      {
        id: 'sp-di-exp-3',
        question: 'Total profit across all four departments combined equals:',
        options: ['₹150 Cr', '₹140 Cr', '₹120 Cr', '₹160 Cr'],
        correctIndex: 0,
        explanation: 'Total Rev = 500 Cr; Total Cost = 350 Cr ⇒ Profit = ₹150 Cr.',
      },
    ],
  },
  {
    id: 'sp-dilr-summit-2',
    pillar: 'reasoning',
    examTag: 'CAT DILR / IBPS PO',
    title: '4-Day Founder Summit Schedule',
    kind: 'dilr-puzzle',
    paragraphs: [
      'Four founders (Ananya, Bharat, Charu, Dev) speak on Monday, Tuesday, Wednesday, and Thursday across different cities (Delhi, Pune, Kochi, Jaipur).',
      'Clue 1: Charu speaks immediately before Dev and travels to Jaipur.',
      'Clue 2: Bharat speaks on Monday and does not visit Kochi or Pune.',
      'Clue 3: Ananya visits Pune.',
    ],
    tableHeaders: ['Day', 'Speaker', 'City'],
    tableRows: [
      ['Monday', 'Bharat', 'Delhi'],
      ['Tuesday', 'Ananya', 'Pune'],
      ['Wednesday', 'Charu', 'Jaipur'],
      ['Thursday', 'Dev', 'Kochi'],
    ],
    questions: [
      {
        id: 'sp-dilr-sch-1',
        question: 'Which city does Bharat speak in?',
        options: ['Delhi', 'Kochi', 'Pune', 'Jaipur'],
        correctIndex: 0,
        explanation: 'Bharat skips Kochi & Pune, and Charu takes Jaipur ⇒ Bharat takes Delhi.',
      },
      {
        id: 'sp-dilr-sch-2',
        question: 'On which day does Charu deliver her talk?',
        options: ['Wednesday', 'Tuesday', 'Monday', 'Thursday'],
        correctIndex: 0,
        explanation: 'Monday = Bharat; Charu-Dev must be adjacent, and Ananya = Tuesday leaves Wed-Thu for Charu-Dev.',
      },
      {
        id: 'sp-dilr-sch-3',
        question: 'Which city does Dev visit on Thursday?',
        options: ['Kochi', 'Delhi', 'Pune', 'Jaipur'],
        correctIndex: 0,
        explanation: 'After Delhi, Pune, Jaipur are taken, only Kochi remains for Dev.',
      },
    ],
  },
];
