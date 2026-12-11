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
