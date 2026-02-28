"use client";

import type { KeywordTag } from "@/data/bibloDemoData";
import KeywordTagEditor from "./KeywordTagEditor";

interface IdeaInputPanelProps {
  keywords: KeywordTag[];
  onRemoveKeyword: (id: string) => void;
  inputMode: "text" | "file";
  onInputModeChange: (mode: "text" | "file") => void;
}

const IDEA_TEXT =
  "CSCL 협력 학습을 위한 '대립적 소크라테스 AI' 모델: 생성형 AI를 단순한 '비서'가 아닌, 학습자의 논리적 허점을 집요하게 파고드는 '대립적 파트너'로 재정의하는 프로젝트. 엘렌코스와 아포리아 메커니즘을 통해 인지적 마찰을 유발하고, 2단계 구조화 스크립트(독립 구축 → 충돌 합성)로 CSCL 환경을 혁신.";

export default function IdeaInputPanel({
  keywords,
  onRemoveKeyword,
  inputMode,
  onInputModeChange,
}: IdeaInputPanelProps) {
  return (
    <div
      className="w-[340px] shrink-0 h-full flex flex-col border-r panel-enter"
      style={{
        background: "var(--bg-base)",
        borderColor: "var(--border-subtle)",
      }}
    >
      {/* ── Header ── */}
      <div
        className="px-5 py-4 border-b"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <h2
          className="text-sm font-semibold tracking-tight flex items-center gap-2"
          style={{ color: "var(--text-primary)" }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{
              background: "var(--accent-primary)",
              boxShadow: "0 0 8px rgba(99, 102, 241, 0.4)",
            }}
          />
          연구 아이디어 입력
        </h2>
        <p
          className="text-xs mt-1"
          style={{ color: "var(--text-tertiary)" }}
        >
          논문의 씨앗을 입력하세요
        </p>
      </div>

      {/* ── Input mode tabs ── */}
      <div className="px-5 pt-4 pb-2">
        <div
          className="flex rounded-lg p-0.5"
          style={{ background: "var(--bg-deep)" }}
        >
          <button
            onClick={() => onInputModeChange("text")}
            className="flex-1 text-xs py-1.5 rounded-md transition-all"
            style={{
              background:
                inputMode === "text" ? "var(--bg-surface)" : "transparent",
              color:
                inputMode === "text"
                  ? "var(--text-primary)"
                  : "var(--text-tertiary)",
              boxShadow:
                inputMode === "text"
                  ? "0 1px 3px rgba(0,0,0,0.2)"
                  : "none",
            }}
          >
            직접 입력
          </button>
          <button
            onClick={() => onInputModeChange("file")}
            className="flex-1 text-xs py-1.5 rounded-md transition-all"
            style={{
              background:
                inputMode === "file" ? "var(--bg-surface)" : "transparent",
              color:
                inputMode === "file"
                  ? "var(--text-primary)"
                  : "var(--text-tertiary)",
              boxShadow:
                inputMode === "file"
                  ? "0 1px 3px rgba(0,0,0,0.2)"
                  : "none",
            }}
          >
            파일 업로드
          </button>
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="flex-1 px-5 py-3 overflow-auto space-y-4">
        {inputMode === "text" ? (
          /* Text mode: pre-filled textarea */
          <textarea
            defaultValue={IDEA_TEXT}
            readOnly
            className="w-full h-full min-h-[180px] rounded-xl p-4 text-sm resize-none focus:outline-none transition-all leading-relaxed"
            style={{
              background: "var(--bg-deep)",
              border: "1px solid var(--border-subtle)",
              color: "var(--text-primary)",
              fontFamily: "var(--font-sans)",
            }}
          />
        ) : (
          /* File mode: drag-and-drop zone + uploaded file info */
          <div className="space-y-3">
            {/* Drop zone */}
            <div
              className="relative w-full min-h-[160px] rounded-xl flex flex-col items-center justify-center"
              style={{
                background: "var(--bg-deep)",
              }}
            >
              {/* Animated dashed border using SVG */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ borderRadius: "0.75rem", overflow: "hidden" }}
              >
                <rect
                  x="1"
                  y="1"
                  width="calc(100% - 2px)"
                  height="calc(100% - 2px)"
                  rx="11"
                  ry="11"
                  fill="none"
                  stroke="var(--border-default)"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                  style={{ animation: "dash 12s linear infinite" }}
                />
              </svg>

              {/* File icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                style={{ background: "var(--bg-surface)" }}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--text-tertiary)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17,8 12,3 7,8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <p
                className="text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                PDF, DOCX 파일을 드래그하세요
              </p>
            </div>

            {/* Uploaded file info */}
            <div
              className="rounded-lg px-3 py-2.5 flex items-center gap-2.5"
              style={{
                background: "rgba(52, 211, 153, 0.06)",
                border: "1px solid rgba(52, 211, 153, 0.15)",
              }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--success)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <div className="min-w-0 flex-1">
                <p
                  className="text-xs font-medium truncate"
                  style={{ color: "var(--text-primary)" }}
                >
                  최종 연구제안서 (고현정, 김경수).pdf
                </p>
                <p
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--text-tertiary)" }}
                >
                  3페이지 &middot; 4,231자
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ── Keyword Tag Editor ── */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <span
              className="text-[10px] font-semibold tracking-wide uppercase"
              style={{ color: "var(--text-tertiary)" }}
            >
              추출 키워드 ({keywords.length})
            </span>
          </div>
          <KeywordTagEditor keywords={keywords} onRemove={onRemoveKeyword} />
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div
        className="px-5 py-3 border-t"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-[10px] font-mono"
            style={{ color: "var(--text-tertiary)" }}
          >
            Nomen 확장:{" "}
            <span style={{ color: "var(--accent-glow)" }}>34 keys</span>
          </span>
          <span
            className="text-[10px] font-mono"
            style={{ color: "var(--text-tertiary)" }}
          >
            예상:{" "}
            <span style={{ color: "var(--success)" }}>~2,847건</span>
          </span>
        </div>
        <button
          className="w-full py-2.5 rounded-xl text-sm font-medium transition-all text-white hover:shadow-lg active:scale-[0.98]"
          style={{
            background:
              "linear-gradient(135deg, var(--accent-primary), var(--accent-muted))",
            boxShadow: "0 4px 20px rgba(99, 102, 241, 0.3)",
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            검색 시작
          </span>
        </button>
      </div>
    </div>
  );
}
