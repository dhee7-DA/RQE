import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="p-5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-4 animate-pulse">
      <div className="flex items-center justify-between">
        <div className="h-3 w-32 rounded-full bg-[var(--bg-surface-elevated)]" />
        <div className="h-4 w-20 rounded-full bg-[var(--bg-surface-elevated)]" />
      </div>
      <div className="p-4 rounded-xl bg-[var(--bg-surface)] space-y-2">
        <div className="h-3.5 w-11/12 rounded bg-[var(--bg-surface-elevated)]" />
        <div className="h-3.5 w-4/5 rounded bg-[var(--bg-surface-elevated)]" />
      </div>
      <div className="space-y-2">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-11 w-full rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
          />
        ))}
      </div>
    </div>
  );
};
