"use client";

import type { ResearcherProfile } from "@/data/bibloDemoData";

interface AuthorDetailPanelProps {
  researcher: ResearcherProfile | null;
}

export default function AuthorDetailPanel({ researcher }: AuthorDetailPanelProps) {
  /* ── Empty state ── */
  if (!researcher) {
    return (
      <div
        className="w-[420px] shrink-0 h-full flex flex-col items-center justify-center border-l panel-enter"
        style={{
          background: "var(--bg-base)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: "var(--bg-surface)" }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--text-tertiary)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          좌측에서 연구자를 선택하세요
        </p>
      </div>
    );
  }

  /* ── Selected state ── */
  return (
    <div
      className="w-[420px] shrink-0 h-full flex flex-col border-l panel-enter"
      style={{
        background: "var(--bg-base)",
        borderColor: "var(--border-subtle)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-4 border-b shrink-0"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <h2
          className="text-base font-semibold tracking-tight"
          style={{ color: "var(--text-primary)" }}
        >
          {researcher.name}
        </h2>
        <p className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>
          {researcher.affiliation}
        </p>

        {/* Keyword tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {researcher.matchingTags.map((tag) => (
            <span
              key={tag}
              className="inline-block px-2.5 py-1 rounded-full text-[10px] font-medium"
              style={{
                background: "rgba(99, 102, 241, 0.10)",
                color: "var(--accent-glow)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-3 flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span
              className="text-[10px] uppercase tracking-wide font-semibold"
              style={{ color: "var(--text-tertiary)" }}
            >
              h-index
            </span>
            <span
              className="text-sm font-bold font-mono tabular-nums"
              style={{ color: "var(--accent-glow)" }}
            >
              {researcher.hIndex}
            </span>
          </div>
          <div
            className="w-px h-4"
            style={{ background: "var(--border-subtle)" }}
          />
          <div className="flex items-center gap-1.5">
            <span
              className="text-[10px] uppercase tracking-wide font-semibold"
              style={{ color: "var(--text-tertiary)" }}
            >
              최근 5년
            </span>
            <span
              className="text-sm font-bold font-mono tabular-nums"
              style={{ color: "var(--text-primary)" }}
            >
              {researcher.recentPapers}편
            </span>
          </div>
        </div>
      </div>

      {/* ── Paper Analysis Section ── */}
      <div className="flex-1 overflow-auto">
        <div
          className="px-5 py-3 border-b sticky top-0 z-10"
          style={{
            borderColor: "var(--border-subtle)",
            background: "var(--bg-base)",
          }}
        >
          <h3
            className="text-xs font-semibold tracking-wide uppercase flex items-center gap-1.5"
            style={{ color: "var(--text-tertiary)" }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            주요 논문 분석 ({researcher.topPapers.length})
          </h3>
        </div>

        <div className="px-5 py-3 space-y-0">
          {researcher.topPapers.map((paper, index) => (
            <div key={index}>
              {/* Divider between cards (not before the first) */}
              {index > 0 && (
                <div
                  className="my-4 border-t"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
              )}

              {/* Paper card */}
              <div className="space-y-2.5">
                {/* Title + Year + Journal */}
                <div>
                  <h4
                    className="text-xs font-medium leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {paper.title}
                  </h4>
                  <div
                    className="text-[10px] mt-1 font-mono"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    {paper.year} &middot; {paper.journal}
                  </div>
                </div>

                {/* Abstract excerpt — blockquote style */}
                <div
                  className="rounded-r-lg py-2 px-3 text-[11px] leading-relaxed italic"
                  style={{
                    borderLeft: "3px solid var(--accent-primary)",
                    background: "rgba(99, 102, 241, 0.05)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <div
                    className="text-[9px] uppercase tracking-wide font-semibold mb-1 not-italic"
                    style={{ color: "var(--text-tertiary)" }}
                  >
                    초록 핵심
                  </div>
                  {paper.abstractExcerpt}
                </div>

                {/* Connection to research — highlighted box */}
                <div
                  className="rounded-lg p-3 border bg-accent-5 border-accent-20"
                >
                  <div
                    className="text-[9px] uppercase tracking-wide font-semibold mb-1.5 flex items-center gap-1"
                    style={{ color: "var(--accent-glow)" }}
                  >
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    당신의 연구와의 접점
                  </div>
                  <p
                    className="text-[11px] leading-relaxed whitespace-pre-line"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {paper.connectionToResearch}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
