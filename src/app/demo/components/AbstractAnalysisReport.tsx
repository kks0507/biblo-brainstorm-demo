"use client";

import type { AbstractAnalysis, SearchPillar } from "@/data/bibloDemoData";

interface AbstractAnalysisReportProps {
  analyses: AbstractAnalysis[];
  pillars: SearchPillar[];
}

const pillarClassMap: Record<SearchPillar["id"], string> = {
  A: "pillar-a",
  B: "pillar-b",
  C: "pillar-c",
  D: "pillar-d",
};

const pillarBarColorMap: Record<SearchPillar["id"], string> = {
  A: "rgba(244, 63, 94, 0.7)",
  B: "rgba(14, 165, 233, 0.7)",
  C: "rgba(245, 158, 11, 0.7)",
  D: "rgba(52, 211, 153, 0.7)",
};

const pillarBarBgMap: Record<SearchPillar["id"], string> = {
  A: "rgba(244, 63, 94, 0.12)",
  B: "rgba(14, 165, 233, 0.12)",
  C: "rgba(245, 158, 11, 0.12)",
  D: "rgba(52, 211, 153, 0.12)",
};

export default function AbstractAnalysisReport({
  analyses,
  pillars,
}: AbstractAnalysisReportProps) {
  // Build a lookup map: pillar id -> pillar object
  const pillarMap = new Map(pillars.map((p) => [p.id, p]));

  // Compute pillar coverage counts
  const pillarCoverage = pillars.map((p) => {
    const count = analyses.filter((a) =>
      a.relatedPillars.includes(p.id)
    ).length;
    return { pillar: p, count };
  });

  // Compute usage tag counts
  const usageTagCounts = new Map<string, number>();
  for (const a of analyses) {
    for (const tag of a.usageTags) {
      usageTagCounts.set(tag, (usageTagCounts.get(tag) || 0) + 1);
    }
  }
  const usageTagEntries = Array.from(usageTagCounts.entries());

  return (
    <div className="space-y-0">
      {analyses.map((analysis, idx) => (
        <div key={analysis.id}>
          {/* Paper Card */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            {/* 1. Header row: Rank + Title + Authors + Year */}
            <div className="flex items-start gap-3">
              <span
                className="shrink-0 text-lg font-bold tabular-nums"
                style={{ color: "var(--accent-glow)" }}
              >
                {analysis.rank}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium leading-snug text-[var(--text-primary)]">
                  {analysis.title}
                </p>
                <p className="text-[10px] mt-0.5 text-[var(--text-tertiary)]">
                  {analysis.authors} ({analysis.year})
                </p>
              </div>
            </div>

            {/* 2. Metadata row */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2.5 text-[10px]">
              <span className="text-[var(--text-secondary)]">
                {analysis.journal}
              </span>
              {analysis.impactFactor && (
                <span
                  className="px-1.5 py-0.5 rounded font-mono"
                  style={{
                    background: "rgba(99, 102, 241, 0.08)",
                    color: "var(--accent-glow)",
                  }}
                >
                  IF {analysis.impactFactor}
                </span>
              )}
              <a
                href={`https://doi.org/${analysis.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono underline underline-offset-2"
                style={{ color: "var(--accent-glow)" }}
              >
                {analysis.doi}
              </a>
              {analysis.isOA && (
                <span
                  className="px-1.5 py-0.5 rounded font-medium"
                  style={{
                    background: "rgba(52, 211, 153, 0.10)",
                    color: "var(--success)",
                  }}
                >
                  OA &#10003;
                </span>
              )}
              <span className="flex items-center gap-1 text-[var(--text-secondary)]">
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
                {analysis.citedBy.toLocaleString()}
              </span>
            </div>

            {/* 3. Abstract excerpt section */}
            <div className="mt-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-[11px]">&#128203;</span>
                <span className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)]">
                  초록 핵심 발췌
                </span>
              </div>
              <blockquote
                className="text-[11px] italic leading-relaxed rounded-r-lg"
                style={{
                  borderLeft: "3px solid var(--accent-primary)",
                  paddingLeft: "0.75rem",
                  padding: "0.625rem 0.75rem",
                  color: "var(--text-secondary)",
                  background: "rgba(99, 102, 241, 0.05)",
                }}
              >
                {analysis.abstractExcerpt}
              </blockquote>
            </div>

            {/* 4. Insight for research section — KEY DIFFERENTIATOR */}
            <div className="mt-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-[11px]">&#128161;</span>
                <span className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)]">
                  당신의 연구에 주는 시사점
                </span>
              </div>
              <div className="bg-accent-5 border border-accent-20 rounded-lg px-3 py-2.5">
                <p className="text-[11px] leading-relaxed whitespace-pre-line text-[var(--text-primary)]">
                  {analysis.insightForResearch}
                </p>
              </div>
            </div>

            {/* 5. Bottom tags row */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {/* Related Pillar tags */}
              {analysis.relatedPillars.map((pid) => {
                const pillar = pillarMap.get(pid);
                if (!pillar) return null;
                return (
                  <span
                    key={pid}
                    className={`${pillarClassMap[pid]} inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-medium`}
                  >
                    {pid}: {pillar.title}
                  </span>
                );
              })}

              {/* Usage tags */}
              {analysis.usageTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2 py-0.5 rounded border text-[10px]"
                  style={{
                    background: "var(--bg-deep)",
                    color: "var(--text-secondary)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Divider between cards (not after the last one) */}
          {idx < analyses.length - 1 && (
            <hr
              className="my-4 border-0"
              style={{
                height: "1px",
                background:
                  "linear-gradient(90deg, transparent, var(--border-default), transparent)",
              }}
            />
          )}
        </div>
      ))}

      {/* ═══ SUMMARY SECTION ═══ */}
      <div
        className="rounded-xl border bg-[var(--bg-deep)] mt-6 p-4"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {/* Pillar coverage */}
        <div className="mb-4">
          <div className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-3">
            Pillar별 커버리지
          </div>
          <div className="space-y-2">
            {pillarCoverage.map(({ pillar, count }) => (
              <div key={pillar.id} className="flex items-center gap-2.5">
                <span className="text-[11px] text-[var(--text-secondary)] w-[140px] shrink-0 truncate">
                  {pillar.id}. {pillar.title}
                </span>
                <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: pillarBarBgMap[pillar.id] }}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${(count / analyses.length) * 100}%`,
                      background: pillarBarColorMap[pillar.id],
                    }}
                  />
                </div>
                <span className="text-[10px] font-mono tabular-nums text-[var(--text-secondary)] w-8 text-right shrink-0">
                  {count}편
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Usage tag counts */}
        <div>
          <div className="text-[10px] font-semibold tracking-wide uppercase text-[var(--text-tertiary)] mb-2">
            활용 유형
          </div>
          <div className="space-y-1">
            {usageTagEntries.map(([tag, count]) => (
              <div
                key={tag}
                className="flex items-center justify-between px-2 py-1 rounded-md hover:bg-accent-5 transition-colors"
              >
                <span className="text-[11px] text-[var(--text-secondary)]">
                  {tag}
                </span>
                <span className="text-[10px] font-mono tabular-nums text-[var(--text-tertiary)]">
                  {count}편
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
