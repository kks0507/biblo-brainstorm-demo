"use client";

import type { ConceptExpansion, NomenEntry, ChildConcept } from "@/data/bibloDemoData";

// -- tiny helper: dot color by nomen type --
export function nomenDotColor(type: NomenEntry["type"]): string {
  if (type === "preferred") return "var(--success)";
  if (type === "abbreviation") return "var(--warning)";
  return "var(--accent-glow)"; // variant
}

export function langBadgeBg(lang: string): string {
  const map: Record<string, string> = {
    en: "rgba(99, 102, 241, 0.15)",
    ko: "rgba(52, 211, 153, 0.15)",
    ja: "rgba(244, 63, 94, 0.15)",
    zh: "rgba(245, 158, 11, 0.15)",
    es: "rgba(14, 165, 233, 0.15)",
  };
  return map[lang] ?? "rgba(99, 102, 241, 0.10)";
}

export function langBadgeColor(lang: string): string {
  const map: Record<string, string> = {
    en: "var(--accent-glow)",
    ko: "var(--success)",
    ja: "#fb7185",
    zh: "#fbbf24",
    es: "#38bdf8",
  };
  return map[lang] ?? "var(--text-secondary)";
}

// -- Nomen Expansion Tree Component --
function ExpansionTree({ data }: { data: ConceptExpansion }) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-deep)] overflow-hidden">
      {/* Root input pill */}
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-accent-5">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold"
            style={{
              background: "linear-gradient(135deg, var(--accent-primary), var(--accent-muted))",
              color: "#fff",
              boxShadow: "0 0 16px rgba(99, 102, 241, 0.35)",
            }}
          >
            {data.input}
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-glow)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
          <span className="text-sm font-medium text-[var(--accent-glow)]">
            {data.conceptName}
          </span>
        </div>
        {/* Topics path breadcrumb */}
        <div className="flex items-center gap-1.5 mt-2 text-[10px] text-[var(--text-tertiary)]">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          <span>{data.topicsPath.domain}</span>
          <span style={{ color: "var(--border-default)" }}>&rsaquo;</span>
          <span>{data.topicsPath.field}</span>
          <span style={{ color: "var(--border-default)" }}>&rsaquo;</span>
          <span style={{ color: "var(--accent-glow)" }}>{data.topicsPath.subfield}</span>
        </div>
      </div>

      {/* Nomen list */}
      <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)]">
            Nomen 전거 ({data.nomens.length})
          </span>
        </div>
        <div className="space-y-1">
          {data.nomens.map((n, i) => (
            <div
              key={i}
              className="flex items-center gap-2 py-1 px-2 rounded-md hover:bg-accent-5 transition-colors group"
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: nomenDotColor(n.type) }}
              />
              <span className="text-xs text-[var(--text-primary)] flex-1 truncate">
                {n.name}
              </span>
              <span
                className="text-[10px] px-1.5 py-0.5 rounded font-mono shrink-0"
                style={{
                  background: langBadgeBg(n.lang),
                  color: langBadgeColor(n.lang),
                }}
              >
                {n.lang}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Children concepts */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)]">
            Child Concepts ({data.children.length})
          </span>
        </div>
        <div className="space-y-0.5">
          {data.children.map((child: ChildConcept, i: number) => (
            <div
              key={i}
              className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-accent-5 transition-colors"
            >
              <div
                className="w-0.5 h-4 rounded-full shrink-0"
                style={{
                  background:
                    child.level === 1
                      ? "var(--accent-primary)"
                      : "var(--accent-glow)",
                  opacity: child.level === 1 ? 1 : 0.6,
                }}
              />
              <span className="text-xs text-[var(--text-primary)] flex-1 truncate">
                {child.name}
              </span>
              <span
                className="text-[9px] px-1.5 py-0.5 rounded font-mono shrink-0"
                style={{
                  background: child.level === 1 ? "rgba(99, 102, 241, 0.12)" : "rgba(129, 140, 248, 0.10)",
                  color: child.level === 1 ? "var(--accent-glow)" : "var(--text-secondary)",
                }}
              >
                L{child.level}
              </span>
              <span className="text-[10px] text-[var(--text-tertiary)] font-mono shrink-0 tabular-nums">
                {child.workCount.toLocaleString()}건
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ExpansionTree;
