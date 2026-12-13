import React from 'react';

interface ConceptDiagramProps {
  typeId: string;
}

/**
 * Concept-level editorial SVG explainer for each of the 5 Syllogism Question Types.
 * Uses viewBox + w-full h-auto and semantic CSS variables only.
 */
export const SyllogismConceptSVG: React.FC<ConceptDiagramProps> = ({ typeId }) => {
  return (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2.5">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>Visual Blueprint</span>
        <span className="text-[var(--accent)]">Euler / Venn Logic</span>
      </div>

      {typeId === 'syl-type-1' && (
        <svg viewBox="0 0 420 185" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label="Nested All and No Barrier Venn Diagram">
          {/* Outer C */}
          <g className="vector-node">
            <circle cx="115" cy="95" r="76" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="115" y="34" textAnchor="middle" fill="var(--text-muted)" fontSize="11" fontFamily="var(--font-code)">C (Outer)</text>
          </g>
          {/* Middle B */}
          <g className="vector-node">
            <circle cx="115" cy="102" r="52" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="115" y="65" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">B</text>
          </g>
          {/* Inner A */}
          <g className="vector-node">
            <circle cx="115" cy="112" r="27" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="2" />
            <text x="115" y="116" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-code)" fontWeight="700">A</text>
          </g>

          {/* Barrier to D */}
          <line x1="205" y1="95" x2="275" y2="95" stroke="var(--crimson)" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="240" cy="95" r="11" fill="var(--error-bg)" stroke="var(--crimson)" strokeWidth="1.5" />
          <text x="240" y="99" textAnchor="middle" fill="var(--error-text)" fontSize="12" fontWeight="700">×</text>

          {/* Disjoint D */}
          <g className="vector-node">
            <circle cx="335" cy="95" r="46" fill="var(--error-bg)" stroke="var(--crimson)" strokeWidth="1.8" />
            <text x="335" y="99" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-code)" fontWeight="700">D</text>
          </g>

          <text x="210" y="178" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            A ⊆ B ⊆ C ⇒ All A are C · No C is D ⇒ No A is D
          </text>
        </svg>
      )}

      {typeId === 'syl-type-2' && (
        <svg viewBox="0 0 420 185" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label="Either-Or Complementary Pair Venn Diagram">
          {/* Diagram 1: Minimum Overlap (No A is C) */}
          <text x="105" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Case 1: Minimum Overlap</text>
          <circle cx="58" cy="88" r="32" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="52" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">A</text>
          <circle cx="105" cy="88" r="32" fill="var(--bg-surface-elevated)" fillOpacity="0.65" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="105" y="92" textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-code)">B</text>
          <circle cx="152" cy="88" r="32" fill="var(--accent-subtle)" stroke="var(--emerald)" strokeWidth="1.8" />
          <text x="158" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">C</text>
          <text x="105" y="140" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)">No A is C = TRUE</text>

          {/* Divider */}
          <line x1="210" y1="22" x2="210" y2="152" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Diagram 2: Extended Overlap (Some A are C) */}
          <text x="315" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Case 2: Extended Overlap</text>
          <circle cx="288" cy="88" r="34" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="315" cy="70" r="28" fill="var(--bg-surface-elevated)" fillOpacity="0.55" stroke="var(--border-strong)" strokeWidth="1.5" />
          <circle cx="342" cy="88" r="34" fill="var(--accent-subtle)" stroke="var(--emerald)" strokeWidth="1.8" />
          <text x="276" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">A</text>
          <text x="315" y="64" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-code)">B</text>
          <text x="354" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">C</text>
          <text x="315" y="140" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)">Some A are C = TRUE</text>

          <text x="210" y="176" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            One of (Some A are C) OR (No A is C) MUST hold → Either I or II
          </text>
        </svg>
      )}

      {typeId === 'syl-type-3' && (
        <svg viewBox="0 0 420 185" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label="Possibility and One-Way Gate Diagram">
          {/* Large A */}
          <circle cx="135" cy="92" r="70" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="92" y="48" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">A</text>

          {/* Overlapping B */}
          <circle cx="205" cy="92" r="44" fill="var(--bg-surface)" fillOpacity="0.7" stroke="var(--border-strong)" strokeWidth="1.6" />
          <text x="225" y="96" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">B</text>

          {/* Disjoint C + possible inside A */}
          <circle cx="332" cy="92" r="36" fill="var(--error-bg)" stroke="var(--crimson)" strokeWidth="1.8" />
          <text x="332" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">C</text>

          {/* Dotted possible move C -> inside A */}
          <path d="M 300 72 Q 220 20 125 65" fill="none" stroke="var(--emerald)" strokeWidth="1.8" strokeDasharray="4 3" />
          <circle cx="118" cy="88" r="24" fill="none" stroke="var(--emerald)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="118" y="92" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)">C?</text>

          {/* Blocked B-C */}
          <line x1="250" y1="92" x2="294" y2="92" stroke="var(--crimson)" strokeWidth="2" />
          <text x="272" y="86" textAnchor="middle" fill="var(--error-text)" fontSize="11" fontWeight="700">×</text>

          <text x="210" y="178" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
            All A ⊆ C is BLOCKED (A∩B) · All C ⊆ A is POSSIBLE (non-B part)
          </text>
        </svg>
      )}

      {typeId === 'syl-type-4' && (
        <svg viewBox="0 0 420 185" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label="Only a Few and Only Exclusive Lock Diagram">
          {/* Left: Only a Few */}
          <text x="105" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Only a few A are B</text>
          <circle cx="80" cy="88" r="46" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="135" cy="88" r="42" fill="var(--bg-surface-elevated)" fillOpacity="0.6" stroke="var(--border-strong)" strokeWidth="1.6" />
          <text x="58" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">A</text>
          <text x="155" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">B</text>
          {/* Twin markers with clean outside-circle callouts */}
          <circle cx="108" cy="88" r="4" fill="var(--emerald)" />
          <line x1="108" y1="92" x2="122" y2="144" stroke="var(--emerald)" strokeWidth="1" strokeDasharray="2 2" />
          <text x="128" y="156" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Some ✓</text>

          <circle cx="62" cy="68" r="4" fill="var(--crimson)" />
          <line x1="62" y1="72" x2="54" y2="144" stroke="var(--crimson)" strokeWidth="1" strokeDasharray="2 2" />
          <text x="54" y="156" textAnchor="middle" fill="var(--error-text)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">Not ✗</text>

          <line x1="210" y1="22" x2="210" y2="152" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Right: Only A are B */}
          <text x="315" y="18" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Only A are B (Lock)</text>
          <circle cx="315" cy="88" r="52" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="315" y="50" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">A</text>
          <circle cx="315" cy="96" r="25" fill="var(--bg-surface)" stroke="var(--emerald)" strokeWidth="2" />
          <text x="315" y="100" textAnchor="middle" fill="var(--emerald)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">B*</text>
          <text x="315" y="156" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
            B* is locked inside A (No B is C)
          </text>
        </svg>
      )}

      {typeId === 'syl-type-5' && (
        <svg viewBox="0 0 440 175" className="w-full max-w-[420px] mx-auto h-auto" role="img" aria-label="Reverse and Coded Syllogism Pipeline">
          <rect x="20" y="34" width="110" height="46" rx="10" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="75" y="54" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">CONCLUSIONS</text>
          <text x="75" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Check Pos / Neg</text>

          <line x1="130" y1="57" x2="160" y2="57" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="160,53 168,57 160,61" fill="var(--accent)" />

          <rect x="168" y="34" width="110" height="46" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="223" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">ELIMINATE</text>
          <text x="223" y="69" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Drop No-Neg Sets</text>

          <line x1="278" y1="57" x2="306" y2="57" stroke="var(--accent)" strokeWidth="1.6" />
          <polygon points="306,53 314,57 306,61" fill="var(--accent)" />

          <rect x="314" y="34" width="88" height="46" rx="10" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
          <text x="358" y="54" textAnchor="middle" fill="var(--success-text)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">VERIFY</text>
          <text x="358" y="69" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)">1 Final Venn</text>

          {/* Coded legend strip */}
          <rect x="20" y="106" width="400" height="52" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.2" />
          <text x="220" y="126" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
            Key: @ = All  |  # = Some  |  $ = No  |  % = Some Not
          </text>
          <text x="220" y="144" textAnchor="middle" fill="var(--text-muted)" fontSize="9" fontFamily="var(--font-code)">
            Decode symbols to English first, then draw minimal Venn
          </text>
        </svg>
      )}
    </div>
  );
};

interface StatementSVGProps {
  statements: string[];
  caption?: string;
}

interface ParsedRelation {
  kind: 'all' | 'some' | 'no' | 'some-not' | 'only-few' | 'only';
  subj: string;
  pred: string;
}

function parseStatements(statements: string[]): ParsedRelation[] {
  const rels: ParsedRelation[] = [];
  const cleanWord = (w: string) => w.replace(/[.,;!?*]+$/g, '').trim();

  // Support coded statements if present
  const joined = statements.join(' ');
  const isCoded = joined.includes('@') || joined.includes('#') || joined.includes('$');
  let lines = statements;
  if (isCoded) {
    const stmtLine = statements.find((s) => s.startsWith('Statements:')) || joined;
    lines = stmtLine
      .replace(/^Statements:\s*/i, '')
      .split('.')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) =>
        s
          .replace(/(\S+)\s*@\s*(\S+)/, 'All $1 are $2')
          .replace(/(\S+)\s*#\s*(\S+)/, 'Some $1 are $2')
          .replace(/(\S+)\s*\$\s*(\S+)/, 'No $1 is $2')
      );
  }

  for (const raw of lines) {
    const line = raw.trim().replace(/\.$/, '');
    let m: RegExpMatchArray | null;

    if ((m = line.match(/^Only a few\s+(\S+)\s+are\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'only-few', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    } else if ((m = line.match(/^Only\s+(\S+)\s+are\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'only', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    } else if ((m = line.match(/^All\s+(\S+)\s+are\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'all', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    } else if ((m = line.match(/^Some\s+(\S+)\s+are not\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'some-not', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    } else if ((m = line.match(/^Some\s+(\S+)\s+are\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'some', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    } else if ((m = line.match(/^No\s+(\S+)\s+(?:is|are)\s+(?:a|an)?\s*(\S+)$/i))) {
      rels.push({ kind: 'no', subj: cleanWord(m[1]), pred: cleanWord(m[2]) });
    }
  }
  return rels;
}

/**
 * Dynamic per-question / per-example Venn SVG generator.
 * Renders the exact minimal Venn diagram for any 2- or 3-statement syllogism.
 */
export const SyllogismStatementSVG: React.FC<StatementSVGProps> = ({ statements, caption }) => {
  const rels = parseStatements(statements);
  if (rels.length === 0) return null;

  const r1 = rels[0];
  const r2 = rels[1];

  // Collect ordered unique terms (cap at 3-4 for clean visual layout)
  const terms: string[] = [];
  for (const r of rels) {
    if (!terms.includes(r.subj)) terms.push(r.subj);
    if (!terms.includes(r.pred)) terms.push(r.pred);
  }

  const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  // Pattern A: All A are B + All B are C (nested 3-ring)
  if (r1?.kind === 'all' && r2?.kind === 'all' && r1.pred.toLowerCase() === r2.subj.toLowerCase()) {
    return (
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
          {caption || 'Minimal Venn Diagram'}
        </div>
        <svg viewBox="0 0 360 155" className="w-full h-auto" role="img" aria-label="Nested Venn Diagram">
          <circle cx="180" cy="78" r="68" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
          <text x="180" y="24" textAnchor="middle" fill="var(--text-secondary)" fontSize="10.5" fontFamily="var(--font-code)">{label(r2.pred)}</text>
          <circle cx="180" cy="84" r="46" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="180" y="52" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">{label(r1.pred)}</text>
          <circle cx="180" cy="92" r="24" fill="var(--accent)" fillOpacity="0.2" stroke="var(--accent)" strokeWidth="2" />
          <text x="180" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">{label(r1.subj)}</text>
        </svg>
      </div>
    );
  }

  // Pattern B: All A are B + No B is C (nested + disjoint barrier)
  if (r1?.kind === 'all' && r2?.kind === 'no') {
    return (
      <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
        <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
          {caption || 'Minimal Venn Diagram'}
        </div>
        <svg viewBox="0 0 380 145" className="w-full h-auto" role="img" aria-label="Nested plus No Barrier Venn Diagram">
          <circle cx="110" cy="72" r="54" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="110" y="34" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">{label(r1.pred)}</text>
          <circle cx="110" cy="80" r="27" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.8" />
          <text x="110" y="84" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">{label(r1.subj)}</text>

          <line x1="170" y1="72" x2="232" y2="72" stroke="var(--crimson)" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="201" cy="72" r="10" fill="var(--error-bg)" stroke="var(--crimson)" strokeWidth="1.4" />
          <text x="201" y="76" textAnchor="middle" fill="var(--error-text)" fontSize="11" fontWeight="700">×</text>

          <circle cx="282" cy="72" r="44" fill="var(--error-bg)" stroke="var(--crimson)" strokeWidth="1.6" />
          <text x="282" y="76" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">{label(r2.pred)}</text>
        </svg>
      </div>
    );
  }

  // Pattern C: Generic 2- or 3-term chain (Some / Only-a-few / No / Only)
  return (
    <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
      <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
        {caption || 'Minimal Venn Diagram'}
      </div>
      <svg viewBox="0 0 380 140" className="w-full h-auto" role="img" aria-label="Syllogism Relationship Diagram">
        {terms.slice(0, 3).map((term, idx) => {
          const cx = terms.length === 2 ? 120 + idx * 140 : 85 + idx * 105;
          const isNoTarget = rels.some((r) => r.kind === 'no' && (r.pred === term || r.subj === term) && idx > 0);
          return (
            <g key={term} className="vector-node">
              <circle
                cx={cx}
                cy={70}
                r={42}
                fill={isNoTarget ? 'var(--error-bg)' : 'var(--accent-subtle)'}
                stroke={isNoTarget ? 'var(--crimson)' : 'var(--accent)'}
                strokeWidth="1.6"
              />
              <text
                x={cx}
                y={74}
                textAnchor="middle"
                fill="var(--text-primary)"
                fontSize="10.5"
                fontFamily="var(--font-code)"
                fontWeight="700"
              >
                {label(term)}
              </text>
            </g>
          );
        })}

        {/* Relationship badges between adjacent terms */}
        {rels.slice(0, 2).map((r, idx) => {
          const x = terms.length === 2 ? 190 : 137 + idx * 105;
          const badge =
            r.kind === 'no'
              ? '× NO'
              : r.kind === 'only-few'
              ? '✓/✗ FEW'
              : r.kind === 'only'
              ? 'LOCK'
              : r.kind === 'all'
              ? '⊆ ALL'
              : '∩ SOME';
          const color = r.kind === 'no' ? 'var(--error-text)' : 'var(--emerald)';
          return (
            <g key={idx}>
              <rect x={x - 24} y="16" width="48" height="18" rx="6" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1" />
              <text x={x} y="28" textAnchor="middle" fill={color} fontSize="9" fontFamily="var(--font-code)" fontWeight="700">
                {badge}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
