import React from 'react';

interface DynamicQuestionSVGProps {
  svgKind: string;
  prompt: string[];
  title?: string;
  fallback?: React.ReactNode;
}

/**
 * Renders live, data-driven SVG explainer diagrams parsed from individual
 * Reasoning & Quantitative Aptitude question prompts.
 * Renders `fallback` if the prompt does not match a parametric pattern.
 */
export const DynamicQuestionSVG: React.FC<DynamicQuestionSVGProps> = ({
  svgKind,
  prompt,
  title,
  fallback = null,
}) => {
  const text = prompt.join(' ');

  // 1. CLOCK ANGLE SVG: matches "at H:MM"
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
          <svg viewBox="0 0 360 175" className="w-full h-auto" role="img" aria-label={`Clock dial at ${mClock[1]}:${mClock[2]}`}>
            <circle cx="100" cy="90" r="64" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="2" />
            {[12, 3, 6, 9].map((num, idx) => {
              const deg = idx * 90;
              const tx = 100 + Math.cos(toRad(deg)) * 52;
              const ty = 90 + Math.sin(toRad(deg)) * 52 + 3.5;
              return (
                <text key={num} x={tx} y={ty} textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
                  {num}
                </text>
              );
            })}
            {/* Hour hand */}
            <line x1="100" y1="90" x2={hx} y2={hy} stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
            {/* Minute hand */}
            <line x1="100" y1="90" x2={mx} y2={my} stroke="var(--emerald)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="100" cy="90" r="4" fill="var(--text-primary)" />

            {/* Formula readout */}
            <rect x="190" y="34" width="152" height="110" rx="12" fill="var(--bg-base)" stroke="var(--border-subtle)" />
            <text x="266" y="58" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
              |30H − 5.5M|
            </text>
            <text x="266" y="82" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">
              |{h * 30}° − {m * 5.5}°|
            </text>
            <text x="266" y="108" textAnchor="middle" fill="var(--emerald)" fontSize="14" fontFamily="var(--font-code)" fontWeight="700">
              θ = {angle}°
            </text>
            <text x="266" y="128" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
              Hour (Accent) · Min (Emerald)
            </text>
          </svg>
        </div>
      );
    }
  }

  // 2. DIRECTION SENSE PYTHAGORAS SVG: matches "rides X km North and then Y km East"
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
          <svg viewBox="0 0 360 165" className="w-full h-auto" role="img" aria-label="Direction path triangle">
            <polygon points="85,130 85,38 225,38" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            {/* North leg */}
            <line x1="85" y1="130" x2="85" y2="38" stroke="var(--accent)" strokeWidth="2.5" />
            <text x="68" y="88" textAnchor="end" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">
              {n} km N
            </text>
            {/* East leg */}
            <line x1="85" y1="38" x2="225" y2="38" stroke="var(--emerald)" strokeWidth="2.5" />
            <text x="155" y="26" textAnchor="middle" fill="var(--emerald)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">
              {e} km E
            </text>
            {/* Hypotenuse */}
            <line x1="85" y1="130" x2="225" y2="38" stroke="var(--crimson)" strokeWidth="2" strokeDasharray="5 3" />
            <text x="172" y="102" textAnchor="start" fill="var(--error-text)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">
              H = {hyp} km
            </text>
            <circle cx="85" cy="130" r="4" fill="var(--text-primary)" />
            <text x="85" y="148" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">Start</text>
            <circle cx="225" cy="38" r="4" fill="var(--emerald)" />
            <text x="235" y="42" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">End</text>
          </svg>
        </div>
      );
    }
  }

  // 3. QUANT GEOMETRY / MENSURATION SVG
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
          <svg viewBox="0 0 360 160" className="w-full h-auto" role="img" aria-label="Cylinder dimensions">
            <ellipse cx="110" cy="40" rx="46" ry="14" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="64" y1="40" x2="64" y2="122" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="156" y1="40" x2="156" y2="122" stroke="var(--accent)" strokeWidth="1.8" />
            <ellipse cx="110" cy="122" rx="46" ry="14" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="110" y1="40" x2="156" y2="40" stroke="var(--emerald)" strokeWidth="1.8" />
            <text x="133" y="34" textAnchor="middle" fill="var(--emerald)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">r={r}</text>
            <text x="172" y="84" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">h = {h} cm</text>
            <rect x="225" y="45" width="120" height="70" rx="10" fill="var(--bg-base)" stroke="var(--border-subtle)" />
            <text x="285" y="72" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">V = πr²h</text>
            <text x="285" y="94" textAnchor="middle" fill="var(--accent)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">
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
          <svg viewBox="0 0 360 155" className="w-full h-auto" role="img" aria-label="Rhombus diagonals">
            <polygon points="120,24 195,78 120,132 45,78" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="45" y1="78" x2="195" y2="78" stroke="var(--emerald)" strokeWidth="1.6" strokeDasharray="4 3" />
            <line x1="120" y1="24" x2="120" y2="132" stroke="var(--crimson)" strokeWidth="1.6" strokeDasharray="4 3" />
            <text x="275" y="64" textAnchor="middle" fill="var(--emerald)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">d₁ = {d1} cm</text>
            <text x="275" y="84" textAnchor="middle" fill="var(--error-text)" fontSize="10.5" fontFamily="var(--font-code)" fontWeight="700">d₂ = {d2} cm</text>
            <text x="275" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">Area = ½ × d₁ × d₂</text>
          </svg>
        </div>
      );
    }
  }

  // 4. QUANT DATA INTERPRETATION SVG (Pie angle or Bar growth)
  if (svgKind === 'quant-di') {
    const mPie = text.match(/central\s+angle.*?(\d+)°/i);
    if (mPie) {
      const deg = parseInt(mPie[1], 10);
      const rad = ((deg - 90) * Math.PI) / 180;
      const x = 95 + Math.cos(rad) * 54;
      const y = 80 + Math.sin(rad) * 54;
      const largeArc = deg > 180 ? 1 : 0;
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || `Pie Sector (${deg}°)`}
          </div>
          <svg viewBox="0 0 360 160" className="w-full h-auto" role="img" aria-label={`Pie sector ${deg} degrees`}>
            <circle cx="95" cy="80" r="54" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <path d={`M 95 80 L 95 26 A 54 54 0 ${largeArc} 1 ${x} ${y} Z`} fill="var(--accent)" fillOpacity="0.35" stroke="var(--accent)" strokeWidth="2" />
            <text x="245" y="68" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-code)" fontWeight="700">
              {deg}° / 360°
            </text>
            <text x="245" y="92" textAnchor="middle" fill="var(--emerald)" fontSize="13" fontFamily="var(--font-code)" fontWeight="700">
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
      const h1 = Math.round((v1 / maxV) * 85);
      const h2 = Math.round((v2 / maxV) * 85);
      return (
        <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-3 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)]">
            {title || 'Revenue Comparison Chart'}
          </div>
          <svg viewBox="0 0 360 155" className="w-full h-auto" role="img" aria-label="Bar chart comparison">
            <line x1="40" y1="125" x2="210" y2="125" stroke="var(--border-strong)" strokeWidth="1.5" />
            <rect x="65" y={125 - h1} width="38" height={h1} rx="4" fill="var(--accent-subtle)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <text x="84" y={118 - h1} textAnchor="middle" fill="var(--text-secondary)" fontSize="9.5" fontFamily="var(--font-code)">₹{v1}</text>
            <text x="84" y="140" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">2024</text>

            <rect x="135" y={125 - h2} width="38" height={h2} rx="4" fill="var(--accent)" fillOpacity="0.3" stroke="var(--accent)" strokeWidth="1.8" />
            <text x="154" y={118 - h2} textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">₹{v2}</text>
            <text x="154" y="140" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">2025</text>

            <text x="275" y="75" textAnchor="middle" fill="var(--emerald)" fontSize="11" fontFamily="var(--font-code)" fontWeight="700">
              Δ = +₹{v2 - v1} Cr
            </text>
            <text x="275" y="95" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)">
              Base = ₹{v1} Cr
            </text>
          </svg>
        </div>
      );
    }
  }

  return <>{fallback}</>;
};
