import React from 'react';

interface DynamicQuestionSVGProps {
  svgKind: string;
  prompt: string[];
  title?: string;
  fallback?: React.ReactNode;
}

/**
 * Renders live, data-driven SVG explainer diagrams parsed from individual
 * Reasoning, Quantitative Aptitude, and English question prompts.
 * Covers 15+ parametric patterns; falls back cleanly to ConceptSVG when unmatched.
 */
export const DynamicQuestionSVG: React.FC<DynamicQuestionSVGProps> = ({
  svgKind,
  prompt,
  title,
  fallback = null,
}) => {
  const text = prompt.join(' ');

  // 1. CLOCK ANGLE SVG: "at H:MM"
  if (svgKind === 'clock-cube') {
    const mClock = text.match(/at\s+(\d{1,2}):(\d{2})/i);
    if (mClock) {
      const h = parseInt(mClock[1], 10) % 12;
      const m = parseInt(mClock[2], 10);
      const minDeg = m * 6;
      const hourDeg = h * 30 + m * 0.5;
      const raw = Math.abs(hourDeg - minDeg);
      const angle = raw > 180 ? 360 - raw : raw;
      const toRad = (deg: number) => ((deg - 90) * Math.PI) / 180;
      const hx = 100 + Math.cos(toRad(hourDeg)) * 34;
      const hy = 90 + Math.sin(toRad(hourDeg)) * 34;
      const mx = 100 + Math.cos(toRad(minDeg)) * 50;
      const my = 90 + Math.sin(toRad(minDeg)) * 50;

      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Live Clock Dial (${mClock[1]}:${mClock[2]})`}
          </div>
          <svg viewBox="0 0 380 165" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={`Clock dial at ${mClock[1]}:${mClock[2]}`}>
            <circle cx="100" cy="90" r="60" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="2" />
            {[12, 3, 6, 9].map((num, idx) => {
              const deg = idx * 90;
              const tx = 100 + Math.cos(toRad(deg)) * 49;
              const ty = 90 + Math.sin(toRad(deg)) * 49 + 3.5;
              return (
                <text key={num} x={tx} y={ty} textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
                  {num}
                </text>
              );
            })}
            <line x1="100" y1="90" x2={hx} y2={hy} stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="100" y1="90" x2={mx} y2={my} stroke="var(--emerald)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="100" cy="90" r="4" fill="var(--text-primary)" />
            <rect x="190" y="34" width="166" height="110" rx="12" fill="var(--bg-base)" stroke="var(--border-subtle)" />
            <text x="273" y="58" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">|30H − 5.5M|</text>
            <text x="273" y="82" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">
              |{h * 30}° − {m * 5.5}°|
            </text>
            <text x="273" y="108" textAnchor="middle" fill="var(--emerald)" fontSize="14" fontFamily="var(--font-code)" fontWeight="700">
              θ = {angle}°
            </text>
            <text x="273" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
              Hour (Accent) · Min (Emerald)
            </text>
          </svg>
        </div>
      );
    }

    // 2. PAINTED CUBE SVG: "A n×n×n painted cube"
    const mCube = text.match(/(\d+)×(\d+)×(\d+)\s+painted\s+cube/i);
    if (mCube) {
      const n = Math.min(6, Math.max(2, parseInt(mCube[1], 10)));
      const size = 90;
      const step = size / n;
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Painted Cube (${n}×${n}×${n})`}
          </div>
          <svg viewBox="0 0 380 155" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={`${n}x${n}x${n} cube`}>
            <rect x="42" y="36" width={size} height={size} fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
            <polygon points={`42,36 72,16 ${72 + size},16 ${42 + size},36`} fill="var(--bg-base)" stroke="var(--accent)" strokeWidth="1.4" />
            <polygon points={`${42 + size},36 ${72 + size},16 ${72 + size},${16 + size} ${42 + size},${36 + size}`} fill="var(--bg-surface-elevated)" stroke="var(--accent)" strokeWidth="1.4" />
            {Array.from({ length: n - 1 }, (_, k) => (
              <g key={k}>
                <line x1={42 + (k + 1) * step} y1="36" x2={42 + (k + 1) * step} y2={36 + size} stroke="var(--border-strong)" strokeWidth="1" />
                <line x1="42" y1={36 + (k + 1) * step} x2={42 + size} y2={36 + (k + 1) * step} stroke="var(--border-strong)" strokeWidth="1" />
              </g>
            ))}
            <rect x="195" y="24" width="165" height="106" rx="10" fill="var(--bg-base)" stroke="var(--border-subtle)" />
            <text x="277" y="46" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">n = {n} ({n * n * n} cubes)</text>
            <text x="277" y="66" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-code)">3-face: 8 | 2-face: {12 * (n - 2)}</text>
            <text x="277" y="86" textAnchor="middle" fill="var(--text-secondary)" fontSize="9" fontFamily="var(--font-code)">1-face: {6 * Math.pow(n - 2, 2)}</text>
            <text x="277" y="106" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">0-face: {Math.pow(n - 2, 3)}</text>
          </svg>
        </div>
      );
    }
  }

  // 3. DIRECTION SENSE SVG (Pythagoras or Net N/E/S)
  if (svgKind === 'direction-compass') {
    const mDir = text.match(/(\d+)\s*km\s+North\s+and\s+then\s+(\d+)\s*km\s+East/i);
    if (mDir) {
      const n = parseInt(mDir[1], 10);
      const e = parseInt(mDir[2], 10);
      const hyp = Math.round(Math.sqrt(n * n + e * e) * 100) / 100;
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || 'Live Path & Hypotenuse'}
          </div>
          <svg viewBox="0 0 380 155" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Direction path triangle">
            <polygon points="85,126 85,36 225,36" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <line x1="85" y1="126" x2="85" y2="36" stroke="var(--accent)" strokeWidth="2.5" />
            <text x="72" y="84" textAnchor="end" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">{n} km N</text>
            <line x1="85" y1="36" x2="225" y2="36" stroke="var(--emerald)" strokeWidth="2.5" />
            <text x="155" y="24" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">{e} km E</text>
            <line x1="85" y1="126" x2="225" y2="36" stroke="var(--crimson)" strokeWidth="2" strokeDasharray="5 3" />
            <text x="172" y="98" textAnchor="start" fill="var(--error-text)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">H = {hyp} km</text>
            <circle cx="85" cy="126" r="4" fill="var(--text-primary)" />
            <circle cx="225" cy="36" r="4" fill="var(--emerald)" />
          </svg>
        </div>
      );
    }
    const mWalk = text.match(/walks\s+(\d+)m\s+North.*?walks\s+(\d+)m\s+East.*?walks\s+(\d+)m\s+South/i);
    if (mWalk) {
      const n = mWalk[1];
      const e = mWalk[2];
      const s = mWalk[3];
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || 'Net Displacement Vector'}
          </div>
          <svg viewBox="0 0 380 145" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="North East South path">
            <line x1="90" y1="115" x2="90" y2="35" stroke="var(--accent)" strokeWidth="2.2" />
            <line x1="90" y1="35" x2="230" y2="35" stroke="var(--emerald)" strokeWidth="2.2" />
            <line x1="230" y1="35" x2="230" y2="115" stroke="var(--accent)" strokeWidth="2.2" />
            <line x1="90" y1="115" x2="230" y2="115" stroke="var(--crimson)" strokeWidth="2" strokeDasharray="4 3" />
            <text x="78" y="78" textAnchor="end" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)">{n}m N</text>
            <text x="160" y="25" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)">{e}m E</text>
            <text x="242" y="78" textAnchor="start" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)">{s}m S</text>
            <text x="160" y="132" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">Net = {e}m East</text>
          </svg>
        </div>
      );
    }
  }

  // 4. REASONING: SEATING LINEAR & CIRCULAR
  if (svgKind === 'seating-linear' || svgKind === 'seating-circular') {
    const mLin = text.match(/(\d+)\s+persons.*?(\d+)(?:st|nd|rd|th)\s+from\s+the\s+left/i);
    if (mLin) {
      const total = Math.min(8, Math.max(4, parseInt(mLin[1], 10)));
      const pos = parseInt(mLin[2], 10);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Linear Row (${total} Seats)`}
          </div>
          <svg viewBox="0 0 380 120" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Linear seating row">
            {Array.from({ length: total }, (_, idx) => {
              const x = 35 + idx * 40;
              const isTarget = idx + 1 === pos;
              return (
                <g key={idx}>
                  <rect
                    x={x}
                    y="38"
                    width="30"
                    height="30"
                    rx="6"
                    fill={isTarget ? 'var(--accent)' : 'var(--bg-base)'}
                    stroke={isTarget ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={x + 15}
                    y="57"
                    textAnchor="middle"
                    fill={isTarget ? 'var(--accent-contrast)' : 'var(--text-primary)'}
                    fontSize="10"
                    fontFamily="var(--font-code)"
                    fontWeight="700"
                  >
                    {idx + 1}
                  </text>
                </g>
              );
            })}
            <text x="190" y="98" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">
              Left #{pos} ⇒ Right #{total - pos + 1} (Total {total})
            </text>
          </svg>
        </div>
      );
    }

    const mCirc = text.match(/(\d+)\s+friends.*?circular\s+table/i);
    if (mCirc) {
      const seats = parseInt(mCirc[1], 10) === 6 ? 6 : 8;
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Circular Table (${seats} Seats)`}
          </div>
          <svg viewBox="0 0 380 155" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Circular seating table">
            <circle cx="115" cy="78" r="48" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            {Array.from({ length: seats }, (_, idx) => {
              const rad = ((idx * (360 / seats) - 90) * Math.PI) / 180;
              const cx = 115 + Math.cos(rad) * 48;
              const cy = 78 + Math.sin(rad) * 48;
              return (
                <g key={idx}>
                  <circle cx={cx} cy={cy} r="10.5" fill="var(--bg-base)" stroke={idx === 0 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.5" />
                  <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                    {String.fromCharCode(65 + idx)}
                  </text>
                </g>
              );
            })}
            <text x="275" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
              {seats} Seats (Inward)
            </text>
            <text x="275" y="92" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)">
              Opposite = +{seats / 2} seats
            </text>
          </svg>
        </div>
      );
    }
  }

  // 5. REASONING: SERIES DIFFERENCE SVG
  if (svgKind === 'series-diff') {
    const mSer = text.match(/Series:\s*([\d,\s-]+),\s*\?/i);
    if (mSer) {
      const nums = mSer[1]
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !Number.isNaN(n))
        .slice(0, 5);
      if (nums.length >= 4) {
        return (
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
              {title || 'Series Difference Arc'}
            </div>
            <svg viewBox="0 0 380 120" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Number series difference arcs">
              {nums.map((val, i) => {
                const x = 24 + i * 70;
                const diff = i < nums.length - 1 ? nums[i + 1] - val : null;
                return (
                  <g key={i}>
                    <rect x={x} y="48" width="46" height="30" rx="7" fill="var(--bg-base)" stroke="var(--accent)" strokeWidth="1.5" />
                    <text x={x + 23} y="67" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
                      {val}
                    </text>
                    {diff !== null && (
                      <>
                        <path d={`M ${x + 46} 55 Q ${x + 58} 28 ${x + 70} 55`} fill="none" stroke="var(--emerald)" strokeWidth="1.4" />
                        <text x={x + 58} y="30" textAnchor="middle" fill="var(--emerald)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                          {diff >= 0 ? `+${diff}` : diff}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        );
      }
    }
  }

  // 6. REASONING: ORDER & RANKING NUMBER LINE
  if (svgKind === 'order-line') {
    const mOrd = text.match(/(\d+)(?:st|nd|rd|th)\s+from\s+the\s+front\s+and\s+(\d+)(?:st|nd|rd|th)\s+from\s+the\s+back/i);
    if (mOrd) {
      const f = parseInt(mOrd[1], 10);
      const b = parseInt(mOrd[2], 10);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || 'Queue Rank Overlap'}
          </div>
          <svg viewBox="0 0 380 120" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Order ranking line">
            <line x1="30" y1="52" x2="350" y2="52" stroke="var(--border-strong)" strokeWidth="2" />
            <circle cx="190" cy="52" r="7" fill="var(--accent)" />
            <text x="110" y="38" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)">Front = {f}</text>
            <text x="270" y="38" textAnchor="middle" fill="var(--error-text)" fontSize="9.5" fontFamily="var(--font-code)">Back = {b}</text>
            <text x="190" y="92" textAnchor="middle" fill="var(--text-primary)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">
              Total = {f} + {b} − 1 = {f + b - 1}
            </text>
          </svg>
        </div>
      );
    }
  }

  // 7. QUANT: TIME & WORK LCM BARS
  if (svgKind === 'quant-work') {
    const mWork = text.match(/in\s+(\d+)\s+days\s+and\s+B\s+completes\s+it\s+in\s+(\d+)\s+days/i);
    if (mWork) {
      const a = parseInt(mWork[1], 10);
      const b = parseInt(mWork[2], 10);
      const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
      const lcm = (a * b) / gcd(a, b);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `LCM Work Units (${lcm} units)`}
          </div>
          <svg viewBox="0 0 380 125" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Time and work LCM">
            <rect x="24" y="22" width="155" height="36" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="101" y="44" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
              A: {a}d → {lcm / a} u/day
            </text>
            <rect x="200" y="22" width="155" height="36" rx="8" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.5" />
            <text x="277" y="44" textAnchor="middle" fill="var(--success-text)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
              B: {b}d → {lcm / b} u/day
            </text>
            <text x="190" y="92" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-code)">
              Combined Rate = {lcm / a + lcm / b} units/day  |  Total = {lcm}
            </text>
          </svg>
        </div>
      );
    }
  }

  // 8. QUANT: GEOMETRY / MENSURATION (Cylinder, Rhombus, Similar Triangles, Cyclic Quad)
  if (svgKind === 'quant-geo') {
    const mCyl = text.match(/radius\s+(\d+)\s*cm\s+and\s+height\s+(\d+)\s*cm/i);
    if (mCyl) {
      const r = mCyl[1];
      const h = mCyl[2];
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Cylinder (r=${r}cm, h=${h}cm)`}
          </div>
          <svg viewBox="0 0 380 150" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Cylinder dimensions">
            <ellipse cx="110" cy="36" rx="44" ry="13" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="66" y1="36" x2="66" y2="116" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="154" y1="36" x2="154" y2="116" stroke="var(--accent)" strokeWidth="1.8" />
            <ellipse cx="110" cy="116" rx="44" ry="13" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="110" y1="36" x2="154" y2="36" stroke="var(--emerald)" strokeWidth="1.8" />
            <text x="132" y="30" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">r={r}</text>
            <text x="170" y="78" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">h={h}</text>
            <rect x="220" y="40" width="136" height="68" rx="10" fill="var(--bg-base)" stroke="var(--border-subtle)" />
            <text x="288" y="66" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">V = πr²h</text>
            <text x="288" y="88" textAnchor="middle" fill="var(--accent)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
              (22/7)×{r}²×{h}
            </text>
          </svg>
        </div>
      );
    }

    const mRhomb = text.match(/diagonals\s+of\s+a\s+rhombus\s+measure\s+(\d+)\s*cm\s+and\s+(\d+)\s*cm/i);
    if (mRhomb) {
      const d1 = mRhomb[1];
      const d2 = mRhomb[2];
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Rhombus (d₁=${d1}, d₂=${d2})`}
          </div>
          <svg viewBox="0 0 380 145" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Rhombus diagonals">
            <polygon points="115,20 185,72 115,124 45,72" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="45" y1="72" x2="185" y2="72" stroke="var(--emerald)" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="115" y1="20" x2="115" y2="124" stroke="var(--crimson)" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="275" y="58" textAnchor="middle" fill="var(--emerald)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">d₁ = {d1} cm</text>
            <text x="275" y="78" textAnchor="middle" fill="var(--error-text)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">d₂ = {d2} cm</text>
            <text x="275" y="102" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Area = ½ × d₁ × d₂</text>
          </svg>
        </div>
      );
    }

    const mSim = text.match(/corresponding\s+sides\s+in\s+the\s+ratio\s+(\d+)\s*:\s*(\d+)/i);
    if (mSim) {
      const a = parseInt(mSim[1], 10);
      const b = parseInt(mSim[2], 10);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Similar Triangles (${a}:${b})`}
          </div>
          <svg viewBox="0 0 380 135" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Similar triangles">
            <polygon points="45,105 110,105 78,48" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.6" />
            <text x="78" y="120" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)">Side {a}</text>
            <polygon points="155,105 245,105 200,26" fill="var(--success-bg)" stroke="var(--success-border)" strokeWidth="1.6" />
            <text x="200" y="120" textAnchor="middle" fill="var(--success-text)" fontSize="9.5" fontFamily="var(--font-code)">Side {b}</text>
            <text x="315" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
              Area = {a * a} : {b * b}
            </text>
          </svg>
        </div>
      );
    }
  }

  // 9. QUANT: DATA INTERPRETATION (Pie angle or Bar growth)
  if (svgKind === 'quant-di') {
    const mPie = text.match(/central\s+angle.*?(\d+)°/i);
    if (mPie) {
      const deg = parseInt(mPie[1], 10);
      const rad = ((deg - 90) * Math.PI) / 180;
      const x = 95 + Math.cos(rad) * 52;
      const y = 76 + Math.sin(rad) * 52;
      const largeArc = deg > 180 ? 1 : 0;
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Pie Sector (${deg}°)`}
          </div>
          <svg viewBox="0 0 380 150" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label={`Pie sector ${deg} degrees`}>
            <circle cx="95" cy="76" r="52" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path d={`M 95 76 L 95 24 A 52 52 0 ${largeArc} 1 ${x} ${y} Z`} fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" strokeWidth="2" />
            <text x="255" y="64" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-code)" fontWeight="700">
              {deg}° / 360°
            </text>
            <text x="255" y="88" textAnchor="middle" fill="var(--emerald)" fontSize="13" fontFamily="var(--font-code)" fontWeight="700">
              = {(deg / 3.6).toFixed(1)}%
            </text>
          </svg>
        </div>
      );
    }

    const mBar = text.match(/from\s+₹(\d+)\s+Cr.*?to\s+₹(\d+)\s+Cr/i);
    if (mBar) {
      const v1 = parseInt(mBar[1], 10);
      const v2 = parseInt(mBar[2], 10);
      const maxV = Math.max(v1, v2, 1);
      const h1 = Math.round((v1 / maxV) * 80);
      const h2 = Math.round((v2 / maxV) * 80);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || 'Revenue Comparison Chart'}
          </div>
          <svg viewBox="0 0 380 150" className="w-full max-w-[380px] mx-auto h-auto" role="img" aria-label="Bar chart comparison">
            <line x1="40" y1="120" x2="210" y2="120" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="65" y={120 - h1} width="38" height={h1} rx="4" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="84" y={113 - h1} textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-code)">₹{v1}</text>
            <text x="84" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">2024</text>

            <rect x="135" y={120 - h2} width="38" height={h2} rx="4" fill="var(--accent)" fillOpacity="0.3" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="154" y={113 - h2} textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">₹{v2}</text>
            <text x="154" y="135" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">2025</text>

            <text x="285" y="72" textAnchor="middle" fill="var(--emerald)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">
              Δ = +₹{v2 - v1} Cr
            </text>
            <text x="285" y="92" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
              Base = ₹{v1} Cr
            </text>
          </svg>
        </div>
      );
    }
  }

  return <>{fallback}</>;
};
