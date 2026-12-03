import React from 'react';
import { SyllogismConceptSVG, SyllogismStatementSVG } from './SyllogismVennDiagram';
import { DynamicQuestionSVG } from './DynamicQuestionSVG';

interface SubjectSVGProps {
  svgKind: string;
  title?: string;
  statements?: string[];
  prompt?: string[];
}

/**
 * Universal responsive SVG explainer for Reasoning, Quantitative Aptitude, and English.
 * Strictly uses viewBox + w-full h-auto and semantic CSS variables across all 12 themes.
 */
export const SubjectConceptSVG: React.FC<SubjectSVGProps> = ({ svgKind, title, statements, prompt }) => {
  // Delegate Syllogism types & dynamic statements to the dedicated Venn engine
  if (svgKind.startsWith('syl-type-')) {
    return <SyllogismConceptSVG typeId={svgKind} />;
  }
  if (svgKind === 'syl-statement' && statements && statements.length > 0) {
    return <SyllogismStatementSVG statements={statements} caption={title || 'Solution Venn Diagram'} />;
  }

  const conceptFallback = (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>{title || 'Visual Blueprint'}</span>
        <span className="text-[var(--accent)]">Concept Diagram</span>
      </div>

      {/* REASONING: Seating Arrangement (Linear & Circular) */}
      {(svgKind === 'seating-linear' || svgKind === 'seating-circular') && (
        <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Seating Arrangement Blueprint">
          {/* Linear Row */}
          <text x="105" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Linear (Facing North)</text>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 25 + i * 36;
            return (
              <g key={i} className="vector-node">
                <rect x={x} y="55" width="28" height="28" rx="6" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 14} y="73" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
                  P{i + 1}
                </text>
                <line x1={x + 14} y1="55" x2={x + 14} y2="41" stroke="var(--emerald)" strokeWidth="1.5" />
                <polygon points={`${x + 11},43 ${x + 14},36 ${x + 17},43`} fill="var(--emerald)" />
              </g>
            );
          })}
          <text x="45" y="104" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">← Left</text>
          <text x="165" y="104" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Right →</text>

          <line x1="210" y1="20" x2="210" y2="150" stroke="var(--border-subtle)" strokeDasharray="3 3" />

          {/* Circular */}
          <text x="315" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Circular (Inward)</text>
          <circle cx="315" cy="85" r="46" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 315 + Math.cos(rad) * 46;
            const cy = 85 + Math.sin(rad) * 46;
            return (
              <g key={idx} className="vector-node">
                <circle cx={cx} cy={cy} r="11" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">
                  {String.fromCharCode(65 + idx)}
                </text>
              </g>
            );
          })}
          <text x="315" y="88" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)">CW = Left</text>
          <text x="210" y="172" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
            Facing Center: Right = Counter-Clockwise | Facing Outward: Right = Clockwise
          </text>
        </svg>
      )}

      {/* REASONING: Blood Relations Family Tree */}
      {svgKind === 'blood-tree' && (
        <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Blood Relations Family Tree">
          {/* Gen +1 */}
          <rect x="115" y="22" width="60" height="28" rx="7" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="145" y="40" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Father (+)</text>
          <line x1="175" y1="36" x2="245" y2="36" stroke="var(--emerald)" strokeWidth="2" />
          <text x="210" y="31" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)">Spouse ⇔</text>
          <circle cx="275" cy="36" r="18" fill="var(--accent-subtle)" stroke="var(--crimson)" strokeWidth="1.5" />
          <text x="275" y="40" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Mom (-)</text>

          {/* Vertical descent */}
          <line x1="210" y1="36" x2="210" y2="78" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="135" y1="78" x2="285" y2="78" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="135" y1="78" x2="135" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="285" y1="78" x2="285" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />

          {/* Gen 0 */}
          <rect x="95" y="96" width="80" height="28" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="135" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Son (+)</text>
          <text x="210" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">— Siblings —</text>
          <circle cx="285" cy="110" r="18" fill="var(--bg-surface)" stroke="var(--crimson)" strokeWidth="1.5" />
          <text x="285" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Sis (-)</text>

          <text x="210" y="168" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
            [Box = Male (+)]  |  (Circle = Female (-))  |  ⇔ Couple  |  — Sibling
          </text>
        </svg>
      )}

      {/* REASONING: Coding-Decoding & Series */}
      {(svgKind === 'coding-shift' || svgKind === 'series-diff') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Coding Shift and Series Difference Diagram">
          {['A(1)', 'C(3)', 'F(6)', 'J(10)', 'O(15)'].map((lbl, i) => {
            const x = 35 + i * 82;
            return (
              <g key={lbl} className="vector-node">
                <rect x={x} y="44" width="54" height="34" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 27} y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">{lbl}</text>
                {i < 4 && (
                  <>
                    <path d={`M ${x + 54} 61 Q ${x + 68} 34 ${x + 82} 61`} fill="none" stroke="var(--emerald)" strokeWidth="1.5" />
                    <text x={x + 68} y="34" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">+{i + 2}</text>
                  </>
                )}
              </g>
            );
          })}
          <rect x="40" y="106" width="340" height="36" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="210" y="128" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-code)">
            EJOTY = 5 · 10 · 15 · 20 · 25   |   Opposite Pair Sum = 27 (A↔Z, B↔Y)
          </text>
        </svg>
      )}

      {/* REASONING: Direction Sense & Pythagoras */}
      {svgKind === 'direction-compass' && (
        <svg viewBox="0 0 420 185" className="w-full h-auto" role="img" aria-label="Direction Compass and Pythagoras Triangle">
          {/* Compass */}
          <line x1="95" y1="26" x2="95" y2="146" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="35" y1="86" x2="155" y2="86" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="95" y="20" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">N</text>
          <text x="95" y="160" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">S</text>
          <text x="165" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">E</text>
          <text x="25" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">W</text>
          <circle cx="95" cy="86" r="5" fill="var(--accent)" />

          {/* Right Triangle */}
          <polygon points="235,136 355,136 355,46" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="295" y="152" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)">Base = 4</text>
          <text x="372" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)">3</text>
          <text x="282" y="82" textAnchor="middle" fill="var(--emerald)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">H = √(4²+3²) = 5</text>
        </svg>
      )}

      {/* REASONING: Order, Ranking & Inequalities */}
      {(svgKind === 'order-line' || svgKind === 'inequality-chain') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Order Ranking and Inequality Number Line">
          <line x1="35" y1="75" x2="385" y2="75" stroke="var(--border-strong)" strokeWidth="2" />
          <circle cx="210" cy="75" r="8" fill="var(--accent)" />
          <text x="210" y="55" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">Target (X)</text>
          <line x1="35" y1="95" x2="210" y2="95" stroke="var(--emerald)" strokeWidth="2" />
          <text x="122" y="112" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)">Left Rank (L)</text>
          <line x1="210" y1="122" x2="385" y2="122" stroke="var(--crimson)" strokeWidth="2" />
          <text x="298" y="138" textAnchor="middle" fill="var(--error-text)" fontSize="10" fontFamily="var(--font-code)">Right Rank (R)</text>
          <text x="210" y="164" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            Total = L + R − 1   |   Chain Rule: &gt; beats ≥ beats = (Same Direction)
          </text>
        </svg>
      )}

      {/* REASONING: Puzzles, Clocks/Cubes, Critical Reasoning, Data Sufficiency, Non-Verbal */}
      {(svgKind === 'puzzle-grid' ||
        svgKind === 'clock-cube' ||
        svgKind === 'critical-bridge' ||
        svgKind === 'ds-flow' ||
        svgKind === 'nonverbal-mirror') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Analytical Logic Blueprint">
          <rect x="24" y="34" width="108" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="78" y="58" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">PREMISE / CLUES</text>
          <text x="78" y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Anchor Fixed Facts</text>

          <line x1="132" y1="61" x2="156" y2="61" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="156,57 164,61 156,65" fill="var(--accent)" />

          <rect x="164" y="34" width="108" height="54" rx="10" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="218" y="58" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">BRIDGE / TEST</text>
          <text x="218" y="74" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-code)">Negate / Case Split</text>

          <line x1="272" y1="61" x2="296" y2="61" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="296,57 304,61 296,65" fill="var(--emerald)" />

          <rect x="304" y="34" width="92" height="54" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="350" y="58" textAnchor="middle" fill="var(--success-text)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">DEDUCTION</text>
          <text x="350" y="74" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)">100% Certain</text>

          <text x="210" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            Eliminate assumptions that introduce outside info or extreme absolutes
          </text>
        </svg>
      )}

      {/* QUANT: Arithmetic Bar Model (Percentages, Profit/Loss, Ratio, SI/CI, Averages) */}
      {(svgKind === 'quant-bar' || svgKind === 'quant-tsd' || svgKind === 'quant-work') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Quantitative Ratio and Rate Blueprint">
          <rect x="30" y="38" width="170" height="36" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="115" y="60" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">Base / CP / Principal (100%)</text>

          <rect x="210" y="38" width="180" height="36" rx="8" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="300" y="60" textAnchor="middle" fill="var(--success-text)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">Final / SP / Amount (+r%)</text>

          <rect x="30" y="96" width="360" height="44" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="210" y="122" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-code)">
            Multiplier = (1 ± r/100)  |  Work = Rate × Time  |  Distance = Speed × Time
          </text>
        </svg>
      )}

      {/* QUANT: Geometry, Mensuration, Algebra, Number System, P&C, DI */}
      {(svgKind === 'quant-geo' ||
        svgKind === 'quant-algebra' ||
        svgKind === 'quant-number' ||
        svgKind === 'quant-pc' ||
        svgKind === 'quant-di') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="Geometry Algebra and DI Blueprint">
          {/* Triangle + Circle */}
          <polygon points="45,132 155,132 100,40" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="100" cy="100" r="24" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="100" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Area = ½bh = rs</text>

          {/* Bar Chart DI */}
          {[42, 68, 54, 86].map((h, i) => (
            <rect
              key={i}
              x={225 + i * 38}
              y={132 - h}
              width="24"
              height={h}
              rx="4"
              fill={i === 3 ? 'var(--accent)' : 'var(--accent-subtle)'}
              stroke="var(--accent)"
              strokeWidth="1.2"
            />
          ))}
          <line x1="215" y1="132" x2="385" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="300" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">% Change = (Δ / Base) × 100</text>
        </svg>
      )}

      {/* ENGLISH: RC, Para-Jumbles, Cloze, Grammar, Vocabulary */}
      {(svgKind === 'english-rc' ||
        svgKind === 'english-pj' ||
        svgKind === 'english-grammar' ||
        svgKind === 'english-vocab') && (
        <svg viewBox="0 0 420 175" className="w-full h-auto" role="img" aria-label="English Verbal Structure Blueprint">
          <rect x="24" y="34" width="112" height="50" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="80" y="56" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">ANCHOR / ROOT</text>
          <text x="80" y="71" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">Subject / Main Idea</text>

          <line x1="136" y1="59" x2="162" y2="59" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="162,55 170,59 162,63" fill="var(--emerald)" />

          <rect x="170" y="34" width="112" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="226" y="56" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">CONNECTOR</text>
          <text x="226" y="71" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">Pronoun / Contrast</text>

          <line x1="282" y1="59" x2="306" y2="59" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="306,55 314,59 306,63" fill="var(--accent)" />

          <rect x="314" y="34" width="84" height="50" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="356" y="56" textAnchor="middle" fill="var(--success-text)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">TONE / FIT</text>
          <text x="356" y="71" textAnchor="middle" fill="var(--success-text)" fontSize="9" fontFamily="var(--font-code)">Verify Context</text>

          <text x="210" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            Mandatory Pairs (Pronoun → Noun)  |  Contrast Shifts (However / Yet)
          </text>
        </svg>
      )}
    </div>
  );

  if (prompt && prompt.length > 0) {
    return (
      <DynamicQuestionSVG
        svgKind={svgKind}
        prompt={prompt}
        title={title}
        fallback={conceptFallback}
      />
    );
  }

  return conceptFallback;
};
