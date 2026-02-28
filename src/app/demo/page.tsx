"use client";

import { useState } from "react";
import {
  demoKeywords,
  demoPillars,
  demoResults,
  naiveResults,
  demoAbstractAnalyses,
  demoResearchers,
  expansionCSCL,
  expansionSocratic,
  expansionDesirableDifficulty,
} from "@/data/bibloDemoData";
import type { KeywordTag } from "@/data/bibloDemoData";
import IdeaInputPanel from "./components/IdeaInputPanel";
import SearchStrategyPanel from "./components/SearchStrategyPanel";
import AbstractAnalysisReport from "./components/AbstractAnalysisReport";
import SearchResultsTable from "./components/SearchResultsTable";
import AuthorDiscoveryPanel from "./components/AuthorDiscoveryPanel";
import AuthorDetailPanel from "./components/AuthorDetailPanel";

/* ================================================================
   Biblo Brainstorm Demo Page — Improved
   CEO 프레젠테이션용 데모 — Nomen 전거 기반 학술 검색 시스템
   ================================================================ */

export default function BibloDemo() {
  const [mode, setMode] = useState<"topic" | "author">("topic");
  const [inputMode, setInputMode] = useState<"text" | "file">("text");
  const [keywords, setKeywords] = useState<KeywordTag[]>(demoKeywords);
  const [compareMode, setCompareMode] = useState(false);
  const [rightTab, setRightTab] = useState<"report" | "results">("report");
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);

  const handleRemoveKeyword = (id: string) => {
    setKeywords((prev) => prev.filter((kw) => kw.id !== id));
  };

  const selectedResearcher =
    demoResearchers.find((r) => r.id === selectedAuthorId) ?? null;

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "var(--bg-deep)" }}
    >
      {/* ═══════════ TOP HEADER BAR ═══════════ */}
      <header
        className="shrink-0 flex items-center justify-between px-5 py-2.5 border-b"
        style={{
          background: "var(--bg-base)",
          borderColor: "var(--border-subtle)",
        }}
      >
        {/* Left: Title + mode switch */}
        <div className="flex items-center gap-3">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{
              background: "var(--accent-primary)",
              boxShadow: "0 0 10px rgba(99, 102, 241, 0.5)",
            }}
          />
          <h1
            className="text-base font-bold tracking-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Biblo Brainstorm
          </h1>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{
              background: "rgba(99, 102, 241, 0.12)",
              color: "var(--accent-glow)",
            }}
          >
            Demo
          </span>

          {/* Mode switch */}
          <div
            className="flex rounded-lg p-0.5 ml-4"
            style={{ background: "var(--bg-deep)" }}
          >
            <button
              onClick={() => setMode("topic")}
              className="px-3 py-1 text-[11px] rounded-md transition-all font-medium"
              style={{
                background:
                  mode === "topic" ? "var(--bg-surface)" : "transparent",
                color:
                  mode === "topic"
                    ? "var(--text-primary)"
                    : "var(--text-tertiary)",
                boxShadow:
                  mode === "topic" ? "0 1px 3px rgba(0,0,0,0.2)" : "none",
              }}
            >
              주제 검색
            </button>
            <button
              onClick={() => setMode("author")}
              className="px-3 py-1 text-[11px] rounded-md transition-all font-medium"
              style={{
                background:
                  mode === "author" ? "var(--bg-surface)" : "transparent",
                color:
                  mode === "author"
                    ? "var(--text-primary)"
                    : "var(--text-tertiary)",
                boxShadow:
                  mode === "author" ? "0 1px 3px rgba(0,0,0,0.2)" : "none",
              }}
            >
              저자 검색
            </button>
          </div>
        </div>

        {/* Right: DataSource + Compare toggle */}
        <div className="flex items-center gap-3">
          {/* OpenAlex badge */}
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px]"
            style={{
              background: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
            }}
          >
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
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
            <span className="font-medium">OpenAlex</span>
            <span style={{ color: "var(--text-tertiary)" }}>289M works</span>
          </div>

          {/* Compare toggle (only in topic mode) */}
          {mode === "topic" && (
            <button
              onClick={() => setCompareMode(!compareMode)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-[11px] font-medium transition-all"
              style={{
                background: compareMode
                  ? "rgba(99, 102, 241, 0.15)"
                  : "var(--bg-surface)",
                borderColor: compareMode
                  ? "rgba(99, 102, 241, 0.3)"
                  : "var(--border-subtle)",
                color: compareMode
                  ? "var(--accent-glow)"
                  : "var(--text-secondary)",
              }}
            >
              <div
                className="relative w-7 h-4 rounded-full transition-colors"
                style={{
                  background: compareMode
                    ? "var(--accent-primary)"
                    : "var(--bg-hover)",
                }}
              >
                <div
                  className="absolute top-0.5 w-3 h-3 rounded-full transition-all"
                  style={{
                    background: "#fff",
                    left: compareMode ? "14px" : "2px",
                  }}
                />
              </div>
              비교 모드
            </button>
          )}
        </div>
      </header>

      {/* ═══════════ THREE PANEL BODY ═══════════ */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* ─── LEFT PANEL: Idea Input (shared by both modes) ─── */}
        <IdeaInputPanel
          keywords={keywords}
          onRemoveKeyword={handleRemoveKeyword}
          inputMode={inputMode}
          onInputModeChange={setInputMode}
        />

        {mode === "topic" ? (
          <>
            {/* ─── CENTER PANEL: Search Strategy ─── */}
            <div
              className="w-[420px] shrink-0 flex flex-col border-r panel-enter"
              style={{
                background: "var(--bg-base)",
                borderColor: "var(--border-subtle)",
                animationDelay: "0.05s",
              }}
            >
              <SearchStrategyPanel
                pillars={demoPillars}
                expansions={[
                  expansionCSCL,
                  expansionSocratic,
                  expansionDesirableDifficulty,
                ]}
              />
            </div>

            {/* ─── RIGHT PANEL: Output ─── */}
            <div
              className="flex-1 min-w-0 flex flex-col panel-enter"
              style={{
                background: "var(--bg-deep)",
                animationDelay: "0.1s",
              }}
            >
              {/* Tab header */}
              <div
                className="px-5 py-3 border-b flex items-center justify-between shrink-0"
                style={{
                  background: "var(--bg-base)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <div
                  className="flex items-center gap-1 rounded-lg p-0.5"
                  style={{ background: "var(--bg-deep)" }}
                >
                  <button
                    onClick={() => setRightTab("report")}
                    className="px-4 py-1.5 text-xs rounded-md transition-all"
                    style={{
                      background:
                        rightTab === "report"
                          ? "var(--bg-surface)"
                          : "transparent",
                      color:
                        rightTab === "report"
                          ? "var(--text-primary)"
                          : "var(--text-tertiary)",
                      boxShadow:
                        rightTab === "report"
                          ? "0 1px 3px rgba(0,0,0,0.2)"
                          : "none",
                    }}
                  >
                    초록 분석 리포트
                  </button>
                  <button
                    onClick={() => setRightTab("results")}
                    className="px-4 py-1.5 text-xs rounded-md transition-all"
                    style={{
                      background:
                        rightTab === "results"
                          ? "var(--bg-surface)"
                          : "transparent",
                      color:
                        rightTab === "results"
                          ? "var(--text-primary)"
                          : "var(--text-tertiary)",
                      boxShadow:
                        rightTab === "results"
                          ? "0 1px 3px rgba(0,0,0,0.2)"
                          : "none",
                    }}
                  >
                    검색 결과 ({demoResults.length}건)
                  </button>
                </div>

                {/* Compare mode indicator */}
                {compareMode && (
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    style={{
                      background: "rgba(99, 102, 241, 0.12)",
                      color: "var(--accent-glow)",
                    }}
                  >
                    비교 모드 ON
                  </span>
                )}
              </div>

              {/* Content area */}
              <div className="flex-1 overflow-hidden">
                {compareMode ? (
                  /* ═══ COMPARISON MODE ═══ */
                  <div className="flex h-full">
                    {/* Left half: Naive search */}
                    <div
                      className="w-1/2 flex flex-col border-r overflow-hidden"
                      style={{ borderColor: "var(--border-subtle)" }}
                    >
                      <div
                        className="px-4 py-3 border-b flex items-center justify-between shrink-0"
                        style={{
                          background: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                        }}
                      >
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          일반 검색
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: "rgba(244, 63, 94, 0.15)",
                            color: "#fb7185",
                          }}
                        >
                          12건
                        </span>
                      </div>
                      <div className="flex-1 overflow-auto px-3 py-3">
                        <div className="space-y-2">
                          {naiveResults.map((r, i) => (
                            <div
                              key={i}
                              className="rounded-lg border p-3"
                              style={{
                                background: "var(--bg-surface)",
                                borderColor: "var(--border-subtle)",
                              }}
                            >
                              <div className="flex items-start gap-2">
                                <span
                                  className="text-[10px] font-mono shrink-0 mt-0.5 w-5 h-5 rounded flex items-center justify-center"
                                  style={{
                                    background: "var(--bg-hover)",
                                    color: "var(--text-tertiary)",
                                  }}
                                >
                                  {i + 1}
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className="text-xs font-medium leading-snug"
                                    style={{ color: "var(--text-primary)" }}
                                  >
                                    {r.title}
                                  </p>
                                  <p
                                    className="text-[10px] mt-1"
                                    style={{ color: "var(--text-tertiary)" }}
                                  >
                                    {r.authors} ({r.year}) &middot; {r.journal}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 text-center">
                          <p
                            className="text-[11px]"
                            style={{ color: "var(--text-tertiary)" }}
                          >
                            키워드 &ldquo;CSCL Socratic AI&rdquo;로 검색
                          </p>
                          <p
                            className="text-[10px] mt-1"
                            style={{
                              color: "var(--text-tertiary)",
                              opacity: 0.6,
                            }}
                          >
                            제목/초록에 정확한 키워드가 포함된 결과만 반환
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Right half: Nomen search */}
                    <div className="w-1/2 flex flex-col overflow-hidden">
                      <div
                        className="px-4 py-3 border-b flex items-center justify-between shrink-0"
                        style={{
                          background: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                        }}
                      >
                        <span
                          className="text-xs font-semibold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          전거 검색 (Nomen)
                        </span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: "rgba(52, 211, 153, 0.15)",
                            color: "var(--success)",
                          }}
                        >
                          2,847건
                        </span>
                      </div>
                      <div className="flex-1 overflow-auto px-3 py-3">
                        <div className="space-y-2">
                          {demoResults.slice(0, 5).map((r, i) => (
                            <div
                              key={r.id}
                              className="rounded-lg border p-3"
                              style={{
                                background: "var(--bg-surface)",
                                borderColor: "var(--border-subtle)",
                              }}
                            >
                              <div className="flex items-start gap-2">
                                <span
                                  className="text-[10px] font-mono shrink-0 mt-0.5 w-5 h-5 rounded flex items-center justify-center"
                                  style={{
                                    background: "rgba(52, 211, 153, 0.12)",
                                    color: "var(--success)",
                                  }}
                                >
                                  {i + 1}
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className="text-xs font-medium leading-snug"
                                    style={{ color: "var(--text-primary)" }}
                                  >
                                    {r.title}
                                  </p>
                                  <p
                                    className="text-[10px] mt-1"
                                    style={{ color: "var(--text-tertiary)" }}
                                  >
                                    {r.authors} ({r.year}) &middot; {r.journal}
                                  </p>
                                  <div className="flex items-center gap-2 mt-1.5">
                                    <span
                                      className="text-[9px] px-1.5 py-0.5 rounded font-mono"
                                      style={{
                                        background:
                                          "rgba(99, 102, 241, 0.10)",
                                        color: "var(--accent-glow)",
                                      }}
                                    >
                                      {r.matchPath}
                                    </span>
                                    {r.isOA && (
                                      <span
                                        className="text-[9px] px-1.5 py-0.5 rounded font-medium"
                                        style={{
                                          background:
                                            "rgba(52, 211, 153, 0.10)",
                                          color: "var(--success)",
                                        }}
                                      >
                                        OA
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 text-center">
                          <p
                            className="text-[11px]"
                            style={{ color: "var(--accent-glow)" }}
                          >
                            34개 Nomen 확장 키 + 하위 Concept 매핑
                          </p>
                          <p
                            className="text-[10px] mt-1"
                            style={{
                              color: "var(--text-tertiary)",
                              opacity: 0.6,
                            }}
                          >
                            다국어 동의어 + 계층적 하위 개념 자동 포함
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : rightTab === "report" ? (
                  /* ═══ ABSTRACT ANALYSIS REPORT TAB ═══ */
                  <div className="h-full overflow-auto">
                    <div className="max-w-3xl mx-auto px-5 py-5">
                      <AbstractAnalysisReport
                        analyses={demoAbstractAnalyses}
                        pillars={demoPillars}
                      />
                    </div>
                  </div>
                ) : (
                  /* ═══ RESULTS TABLE TAB ═══ */
                  <SearchResultsTable results={demoResults} />
                )}
              </div>

              {/* Bottom bar */}
              <div
                className="px-5 py-3 border-t flex items-center justify-between shrink-0"
                style={{
                  background: "var(--bg-base)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <span
                  className="text-[10px]"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  Biblo Brainstorm v0.2 &mdash; Nomen Authority Search
                </span>
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all hover:shadow-md"
                  style={{
                    background: "var(--bg-surface)",
                    border: "1px solid var(--border-subtle)",
                    color: "var(--text-secondary)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(99, 102, 241, 0.3)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--accent-glow)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--border-subtle)";
                    (e.currentTarget as HTMLElement).style.color =
                      "var(--text-secondary)";
                  }}
                >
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
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  DOCX 다운로드
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* ═══ AUTHOR MODE ═══ */}
            {/* Center: Author Discovery */}
            <div
              className="w-[380px] shrink-0 flex flex-col border-r panel-enter"
              style={{
                background: "var(--bg-base)",
                borderColor: "var(--border-subtle)",
                animationDelay: "0.05s",
              }}
            >
              <AuthorDiscoveryPanel
                researchers={demoResearchers}
                selectedId={selectedAuthorId}
                onSelect={setSelectedAuthorId}
              />
            </div>

            {/* Right: Author Detail */}
            <AuthorDetailPanel researcher={selectedResearcher} />
          </>
        )}
      </div>
    </div>
  );
}
