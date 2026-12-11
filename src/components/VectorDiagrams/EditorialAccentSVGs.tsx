import React from 'react';
import { motion } from 'motion/react';
import { springs } from '../../lib/motionTokens';

interface SvgProps {
  className?: string;
}

/**
 * Animated drafting compass & geometric grid for CheatsheetsView.
 */
export const BlueprintCompassSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="6"
      y="6"
      width="52"
      height="52"
      rx="14"
      stroke="var(--border-strong)"
      strokeWidth="1.5"
      strokeDasharray="4 3"
    />
    <motion.circle
      cx="32"
      cy="34"
      r="16"
      stroke="var(--accent)"
      strokeWidth="1.5"
      strokeOpacity="0.35"
      strokeDasharray="6 4"
      animate={{ rotate: 360 }}
      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '32px 34px' }}
    />
    <motion.path
      d="M32 14L20 46M32 14L44 46"
      stroke="var(--text-primary)"
      strokeWidth="2.2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.path
      d="M23 36H41"
      stroke="var(--accent)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.5, delay: 0.25 }}
    />
    <motion.circle
      cx="32"
      cy="14"
      r="3.5"
      fill="var(--accent)"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={springs.bouncy}
    />
  </svg>
);

/**
 * Animated diagnostic shield with scanning radar ring for MistakeVaultView.
 */
export const VaultShieldSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <motion.circle
      cx="32"
      cy="32"
      r="24"
      stroke="var(--accent)"
      strokeWidth="1.2"
      strokeOpacity="0.3"
      animate={{ scale: [0.92, 1.06, 0.92], opacity: [0.25, 0.6, 0.25] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '32px 32px' }}
    />
    <motion.path
      d="M32 10L50 17.5V31C50 42.5 42.2 51.2 32 54.5C21.8 51.2 14 42.5 14 31V17.5L32 10Z"
      stroke="var(--text-primary)"
      strokeWidth="2"
      strokeLinejoin="round"
      fill="var(--bg-base)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.path
      d="M25 32.5L30 37.5L40 26.5"
      stroke="var(--accent)"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.45, delay: 0.3 }}
    />
  </svg>
);

/**
 * Animated precision chronometer for MockSimulatorView.
 */
export const ChronometerPulseSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M27 8H37M32 8V13"
      stroke="var(--accent)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <motion.circle
      cx="32"
      cy="35"
      r="20"
      stroke="var(--text-primary)"
      strokeWidth="2"
      fill="var(--bg-base)"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    />
    <circle
      cx="32"
      cy="35"
      r="15"
      stroke="var(--border-strong)"
      strokeWidth="1.2"
      strokeDasharray="2 4"
    />
    <motion.line
      x1="32"
      y1="35"
      x2="32"
      y2="22"
      stroke="var(--accent)"
      strokeWidth="2.2"
      strokeLinecap="round"
      animate={{ rotate: 360 }}
      transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '32px 35px' }}
    />
    <circle cx="32" cy="35" r="2.8" fill="var(--text-primary)" />
  </svg>
);

/**
 * Animated velocity gauge & lightning bolt for SpeedArcadeView.
 */
export const VelocityGaugeSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 44A22 22 0 1 1 52 44"
      stroke="var(--border-strong)"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <motion.path
      d="M12 44A22 22 0 0 1 48 20"
      stroke="var(--accent)"
      strokeWidth="3"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    />
    <motion.path
      d="M34 20L24 35H32L29 48L41 32H33L34 20Z"
      fill="var(--accent)"
      fillOpacity="0.18"
      stroke="var(--accent)"
      strokeWidth="2"
      strokeLinejoin="round"
      animate={{ scale: [1, 1.07, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '32px 34px' }}
    />
  </svg>
);

/**
 * Animated acoustic speech waveform for SpokenEnglishView & DailySpeakingWorkoutCard.
 */
export const AcousticWaveSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => {
  const bars = [
    { x: 12, minH: 10, maxH: 22, delay: 0 },
    { x: 20, minH: 16, maxH: 36, delay: 0.12 },
    { x: 28, minH: 22, maxH: 44, delay: 0.24 },
    { x: 36, minH: 14, maxH: 34, delay: 0.36 },
    { x: 44, minH: 18, maxH: 40, delay: 0.18 },
    { x: 52, minH: 10, maxH: 24, delay: 0.3 },
  ];

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="8"
        width="56"
        height="48"
        rx="14"
        fill="var(--bg-base)"
        stroke="var(--border-subtle)"
        strokeWidth="1.5"
      />
      {bars.map((b) => (
        <motion.rect
          key={b.x}
          x={b.x - 2}
          width="4"
          rx="2"
          fill="var(--accent)"
          animate={{
            height: [b.minH, b.maxH, b.minH],
            y: [32 - b.minH / 2, 32 - b.maxH / 2, 32 - b.minH / 2],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: b.delay,
          }}
        />
      ))}
    </svg>
  );
};

/**
 * Animated branching syntax/tense timeline for GrammarLabView.
 */
export const SyntaxTreeSVG: React.FC<SvgProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <motion.path
      d="M12 32H52"
      stroke="var(--border-strong)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.6 }}
    />
    <motion.path
      d="M20 32C24 18 32 18 36 32C40 46 46 46 50 32"
      stroke="var(--accent)"
      strokeWidth="2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.85, delay: 0.15 }}
    />
    {[
      { cx: 14, cy: 32, delay: 0.1 },
      { cx: 28, cy: 20, delay: 0.25 },
      { cx: 43, cy: 43, delay: 0.4 },
      { cx: 52, cy: 32, delay: 0.55 },
    ].map((n) => (
      <motion.circle
        key={`${n.cx}-${n.cy}`}
        cx={n.cx}
        cy={n.cy}
        r="3.5"
        fill="var(--bg-surface)"
        stroke="var(--accent)"
        strokeWidth="2"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...springs.bouncy, delay: n.delay }}
      />
    ))}
  </svg>
);
