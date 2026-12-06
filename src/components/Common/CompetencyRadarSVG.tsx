import React from 'react';
import { motion } from 'motion/react';

interface CompetencyRadarSVGProps {
  reasoningPct: number;
  quantPct: number;
  englishPct: number;
  title?: string;
}

export const CompetencyRadarSVG: React.FC<CompetencyRadarSVGProps> = ({
  reasoningPct,
  quantPct,
  englishPct,
  title = 'R · Q · E Competency Radar',
}) => {
  const cx = 130;
  const cy = 118;
  const maxR = 72;

  // 3 vertices: Top = Reasoning (-90deg), Bottom-Right = Quant (30deg), Bottom-Left = English (150deg)
  const angles = [-Math.PI / 2, Math.PI / 6, (5 * Math.PI) / 6];
  const pt = (r: number, idx: number): [number, number] => [
    Number((cx + r * Math.cos(angles[idx])).toFixed(1)),
    Number((cy + r * Math.sin(angles[idx])).toFixed(1)),
  ];

  const norms = [reasoningPct, quantPct, englishPct].map((v) =>
    Math.max(0.12, Math.min(1, v / 100))
  );
  const dataPts = norms.map((n, i) => pt(maxR * n, i));
  const polygonStr = dataPts.map(([x, y]) => `${x},${y}`).join(' ');

  return (
    <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-2">
      <div className="flex items-center justify-between text-[11px] font-mono">
        <span className="font-bold uppercase tracking-wider text-[var(--text-muted)]">{title}</span>
        <span className="text-[var(--accent)] font-bold tabular-nums">
          R {reasoningPct}% · Q {quantPct}% · E {englishPct}%
        </span>
      </div>

      <svg viewBox="0 0 260 220" className="w-full max-w-[260px] mx-auto h-auto" role="img" aria-label={title}>
        {/* Concentric Triangular Grid */}
        {[0.33, 0.66, 1].map((scale) => {
          const ring = [0, 1, 2].map((i) => pt(maxR * scale, i).join(',')).join(' ');
          return (
            <polygon
              key={scale}
              points={ring}
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="1"
              strokeDasharray={scale < 1 ? '3 3' : undefined}
            />
          );
        })}

        {/* Axis Spokes */}
        {[0, 1, 2].map((i) => {
          const [x, y] = pt(maxR, i);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--border-subtle)" strokeWidth="1" />;
        })}

        {/* Animated Competency Polygon */}
        <motion.polygon
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
          points={polygonStr}
          fill="var(--accent)"
          fillOpacity="0.18"
          stroke="var(--accent)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Vertex Dots */}
        {dataPts.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="4"
            fill="var(--accent)"
            stroke="var(--bg-surface)"
            strokeWidth="1.5"
          />
        ))}

        {/* Axis Labels */}
        <text x={cx} y={cy - maxR - 14} textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
          Reasoning ({reasoningPct}%)
        </text>
        <text x={cx + maxR + 8} y={cy + maxR * 0.5 + 16} textAnchor="end" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
          Quant ({quantPct}%)
        </text>
        <text x={cx - maxR - 8} y={cy + maxR * 0.5 + 16} textAnchor="start" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
          English ({englishPct}%)
        </text>
      </svg>
    </div>
  );
};
