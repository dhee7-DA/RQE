import React from 'react';
import { motion } from 'motion/react';
import { springs } from '../../lib/motionTokens';

/**
 * Visual 6-Tense Timeline SVG for GrammarLabView (Visual Tenses tab).
 */
export const TenseTimelineExplainerSVG: React.FC = () => {
  const nodes = [
    { x: 52, label: 'Past Perfect', sub: 'had + V3', tag: 'Earlier Past', color: 'var(--text-muted)' },
    { x: 132, label: 'Simple Past', sub: 'V2 / did', tag: 'Finished', color: 'var(--crimson)' },
    { x: 214, label: 'Pres. Perfect', sub: 'has/have+V3', tag: 'Past → Now', color: 'var(--emerald)' },
    { x: 300, label: 'Present', sub: 'V1 / is+Ving', tag: 'Habit / Now', color: 'var(--accent)' },
    { x: 392, label: 'Future', sub: 'will + V1', tag: 'Upcoming', color: 'var(--text-primary)' },
  ];

  return (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>Visual Time Axis (Past ← Now → Future)</span>
        <span className="text-[var(--accent)]">Explainer SVG</span>
      </div>
      <svg viewBox="0 0 460 128" className="w-full max-w-[680px] mx-auto h-auto" role="img" aria-label="6-Tense Visual Timeline">
        <motion.line
          x1="28"
          y1="56"
          x2="432"
          y2="56"
          stroke="var(--border-strong)"
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.6 }}
        />
        <polygon points="430,51 440,56 430,61" fill="var(--accent)" />

        {/* NOW vertical marker */}
        <line x1="300" y1="22" x2="300" y2="88" stroke="var(--accent)" strokeDasharray="3 3" strokeOpacity="0.5" />

        {nodes.map((n, idx) => (
          <motion.g
            key={n.label}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springs.snappy, delay: idx * 0.06 }}
          >
            <text x={n.x} y="18" textAnchor="middle" fill={n.color} fontSize="8.8" fontFamily="var(--font-code)" fontWeight="700">
              {n.label}
            </text>
            <text x={n.x} y="31" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">
              {n.tag}
            </text>
            <circle cx={n.x} cy="56" r="6.5" fill="var(--bg-surface)" stroke={n.color} strokeWidth="2.2" />
            <rect x={n.x - 35} y="74" width="70" height="22" rx="6" fill="var(--bg-surface)" stroke="var(--border-subtle)" />
            <text x={n.x} y="88" textAnchor="middle" fill="var(--text-primary)" fontSize="8.2" fontFamily="var(--font-code)" fontWeight="700">
              {n.sub}
            </text>
          </motion.g>
        ))}

        <text x="230" y="118" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
          Rule: &quot;used to + V1&quot; = past habit · &quot;am/is used to + V-ing&quot; = already comfortable
        </text>
      </svg>
    </div>
  );
};

/**
 * Spatial Prepositions Explainer SVG (IN / ON / AT / INTO / BETWEEN / AMONG).
 */
export const PrepositionSpatialSVG: React.FC = () => (
  <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2">
    <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
      <span>Spatial Prepositions Visual Guide</span>
      <span className="text-[var(--accent)]">Explainer SVG</span>
    </div>
    <svg viewBox="0 0 460 132" className="w-full max-w-[680px] mx-auto h-auto" role="img" aria-label="Spatial Prepositions Diagram">
      {/* IN */}
      <rect x="20" y="24" width="64" height="52" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
      <circle cx="52" cy="50" r="8" fill="var(--accent)" />
      <text x="52" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">IN</text>
      <text x="52" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Inside space</text>

      {/* ON */}
      <line x1="104" y1="68" x2="168" y2="68" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="136" cy="58" r="8" fill="var(--emerald)" />
      <text x="136" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">ON</text>
      <text x="136" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">On surface</text>

      {/* AT */}
      <circle cx="220" cy="50" r="14" fill="none" stroke="var(--border-strong)" strokeDasharray="3 2" />
      <circle cx="220" cy="50" r="5" fill="var(--crimson)" />
      <text x="220" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">AT</text>
      <text x="220" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Exact point</text>

      {/* INTO */}
      <rect x="286" y="28" width="48" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
      <path d="M266 50H305" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
      <polygon points="303,46 311,50 303,54" fill="var(--accent)" />
      <text x="304" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">INTO</text>
      <text x="304" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">Motion inward</text>

      {/* BETWEEN vs AMONG */}
      <circle cx="378" cy="50" r="6" fill="var(--border-strong)" />
      <circle cx="398" cy="50" r="6.5" fill="var(--accent)" />
      <circle cx="418" cy="50" r="6" fill="var(--border-strong)" />
      <text x="398" y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="700">BETWEEN</text>
      <text x="398" y="108" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">2 items (3+ Among)</text>
    </svg>
  </div>
);

/**
 * Modal Politeness & Certainty Scale SVG for SpokenEnglishView.
 */
export const ModalPolitenessScaleSVG: React.FC = () => {
  const modals = [
    { m: 'CAN', use: 'Ability / Casual', x: 48 },
    { m: 'COULD', use: 'Polite Ask', x: 138 },
    { m: 'WOULD', use: 'Offer / Hypo', x: 230 },
    { m: 'MAY', use: 'Formal / 50%', x: 320 },
    { m: 'MUST', use: 'Strong Duty', x: 412 },
  ];

  return (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>Modal Choice Guide (All take plain Base Verb V1)</span>
        <span className="text-[var(--accent)]">Explainer SVG</span>
      </div>
      <svg viewBox="0 0 460 118" className="w-full max-w-[680px] mx-auto h-auto" role="img" aria-label="Modal Verbs Politeness and Certainty Scale">
        <line x1="30" y1="46" x2="430" y2="46" stroke="var(--border-strong)" strokeWidth="2" />
        {modals.map((item, idx) => (
          <motion.g
            key={item.m}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springs.snappy, delay: idx * 0.05 }}
          >
            <rect x={item.x - 36} y="24" width="72" height="32" rx="8" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x={item.x} y="44" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800">
              {item.m}
            </text>
            <text x={item.x} y="74" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2" fontFamily="var(--font-code)">
              {item.use}
            </text>
          </motion.g>
        ))}
        <text x="230" y="102" textAnchor="middle" fill="var(--emerald)" fontSize="8.8" fontFamily="var(--font-code)" fontWeight="700">
          Never add &quot;to&quot; after modals: &quot;Could you help?&quot; (NOT &quot;Could you to help?&quot;)
        </text>
      </svg>
    </div>
  );
};

/**
 * Zero-Umm 4-Step Fluency Bridge SVG for SpokenEnglishView.
 */
export const ZeroUmmFluencyFlowSVG: React.FC = () => {
  const steps = [
    { t: '1. HEAR', s: 'Catch keyword', x: 16 },
    { t: '2. BRIDGE', s: '"Good question..."', x: 128 },
    { t: '3. POINT', s: '1 clear idea', x: 240 },
    { t: '4. CLOSE', s: 'Example / Ask', x: 352 },
  ];

  return (
    <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-4 space-y-2">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
        <span>Zero-Umm Speaking Loop (Buy 2 Seconds Naturally)</span>
        <span className="text-[var(--accent)]">Explainer SVG</span>
      </div>
      <svg viewBox="0 0 460 105" className="w-full max-w-[680px] mx-auto h-auto" role="img" aria-label="Zero-Umm 4-Step Fluency Flow">
        {steps.map((st, i) => (
          <g key={st.t}>
            <rect x={st.x} y="20" width="92" height="48" rx="10" fill={i === 1 ? 'var(--accent-subtle)' : 'var(--bg-surface)'} stroke={i === 1 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="1.5" />
            <text x={st.x + 46} y="40" textAnchor="middle" fill={i === 1 ? 'var(--accent)' : 'var(--text-primary)'} fontSize="9.2" fontFamily="var(--font-code)" fontWeight="800">{st.t}</text>
            <text x={st.x + 46} y="55" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8" fontFamily="var(--font-code)">{st.s}</text>
            {i < 3 && (
              <path d={`M ${st.x + 92} 44 H ${st.x + 112}`} stroke="var(--accent)" strokeWidth="1.6" />
            )}
          </g>
        ))}
        <text x="230" y="90" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
          Replace &quot;Umm / Uh&quot; with a 1-second silent breath or &quot;Let me put it simply...&quot;
        </text>
      </svg>
    </div>
  );
};
