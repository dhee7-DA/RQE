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
 * Uses max-w-[440px] mx-auto + viewBox + w-full h-auto so diagrams stay crisp and never leak text.
 */
export const SubjectConceptSVG: React.FC<SubjectSVGProps> = ({ svgKind, title, statements, prompt }) => {
  if (svgKind.startsWith('syl-type-')) {
    return <SyllogismConceptSVG typeId={svgKind} />;
  }
  if (svgKind === 'syl-statement' && statements && statements.length > 0) {
    return <SyllogismStatementSVG statements={statements} caption={title || 'Solution Venn Diagram'} />;
  }

  const conceptFallback = (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-3.5 sm:p-4 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>{title || 'Visual Blueprint'}</span>
        <span className="text-[var(--accent)]">Concept Diagram</span>
      </div>

      {/* REASONING: Seating Arrangement (Linear & Circular) */}
      {(svgKind === 'seating-linear' || svgKind === 'seating-circular') && (
        <svg viewBox="0 0 460 170" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Seating Arrangement Blueprint">
          <text x="115" y="16" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Linear (Facing North)</text>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 28 + i * 36;
            return (
              <g key={i} className="vector-node">
                <rect x={x} y="50" width="28" height="28" rx="6" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 14} y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
                  P{i + 1}
                </text>
                <line x1={x + 14} y1="50" x2={x + 14} y2="36" stroke="var(--emerald)" strokeWidth="1.5" />
                <polygon points={`${x + 11},38 ${x + 14},31 ${x + 17},38`} fill="var(--emerald)" />
              </g>
            );
          })}
          <text x="48" y="96" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">← Left</text>
          <text x="172" y="96" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">Right →</text>

          <line x1="230" y1="18" x2="230" y2="136" stroke="var(--border-subtle)" strokeDasharray="3 3" />

          <text x="345" y="16" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Circular (Inward)</text>
          <circle cx="345" cy="78" r="42" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 345 + Math.cos(rad) * 42;
            const cy = 78 + Math.sin(rad) * 42;
            return (
              <g key={idx} className="vector-node">
                <circle cx={cx} cy={cy} r="10.5" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                  {String.fromCharCode(65 + idx)}
                </text>
              </g>
            );
          })}
          <text x="345" y="81" textAnchor="middle" fill="var(--emerald)" fontSize="8.5" fontFamily="var(--font-code)">CW = Left</text>
          <text x="230" y="156" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Center: Right = CCW  |  Outside: Right = CW
          </text>
        </svg>
      )}

      {/* REASONING: Blood Relations Family Tree */}
      {svgKind === 'blood-tree' && (
        <svg viewBox="0 0 460 165" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Blood Relations Family Tree">
          <rect x="120" y="18" width="68" height="28" rx="7" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="154" y="36" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Father (+)</text>
          <line x1="188" y1="32" x2="272" y2="32" stroke="var(--emerald)" strokeWidth="2" />
          <text x="230" y="26" textAnchor="middle" fill="var(--emerald)" fontSize="8.5" fontFamily="var(--font-code)">Spouse ⇔</text>
          <circle cx="298" cy="32" r="20" fill="var(--accent-subtle)" stroke="var(--crimson)" strokeWidth="1.5" />
          <text x="298" y="36" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Mom (-)</text>

          <line x1="230" y1="32" x2="230" y2="70" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="150" y1="70" x2="310" y2="70" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="150" y1="70" x2="150" y2="88" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="310" y1="70" x2="310" y2="88" stroke="var(--border-strong)" strokeWidth="1.5" />

          <rect x="112" y="88" width="76" height="28" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="150" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Son (+)</text>
          <text x="230" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">— Siblings —</text>
          <circle cx="310" cy="102" r="19" fill="var(--bg-surface)" stroke="var(--crimson)" strokeWidth="1.5" />
          <text x="310" y="106" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Sis (-)</text>

          <text x="230" y="150" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            [Box = Male +]  (Circle = Female -)  ⇔ Couple
          </text>
        </svg>
      )}

      {/* REASONING: Coding-Decoding & Series */}
      {(svgKind === 'coding-shift' || svgKind === 'series-diff') && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Coding Shift and Series Difference Diagram">
          {['A(1)', 'C(3)', 'F(6)', 'J(10)', 'O(15)'].map((lbl, i) => {
            const x = 34 + i * 86;
            return (
              <g key={lbl} className="vector-node">
                <rect x={x} y="38" width="52" height="32" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 26} y="58" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">{lbl}</text>
                {i < 4 && (
                  <>
                    <path d={`M ${x + 52} 54 Q ${x + 69} 28 ${x + 86} 54`} fill="none" stroke="var(--emerald)" strokeWidth="1.5" />
                    <text x={x + 69} y="28" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">+{i + 2}</text>
                  </>
                )}
              </g>
            );
          })}
          <rect x="24" y="94" width="412" height="34" rx="9" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="230" y="115" textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-code)">
            EJOTY = 5·10·15·20·25  |  Opposite Sum = 27 (A↔Z)
          </text>
        </svg>
      )}

      {/* REASONING: Direction Sense & Pythagoras */}
      {svgKind === 'direction-compass' && (
        <svg viewBox="0 0 460 165" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Direction Compass and Pythagoras Triangle">
          <line x1="100" y1="24" x2="100" y2="136" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="44" y1="80" x2="156" y2="80" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="100" y="18" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">N</text>
          <text x="100" y="150" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">S</text>
          <text x="166" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">E</text>
          <text x="32" y="84" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">W</text>
          <circle cx="100" cy="80" r="5" fill="var(--accent)" />

          <polygon points="240,126 375,126 375,40" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="307" y="142" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)">Base = 4</text>
          <text x="394" y="86" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)">3</text>
          <text x="292" y="74" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">H = √(4²+3²) = 5</text>
        </svg>
      )}

      {/* REASONING: Order, Ranking & Inequalities */}
      {(svgKind === 'order-line' || svgKind === 'inequality-chain') && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Order Ranking and Inequality Number Line">
          <line x1="40" y1="60" x2="420" y2="60" stroke="var(--border-strong)" strokeWidth="2" />
          <circle cx="230" cy="60" r="8" fill="var(--accent)" />
          <text x="230" y="42" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Target (X)</text>
          <line x1="40" y1="80" x2="230" y2="80" stroke="var(--emerald)" strokeWidth="2" />
          <text x="135" y="96" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)">Left Rank (L)</text>
          <line x1="230" y1="104" x2="420" y2="104" stroke="var(--crimson)" strokeWidth="2" />
          <text x="325" y="120" textAnchor="middle" fill="var(--error-text)" fontSize="9.5" fontFamily="var(--font-code)">Right Rank (R)</text>
          <text x="230" y="142" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Total = L + R − 1  |  Priority: &gt; beats ≥ beats =
          </text>
        </svg>
      )}

      {/* REASONING: Puzzles & Critical Reasoning */}
      {(svgKind === 'puzzle-grid' || svgKind === 'critical-bridge') && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Analytical Logic Blueprint">
          <rect x="24" y="24" width="118" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="83" y="46" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">PREMISE / CLUES</text>
          <text x="83" y="61" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Anchor Fixed Facts</text>

          <line x1="142" y1="49" x2="164" y2="49" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="164,45 171,49 164,53" fill="var(--accent)" />

          <rect x="171" y="24" width="118" height="50" rx="10" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">BRIDGE / TEST</text>
          <text x="230" y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">Negate / Case Split</text>

          <line x1="289" y1="49" x2="311" y2="49" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="311,45 318,49 311,53" fill="var(--emerald)" />

          <rect x="318" y="24" width="118" height="50" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="377" y="46" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">DEDUCTION</text>
          <text x="377" y="61" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">100% Certain</text>

          <text x="230" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Eliminate outside assumptions &amp; extreme absolutes
          </text>
        </svg>
      )}

      {/* REASONING: Clocks & Painted Cubes */}
      {svgKind === 'clock-cube' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Clock Angle and Painted Cube Visual">
          {/* Clock dial */}
          <circle cx="115" cy="70" r="46" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="115" y1="70" x2="115" y2="34" stroke="var(--text-primary)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="115" y1="70" x2="147" y2="70" stroke="var(--emerald)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="115" cy="70" r="3" fill="var(--accent)" />
          <text x="115" y="134" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            θ = |30H − 5.5M|
          </text>

          {/* Painted 3x3 cube face */}
          <rect x="255" y="24" width="90" height="90" rx="6" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <line x1="285" y1="24" x2="285" y2="114" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="315" y1="24" x2="315" y2="114" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="255" y1="54" x2="345" y2="54" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="255" y1="84" x2="345" y2="84" stroke="var(--border-strong)" strokeWidth="1.2" />
          <rect x="285" y="54" width="30" height="30" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.2" />
          <text x="300" y="72" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">1-Face</text>
          <text x="300" y="134" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Corners = 8 (3-face) · Core = (n−2)³
          </text>
        </svg>
      )}

      {/* REASONING: Data Sufficiency Flowchart */}
      {svgKind === 'ds-flow' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Data Sufficiency Decision Flow">
          <rect x="20" y="22" width="120" height="46" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="80" y="43" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">CHECK (I) ALONE</text>
          <text x="80" y="58" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Hide Statement II</text>

          <line x1="140" y1="45" x2="165" y2="45" stroke="var(--accent)" strokeWidth="1.5" />
          <rect x="165" y="22" width="120" height="46" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="225" y="43" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">CHECK (II) ALONE</text>
          <text x="225" y="58" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Forget Statement I</text>

          <line x1="285" y1="45" x2="310" y2="45" stroke="var(--emerald)" strokeWidth="1.5" />
          <rect x="310" y="22" width="130" height="46" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="375" y="43" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">COMBINE I + II</text>
          <text x="375" y="58" textAnchor="middle" fill="var(--success-text)" fontSize="8" fontFamily="var(--font-code)">Only if both failed</text>

          <text x="230" y="106" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Goal: 1 UNIQUE answer (x² = 9 fails: +3 vs −3!)
          </text>
        </svg>
      )}

      {/* REASONING: Non-Verbal Mirror & Paper Unfolding */}
      {svgKind === 'nonverbal-mirror' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Mirror Reflection and Paper Fold">
          <text x="85" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="34" fontFamily="var(--font-code)" fontWeight="800">b</text>
          <line x1="128" y1="24" x2="128" y2="104" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="171" y="72" textAnchor="middle" fill="var(--accent)" fontSize="34" fontFamily="var(--font-code)" fontWeight="800">d</text>
          <text x="128" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Mirror swaps L↔R</text>

          <rect x="275" y="22" width="84" height="84" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1="317" y1="22" x2="317" y2="106" stroke="var(--accent)" strokeDasharray="3 3" />
          <line x1="275" y1="64" x2="359" y2="64" stroke="var(--accent)" strokeDasharray="3 3" />
          <circle cx="296" cy="43" r="5" fill="var(--emerald)" />
          <circle cx="338" cy="43" r="5" fill="var(--emerald)" />
          <circle cx="296" cy="85" r="5" fill="var(--emerald)" />
          <circle cx="338" cy="85" r="5" fill="var(--emerald)" />
          <text x="317" y="124" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">2 folds ⇒ 4 symmetric holes</text>
        </svg>
      )}

      {/* QUANT: Arithmetic Bar Model */}
      {svgKind === 'quant-bar' && (
        <svg viewBox="0 0 460 135" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Quantitative Ratio and Rate Blueprint">
          <rect x="20" y="22" width="200" height="36" rx="9" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="120" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            Base / CP / Principal (100%)
          </text>

          <rect x="240" y="22" width="200" height="36" rx="9" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="340" y="44" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            Final / SP / Amount (+r%)
          </text>

          <rect x="20" y="76" width="420" height="38" rx="9" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="230" y="99" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-code)">
            Multiplier = (1 ± r/100)  |  +1/n more ⇒ −1/(n+1) less
          </text>
        </svg>
      )}

      {/* QUANT: Time & Work LCM Visual */}
      {svgKind === 'quant-work' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Time and Work LCM Bar Visual">
          <rect x="24" y="18" width="412" height="28" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="230" y="36" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            Total Work = LCM(10, 15) = 30 Chocolate Units
          </text>
          <rect x="24" y="56" width="248" height="26" rx="7" fill="var(--accent-subtle)" stroke="var(--border-strong)" />
          <text x="148" y="73" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)">
            Worker A (10d) → 3 units/day
          </text>
          <rect x="278" y="56" width="158" height="26" rx="7" fill="var(--success-bg)" stroke="var(--success-border)" />
          <text x="357" y="73" textAnchor="middle" fill="var(--success-text)" fontSize="9" fontFamily="var(--font-code)">
            Worker B (15d) → 2/day
          </text>
          <text x="230" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Combined Rate = 3 + 2 = 5 units/day ⇒ 30 ÷ 5 = 6 days
          </text>
        </svg>
      )}

      {/* QUANT: TSD Trains & Boats Relative Speed */}
      {svgKind === 'quant-tsd' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Trains and Boats Relative Speed">
          <rect x="24" y="20" width="195" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="121" y="42" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">OPPOSITE → ← ADD</text>
          <text x="121" y="59" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">v₁ + v₂  |  Down = b + s</text>

          <rect x="241" y="20" width="195" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="338" y="42" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">SAME → → SUBTRACT</text>
          <text x="338" y="59" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">|v₁ − v₂|  |  Up = b − s</text>

          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            km/h × 5/18 = m/s  |  Avg Speed (equal dist) = 2uv / (u + v)
          </text>
        </svg>
      )}

      {/* QUANT: Algebra & Progressions */}
      {svgKind === 'quant-algebra' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Algebra Quadratics and Identities">
          <line x1="35" y1="88" x2="185" y2="88" stroke="var(--border-strong)" strokeWidth="1.4" />
          <path d="M 55 24 Q 110 130 165 24" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
          <circle cx="77" cy="88" r="4" fill="var(--emerald)" />
          <circle cx="143" cy="88" r="4" fill="var(--emerald)" />
          <text x="110" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">α+β = −b/a · αβ = c/a</text>

          <rect x="220" y="24" width="215" height="66" rx="10" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="327" y="48" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
            x + 1/x = k ⇒ x² + 1/x² = k² − 2
          </text>
          <text x="327" y="69" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-code)">
            AP: a + (n−1)d  |  S∞ = a / (1−r)
          </text>
        </svg>
      )}

      {/* QUANT: P&C and Probability */}
      {svgKind === 'quant-pc' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Permutation vs Combination Blueprint">
          <rect x="24" y="24" width="196" height="54" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="122" y="46" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">nPr — ORDER MATTERS</text>
          <text x="122" y="63" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">AB ≠ BA  |  Circular = (n−1)!</text>

          <rect x="240" y="24" width="196" height="54" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="338" y="46" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">nCr — TEAM SELECTION</text>
          <text x="338" y="63" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">AB = BA  |  Handshakes = n(n−1)/2</text>

          <text x="230" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Probability: P(At least 1) = 1 − P(None)
          </text>
        </svg>
      )}

      {/* QUANT: Geometry, Mensuration, Number System, DI */}
      {(svgKind === 'quant-geo' ||
        svgKind === 'quant-number' ||
        svgKind === 'quant-di') && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Geometry Number System and DI Blueprint">
          <polygon points="50,115 160,115 105,28" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="105" cy="84" r="22" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="105" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">Area = ½bh | Cone = ⅓πr²h</text>

          {[36, 62, 48, 80].map((h, i) => (
            <rect
              key={i}
              x={245 + i * 40}
              y={115 - h}
              width="24"
              height={h}
              rx="4"
              fill={i === 3 ? 'var(--accent)' : 'var(--accent-subtle)'}
              stroke="var(--accent)"
              strokeWidth="1.2"
            />
          ))}
          <line x1="230" y1="115" x2="410" y2="115" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="320" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">360° = 100% Pie · First×Sec = HCF×LCM</text>
        </svg>
      )}

      {/* ENGLISH: Grammar SVA & Preposition Rules */}
      {svgKind === 'english-grammar' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="English Subject Verb Agreement Diagram">
          <rect x="24" y="22" width="200" height="52" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="124" y="44" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Along with / As well as</text>
          <text x="124" y="60" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">Verb matches 1st Subject</text>

          <rect x="236" y="22" width="200" height="52" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="336" y="44" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Neither...nor / Either...or</text>
          <text x="336" y="60" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">Verb matches Nearest Subject</text>

          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            One of the + Plural Noun + Singular Verb  |  Senior / Prefer → TO
          </text>
        </svg>
      )}

      {/* ENGLISH: RC, Para-Jumbles, Vocabulary */}
      {(svgKind === 'english-rc' ||
        svgKind === 'english-pj' ||
        svgKind === 'english-vocab') && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="English Verbal Structure Blueprint">
          <rect x="24" y="24" width="118" height="48" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="83" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">ANCHOR / ROOT</text>
          <text x="83" y="60" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Subject / Main Idea</text>

          <line x1="142" y1="48" x2="164" y2="48" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="164,44 171,48 164,52" fill="var(--emerald)" />

          <rect x="171" y="24" width="118" height="48" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="230" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">CONNECTOR</text>
          <text x="230" y="60" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Pronoun / Contrast</text>

          <line x1="289" y1="48" x2="311" y2="48" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="311,44 318,48 311,52" fill="var(--accent)" />

          <rect x="318" y="24" width="118" height="48" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="377" y="45" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">TONE / FIT</text>
          <text x="377" y="60" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">Verify Context</text>

          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Noun → Pronoun Pairs  |  Contrast Shifts (However / Yet)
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
