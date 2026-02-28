"use client";

import type { SearchPillar } from "@/data/bibloDemoData";

interface PillarCardProps {
  pillar: SearchPillar;
  expanded: boolean;
  onToggle: () => void;
}

const pillarClassMap: Record<SearchPillar["id"], string> = {
  A: "pillar-a",
  B: "pillar-b",
  C: "pillar-c",
  D: "pillar-d",
};

export default function PillarCard({ pillar, expanded, onToggle }: PillarCardProps) {
  const pillarClass = pillarClassMap[pillar.id];

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)] overflow-hidden">
      {/* Header — clickable to toggle */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent-5 transition-colors"
      >
        {/* Pillar letter badge */}
        <span
          className={`${pillarClass} shrink-0 w-7 h-7 rounded-lg border flex items-center justify-center text-xs font-bold`}
        >
          {pillar.id}
        </span>

        {/* Title + subtitle */}
        <div className="flex-1 min-w-0 text-left">
          <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
            {pillar.title}
          </div>
          <div className="text-[10px] text-[var(--text-tertiary)] truncate mt-0.5">
            {pillar.subtitle}
          </div>
        </div>

        {/* Chevron icon */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--text-tertiary)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          style={{
            transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* Body — shown when expanded */}
      {expanded && (
        <div className="border-t border-[var(--border-subtle)] px-4 py-3 space-y-3">
          {/* Timeline: past -> present -> future */}
          <div>
            <div className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-2">
              과거 &rarr; 현재 &rarr; 미래
            </div>
            <div className="space-y-1.5">
              {/* Past */}
              <div className="flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                  style={{ background: "var(--text-tertiary)" }}
                />
                <span className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {pillar.timeline.past}
                </span>
              </div>
              {/* Present */}
              <div className="flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                  style={{ background: "var(--warning)" }}
                />
                <span className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {pillar.timeline.present}
                </span>
              </div>
              {/* Future */}
              <div className="flex items-start gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1"
                  style={{ background: "var(--success)" }}
                />
                <span className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
                  {pillar.timeline.future}
                </span>
              </div>
            </div>
          </div>

          {/* Search queries */}
          <div>
            <div className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-2">
              Search Queries ({pillar.searchQueries.length})
            </div>
            <div className="space-y-1">
              {pillar.searchQueries.map((query, i) => (
                <div
                  key={i}
                  className="font-mono text-[11px] px-2.5 py-1.5 rounded-md bg-[var(--bg-deep)] border border-[var(--border-subtle)] text-[var(--text-secondary)] leading-snug"
                >
                  {query}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
