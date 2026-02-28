"use client";

import type { ResearcherProfile } from "@/data/bibloDemoData";

interface AuthorDiscoveryPanelProps {
  researchers: ResearcherProfile[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

/** Accent colors that cycle across researcher cards */
const ACCENT_COLORS = [
  { bg: "rgba(99, 102, 241, 0.18)", text: "#818cf8" },   // indigo
  { bg: "rgba(52, 211, 153, 0.18)", text: "#34d399" },    // emerald
  { bg: "rgba(244, 63, 94, 0.18)", text: "#fb7185" },     // rose
  { bg: "rgba(245, 158, 11, 0.18)", text: "#fbbf24" },    // amber
  { bg: "rgba(14, 165, 233, 0.18)", text: "#38bdf8" },    // sky
  { bg: "rgba(168, 85, 247, 0.18)", text: "#c084fc" },    // purple
  { bg: "rgba(236, 72, 153, 0.18)", text: "#f472b6" },    // pink
  { bg: "rgba(20, 184, 166, 0.18)", text: "#2dd4bf" },    // teal
];

/** Extract initials: first letter of first name + first letter of last name */
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export default function AuthorDiscoveryPanel({
  researchers,
  selectedId,
  onSelect,
}: AuthorDiscoveryPanelProps) {
  return (
    <div className="flex-1 h-full flex flex-col panel-enter" style={{ background: "var(--bg-base)" }}>
      {/* ── Header ── */}
      <div
        className="px-5 py-4 border-b shrink-0"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <h2
          className="text-sm font-semibold tracking-tight flex items-center gap-2"
          style={{ color: "var(--text-primary)" }}
        >
          <span className="text-base">&#x1F464;</span>
          연구자 발견
        </h2>
        <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
          입력된 키워드와 매칭되는 활발한 연구자
        </p>
      </div>

      {/* ── Scrollable researcher card list ── */}
      <div className="flex-1 overflow-auto px-4 py-3 space-y-2.5">
        {researchers.map((researcher, index) => {
          const isSelected = selectedId === researcher.id;
          const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];

          return (
            <button
              key={researcher.id}
              onClick={() => onSelect(researcher.id)}
              className={`w-full text-left rounded-lg border p-3 transition-all ${
                isSelected
                  ? "bg-accent-5 border-l-[3px]"
                  : "hover:bg-accent-5"
              }`}
              style={{
                background: isSelected ? "rgba(99, 102, 241, 0.05)" : "var(--bg-surface)",
                borderColor: isSelected ? "rgba(99, 102, 241, 0.30)" : "var(--border-subtle)",
                borderLeftColor: isSelected ? "var(--accent-primary)" : undefined,
              }}
            >
              {/* Top row: avatar + name + affiliation */}
              <div className="flex items-center gap-3">
                {/* Avatar circle */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 text-xs font-bold"
                  style={{
                    background: accent.bg,
                    color: accent.text,
                  }}
                >
                  {getInitials(researcher.name)}
                </div>

                <div className="min-w-0 flex-1">
                  <div
                    className="text-xs font-medium truncate"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {researcher.name}
                  </div>
                  <div
                    className="text-[10px] truncate mt-0.5"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {researcher.affiliation}
                  </div>
                </div>
              </div>

              {/* Stats row */}
              <div
                className="mt-2 text-[10px] font-mono"
                style={{ color: "var(--text-secondary)" }}
              >
                최근 5년: {researcher.recentPapers}편 &middot; h-index: {researcher.hIndex}
              </div>

              {/* Matching tags */}
              <div className="mt-2 flex flex-wrap gap-1">
                {researcher.matchingTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium"
                    style={{
                      background: "rgba(99, 102, 241, 0.10)",
                      color: "var(--accent-glow)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Relevance bar */}
              <div className="mt-2.5 flex items-center gap-2">
                <div
                  className="flex-1 h-1.5 rounded-full overflow-hidden"
                  style={{ background: "var(--bg-deep)" }}
                >
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${researcher.relevanceScore}%`,
                      background: "linear-gradient(90deg, var(--accent-primary), var(--accent-glow))",
                    }}
                  />
                </div>
                <span
                  className="text-[10px] font-mono shrink-0 tabular-nums"
                  style={{ color: "var(--accent-glow)" }}
                >
                  {researcher.relevanceScore}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
