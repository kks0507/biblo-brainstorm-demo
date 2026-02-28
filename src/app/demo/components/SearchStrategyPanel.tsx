"use client";

import { useState } from "react";
import type { SearchPillar, ConceptExpansion } from "@/data/bibloDemoData";
import PillarCard from "./PillarCard";
import ExpansionTree from "./ExpansionTree";

interface SearchStrategyPanelProps {
  pillars: SearchPillar[];
  expansions: ConceptExpansion[];
}

const pillarColorMap: Record<SearchPillar["id"], string> = {
  A: "#fb7185",
  B: "#38bdf8",
  C: "#fbbf24",
  D: "#34d399",
};

export default function SearchStrategyPanel({
  pillars,
  expansions,
}: SearchStrategyPanelProps) {
  // First 2 expanded by default, last 2 collapsed
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({
    A: true,
    B: true,
    C: false,
    D: false,
  });

  const togglePillar = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const totalCount = pillars.reduce((sum, p) => sum + p.resultCount, 0);

  return (
    <div className="flex-1 overflow-auto px-4 py-4 space-y-4">
      {/* ── Header ── */}
      <div>
        <h2
          className="text-sm font-semibold tracking-tight flex items-center gap-2"
          style={{ color: "var(--text-primary)" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-glow)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          검색 전략
        </h2>
        <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
          &lsquo;The Annoying Socrates&rsquo; 아이디어 기반 자동 생성
        </p>
      </div>

      {/* ── 4 Pillar Cards ── */}
      <div className="space-y-2">
        {pillars.map((pillar) => (
          <PillarCard
            key={pillar.id}
            pillar={pillar}
            expanded={!!expandedMap[pillar.id]}
            onToggle={() => togglePillar(pillar.id)}
          />
        ))}
      </div>

      {/* ── Nomen 전거 확장 Section ── */}
      <div>
        <div className="flex items-center gap-2 mb-3 px-1">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--accent-glow)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
          <span
            className="text-[10px] font-semibold tracking-wide uppercase"
            style={{ color: "var(--text-tertiary)" }}
          >
            Nomen 전거 확장
          </span>
        </div>

        <div className="space-y-0">
          {expansions.map((exp, i) => (
            <div key={exp.conceptId}>
              {/* Expansion label */}
              <div className="flex items-center gap-2 mb-2 px-1">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background:
                      i === 0
                        ? "var(--accent-primary)"
                        : i === 1
                          ? "var(--success)"
                          : "var(--warning)",
                  }}
                />
                <span
                  className="text-[10px] font-semibold tracking-wide uppercase"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  Expansion {i + 1}
                </span>
              </div>

              <ExpansionTree data={exp} />

              {/* AND connector between expansions (not after last) */}
              {i < expansions.length - 1 && (
                <div className="flex items-center justify-center py-3">
                  <div className="flex items-center gap-2">
                    <div
                      className="h-px w-8"
                      style={{ background: "var(--border-default)" }}
                    />
                    <span
                      className="text-[10px] font-bold px-3 py-1 rounded-full border"
                      style={{
                        background: "rgba(99, 102, 241, 0.08)",
                        borderColor: "rgba(99, 102, 241, 0.20)",
                        color: "var(--accent-glow)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      AND
                    </span>
                    <div
                      className="h-px w-8"
                      style={{ background: "var(--border-default)" }}
                    />
                  </div>
                </div>
              )}

              {/* Spacing after last expansion */}
              {i === expansions.length - 1 && <div className="h-4" />}
            </div>
          ))}
        </div>
      </div>

      {/* ── Search Progress Section ── */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{
          background: "var(--bg-deep)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--success)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--text-primary)" }}
            >
              검색 진행
            </span>
          </div>

          {/* Progress bar */}
          <div
            className="relative h-2 rounded-full overflow-hidden mb-2"
            style={{ background: "var(--bg-hover)" }}
          >
            <div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{
                width: "100%",
                background: "linear-gradient(90deg, var(--success), #6ee7b7)",
                boxShadow: "0 0 12px rgba(52, 211, 153, 0.4)",
              }}
            />
          </div>

          {/* Total count */}
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-xs font-semibold"
              style={{ color: "var(--success)" }}
            >
              {totalCount.toLocaleString()}건 발견
            </span>
            <span
              className="text-[10px]"
              style={{ color: "var(--text-tertiary)" }}
            >
              100% 완료
            </span>
          </div>

          {/* Per-pillar breakdown */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
            {pillars.map((p) => (
              <div key={p.id} className="flex items-center gap-1.5">
                <span
                  className="text-[10px] font-semibold"
                  style={{ color: pillarColorMap[p.id] }}
                >
                  Pillar {p.id}:
                </span>
                <span
                  className="text-[10px] font-mono tabular-nums"
                  style={{ color: pillarColorMap[p.id] }}
                >
                  {p.resultCount.toLocaleString()}건
                </span>
              </div>
            ))}
          </div>

          {/* Improvement badge */}
          <div
            className="rounded-lg px-3 py-2 mb-3"
            style={{
              background: "rgba(52, 211, 153, 0.08)",
              border: "1px solid rgba(52, 211, 153, 0.15)",
            }}
          >
            <div className="flex items-center justify-center gap-2">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--success)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
              <span
                className="text-sm font-bold"
                style={{ color: "var(--success)" }}
              >
                일반 검색 대비 237배 향상
              </span>
            </div>
          </div>

          {/* Comparison numbers */}
          <div className="flex items-center gap-3 text-[11px]">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "rgba(244, 63, 94, 0.6)" }}
              />
              <span style={{ color: "var(--text-tertiary)" }}>일반 검색:</span>
              <span
                className="font-semibold font-mono"
                style={{ color: "#fb7185" }}
              >
                12건
              </span>
            </div>
            <div
              className="h-3 w-px"
              style={{ background: "var(--border-default)" }}
            />
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: "var(--success)" }}
              />
              <span style={{ color: "var(--text-tertiary)" }}>전거 검색:</span>
              <span
                className="font-semibold font-mono"
                style={{ color: "var(--success)" }}
              >
                {totalCount.toLocaleString()}건
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
