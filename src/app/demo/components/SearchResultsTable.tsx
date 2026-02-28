"use client";

import { useState } from "react";
import type { DemoSearchResult } from "@/data/bibloDemoData";

interface SearchResultsTableProps {
  results: DemoSearchResult[];
}

type PillarFilter = "all" | "A" | "B" | "C" | "D";

const pillarKeywords: Record<Exclude<PillarFilter, "all">, string[]> = {
  A: ["Desirable Difficulty", "Productive Failure", "Metacognitive", "Frictionless", "Socratic", "ITS"],
  B: ["CSCL", "Collaborative", "Scripts", "AI Agents", "Scaffolding", "Monitoring", "AI Teammate", "Shared Mental Model"],
  C: ["Cultural", "Face-Saving", "Common Enemy", "Groupthink", "Collectivist"],
  D: ["Causal", "Human Agency", "Explainable AI"],
};

const filterButtons: { key: PillarFilter; label: string; pillarClass: string }[] = [
  { key: "all", label: "전체", pillarClass: "" },
  { key: "A", label: "Pillar A", pillarClass: "pillar-a" },
  { key: "B", label: "Pillar B", pillarClass: "pillar-b" },
  { key: "C", label: "Pillar C", pillarClass: "pillar-c" },
  { key: "D", label: "Pillar D", pillarClass: "pillar-d" },
];

export default function SearchResultsTable({ results }: SearchResultsTableProps) {
  const [activeFilter, setActiveFilter] = useState<PillarFilter>("all");

  const filteredResults =
    activeFilter === "all"
      ? results
      : results.filter((r) =>
          pillarKeywords[activeFilter].some((kw) =>
            r.matchPath.toLowerCase().includes(kw.toLowerCase())
          )
        );

  return (
    <div className="h-full overflow-auto">
      <div className="px-5 py-4">
        {/* ─── Pillar filter chips ─── */}
        <div className="flex items-center gap-2 mb-4">
          {filterButtons.map((btn) => {
            const isActive = activeFilter === btn.key;

            // "all" button uses accent colors; pillar buttons use their pillar class
            const style: React.CSSProperties =
              btn.key === "all"
                ? isActive
                  ? {
                      background: "rgba(99, 102, 241, 0.20)",
                      color: "var(--accent-glow)",
                      borderColor: "rgba(99, 102, 241, 0.40)",
                    }
                  : {
                      background: "transparent",
                      color: "var(--text-tertiary)",
                      borderColor: "var(--border-subtle)",
                    }
                : isActive
                  ? {} // active pillar chips get solid pillar class styles via className
                  : {
                      background: "transparent",
                      color: "var(--text-tertiary)",
                      borderColor: "var(--border-subtle)",
                    };

            return (
              <button
                key={btn.key}
                onClick={() => setActiveFilter(btn.key)}
                className={`text-[11px] font-semibold px-3 py-1 rounded-full border transition-colors ${
                  isActive && btn.key !== "all" ? btn.pillarClass : ""
                }`}
                style={style}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* ─── Results table ─── */}
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr
              style={{
                borderBottom: "2px solid var(--border-default)",
              }}
            >
              <th
                className="py-2 px-2 text-left font-semibold"
                style={{ color: "var(--accent-glow)", width: "32px" }}
              >
                #
              </th>
              <th
                className="py-2 px-2 text-left font-semibold"
                style={{ color: "var(--accent-glow)" }}
              >
                Title
              </th>
              <th
                className="py-2 px-2 text-left font-semibold whitespace-nowrap"
                style={{ color: "var(--accent-glow)" }}
              >
                Authors
              </th>
              <th
                className="py-2 px-2 text-center font-semibold"
                style={{ color: "var(--accent-glow)", width: "48px" }}
              >
                Year
              </th>
              <th
                className="py-2 px-2 text-left font-semibold whitespace-nowrap"
                style={{ color: "var(--accent-glow)" }}
              >
                Journal
              </th>
              <th
                className="py-2 px-2 text-center font-semibold"
                style={{ color: "var(--accent-glow)", width: "36px" }}
              >
                OA
              </th>
              <th
                className="py-2 px-2 text-right font-semibold"
                style={{ color: "var(--accent-glow)", width: "52px" }}
              >
                Cited
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredResults.map((r, i) => (
              <tr
                key={r.id}
                className="transition-colors"
                style={{
                  borderBottom: "1px solid var(--border-subtle)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "rgba(99, 102, 241, 0.04)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "transparent";
                }}
              >
                <td
                  className="py-2.5 px-2 font-mono"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  {i + 1}
                </td>
                <td
                  className="py-2.5 px-2 font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  <div>
                    {r.title}
                    <div className="mt-0.5">
                      <span
                        className="text-[9px] px-1.5 py-0.5 rounded font-mono"
                        style={{
                          background: "rgba(99, 102, 241, 0.08)",
                          color: "var(--accent-glow)",
                        }}
                      >
                        {r.matchPath}
                      </span>
                    </div>
                  </div>
                </td>
                <td
                  className="py-2.5 px-2 whitespace-nowrap"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {r.authors}
                </td>
                <td
                  className="py-2.5 px-2 text-center font-mono"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {r.year}
                </td>
                <td
                  className="py-2.5 px-2 whitespace-nowrap"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {r.journal}
                </td>
                <td className="py-2.5 px-2 text-center">
                  {r.isOA ? (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="var(--success)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="inline-block"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <span style={{ color: "var(--text-tertiary)" }}>
                      &mdash;
                    </span>
                  )}
                </td>
                <td
                  className="py-2.5 px-2 text-right font-mono tabular-nums"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {r.citedBy}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty state when filter yields no results */}
        {filteredResults.length === 0 && (
          <div
            className="text-center py-8 text-xs"
            style={{ color: "var(--text-tertiary)" }}
          >
            해당 Pillar에 매칭되는 결과가 없습니다.
          </div>
        )}
      </div>
    </div>
  );
}
