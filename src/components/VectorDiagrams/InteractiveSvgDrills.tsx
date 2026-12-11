import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MousePointerClick, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { springs } from '../../lib/motionTokens';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';

/* ── 1. Interactive Clickable 6-Tense Timeline SVG ──────────────────────── */
type TenseNodeId = 'past-perf' | 'past' | 'pres-perf' | 'present' | 'future';

interface TenseDrill {
  prompt: string;
  target: TenseNodeId;
  why: string;
}

const TENSE_DRILLS: TenseDrill[] = [
  {
    prompt: '"The train had already left before we reached the station."',
    target: 'past-perf',
    why: 'Past Perfect (had + V3) marks the earlier of two completed past actions.',
  },
  {
    prompt: '"I have worked in this department since 2022."',
    target: 'pres-perf',
    why: 'Present Perfect (have/has + V3) connects a past start to the present.',
  },
  {
    prompt: '"She usually reviews the draft before 10 AM."',
    target: 'present',
    why: 'Simple Present (V1/V5) expresses daily routines and repeated habits.',
  },
  {
    prompt: '"We finalized the vendor contract yesterday evening."',
    target: 'past',
    why: 'Simple Past (V2) is required with finished time markers like "yesterday".',
  },
  {
    prompt: '"I will send you the updated spreadsheet shortly."',
    target: 'future',
    why: 'Simple Future (will + V1) expresses promises, decisions, and upcoming actions.',
  },
  {
    prompt: '"He had never spoken in public until last month."',
    target: 'past-perf',
    why: 'Experience up to a past milestone ("until last month") uses Past Perfect.',
  },
  {
    prompt: '"Have you ever visited Bengaluru?"',
    target: 'pres-perf',
    why: 'Life experience without a specific past timestamp uses Present Perfect.',
  },
  {
    prompt: '"Water boils at 100 degrees Celsius."',
    target: 'present',
    why: 'Universal scientific facts always use Simple Present.',
  },
];

export const InteractiveTenseTimelineSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<TenseNodeId | null>(null);
  const [score, setScore] = useState(0);

  const drill = TENSE_DRILLS[idx % TENSE_DRILLS.length];
  const nodes: { id: TenseNodeId; x: number; label: string; sub: string }[] = [
    { id: 'past-perf', x: 52, label: 'Past Perfect', sub: 'had + V3' },
    { id: 'past', x: 138, label: 'Simple Past', sub: 'V2 / did' },
    { id: 'pres-perf', x: 226, label: 'Pres. Perfect', sub: 'has/have+V3' },
    { id: 'present', x: 314, label: 'Present', sub: 'V1 / is+Ving' },
    { id: 'future', x: 404, label: 'Future', sub: 'will + V1' },
  ];

  const handlePick = (id: TenseNodeId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) {
      setScore((s) => s + 1);
      if ((score + 1) % 4 === 0) {
        triggerCelebration('🎯', 'Timeline Mastered!', `${score + 1} tense hits`);
      }
    }
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Matching Tense Node</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong> · Q{(idx % TENSE_DRILLS.length) + 1}/{TENSE_DRILLS.length}
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 122" className="w-full max-w-[680px] mx-auto h-auto select-none" role="img" aria-label="Interactive Tense Timeline">
        <line x1="28" y1="56" x2="434" y2="56" stroke="var(--border-strong)" strokeWidth="2.2" />
        <polygon points="432,51 442,56 432,61" fill="var(--accent)" />

        {nodes.map((n) => {
          const isPicked = picked === n.id;
          const isTarget = drill.target === n.id;
          const showCorrect = picked !== null && isTarget;
          const showWrong = isPicked && !isTarget;
          const strokeColor = showCorrect
            ? 'var(--emerald)'
            : showWrong
            ? 'var(--crimson)'
            : 'var(--accent)';
          const fillBg = showCorrect
            ? 'var(--success-bg)'
            : showWrong
            ? 'var(--error-bg)'
            : 'var(--bg-surface)';

          return (
            <motion.g
              key={n.id}
              onClick={() => handlePick(n.id)}
              whileHover={picked ? undefined : { scale: 1.06 }}
              whileTap={picked ? undefined : { scale: 0.95 }}
              transition={springs.snappy}
              style={{ transformOrigin: `${n.x}px 56px`, cursor: picked ? 'default' : 'pointer' }}
            >
              <rect
                x={n.x - 38}
                y="14"
                width="76"
                height="90"
                rx="10"
                fill="transparent"
              />
              <text
                x={n.x}
                y="24"
                textAnchor="middle"
                fill={showCorrect ? 'var(--success-text)' : showWrong ? 'var(--error-text)' : 'var(--text-primary)'}
                fontSize="8.8"
                fontFamily="var(--font-code)"
                fontWeight="700"
              >
                {n.label}
              </text>
              <circle cx={n.x} cy="56" r="10" fill={fillBg} stroke={strokeColor} strokeWidth="2.4" />
              <rect x={n.x - 36} y="76" width="72" height="22" rx="6" fill={fillBg} stroke={strokeColor} strokeWidth="1.2" />
              <text x={n.x} y="90" textAnchor="middle" fill="var(--text-primary)" fontSize="8" fontFamily="var(--font-code)" fontWeight="700">
                {n.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <div className="flex items-start gap-2">
            {picked === drill.target ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-[var(--error-text)] shrink-0 mt-0.5" />
            )}
            <span className="text-[var(--text-secondary)]">{drill.why}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 2. Interactive Clickable Spatial Preposition SVG ───────────────────── */
type PrepZoneId = 'IN' | 'ON' | 'AT' | 'INTO' | 'BETWEEN' | 'AMONG';

const PREP_DRILLS: { prompt: string; target: PrepZoneId; why: string }[] = [
  {
    prompt: '"She walked ___ the conference room." (Motion from outside to inside)',
    target: 'INTO',
    why: 'INTO shows movement crossing into an enclosed space.',
  },
  {
    prompt: '"The keys are ___ the top shelf." (Touching a surface)',
    target: 'ON',
    why: 'ON is used for contact with a flat surface.',
  },
  {
    prompt: '"Meet me ___ the main gate at 5 PM." (Exact point / spot)',
    target: 'AT',
    why: 'AT pinpoints an exact location or clock time.',
  },
  {
    prompt: '"Divide the bonus equally ___ Rohan and Priya." (2 people)',
    target: 'BETWEEN',
    why: 'BETWEEN is used for 2 distinct items or people.',
  },
  {
    prompt: '"Your passport is ___ the blue folder." (Inside an enclosed space)',
    target: 'IN',
    why: 'IN denotes being contained inside a 3D space or container.',
  },
  {
    prompt: '"She felt comfortable ___ her new teammates." (3+ people group)',
    target: 'AMONG',
    why: 'AMONG is used when surrounded by 3 or more items/people.',
  },
];

export const InteractivePrepositionSpatialSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<PrepZoneId | null>(null);
  const [score, setScore] = useState(0);

  const drill = PREP_DRILLS[idx % PREP_DRILLS.length];
  const zones: { id: PrepZoneId; x: number; sub: string }[] = [
    { id: 'IN', x: 14, sub: 'Inside' },
    { id: 'ON', x: 88, sub: 'Surface' },
    { id: 'AT', x: 162, sub: 'Point' },
    { id: 'INTO', x: 236, sub: 'Motion→' },
    { id: 'BETWEEN', x: 310, sub: '2 Items' },
    { id: 'AMONG', x: 384, sub: '3+ Group' },
  ];

  const handlePick = (id: PrepZoneId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Spatial Preposition</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong> · Q{(idx % PREP_DRILLS.length) + 1}/{PREP_DRILLS.length}
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 462 114" className="w-full max-w-[680px] mx-auto h-auto select-none" role="img" aria-label="Interactive Spatial Prepositions">
        {zones.map((z) => {
          const isPicked = picked === z.id;
          const isTarget = drill.target === z.id;
          const showCorrect = picked !== null && isTarget;
          const showWrong = isPicked && !isTarget;
          const stroke = showCorrect ? 'var(--emerald)' : showWrong ? 'var(--crimson)' : 'var(--accent)';
          const fill = showCorrect ? 'var(--success-bg)' : showWrong ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={z.id}
              onClick={() => handlePick(z.id)}
              whileHover={picked ? undefined : { y: -3 }}
              whileTap={picked ? undefined : { scale: 0.96 }}
              transition={springs.snappy}
              style={{ cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={z.x} y="12" width="64" height="88" rx="11" fill={fill} stroke={stroke} strokeWidth="1.6" />
              {z.id === 'IN' && (
                <>
                  <rect x={z.x + 18} y="24" width="28" height="24" rx="4" fill="none" stroke={stroke} strokeWidth="1.4" />
                  <circle cx={z.x + 32} cy="36" r="5" fill={stroke} />
                </>
              )}
              {z.id === 'ON' && (
                <>
                  <line x1={z.x + 14} y1="46" x2={z.x + 50} y2="46" stroke={stroke} strokeWidth="2.2" />
                  <circle cx={z.x + 32} cy="38" r="5.5" fill={stroke} />
                </>
              )}
              {z.id === 'AT' && (
                <>
                  <circle cx={z.x + 32} cy="36" r="10" fill="none" stroke={stroke} strokeDasharray="3 2" />
                  <circle cx={z.x + 32} cy="36" r="4" fill={stroke} />
                </>
              )}
              {z.id === 'INTO' && (
                <>
                  <rect x={z.x + 28} y="24" width="24" height="24" rx="4" fill="none" stroke={stroke} strokeWidth="1.4" />
                  <path d={`M${z.x + 10} 36H${z.x + 38}`} stroke={stroke} strokeWidth="2" />
                  <polygon points={`${z.x + 36},32 ${z.x + 42},36 ${z.x + 36},40`} fill={stroke} />
                </>
              )}
              {z.id === 'BETWEEN' && (
                <>
                  <circle cx={z.x + 18} cy="36" r="4" fill="var(--border-strong)" />
                  <circle cx={z.x + 32} cy="36" r="5" fill={stroke} />
                  <circle cx={z.x + 46} cy="36" r="4" fill="var(--border-strong)" />
                </>
              )}
              {z.id === 'AMONG' && (
                <>
                  <circle cx={z.x + 20} cy="30" r="3.5" fill="var(--border-strong)" />
                  <circle cx={z.x + 44} cy="30" r="3.5" fill="var(--border-strong)" />
                  <circle cx={z.x + 32} cy="38" r="5" fill={stroke} />
                  <circle cx={z.x + 22} cy="45" r="3.5" fill="var(--border-strong)" />
                  <circle cx={z.x + 42} cy="45" r="3.5" fill="var(--border-strong)" />
                </>
              )}

              <text x={z.x + 32} y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="8.8" fontFamily="var(--font-code)" fontWeight="800">
                {z.id}
              </text>
              <text x={z.x + 32} y="86" textAnchor="middle" fill="var(--text-muted)" fontSize="7.4" fontFamily="var(--font-code)">
                {z.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <div className="flex items-start gap-2">
            {picked === drill.target ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--success-text)] shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-[var(--error-text)] shrink-0 mt-0.5" />
            )}
            <span className="text-[var(--text-secondary)]">{drill.why}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 3. Interactive Clickable Syllogism Venn Diagram SVG ────────────────── */
type VennZoneId = 'onlyA' | 'both' | 'onlyB' | 'outside';

const VENN_DRILLS: { prompt: string; target: VennZoneId; why: string }[] = [
  {
    prompt: 'Statement: "Some A are B". Click the region that MUST be non-empty.',
    target: 'both',
    why: 'The overlap (A ∩ B) is guaranteed non-empty whenever "Some A are B".',
  },
  {
    prompt: 'Statement: "Only a few A are B". Besides A∩B, which region MUST also exist?',
    target: 'onlyA',
    why: '"Only a few A are B" means Some A are B AND Some A are NOT B (Only A).',
  },
  {
    prompt: 'In "70% passed Math, 65% passed English, 15% failed both" — click where the 15% live.',
    target: 'outside',
    why: 'Students who failed BOTH subjects sit outside both A and B circles.',
  },
  {
    prompt: 'Statement: "All B are A" (and some A are not B). Click the extra A-only region.',
    target: 'onlyA',
    why: 'Elements in A that are outside B sit in the Only-A crescent.',
  },
];

export const InteractiveSyllogismVennSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<VennZoneId | null>(null);
  const [score, setScore] = useState(0);
  const drill = VENN_DRILLS[idx % VENN_DRILLS.length];

  const handlePick = (id: VennZoneId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  const getColors = (id: VennZoneId) => {
    const isPicked = picked === id;
    const isTarget = drill.target === id;
    if (picked && isTarget) return { fill: 'var(--success-bg)', stroke: 'var(--emerald)' };
    if (isPicked && !isTarget) return { fill: 'var(--error-bg)', stroke: 'var(--crimson)' };
    return { fill: 'var(--bg-surface)', stroke: 'var(--accent)' };
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Venn Region</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 148" className="w-full max-w-[520px] mx-auto h-auto select-none" role="img" aria-label="Interactive Venn Diagram">
        <rect
          x="16"
          y="10"
          width="428"
          height="128"
          rx="14"
          fill={getColors('outside').fill}
          stroke={getColors('outside').stroke}
          strokeWidth="1.5"
          onClick={() => handlePick('outside')}
          style={{ cursor: picked ? 'default' : 'pointer' }}
        />
        <text x="392" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700" pointerEvents="none">
          Outside (Neither)
        </text>

        <circle
          cx="180"
          cy="74"
          r="50"
          fill={getColors('onlyA').fill}
          fillOpacity="0.85"
          stroke={getColors('onlyA').stroke}
          strokeWidth="2"
          onClick={() => handlePick('onlyA')}
          style={{ cursor: picked ? 'default' : 'pointer' }}
        />
        <circle
          cx="280"
          cy="74"
          r="50"
          fill={getColors('onlyB').fill}
          fillOpacity="0.65"
          stroke={getColors('onlyB').stroke}
          strokeWidth="2"
          onClick={() => handlePick('onlyB')}
          style={{ cursor: picked ? 'default' : 'pointer' }}
        />

        {/* Clickable center overlap pill */}
        <g onClick={() => handlePick('both')} style={{ cursor: picked ? 'default' : 'pointer' }}>
          <ellipse cx="230" cy="74" rx="22" ry="34" fill={getColors('both').fill} stroke={getColors('both').stroke} strokeWidth="1.8" />
          <text x="230" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800">
            A ∩ B
          </text>
        </g>

        <text x="152" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800" pointerEvents="none">
          Only A
        </text>
        <text x="308" y="77" textAnchor="middle" fill="var(--text-primary)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800" pointerEvents="none">
          Only B
        </text>
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 4. Interactive Clickable 8-Point Compass Rose SVG ──────────────────── */
type DirId = 'N' | 'NE' | 'E' | 'SE' | 'S' | 'SW' | 'W' | 'NW';

const COMPASS_DRILLS: { prompt: string; target: DirId; why: string }[] = [
  {
    prompt: 'Facing North → Turn 90° Right → Turn 45° Right. Click your final direction!',
    target: 'SE',
    why: 'North (0°) + 90° = East (90°); + 45° = South-East (135°).',
  },
  {
    prompt: 'Facing East → Turn Left → Turn Left → Turn Right. Click your final direction!',
    target: 'N',
    why: '1 Left + 1 Right cancel out! Net 1 Left from East = North.',
  },
  {
    prompt: 'Morning walk: Your shadow falls to your LEFT. Which direction are you facing?',
    target: 'N',
    why: 'In the morning the Sun is in the East, so shadows fall West (your Left when facing North).',
  },
  {
    prompt: 'Facing South-West → Turn 180°. Click your final direction!',
    target: 'NE',
    why: '180° flips you directly opposite: South-West ↔ North-East.',
  },
];

export const InteractiveCompassSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<DirId | null>(null);
  const [score, setScore] = useState(0);
  const drill = COMPASS_DRILLS[idx % COMPASS_DRILLS.length];

  const points: { id: DirId; deg: number }[] = [
    { id: 'N', deg: -90 },
    { id: 'NE', deg: -45 },
    { id: 'E', deg: 0 },
    { id: 'SE', deg: 45 },
    { id: 'S', deg: 90 },
    { id: 'SW', deg: 135 },
    { id: 'W', deg: 180 },
    { id: 'NW', deg: -135 },
  ];

  const handlePick = (id: DirId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Compass Point</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 260 200" className="w-full max-w-[280px] mx-auto h-auto select-none" role="img" aria-label="Interactive Compass Rose">
        <circle cx="130" cy="100" r="68" fill="var(--bg-base)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="62" y1="100" x2="198" y2="100" stroke="var(--border-subtle)" strokeDasharray="3 3" />
        <line x1="130" y1="32" x2="130" y2="168" stroke="var(--border-subtle)" strokeDasharray="3 3" />
        <circle cx="130" cy="100" r="5" fill="var(--accent)" />

        {points.map((pt) => {
          const rad = (pt.deg * Math.PI) / 180;
          const cx = 130 + Math.cos(rad) * 68;
          const cy = 100 + Math.sin(rad) * 68;
          const isPicked = picked === pt.id;
          const isTarget = drill.target === pt.id;
          const stroke =
            picked && isTarget
              ? 'var(--emerald)'
              : isPicked && !isTarget
              ? 'var(--crimson)'
              : 'var(--accent)';
          const fill =
            picked && isTarget
              ? 'var(--success-bg)'
              : isPicked && !isTarget
              ? 'var(--error-bg)'
              : 'var(--bg-surface)';

          return (
            <motion.g
              key={pt.id}
              onClick={() => handlePick(pt.id)}
              whileHover={picked ? undefined : { scale: 1.15 }}
              whileTap={picked ? undefined : { scale: 0.92 }}
              transition={springs.snappy}
              style={{ transformOrigin: `${cx}px ${cy}px`, cursor: picked ? 'default' : 'pointer' }}
            >
              <circle cx={cx} cy={cy} r="15" fill={fill} stroke={stroke} strokeWidth="1.8" />
              <text x={cx} y={cy + 3.5} textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)" fontWeight="800">
                {pt.id}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};


/* ── 5. Interactive Clickable Clock Angle SVG ───────────────────────────── */
type ClockZoneId = '0' | '30' | '90' | '120' | '150' | '180';

const CLOCK_DRILLS: { prompt: string; target: ClockZoneId; why: string }[] = [
  {
    prompt: 'What is the smaller angle between hands at 3:00? Click the angle badge!',
    target: '90',
    why: '|30(3) − 5.5(0)| = 90°.',
  },
  {
    prompt: 'What is the smaller angle between hands at 5:00? Click the angle badge!',
    target: '150',
    why: '|30(5) − 5.5(0)| = 150°.',
  },
  {
    prompt: 'What is the angle between hands at 6:00? Click the angle badge!',
    target: '180',
    why: '|30(6) − 5.5(0)| = 180° (Straight line).',
  },
  {
    prompt: 'What is the smaller angle at 1:00? Click the angle badge!',
    target: '30',
    why: '|30(1) − 5.5(0)| = 30°.',
  },
  {
    prompt: 'At 4:00, what is the smaller angle between the hour and minute hand?',
    target: '120',
    why: '|30(4) − 5.5(0)| = 120°.',
  },
];

export const InteractiveClockAngleSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<ClockZoneId | null>(null);
  const [score, setScore] = useState(0);
  const drill = CLOCK_DRILLS[idx % CLOCK_DRILLS.length];

  const angles: { id: ClockZoneId; label: string; x: number; y: number }[] = [
    { id: '0', label: '0°', x: 250, y: 26 },
    { id: '30', label: '30°', x: 350, y: 26 },
    { id: '90', label: '90°', x: 250, y: 74 },
    { id: '120', label: '120°', x: 350, y: 74 },
    { id: '150', label: '150°', x: 250, y: 122 },
    { id: '180', label: '180°', x: 350, y: 122 },
  ];

  const handlePick = (id: ClockZoneId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Clock Angle</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 162" className="w-full max-w-[520px] mx-auto h-auto select-none" role="img" aria-label="Interactive Clock Angle">
        <circle cx="106" cy="81" r="56" fill="var(--bg-base)" stroke="var(--accent)" strokeWidth="2" />
        <circle cx="106" cy="81" r="46" fill="none" stroke="var(--border-subtle)" strokeDasharray="2 5" />
        <line x1="106" y1="81" x2="106" y2="38" stroke="var(--text-primary)" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="106" y1="81" x2="144" y2="81" stroke="var(--emerald)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="106" cy="81" r="3.5" fill="var(--accent)" />
        <text x="106" y="152" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5" fontFamily="var(--font-code)">
          θ = |30H − 5.5M|
        </text>

        {angles.map((a) => {
          const isPicked = picked === a.id;
          const isTarget = drill.target === a.id;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={a.id}
              onClick={() => handlePick(a.id)}
              whileHover={picked ? undefined : { scale: 1.05 }}
              whileTap={picked ? undefined : { scale: 0.95 }}
              transition={springs.snappy}
              style={{ transformOrigin: `${a.x + 42}px ${a.y + 18}px`, cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={a.x} y={a.y} width="84" height="36" rx="9" fill={fill} stroke={stroke} strokeWidth="1.6" />
              <text x={a.x + 42} y={a.y + 22} textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="var(--font-code)" fontWeight="800">
                {a.label}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 6. Interactive Clickable Painted Cube SVG ──────────────────────────── */
type CubeZoneId = '3face' | '2face' | '1face' | '0face';

const CUBE_DRILLS: { prompt: string; target: CubeZoneId; why: string }[] = [
  {
    prompt: 'A 4×4×4 painted cube is cut into 64 small cubes. Click which region ALWAYS totals 8 cubes!',
    target: '3face',
    why: 'Corners always have 3 painted faces and there are always 8 corners on any cube.',
  },
  {
    prompt: 'Click the region that gives 12(n − 2) small cubes!',
    target: '2face',
    why: 'Edge-middle pieces sit along the 12 edges and have exactly 2 painted faces.',
  },
  {
    prompt: 'Click the region calculated by 6(n − 2)²!',
    target: '1face',
    why: 'Face-center pieces sit in the middle of the 6 outer faces (1 painted face).',
  },
  {
    prompt: 'Click the hidden inner region calculated by (n − 2)³!',
    target: '0face',
    why: 'The inner core touches zero outer faces: (n − 2)³ unpainted cubes.',
  },
];

export const InteractiveCubePaintedSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<CubeZoneId | null>(null);
  const [score, setScore] = useState(0);
  const drill = CUBE_DRILLS[idx % CUBE_DRILLS.length];

  const zones: { id: CubeZoneId; label: string; formula: string; x: number; y: number }[] = [
    { id: '3face', label: '3-Face (Corners)', formula: 'Always 8', x: 225, y: 18 },
    { id: '2face', label: '2-Face (Edges)', formula: '12(n − 2)', x: 225, y: 54 },
    { id: '1face', label: '1-Face (Centers)', formula: '6(n − 2)²', x: 225, y: 90 },
    { id: '0face', label: '0-Face (Core)', formula: '(n − 2)³', x: 225, y: 126 },
  ];

  const handlePick = (id: CubeZoneId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Cube Region</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 166" className="w-full max-w-[520px] mx-auto h-auto select-none" role="img" aria-label="Interactive Painted Cube">
        {/* 3x3 cube face diagram */}
        <rect x="34" y="24" width="114" height="114" rx="8" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.8" />
        <line x1="72" y1="24" x2="72" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
        <line x1="110" y1="24" x2="110" y2="138" stroke="var(--border-strong)" strokeWidth="1.3" />
        <line x1="34" y1="62" x2="148" y2="62" stroke="var(--border-strong)" strokeWidth="1.3" />
        <line x1="34" y1="100" x2="148" y2="100" stroke="var(--border-strong)" strokeWidth="1.3" />
        <rect x="72" y="62" width="38" height="38" fill="var(--success-bg)" stroke="var(--emerald)" strokeWidth="1.4" />
        <text x="91" y="84" textAnchor="middle" fill="var(--success-text)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="800">
          1-Face
        </text>
        <text x="53" y="46" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="800">
          3F
        </text>
        <text x="91" y="46" textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="800">
          2F
        </text>

        {zones.map((z) => {
          const isPicked = picked === z.id;
          const isTarget = drill.target === z.id;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={z.id}
              onClick={() => handlePick(z.id)}
              whileHover={picked ? undefined : { x: 3 }}
              whileTap={picked ? undefined : { scale: 0.97 }}
              transition={springs.snappy}
              style={{ cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={z.x} y={z.y} width="214" height="29" rx="8" fill={fill} stroke={stroke} strokeWidth="1.4" />
              <text x={z.x + 12} y={z.y + 18} fill="var(--text-primary)" fontSize="8.8" fontFamily="var(--font-code)" fontWeight="700">
                {z.label}
              </text>
              <text x={z.x + 202} y={z.y + 18} textAnchor="end" fill="var(--accent)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                {z.formula}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 7. Interactive Clickable Inequality Priority Ladder SVG ────────────── */
type IneqChoiceId = '>' | '>=' | '=' | 'broken';

const INEQ_DRILLS: { prompt: string; target: IneqChoiceId; why: string }[] = [
  {
    prompt: 'Chain: A > B ≥ C = D. Click the definite relation between A and D!',
    target: '>',
    why: 'Strict > (Priority 1) beats ≥ and = whenever all signs face the same way.',
  },
  {
    prompt: 'Chain: P ≥ Q = R ≥ S. Click the definite relation between P and S!',
    target: '>=',
    why: 'With only ≥ and =, the highest priority present is ≥.',
  },
  {
    prompt: 'Chain: M > N < O = P. Click the definite relation between M and P!',
    target: 'broken',
    why: 'Opposite signs (> and <) break the chain — NO definite relation!',
  },
  {
    prompt: 'Chain: X = Y = Z. Click the definite relation between X and Z!',
    target: '=',
    why: 'All equal bridges preserve exact equality (=).',
  },
];

export const InteractiveInequalityLadderSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<IneqChoiceId | null>(null);
  const [score, setScore] = useState(0);
  const drill = INEQ_DRILLS[idx % INEQ_DRILLS.length];

  const items: { id: IneqChoiceId; label: string; sub: string; x: number }[] = [
    { id: '>', label: '>', sub: 'Priority 1 (Strict)', x: 14 },
    { id: '>=', label: '≥', sub: 'Priority 2 (Semi)', x: 126 },
    { id: '=', label: '=', sub: 'Priority 3 (Equal)', x: 238 },
    { id: 'broken', label: '✕', sub: 'Chain Broken', x: 350 },
  ];

  const handlePick = (id: IneqChoiceId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Winning Inequality</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 462 106" className="w-full max-w-[560px] mx-auto h-auto select-none" role="img" aria-label="Interactive Inequality Ladder">
        {items.map((it) => {
          const isPicked = picked === it.id;
          const isTarget = drill.target === it.id;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={it.id}
              onClick={() => handlePick(it.id)}
              whileHover={picked ? undefined : { y: -3 }}
              whileTap={picked ? undefined : { scale: 0.96 }}
              transition={springs.snappy}
              style={{ cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={it.x} y="14" width="98" height="76" rx="11" fill={fill} stroke={stroke} strokeWidth="1.6" />
              <text x={it.x + 49} y="50" textAnchor="middle" fill="var(--accent)" fontSize="22" fontFamily="var(--font-code)" fontWeight="800">
                {it.label}
              </text>
              <text x={it.x + 49} y="74" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8" fontFamily="var(--font-code)">
                {it.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 8. Interactive Clickable Mensuration Solids SVG ────────────────────── */
type SolidId = 'cylinder' | 'cone' | 'sphere' | 'equilateral';

const GEO_DRILLS: { prompt: string; target: SolidId; why: string }[] = [
  {
    prompt: 'Click the 3D solid whose volume is exactly ⅓ of a Cylinder (⅓πr²h)!',
    target: 'cone',
    why: 'A Cone has ⅓ the volume of a Cylinder with the same radius and height.',
  },
  {
    prompt: 'Click the solid whose volume formula is ⁴⁄₃πr³!',
    target: 'sphere',
    why: 'Sphere Volume = ⁴⁄₃πr³, Surface Area = 4πr².',
  },
  {
    prompt: 'Click the 2D shape whose area is (√3 / 4)a²!',
    target: 'equilateral',
    why: 'Equilateral triangle has Area = (√3 / 4)a² and height = (√3 / 2)a.',
  },
  {
    prompt: 'Click the solid whose curved surface area is 2πrh!',
    target: 'cylinder',
    why: 'Cylinder CSA = 2πrh and Volume = πr²h.',
  },
];

export const InteractiveQuantGeometrySVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<SolidId | null>(null);
  const [score, setScore] = useState(0);
  const drill = GEO_DRILLS[idx % GEO_DRILLS.length];

  const cards: { id: SolidId; title: string; x: number }[] = [
    { id: 'cylinder', title: 'Cylinder', x: 14 },
    { id: 'cone', title: 'Cone', x: 126 },
    { id: 'sphere', title: 'Sphere', x: 238 },
    { id: 'equilateral', title: 'Equi Δ', x: 350 },
  ];

  const handlePick = (id: SolidId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Geometry Shape</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 462 124" className="w-full max-w-[560px] mx-auto h-auto select-none" role="img" aria-label="Interactive Geometry Shapes">
        {cards.map((c) => {
          const isPicked = picked === c.id;
          const isTarget = drill.target === c.id;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={c.id}
              onClick={() => handlePick(c.id)}
              whileHover={picked ? undefined : { y: -3 }}
              whileTap={picked ? undefined : { scale: 0.96 }}
              transition={springs.snappy}
              style={{ cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={c.x} y="12" width="98" height="98" rx="11" fill={fill} stroke={stroke} strokeWidth="1.6" />
              {c.id === 'cylinder' && (
                <>
                  <ellipse cx={c.x + 49} cy="32" rx="20" ry="6" fill="none" stroke={stroke} strokeWidth="1.5" />
                  <line x1={c.x + 29} y1="32" x2={c.x + 29} y2="68" stroke={stroke} strokeWidth="1.5" />
                  <line x1={c.x + 69} y1="32" x2={c.x + 69} y2="68" stroke={stroke} strokeWidth="1.5" />
                  <ellipse cx={c.x + 49} cy="68" rx="20" ry="6" fill="none" stroke={stroke} strokeWidth="1.5" />
                </>
              )}
              {c.id === 'cone' && (
                <>
                  <line x1={c.x + 49} y1="26" x2={c.x + 28} y2="68" stroke={stroke} strokeWidth="1.5" />
                  <line x1={c.x + 49} y1="26" x2={c.x + 70} y2="68" stroke={stroke} strokeWidth="1.5" />
                  <ellipse cx={c.x + 49} cy="68" rx="21" ry="6" fill="none" stroke={stroke} strokeWidth="1.5" />
                </>
              )}
              {c.id === 'sphere' && (
                <>
                  <circle cx={c.x + 49} cy="49" r="22" fill="none" stroke={stroke} strokeWidth="1.6" />
                  <ellipse cx={c.x + 49} cy="49" rx="22" ry="7" fill="none" stroke={stroke} strokeDasharray="3 2" />
                </>
              )}
              {c.id === 'equilateral' && (
                <polygon
                  points={`${c.x + 49},26 ${c.x + 26},68 ${c.x + 72},68`}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="1.6"
                />
              )}
              <text x={c.x + 49} y="94" textAnchor="middle" fill="var(--text-primary)" fontSize="9.2" fontFamily="var(--font-code)" fontWeight="800">
                {c.title}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 9. Interactive Clickable Fraction-to-% Speed Board SVG ───────────────── */
type FracId = '1/6' | '1/7' | '1/8' | '3/8' | '5/8' | '1/9' | '1/11' | '1/12';

const FRAC_DRILLS: { prompt: string; target: FracId; why: string }[] = [
  { prompt: 'Click the exact fraction for 14.28% (or 14²⁄₇%)!', target: '1/7', why: '1/7 = 14.285% ≈ 14.28%.' },
  { prompt: 'Click the exact fraction for 37.5%!', target: '3/8', why: '1/8 = 12.5%, so 3/8 = 3 × 12.5% = 37.5%.' },
  { prompt: 'Click the exact fraction for 16.67%!', target: '1/6', why: '1/6 = 16.666% ≈ 16.67%.' },
  { prompt: 'Click the exact fraction for 62.5%!', target: '5/8', why: '5/8 = 5 × 12.5% = 62.5%.' },
  { prompt: 'Click the exact fraction for 9.09%!', target: '1/11', why: '1/11 = 9.09% (1/9 = 11.11%, they swap 9 and 11!).' },
  { prompt: 'Click the exact fraction for 8.33%!', target: '1/12', why: '1/12 = 8.33% (half of 1/6 = 16.67%).' },
];

export const InteractiveFractionLadderSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<FracId | null>(null);
  const [score, setScore] = useState(0);
  const drill = FRAC_DRILLS[idx % FRAC_DRILLS.length];

  const cells: FracId[] = ['1/6', '1/7', '1/8', '3/8', '5/8', '1/9', '1/11', '1/12'];

  const handlePick = (id: FracId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Fraction Tile</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 112" className="w-full max-w-[560px] mx-auto h-auto select-none" role="img" aria-label="Interactive Fraction Tiles">
        {cells.map((f, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 14 + col * 110;
          const y = 12 + row * 48;
          const isPicked = picked === f;
          const isTarget = drill.target === f;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={f}
              onClick={() => handlePick(f)}
              whileHover={picked ? undefined : { scale: 1.05 }}
              whileTap={picked ? undefined : { scale: 0.95 }}
              transition={springs.snappy}
              style={{ transformOrigin: `${x + 50}px ${y + 20}px`, cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={x} y={y} width="100" height="38" rx="9" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <text x={x + 50} y={y + 24} textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontFamily="var(--font-code)" fontWeight="800">
                {f}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

/* ── 10. Interactive Clickable Spoken Modal Scale SVG ───────────────────── */
type ModalId = 'CAN' | 'COULD' | 'WOULD' | 'SHOULD' | 'MAY' | 'MUST';

const MODAL_DRILLS: { prompt: string; target: ModalId; why: string }[] = [
  {
    prompt: '"___ you please share the agenda before the call?" (Polite office request)',
    target: 'COULD',
    why: 'COULD is the cleanest, most natural polite request to colleagues or clients.',
  },
  {
    prompt: '"___ you like a cup of coffee while you wait?" (Polite offer)',
    target: 'WOULD',
    why: '"Would you like..." is the standard polite way to offer something.',
  },
  {
    prompt: '"You ___ double-check the numbers before sending." (Helpful advice)',
    target: 'SHOULD',
    why: 'SHOULD expresses advice, recommendation, or what is best to do.',
  },
  {
    prompt: '"He’s been traveling for 14 hours; he ___ be exhausted." (95% logical deduction)',
    target: 'MUST',
    why: 'MUST expresses strong certainty / logical deduction.',
  },
  {
    prompt: '"___ I ask a quick follow-up question?" (Formal permission)',
    target: 'MAY',
    why: 'MAY is the most polite/formal way to ask permission.',
  },
];

export const InteractiveModalPolitenessSVG: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<ModalId | null>(null);
  const [score, setScore] = useState(0);
  const drill = MODAL_DRILLS[idx % MODAL_DRILLS.length];

  const modals: { id: ModalId; sub: string; x: number }[] = [
    { id: 'CAN', sub: 'Ability', x: 12 },
    { id: 'COULD', sub: 'Polite Ask', x: 86 },
    { id: 'WOULD', sub: 'Offer', x: 160 },
    { id: 'SHOULD', sub: 'Advice', x: 234 },
    { id: 'MAY', sub: 'Formal', x: 308 },
    { id: 'MUST', sub: 'Certainty', x: 382 },
  ];

  const handlePick = (id: ModalId) => {
    if (picked) return;
    setPicked(id);
    const ok = id === drill.target;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 8 : 2);
  };

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
          <MousePointerClick className="w-3.5 h-3.5" />
          <span>Interactive SVG · Click the Best Spoken Modal</span>
        </div>
        <span className="text-[11px] font-mono text-[var(--text-muted)] tabular-nums">
          Score: <strong className="text-[var(--accent)]">{score}</strong>
        </span>
      </div>

      <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
        {drill.prompt}
      </div>

      <svg viewBox="0 0 460 96" className="w-full max-w-[680px] mx-auto h-auto select-none" role="img" aria-label="Interactive Spoken Modal Scale">
        {modals.map((m) => {
          const isPicked = picked === m.id;
          const isTarget = drill.target === m.id;
          const stroke =
            picked && isTarget ? 'var(--emerald)' : isPicked && !isTarget ? 'var(--crimson)' : 'var(--accent)';
          const fill =
            picked && isTarget ? 'var(--success-bg)' : isPicked && !isTarget ? 'var(--error-bg)' : 'var(--bg-base)';

          return (
            <motion.g
              key={m.id}
              onClick={() => handlePick(m.id)}
              whileHover={picked ? undefined : { y: -3 }}
              whileTap={picked ? undefined : { scale: 0.96 }}
              transition={springs.snappy}
              style={{ cursor: picked ? 'default' : 'pointer' }}
            >
              <rect x={m.x} y="14" width="66" height="68" rx="10" fill={fill} stroke={stroke} strokeWidth="1.5" />
              <text x={m.x + 33} y="44" textAnchor="middle" fill="var(--accent)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800">
                {m.id}
              </text>
              <text x={m.x + 33} y="64" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5" fontFamily="var(--font-code)">
                {m.sub}
              </text>
            </motion.g>
          );
        })}
      </svg>

      {picked && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs">
          <span className="text-[var(--text-secondary)]">{drill.why}</span>
          <button
            type="button"
            onClick={() => {
              setIdx((i) => i + 1);
              setPicked(null);
            }}
            className="px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile shrink-0"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};
