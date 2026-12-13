import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FileSpreadsheet, Printer, Download, Search, Eye, EyeOff } from 'lucide-react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { SubjectConceptSVG } from '../VectorDiagrams/SubjectConceptSVG';
import { BlueprintCompassSVG } from '../VectorDiagrams/EditorialAccentSVGs';
import { VisualSvgAtlasPanel } from '../VectorDiagrams/ExplainerSvgRenderer';
import { BinaryText } from '../MotionBrew/binary-text';
import { ContourLines } from '../MotionBrew/contour-lines';
import { TOTAL_EXPLAINER_SVGS } from '../../data/svgExplainerCatalog';
import { viewTransitionVariants } from '../../lib/motionTokens';
import { showToast } from '../../services/toastService';

const CHEATSHEET_MARKDOWN = `# PRELIMS (RQE) Master Cheatsheets

## 1. Quantitative Aptitude
### Fraction <-> Percentage Ladder
- 1/2 = 50% | 1/3 = 33.33% | 1/4 = 25% | 1/5 = 20% | 1/6 = 16.67%
- 1/7 = 14.28% | 1/8 = 12.5% | 1/9 = 11.11% | 1/10 = 10% | 1/11 = 9.09%
- 1/12 = 8.33% | 1/15 = 6.67% | 1/16 = 6.25% | 3/8 = 37.5% | 5/8 = 62.5%

### Key Formulas
- CP / MP = (100 - D%) / (100 + P%)
- 2-Yr CI - SI = P(R/100)^2 | 3-Yr = P(R/100)^2 * (3 + R/100)
- Avg Speed (equal dist) = 2uv / (u + v) | km/h * 5/18 = m/s
- x + 1/x = k => x^2 + 1/x^2 = k^2 - 2, x^3 + 1/x^3 = k^3 - 3k
- Polygon Exterior = 360/n | Diagonals = n(n - 3)/2
- Cylinder = pi*r^2*h | Cone = (1/3)*pi*r^2*h | Sphere = (4/3)*pi*r^3

## 2. Reasoning
- All A are B = (100, 50) | Some = (50, 50) | No = (100, 100) | Some not = (50, 100)
- Only a few A are B = Some A are B + Some A are NOT B
- Valid Either-Or: (Some + No) OR (All + Some Not same order); NEVER All + No
- Clock Angle: |30H - 5.5M| (Mirror: 11:60 - T)
- Century Odd Days: 100->5, 200->3, 300->1, 400->0
- Painted Cube: 3-face=8, 2-face=12(n-2), 1-face=6(n-2)^2, 0-face=(n-2)^3
- EJOTY = 5, 10, 15, 20, 25 | Opposite Pair Sum = 27

## 3. English
- One of the + Plural Noun + Singular Verb
- As well as / Along with -> 1st Subject | Neither...nor / Either...or -> Nearest Subject
- No sooner ... than | Hardly / Scarcely ... when
- Senior / Junior / Prefer -> always "to"
- Lest -> always followed by "should"
- A number of = Plural verb | The number of = Singular verb
- Type 3 Conditional: If + had + V3 => would have + V3
`;

export const CheatsheetsView: React.FC = () => {
  const [tab, setTab] = useState<'reasoning' | 'quant' | 'english' | 'atlas'>('quant');
  const [search, setSearch] = useState('');
  const [selfTest, setSelfTest] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const q = search.trim().toLowerCase();
  const matches = (text: string) => !q || text.toLowerCase().includes(q);

  const exportMarkdown = () => {
    const blob = new Blob([CHEATSHEET_MARKDOWN], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prelims-rqe-cheatsheets.md';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported prelims-rqe-cheatsheets.md', 'success');
  };

  const quantVisible = {
    fractions: matches('fraction percentage ladder 1/2 1/7 1/8 3/8 5/8'),
    squares: matches('squares cubes 11 12 13 14 15 16 17 25 1728'),
    formulas: matches('arithmetic algebra mensuration cp mp ci si average speed polygon cylinder cone sphere'),
    visual: matches('geometry di quick visual'),
  };

  const reasoningVisible = {
    syllogism: matches('syllogism 100-50 either-or only a few some no all'),
    clocks: matches('clocks calendars cubes ejoty angle mirror odd days painted cube inequalities'),
    visuals: matches('syllogism seating circular rules venn'),
  };

  const englishVisible = {
    grammar: matches('grammar sva one of neither nor no sooner hardly senior prefer lest number conditional dangling modifier'),
    vocab: matches('confusables roots legal maxims affect effect disinterested elicit bona fide de facto prima facie ultra vires'),
  };

  return (
    <div className="space-y-6">
      <ContourLines
        color="var(--border-strong)"
        lines={12}
        speed={0.8}
        className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <BlueprintCompassSVG className="w-12 h-12 shrink-0 hidden sm:block" />
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[var(--accent)]">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>High-Yield Reference &amp; Visual Blueprints</span>
              </div>
              <BinaryText
                text="RQE Master Cheatsheets"
                as="h1"
                className="text-2xl font-black tracking-tight text-[var(--text-primary)] mt-1"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 print:hidden">
            <button
              type="button"
              onClick={() => {
                setSelfTest((s) => !s);
                setRevealedKeys({});
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono cursor-pointer transition-colors btn-tactile ${
                selfTest
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                  : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {selfTest ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{selfTest ? 'Reveal Values' : 'Self-Test Values'}</span>
            </button>
            <button
              type="button"
              onClick={exportMarkdown}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-primary)] cursor-pointer btn-tactile"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export .md</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <SlidingSegmentedControl
            layoutGroupId="cheatsheet-tab"
            value={tab}
            onChange={setTab}
            options={[
              { id: 'reasoning', label: 'Reasoning (R)' },
              { id: 'quant', label: 'Quantitative (Q)' },
              { id: 'english', label: 'English (E)' },
              { id: 'atlas', label: 'Visual SVG Atlas', count: TOTAL_EXPLAINER_SVGS },
            ]}
          />

          <div className="relative min-w-[200px] flex-1 max-w-xs">
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter formulas & rules..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </ContourLines>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {tab === 'quant' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {quantVisible.fractions && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Fraction ↔ Percentage Ladder (1/2 to 1/16)
              </h2>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                {[
                  ['1/2', '50%'], ['1/3', '33.33%'], ['1/4', '25%'],
                  ['1/5', '20%'], ['1/6', '16.67%'], ['1/7', '14.28%'],
                  ['1/8', '12.5%'], ['1/9', '11.11%'], ['1/10', '10%'],
                  ['1/11', '9.09%'], ['1/12', '8.33%'], ['1/15', '6.67%'],
                  ['1/16', '6.25%'], ['3/8', '37.5%'], ['5/8', '62.5%'],
                ].map(([f, p]) => {
                  const isHidden = selfTest && !revealedKeys[f];
                  return (
                    <button
                      key={f}
                      type="button"
                      onClick={() =>
                        selfTest && setRevealedKeys((prev) => ({ ...prev, [f]: !prev[f] }))
                      }
                      className={`p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex justify-between text-left ${
                        selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                      }`}
                    >
                      <span className="text-[var(--accent)] font-bold">{f}</span>
                      <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}>
                        {p}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {quantVisible.squares && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Squares (11²–25²) &amp; Cubes (1³–12³)
              </h2>
              <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-[var(--text-secondary)]">
                  <div className="text-[10px] uppercase text-[var(--accent)] font-bold">Squares</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      ['11²', '121'], ['12²', '144'], ['13²', '169'], ['14²', '196'],
                      ['15²', '225'], ['16²', '256'], ['17²', '289'], ['18²', '324'],
                      ['19²', '361'], ['21²', '441'], ['23²', '529'], ['25²', '625'],
                    ].map(([base, val]) => {
                      const key = `sq-${base}`;
                      const isHidden = selfTest && !revealedKeys[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                          className={`px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex justify-between text-left ${
                            selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                          }`}
                        >
                          <span className="text-[var(--accent)] font-bold">{base}</span>
                          <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}>
                            {val}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-[var(--text-secondary)]">
                  <div className="text-[10px] uppercase text-[var(--accent)] font-bold">Cubes</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      ['2³', '8'], ['3³', '27'], ['4³', '64'], ['5³', '125'],
                      ['6³', '216'], ['7³', '343'], ['8³', '512'], ['9³', '729'],
                      ['10³', '1000'], ['11³', '1331'], ['12³', '1728'],
                    ].map(([base, val]) => {
                      const key = `cu-${base}`;
                      const isHidden = selfTest && !revealedKeys[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                          className={`px-2 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex justify-between text-left ${
                            selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                          }`}
                        >
                          <span className="text-[var(--accent)] font-bold">{base}</span>
                          <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}>
                            {val}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {quantVisible.formulas && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Arithmetic, Algebra &amp; Mensuration Formulas
              </h2>
              <ul className="space-y-2 text-xs font-mono text-[var(--text-secondary)]">
                <li>• CP / MP = (100 − D%) / (100 + P%)</li>
                <li>• 2-Year CI − SI = P(R/100)² | 3-Year = P(R/100)²(3 + R/100)</li>
                <li>• Avg Speed (equal dist) = 2uv / (u + v) | km/h × 5/18 = m/s</li>
                <li>• x + 1/x = k ⇒ x² + 1/x² = k² − 2, x³ + 1/x³ = k³ − 3k</li>
                <li>• Polygon Exterior = 360°/n | Diagonals = n(n − 3)/2</li>
                <li>• Cylinder = πr²h | Cone = ⅓πr²h | Sphere = ⁴⁄₃πr³</li>
              </ul>
            </div>
          )}

          {quantVisible.visual && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Geometry, Number System &amp; DI Quick Visuals
              </h2>
              <SubjectConceptSVG svgKind="quant-geo" title="Geometry & Mensuration Blueprint" />
              <SubjectConceptSVG svgKind="quant-di" title="Data Interpretation Pie & Bar" />
              <SubjectConceptSVG svgKind="quant-number" title="Unit Digit Cyclicity & HCF/LCM" />
            </div>
          )}
        </div>
      )}

      {tab === 'reasoning' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {reasoningVisible.syllogism && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Syllogism 100-50 &amp; Either-Or Cheat Table
              </h2>
              <div className="space-y-2 text-xs leading-relaxed font-mono">
                {[
                  ['All A are B / Some A are B', '(100, 50) / (50, 50)'],
                  ['No A is B / Some A not B', '(100, 100) / (50, 100)'],
                  ['Only a few A are B', 'Some A are B + Some A are NOT B'],
                  ['Only A are B', 'All B are A (B locked exclusively to A)'],
                  ['Valid Either-Or', '(Some + No) OR (All + Some Not same order)'],
                  ['INVALID Either-Or', 'All + No (Always Neither!)'],
                ].map(([prompt, rule], idx) => {
                  const key = `syl-${idx}`;
                  const isHidden = selfTest && !revealedKeys[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className={`w-full p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-left ${
                        selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                      }`}
                    >
                      <span className="text-[var(--accent)] font-bold">{prompt}</span>
                      <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}>
                        {rule}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {reasoningVisible.clocks && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Clocks, Calendars, Cubes &amp; EJOTY
              </h2>
              <div className="space-y-2 text-xs leading-relaxed font-mono">
                {[
                  ['Clock Angle / Mirror', 'θ = |30H − 5.5M| | Mirror: 11:60 − T'],
                  ['Century Odd Days', '100→5, 200→3, 300→1, 400→0'],
                  ['Painted Cube (n×n×n)', '3-face=8, 2-face=12(n−2), 1-face=6(n−2)², 0-face=(n−2)³'],
                  ['EJOTY / Opposite Pair', '5, 10, 15, 20, 25 | Opposite Pair Sum = 27'],
                  ['Inequalities Priority', 'Strict (>) > Inclusive (≥) > Equal (=)'],
                ].map(([prompt, rule], idx) => {
                  const key = `clk-${idx}`;
                  const isHidden = selfTest && !revealedKeys[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className={`w-full p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-left ${
                        selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                      }`}
                    >
                      <span className="text-[var(--accent)] font-bold">{prompt}</span>
                      <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}>
                        {rule}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {reasoningVisible.visuals && (
            <>
              <SubjectConceptSVG svgKind="syl-type-4" title="Only a Few & Only Blueprint" />
              <SubjectConceptSVG svgKind="seating-circular" title="Seating & Circular Rules" />
              <SubjectConceptSVG svgKind="inequality-chain" title="Inequality Sign Priority Ladder" />
              <SubjectConceptSVG svgKind="series-diff" title="Series Difference Pyramid" />
            </>
          )}
        </div>
      )}

      {tab === 'english' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {englishVisible.grammar && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Top 10 High-Frequency Grammar Rules
              </h2>
              <div className="space-y-2 text-xs leading-relaxed">
                {[
                  ['1. One of the + ...', 'Plural Noun + Singular Verb'],
                  ['2. As well as / Along with', 'Verb agrees with 1st Subject'],
                  ['3. Neither...nor / Either...or', 'Verb agrees with Nearest Subject'],
                  ['4. No sooner / Hardly / Scarcely', 'No sooner ... than | Hardly / Scarcely ... when'],
                  ['5. Senior / Junior / Prefer', 'Always take "to" (never "than")'],
                  ['6. Lest', 'Always followed by "should" (never "not")'],
                  ['7. A number of vs The number of', 'A number of = Plural verb; The number of = Singular verb'],
                  ['8. Type 3 Conditional', 'If + had + V3 ⇒ would have + V3'],
                  ['9. Dangling Modifier', 'Doer of opening "-ing" phrase must touch the comma'],
                  ['10. Drop Redundancies', 'No "return back", "repeat again", "revert back", "cousin brother"'],
                ].map(([cue, rule], idx) => {
                  const key = `gram-${idx}`;
                  const isHidden = selfTest && !revealedKeys[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className={`w-full p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-left ${
                        selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                      }`}
                    >
                      <strong className="text-[var(--text-primary)]">{cue}</strong>
                      <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}>
                        {rule}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {englishVisible.vocab && (
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Confusables, Roots &amp; Legal Maxims
              </h2>
              <div className="space-y-2 text-xs leading-relaxed font-mono">
                {[
                  ['Affect vs Effect', 'Affect (Verb: influence) vs Effect (Noun: result)'],
                  ['Disinterested vs Uninterested', 'Disinterested (Impartial) vs Uninterested (Bored)'],
                  ['Elicit vs Illicit', 'Elicit (Draw out) vs Illicit (Illegal)'],
                  ['Bona fide vs Mala fide', 'Bona fide (Good faith) vs Mala fide (Bad faith)'],
                  ['De facto vs De jure', 'De facto (In fact) vs De jure (By law)'],
                  ['Prima facie / Ultra vires', 'At first sight / Beyond powers'],
                  ['Key Roots', 'Bene=Good, Mal=Bad, Chron=Time, Loq=Speak, Omni=All'],
                ].map(([term, meaning], idx) => {
                  const key = `voc-${idx}`;
                  const isHidden = selfTest && !revealedKeys[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => selfTest && setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }))}
                      className={`w-full p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-left ${
                        selfTest ? 'cursor-pointer hover:border-[var(--accent)]' : 'cursor-default'
                      }`}
                    >
                      <span className="text-[var(--accent)] font-bold">{term}</span>
                      <span className={isHidden ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'}>
                        {meaning}
                      </span>
                    </button>
                  );
                })}
              </div>
              <SubjectConceptSVG svgKind="english-pj" title="Para-Jumble & RC Structure" />
              <SubjectConceptSVG svgKind="english-rc" title="Reading Comprehension Funnel" />
              <SubjectConceptSVG svgKind="english-vocab" title="Vocabulary Root Morphology" />
            </div>
          )}
        </div>
      )}

      {tab === 'atlas' && <VisualSvgAtlasPanel />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
