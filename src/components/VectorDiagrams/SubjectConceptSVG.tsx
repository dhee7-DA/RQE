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

      {/* REASONING: Linear Seating Arrangement */}
      {svgKind === 'seating-linear' && (
        <svg viewBox="0 0 460 165" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Linear Seating Arrangement Blueprint">
          <text x="230" y="18" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            LINEAR ROW — NORTH FACING vs SOUTH FACING
          </text>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = 44 + i * 64;
            const isSouth = i >= 3;
            return (
              <g key={i} className="vector-node">
                <rect x={x} y="56" width="40" height="32" rx="7" fill={isSouth ? 'var(--bg-surface)' : 'var(--accent-subtle)'} stroke={isSouth ? 'var(--crimson)' : 'var(--accent)'} strokeWidth="1.5" />
                <text x={x + 20} y="76" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
                  P{i + 1}
                </text>
                {isSouth ? (
                  <>
                    <line x1={x + 20} y1="88" x2={x + 20} y2="104" stroke="var(--crimson)" strokeWidth="1.6" />
                    <polygon points={`${x + 17},102 ${x + 20},109 ${x + 23},102`} fill="var(--crimson)" />
                  </>
                ) : (
                  <>
                    <line x1={x + 20} y1="56" x2={x + 20} y2="40" stroke="var(--emerald)" strokeWidth="1.6" />
                    <polygon points={`${x + 17},42 ${x + 20},35 ${x + 23},42`} fill="var(--emerald)" />
                  </>
                )}
              </g>
            );
          })}
          <text x="128" y="128" textAnchor="middle" fill="var(--emerald)" fontSize="8.8" fontFamily="var(--font-code)">North: Left ← | → Right</text>
          <text x="332" y="128" textAnchor="middle" fill="var(--error-text)" fontSize="8.8" fontFamily="var(--font-code)">South: Right ← | → Left</text>
          <text x="230" y="150" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Anchor Extreme Ends &amp; &quot;Immediate Neighbor&quot; clues first
          </text>
        </svg>
      )}

      {/* REASONING: Circular Seating Arrangement */}
      {svgKind === 'seating-circular' && (
        <svg viewBox="0 0 460 170" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Circular Seating Arrangement Blueprint">
          <text x="120" y="18" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">FACING CENTER (INWARD)</text>
          <circle cx="120" cy="82" r="44" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 120 + Math.cos(rad) * 44;
            const cy = 82 + Math.sin(rad) * 44;
            return (
              <g key={idx} className="vector-node">
                <circle cx={cx} cy={cy} r="10.5" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                  {String.fromCharCode(65 + idx)}
                </text>
              </g>
            );
          })}
          <text x="120" y="80" textAnchor="middle" fill="var(--emerald)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">Right = CCW</text>
          <text x="120" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Left = CW</text>

          <line x1="230" y1="20" x2="230" y2="140" stroke="var(--border-subtle)" strokeDasharray="3 3" />

          <text x="340" y="18" textAnchor="middle" fill="var(--crimson)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">FACING OUTSIDE</text>
          <circle cx="340" cy="82" r="44" fill="var(--bg-surface)" stroke="var(--crimson)" strokeWidth="1.6" strokeDasharray="4 3" />
          {[0, 90, 180, 270].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 340 + Math.cos(rad) * 44;
            const cy = 82 + Math.sin(rad) * 44;
            return (
              <g key={idx} className="vector-node">
                <circle cx={cx} cy={cy} r="11" fill="var(--bg-base)" stroke="var(--crimson)" strokeWidth="1.5" />
                <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                  P{idx + 1}
                </text>
              </g>
            );
          })}
          <text x="340" y="80" textAnchor="middle" fill="var(--error-text)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">Right = CW</text>
          <text x="340" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Left = CCW</text>
          <text x="230" y="156" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Opposite pair in N-person circle = N/2 seats apart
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

      {/* REASONING: Coding-Decoding */}
      {svgKind === 'coding-shift' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Coding Shift and EJOTY Blueprint">
          {['E(5)', 'J(10)', 'O(15)', 'T(20)', 'Y(25)'].map((lbl, i) => {
            const x = 34 + i * 86;
            return (
              <g key={lbl} className="vector-node">
                <rect x={x} y="32" width="52" height="32" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 26} y="52" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">{lbl}</text>
                {i < 4 && (
                  <>
                    <path d={`M ${x + 52} 48 Q ${x + 69} 22 ${x + 86} 48`} fill="none" stroke="var(--emerald)" strokeWidth="1.5" />
                    <text x={x + 69} y="24" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">+5</text>
                  </>
                )}
              </g>
            );
          })}
          <rect x="24" y="88" width="412" height="42" rx="9" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
          <text x="230" y="106" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            Opposite Pair Sum = 27 (A↔Z, B↔Y, C↔X, M↔N)
          </text>
          <text x="230" y="121" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
            Check: Forward Shift · Reverse Order · Cross-Swap · Vowel/Consonant
          </text>
        </svg>
      )}

      {/* REASONING: Number & Letter Series */}
      {svgKind === 'series-diff' && (
        <svg viewBox="0 0 460 155" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Series Difference Pyramid Diagram">
          {['4', '10', '22', '46', '94'].map((num, i) => {
            const x = 34 + i * 86;
            const diffs = ['+6', '+12', '+24', '+48'];
            return (
              <g key={num} className="vector-node">
                <rect x={x} y="24" width="52" height="30" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
                <text x={x + 26} y="43" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">{num}</text>
                {i < 4 && (
                  <>
                    <path d={`M ${x + 26} 54 L ${x + 69} 78 L ${x + 112} 54`} fill="none" stroke="var(--emerald)" strokeWidth="1.4" />
                    <text x={x + 69} y="92" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">{diffs[i]}</text>
                  </>
                )}
              </g>
            );
          })}
          <text x="230" y="114" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            2nd Layer Ratio: ×2 (×2+2, n²±n, n³±n, Alternating)
          </text>
          <text x="230" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8" fontFamily="var(--font-code)">
            Slow jump ⇒ Difference Pyramid  |  Fast jump ⇒ ×k ± c or Squares/Cubes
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

      {/* REASONING: Order & Ranking */}
      {svgKind === 'order-line' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Order and Ranking Line Diagram">
          <line x1="40" y1="54" x2="420" y2="54" stroke="var(--border-strong)" strokeWidth="2" />
          <circle cx="230" cy="54" r="8" fill="var(--accent)" />
          <text x="230" y="36" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Target (X)</text>
          <line x1="40" y1="74" x2="230" y2="74" stroke="var(--emerald)" strokeWidth="2" />
          <text x="135" y="90" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)">Left Rank (L)</text>
          <line x1="230" y1="98" x2="420" y2="98" stroke="var(--crimson)" strokeWidth="2" />
          <text x="325" y="114" textAnchor="middle" fill="var(--error-text)" fontSize="9.5" fontFamily="var(--font-code)">Right Rank (R)</text>
          <text x="230" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Total = L + R − 1  |  Overlap Minimum = L + R − Mid − 2
          </text>
        </svg>
      )}

      {/* REASONING: Coded Inequalities */}
      {svgKind === 'inequality-chain' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Inequality Sign Priority Ladder">
          {[
            { sym: '>', title: 'Priority 1 (Strict)', sub: 'Open Gate', x: 24, bg: 'var(--accent-subtle)', stroke: 'var(--accent)' },
            { sym: '≥', title: 'Priority 2 (Semi)', sub: 'Needs > to beat', x: 171, bg: 'var(--bg-surface)', stroke: 'var(--border-strong)' },
            { sym: '=', title: 'Priority 3 (Equal)', sub: 'Neutral Bridge', x: 318, bg: 'var(--bg-surface)', stroke: 'var(--border-subtle)' },
          ].map((b) => (
            <g key={b.sym}>
              <rect x={b.x} y="20" width="118" height="62" rx="10" fill={b.bg} stroke={b.stroke} strokeWidth="1.6" />
              <text x={b.x + 59} y="46" textAnchor="middle" fill="var(--accent)" fontSize="18" fontFamily="var(--font-code)" fontWeight="800">{b.sym}</text>
              <text x={b.x + 59} y="63" textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">{b.title}</text>
              <text x={b.x + 59} y="75" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">{b.sub}</text>
            </g>
          ))}
          <rect x="24" y="96" width="412" height="36" rx="9" fill="var(--error-bg)" stroke="var(--error-border)" />
          <text x="230" y="118" textAnchor="middle" fill="var(--error-text)" fontSize="9.2" fontFamily="var(--font-code)" fontWeight="700">
            Opposite Signs (&gt; ... &lt;) = Chain Broken ⇒ Either-Or needs all 3 (&gt;, &lt;, =)
          </text>
        </svg>
      )}

      {/* REASONING: Floor, Box & Scheduling Puzzles */}
      {svgKind === 'puzzle-grid' && (
        <svg viewBox="0 0 460 155" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Puzzle Floor and Scheduling Matrix">
          <rect x="28" y="20" width="180" height="96" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="76" y1="20" x2="76" y2="116" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="142" y1="20" x2="142" y2="116" stroke="var(--border-strong)" strokeWidth="1.2" />
          <line x1="28" y1="52" x2="208" y2="52" stroke="var(--border-subtle)" />
          <line x1="28" y1="84" x2="208" y2="84" stroke="var(--border-subtle)" />
          {[
            ['F3', 'Case 1', 'Case 2', 39],
            ['F2', 'A / —', '— / A', 71],
            ['F1', 'Fixed', 'Fixed', 103],
          ].map(([fl, c1, c2, y]) => (
            <g key={String(fl)}>
              <text x="52" y={Number(y)} textAnchor="middle" fill="var(--accent)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">{fl}</text>
              <text x="109" y={Number(y)} textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)">{c1}</text>
              <text x="175" y={Number(y)} textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">{c2}</text>
            </g>
          ))}
          <rect x="230" y="20" width="206" height="96" rx="10" fill="var(--accent-subtle)" stroke="var(--border-strong)" />
          <text x="333" y="44" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">2-PROJECTION RULE</text>
          <text x="333" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="8.8" fontFamily="var(--font-code)">1. Lock definite floor/month</text>
          <text x="333" y="80" textAnchor="middle" fill="var(--text-primary)" fontSize="8.8" fontFamily="var(--font-code)">2. Split Case 1 vs Case 2</text>
          <text x="333" y="96" textAnchor="middle" fill="var(--emerald)" fontSize="8.8" fontFamily="var(--font-code)">3. Cancel impossible branch</text>
          <text x="230" y="138" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            &quot;2 floors above&quot; = gap of 1 floor (F1 → F3)
          </text>
        </svg>
      )}

      {/* REASONING: Critical & Statement Logic */}
      {svgKind === 'critical-bridge' && (
        <svg viewBox="0 0 460 140" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Critical Reasoning Assumption Bridge">
          <rect x="24" y="24" width="118" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="83" y="46" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">PREMISE</text>
          <text x="83" y="61" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Given Evidence</text>

          <line x1="142" y1="49" x2="164" y2="49" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="164,45 171,49 164,53" fill="var(--accent)" />

          <rect x="171" y="24" width="118" height="50" rx="10" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="230" y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">ASSUMPTION</text>
          <text x="230" y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">Negation Test</text>

          <line x1="289" y1="49" x2="311" y2="49" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="311,45 318,49 311,53" fill="var(--emerald)" />

          <rect x="318" y="24" width="118" height="50" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="377" y="46" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">CONCLUSION</text>
          <text x="377" y="61" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">Must Follow</text>

          <text x="230" y="112" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            If negating an option destroys the conclusion ⇒ Valid Assumption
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

      {/* QUANT: Geometry & Mensuration */}
      {svgKind === 'quant-geo' && (
        <svg viewBox="0 0 460 155" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Geometry and Mensuration Blueprint">
          <polygon points="44,112 164,112 104,24" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="104" cy="82" r="22" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="104" y1="24" x2="104" y2="112" stroke="var(--border-strong)" strokeDasharray="3 2" />
          <text x="104" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8" fontFamily="var(--font-code)">Area = ½bh · Equi = (√3/4)a²</text>

          <ellipse cx="325" cy="36" rx="46" ry="12" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="279" y1="36" x2="279" y2="100" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="371" y1="36" x2="371" y2="100" stroke="var(--accent)" strokeWidth="1.5" />
          <ellipse cx="325" cy="100" rx="46" ry="12" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="325" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">πr²h</text>
          <text x="325" y="136" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8" fontFamily="var(--font-code)">Cone = ⅓πr²h · Sphere = ⁴⁄₃πr³</text>
        </svg>
      )}

      {/* QUANT: Number System & Cyclicity */}
      {svgKind === 'quant-number' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Number System Unit Digit and HCF LCM Blueprint">
          {[
            { d: '2, 3, 7, 8', cyc: 'Cycle = 4', x: 24 },
            { d: '4, 9', cyc: 'Odd/Even = 2', x: 171 },
            { d: '0, 1, 5, 6', cyc: 'Same = 1', x: 318 },
          ].map((c) => (
            <g key={c.d}>
              <rect x={c.x} y="20" width="118" height="54" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x={c.x + 59} y="43" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">{c.d}</text>
              <text x={c.x + 59} y="61" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.8" fontFamily="var(--font-code)">{c.cyc}</text>
            </g>
          ))}
          <rect x="24" y="90" width="412" height="40" rx="9" fill="var(--accent-subtle)" stroke="var(--border-strong)" />
          <text x="230" y="114" textAnchor="middle" fill="var(--text-primary)" fontSize="9.2" fontFamily="var(--font-code)" fontWeight="700">
            First × Second = HCF × LCM  |  Sum of Divisors &amp; Remainder Theorem
          </text>
        </svg>
      )}

      {/* QUANT: Data Interpretation (Bar + Pie) */}
      {svgKind === 'quant-di' && (
        <svg viewBox="0 0 460 150" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Data Interpretation Pie and Bar Blueprint">
          <circle cx="96" cy="70" r="42" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.8" />
          <path d="M96 70 L96 28 A42 42 0 0 1 134 88 Z" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="96" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8" fontFamily="var(--font-code)">360° = 100% (1% = 3.6°)</text>

          {[36, 62, 48, 82].map((h, i) => (
            <rect
              key={i}
              x={235 + i * 42}
              y={112 - h}
              width="26"
              height={h}
              rx="4"
              fill={i === 3 ? 'var(--accent)' : 'var(--accent-subtle)'}
              stroke="var(--accent)"
              strokeWidth="1.2"
            />
          ))}
          <line x1="220" y1="112" x2="408" y2="112" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="314" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.8" fontFamily="var(--font-code)">% Growth = (New − Old) / Old × 100</text>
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

      {/* ENGLISH: Reading Comprehension Funnel */}
      {svgKind === 'english-rc' && (
        <svg viewBox="0 0 460 145" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Reading Comprehension Structure Funnel">
          <rect x="24" y="22" width="118" height="50" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="83" y="44" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">MAIN IDEA</text>
          <text x="83" y="59" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">1st &amp; Last Para</text>

          <line x1="142" y1="47" x2="164" y2="47" stroke="var(--emerald)" strokeWidth="1.6" />
          <polygon points="164,43 171,47 164,51" fill="var(--emerald)" />

          <rect x="171" y="22" width="118" height="50" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="230" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">AUTHOR TONE</text>
          <text x="230" y="59" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Critical / Neutral</text>

          <line x1="289" y1="47" x2="311" y2="47" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="311,43 318,47 311,51" fill="var(--accent)" />

          <rect x="318" y="22" width="118" height="50" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
          <text x="377" y="44" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">INFERENCE</text>
          <text x="377" y="59" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">No Extreme Words</text>

          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Avoid &quot;Always / Never / Only&quot; traps · Stay inside passage scope
          </text>
        </svg>
      )}

      {/* ENGLISH: Para-Jumbles & Sentence Connectors */}
      {svgKind === 'english-pj' && (
        <svg viewBox="0 0 460 145" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Para-Jumble Opener Pair Closer Chain">
          {[
            { t: 'OPENER', s: 'Full Noun / Intro', x: 24, c: 'var(--accent)' },
            { t: 'PAIR', s: 'Noun → Pronoun', x: 171, c: 'var(--emerald)' },
            { t: 'CLOSER', s: 'Thus / Hence', x: 318, c: 'var(--text-primary)' },
          ].map((n, i) => (
            <g key={n.t}>
              <rect x={n.x} y="24" width="118" height="50" rx="10" fill="var(--bg-surface)" stroke={n.c} strokeWidth="1.6" />
              <text x={n.x + 59} y="46" textAnchor="middle" fill={n.c} fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">{n.t}</text>
              <text x={n.x + 59} y="61" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">{n.s}</text>
              {i < 2 && <line x1={n.x + 118} y1="49" x2={n.x + 147} y2="49" stroke="var(--accent)" strokeWidth="1.6" />}
            </g>
          ))}
          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Acronym Rule: Full Name first → Acronym next  |  Chronology: Past → Present
          </text>
        </svg>
      )}

      {/* ENGLISH: Vocabulary Morphology & Context */}
      {svgKind === 'english-vocab' && (
        <svg viewBox="0 0 460 145" className="w-full max-w-[440px] mx-auto h-auto" role="img" aria-label="Vocabulary Root Prefix Suffix Morphology">
          <rect x="34" y="24" width="110" height="46" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
          <text x="89" y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">PREFIX</text>
          <text x="89" y="60" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">Bene / Mal / Anti</text>

          <rect x="175" y="24" width="110" height="46" rx="10" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="230" y="45" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">ROOT</text>
          <text x="230" y="60" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.5" fontFamily="var(--font-code)">Chron / Loq / Duc</text>

          <rect x="316" y="24" width="110" height="46" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" />
          <text x="371" y="45" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">SUFFIX</text>
          <text x="371" y="60" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)">-tion / -ous / -ize</text>

          <text x="230" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Check +/- tone polarity &amp; contrast clues (&quot;despite / although&quot;)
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
