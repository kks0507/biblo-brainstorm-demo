"use client";

import type { KeywordTag } from "@/data/bibloDemoData";

interface KeywordTagEditorProps {
  keywords: KeywordTag[];
  onRemove: (id: string) => void;
}

export default function KeywordTagEditor({ keywords, onRemove }: KeywordTagEditorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {keywords.map((kw) => (
        <span
          key={kw.id}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-accent-10 transition-colors"
          style={{ color: "var(--accent-glow)" }}
        >
          <span>{kw.label}</span>
          {kw.source === "auto" && (
            <span
              className="text-[9px] font-semibold px-1 py-px rounded"
              style={{
                background: "rgba(99, 102, 241, 0.15)",
                color: "var(--accent-glow)",
                lineHeight: 1.2,
              }}
            >
              AI
            </span>
          )}
          <button
            onClick={() => onRemove(kw.id)}
            className="ml-0.5 w-4 h-4 rounded-full flex items-center justify-center hover:bg-accent-20 transition-colors"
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </span>
      ))}

      {/* Add keyword button */}
      <button
        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium border border-dashed transition-colors hover:bg-accent-5"
        style={{
          borderColor: "var(--border-default)",
          color: "var(--text-tertiary)",
        }}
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
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        키워드 추가
      </button>
    </div>
  );
}
