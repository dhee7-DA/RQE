import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutGrid, Layers, Search } from 'lucide-react';
import {
  getExplainersForTopic,
  SVG_EXPLAINER_CATALOG,
  TOTAL_EXPLAINER_SVGS,
  type ExplainerPillar,
  type SvgExplainerSpec,
} from '../../data/svgExplainerCatalog';
import { springs } from '../../lib/motionTokens';

function trunc(s: string, max: number): string {
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}

const ArchetypeSvgGraphic: React.FC<{ spec: SvgExplainerSpec }> = ({ spec }) => {
  const { archetype, nodes, sublabels = [], footer, title } = spec;

  if (archetype === 'compare') {
    const left = nodes[0] || '';
    const right = nodes[1] || '';
    const subL = sublabels[0] || '';
    const subR = sublabels[1] || '';
    return (
      <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label={title}>
        <rect x="14" y="14" width="204" height="72" rx="11" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.5" />
        <text x="116" y="42" textAnchor="middle" fill="var(--accent)" fontSize="9.2" fontFamily="var(--font-code)" fontWeight="700">
          {trunc(left, 30)}
        </text>
        <text x="116" y="64" textAnchor="middle" fill="var(--text-secondary)" fontSize="8.2" fontFamily="var(--font-code)">
          {trunc(subL, 32)}
        </text>

        <text x="230" y="54" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-code)" fontWeight="800">
          VS
        </text>

        <rect x="242" y="14" width="204" height="72" rx="11" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
        <text x="344" y="42" textAnchor="middle" fill="var(--text-primary)" fontSize="9.2" fontFamily="var(--font-code)" fontWeight="700">
          {trunc(right, 30)}
        </text>
        <text x="344" y="64" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2" fontFamily="var(--font-code)">
          {trunc(subR, 32)}
        </text>

        <text x="230" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="8.4" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'venn') {
    const n0 = nodes[0] || 'A';
    const n1 = nodes[1] || 'A∩B';
    const n2 = nodes[2] || 'B';
    const s0 = sublabels[0] || '';
    const s1 = sublabels[1] || '';
    const s2 = sublabels[2] || '';
    return (
      <svg viewBox="0 0 460 142" className="w-full h-auto" role="img" aria-label={title}>
        <circle cx="176" cy="58" r="44" fill="var(--accent-subtle)" stroke="var(--accent)" strokeWidth="1.7" />
        <circle cx="284" cy="58" r="44" fill="var(--bg-surface)" fillOpacity="0.65" stroke="var(--emerald)" strokeWidth="1.7" />
        <text x="134" y="54" textAnchor="middle" fill="var(--accent)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">
          {trunc(n0, 14)}
        </text>
        <text x="134" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6" fontFamily="var(--font-code)">
          {trunc(s0, 14)}
        </text>
        <text x="230" y="54" textAnchor="middle" fill="var(--text-primary)" fontSize="9" fontFamily="var(--font-code)" fontWeight="800">
          {trunc(n1, 14)}
        </text>
        <text x="230" y="68" textAnchor="middle" fill="var(--emerald)" fontSize="7.6" fontFamily="var(--font-code)">
          {trunc(s1, 14)}
        </text>
        <text x="326" y="54" textAnchor="middle" fill="var(--emerald)" fontSize="9" fontFamily="var(--font-code)" fontWeight="700">
          {trunc(n2, 14)}
        </text>
        <text x="326" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="7.6" fontFamily="var(--font-code)">
          {trunc(s2, 14)}
        </text>
        <text x="230" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.4" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'ladder') {
    const items = nodes.slice(0, 4);
    const rowH = 22;
    return (
      <svg viewBox="0 0 460 144" className="w-full h-auto" role="img" aria-label={title}>
        {items.map((txt, idx) => {
          const y = 12 + idx * 27;
          const isTop = idx === 0;
          return (
            <g key={idx}>
              <rect
                x="18"
                y={y}
                width="424"
                height={rowH}
                rx="7"
                fill={isTop ? 'var(--accent-subtle)' : 'var(--bg-surface)'}
                stroke={isTop ? 'var(--accent)' : 'var(--border-subtle)'}
                strokeWidth="1.2"
              />
              <text x="30" y={y + 14.5} fill={isTop ? 'var(--accent)' : 'var(--text-primary)'} fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                {trunc(txt, 46)}
              </text>
              {sublabels[idx] && (
                <text x="430" y={y + 14.5} textAnchor="end" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-code)">
                  {trunc(sublabels[idx], 18)}
                </text>
              )}
            </g>
          );
        })}
        <text x="230" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'cycle') {
    const items = nodes.slice(0, 4);
    const coords = [
      { x: 132, y: 28 },
      { x: 328, y: 28 },
      { x: 328, y: 80 },
      { x: 132, y: 80 },
    ];
    return (
      <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label={title}>
        <ellipse cx="230" cy="54" rx="110" ry="30" fill="none" stroke="var(--accent)" strokeOpacity="0.35" strokeDasharray="4 3" strokeWidth="1.5" />
        {items.map((txt, idx) => {
          const c = coords[idx];
          return (
            <g key={idx}>
              <rect
                x={c.x - 86}
                y={c.y - 16}
                width="172"
                height="32"
                rx="9"
                fill={idx === 0 ? 'var(--accent-subtle)' : 'var(--bg-surface)'}
                stroke={idx === 0 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.3"
              />
              <text x={c.x} y={c.y + 3} textAnchor="middle" fill="var(--text-primary)" fontSize="8.4" fontFamily="var(--font-code)" fontWeight="700">
                {trunc(txt, 25)}
              </text>
            </g>
          );
        })}
        <text x="230" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'timeline') {
    const items = nodes.slice(0, 5);
    const count = Math.max(2, items.length);
    return (
      <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label={title}>
        <line x1="36" y1="54" x2="424" y2="54" stroke="var(--border-strong)" strokeWidth="2" />
        <polygon points="422,49 432,54 422,59" fill="var(--accent)" />
        {items.map((txt, idx) => {
          const x = 52 + (idx * 356) / (count - 1);
          return (
            <g key={idx}>
              <circle cx={x} cy="54" r="6" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2" />
              <text x={x} y="34" textAnchor="middle" fill="var(--text-primary)" fontSize="8.2" fontFamily="var(--font-code)" fontWeight="700">
                {trunc(txt, 16)}
              </text>
              {sublabels[idx] && (
                <text x={x} y="76" textAnchor="middle" fill="var(--text-muted)" fontSize="7.8" fontFamily="var(--font-code)">
                  {trunc(sublabels[idx], 15)}
                </text>
              )}
            </g>
          );
        })}
        <text x="230" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'grid') {
    const items = nodes.slice(0, 4);
    return (
      <svg viewBox="0 0 460 140" className="w-full h-auto" role="img" aria-label={title}>
        {items.map((txt, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = 18 + col * 216;
          const y = 14 + row * 48;
          return (
            <g key={idx}>
              <rect
                x={x}
                y={y}
                width="208"
                height="40"
                rx="9"
                fill={idx === 0 ? 'var(--accent-subtle)' : 'var(--bg-surface)'}
                stroke={idx === 0 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.3"
              />
              <text x={x + 104} y={y + 18} textAnchor="middle" fill="var(--text-primary)" fontSize="8.5" fontFamily="var(--font-code)" fontWeight="700">
                {trunc(txt, 30)}
              </text>
              {sublabels[idx] && (
                <text x={x + 104} y={y + 32} textAnchor="middle" fill="var(--text-muted)" fontSize="7.7" fontFamily="var(--font-code)">
                  {trunc(sublabels[idx], 28)}
                </text>
              )}
            </g>
          );
        })}
        <text x="230" y="126" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  if (archetype === 'bars') {
    const items = nodes.slice(0, 4);
    const widths = [390, 320, 260, 200];
    return (
      <svg viewBox="0 0 460 142" className="w-full h-auto" role="img" aria-label={title}>
        {items.map((txt, idx) => {
          const y = 12 + idx * 27;
          const w = widths[idx] ?? 220;
          return (
            <g key={idx}>
              <rect
                x="18"
                y={y}
                width={w}
                height="21"
                rx="6"
                fill={idx === 0 ? 'var(--accent-subtle)' : 'var(--bg-surface)'}
                stroke={idx === 0 ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.2"
              />
              <text x="28" y={y + 14} fill="var(--text-primary)" fontSize="8.3" fontFamily="var(--font-code)" fontWeight="700">
                {trunc(txt, 38)}
              </text>
              {sublabels[idx] && (
                <text x="442" y={y + 14} textAnchor="end" fill="var(--emerald)" fontSize="8" fontFamily="var(--font-code)">
                  {trunc(sublabels[idx], 16)}
                </text>
              )}
            </g>
          );
        })}
        <text x="230" y="132" textAnchor="middle" fill="var(--text-muted)" fontSize="8.2" fontFamily="var(--font-code)">
          {trunc(footer, 74)}
        </text>
      </svg>
    );
  }

  // Default: 'flow'
  const items = nodes.slice(0, 4);
  const w = 96;
  const gap = 14;
  const totalW = items.length * w + (items.length - 1) * gap;
  const startX = (460 - totalW) / 2;

  return (
    <svg viewBox="0 0 460 132" className="w-full h-auto" role="img" aria-label={title}>
      {items.map((txt, idx) => {
        const x = startX + idx * (w + gap);
        const isLast = idx === items.length - 1;
        return (
          <g key={idx}>
            <rect
              x={x}
              y="18"
              width={w}
              height="62"
              rx="10"
              fill={isLast ? 'var(--success-bg)' : idx === 0 ? 'var(--accent-subtle)' : 'var(--bg-surface)'}
              stroke={isLast ? 'var(--success-border)' : idx === 0 ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.4"
            />
            <text
              x={x + w / 2}
              y="44"
              textAnchor="middle"
              fill={isLast ? 'var(--success-text)' : 'var(--text-primary)'}
              fontSize="8.4"
              fontFamily="var(--font-code)"
              fontWeight="700"
            >
              {trunc(txt, 15)}
            </text>
            {sublabels[idx] && (
              <text x={x + w / 2} y="62" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5" fontFamily="var(--font-code)">
                {trunc(sublabels[idx], 15)}
              </text>
            )}
            {idx < items.length - 1 && (
              <>
                <line x1={x + w} y1="49" x2={x + w + gap - 4} y2="49" stroke="var(--accent)" strokeWidth="1.6" />
                <polygon points={`${x + w + gap - 5},45 ${x + w + gap},49 ${x + w + gap - 5},53`} fill="var(--accent)" />
              </>
            )}
          </g>
        );
      })}
      <text x="230" y="114" textAnchor="middle" fill="var(--text-muted)" fontSize="8.3" fontFamily="var(--font-code)">
        {trunc(footer, 74)}
      </text>
    </svg>
  );
};

export const ExplainerSvgCard: React.FC<{ spec: SvgExplainerSpec }> = ({ spec }) => (
  <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    transition={springs.snappy}
    className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-3.5 space-y-2 card-interactive"
  >
    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider">
      <span className="font-bold text-[var(--text-primary)] truncate">{spec.title}</span>
      <span className="px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] shrink-0">
        {spec.archetype}
      </span>
    </div>
    <ArchetypeSvgGraphic spec={spec} />
  </motion.div>
);

/**
 * Interactive multi-diagram SVG Explainer Deck for any Chapter or Lab Topic.
 */
export const TopicExplainerDeck: React.FC<{
  topicId: string;
  heading?: string;
}> = ({ topicId, heading = 'Visual Explainer SVGs' }) => {
  const specs = useMemo(() => getExplainersForTopic(topicId), [topicId]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [showAll, setShowAll] = useState(false);

  if (specs.length === 0) return null;
  const safeIdx = activeIdx % specs.length;
  const activeSpec = specs[safeIdx];

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
          <Layers className="w-3.5 h-3.5" />
          <span>
            {heading} ({specs.length})
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((s) => !s)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[11px] font-mono text-[var(--text-secondary)] cursor-pointer btn-tactile"
        >
          <LayoutGrid className="w-3 h-3" />
          <span>{showAll ? 'Single Focus' : `View All ${specs.length}`}</span>
        </button>
      </div>

      {!showAll ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {specs.map((sp, i) => (
              <button
                key={sp.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer transition-colors btn-tactile ${
                  i === safeIdx
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {i + 1}. {sp.title}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSpec.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={springs.snappy}
            >
              <ExplainerSvgCard spec={activeSpec} />
            </motion.div>
          </AnimatePresence>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {specs.map((sp) => (
            <ExplainerSvgCard key={sp.id} spec={sp} />
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Searchable & filterable 200-SVG Visual Atlas for CheatsheetsView.
 */
export const VisualSvgAtlasPanel: React.FC = () => {
  const [pillar, setPillar] = useState<'all' | ExplainerPillar>('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(24);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SVG_EXPLAINER_CATALOG.filter((s) => {
      if (pillar !== 'all' && s.pillar !== pillar) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.topicId.toLowerCase().includes(q) ||
        s.footer.toLowerCase().includes(q) ||
        s.nodes.some((n) => n.toLowerCase().includes(q))
      );
    });
  }, [pillar, query]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-4">
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[11px] font-mono uppercase text-[var(--accent)] font-bold">
            Complete Visual Atlas · {TOTAL_EXPLAINER_SVGS} Explainer SVGs
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Every Reasoning, Quant, English, Grammar &amp; Spoken concept mapped to a quick-recall diagram.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'reasoning', 'quant', 'english', 'grammar', 'spoken'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPillar(p);
                setLimit(24);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono uppercase border cursor-pointer btn-tactile ${
                pillar === p
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                  : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(24);
            }}
            placeholder="Search 200 SVGs (e.g., CI, Venn, Modal)..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
        {visible.map((spec) => (
          <ExplainerSvgCard key={spec.id} spec={spec} />
        ))}
      </div>

      {filtered.length > visible.length && (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => setLimit((l) => l + 24)}
            className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
          >
            Load 24 More Diagrams ({visible.length} / {filtered.length})
          </button>
        </div>
      )}
    </div>
  );
};
