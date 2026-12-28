"use client";

import { useState } from "react";
import {
  ApprovalCard,
  CitationPopover,
  CommandPalette,
  ConfidenceBadge,
  ErrorRecoveryBanner,
  FeedbackBar,
  PromptComposer,
  StickyAudioSummary,
  StreamingMarkdown,
  ToolCallAccordion,
} from "../../../packages/signal-ui/src";

export function SignalUiPlayground() {
  const [streaming, setStreaming] = useState(false);
  const [lowConfidence, setLowConfidence] = useState(false);
  const [showError, setShowError] = useState(false);
  const [lastPrompt, setLastPrompt] = useState(
    "Summarize Trellis Partner Hub's human-in-the-loop approval pattern."
  );

  return (
    <section
      aria-label="Signal UI interactive playground"
      className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface-subtle)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Interactive Playground · 10 Primitives
          </p>
          <h2 className="font-display mt-1 text-2xl uppercase">
            Test live AI states
          </h2>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-mono">
          <button
            type="button"
            aria-pressed={streaming}
            onClick={() => setStreaming((v) => !v)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 transition hover:border-[var(--accent)]"
          >
            Streaming: {streaming ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            aria-pressed={lowConfidence}
            onClick={() => setLowConfidence((v) => !v)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 transition hover:border-[var(--accent)]"
          >
            Low-Confidence: {lowConfidence ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            aria-pressed={showError}
            onClick={() => setShowError((v) => !v)}
            className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 transition hover:border-[var(--accent)]"
          >
            Error State: {showError ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        <StickyAudioSummary
          title="Signal UI — 60-second overview"
          durationLabel="0:58 · WCAG 2.2 AA"
          transcript="Signal UI is a 10-primitive React and TypeScript kit for AI interfaces, built with buffered aria-live streaming, keyboard-accessible citations, and explicit human-in-the-loop approval diffs."
        />

        {showError ? (
          <ErrorRecoveryBanner
            title="Rate limit reached (simulated)"
            message="The model endpoint returned 429. Your prompt is preserved — retry or switch to cached summary."
            onRetry={() => setShowError(false)}
          />
        ) : null}

        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs text-[var(--muted)]">
              Prompt: {lastPrompt}
            </span>
            <ConfidenceBadge
              level={lowConfidence ? "low" : "high"}
              rationale={
                lowConfidence
                  ? "Simulated partial retrieval — verify before acting."
                  : "Grounded in verified case study fixtures."
              }
            />
          </div>

          <StreamingMarkdown
            isStreaming={streaming}
            content={
              lowConfidence
                ? "Partial match: Trellis Partner Hub pairs AI deal recommendations with human approval, though exact Q2 pricing tiers are not in the retrieved excerpt."
                : "Trellis Partner Hub separates AI recommendations from financial commitment: the assistant ranks opportunities and drafts quotes, while humans review an explicit diff before approving any spend."
            }
          />
          <div className="mt-2 flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>Sources:</span>
            <CitationPopover
              index={1}
              title="Trellis Partner Hub Case Study"
              excerpt="Research with 5 alliance managers revealed distrust of autonomous AI actions—shifting the architecture to 'AI suggests, humans approve money.'"
              href="/work/trellis-partner-hub"
            />
            <CitationPopover
              index={2}
              title="Portfolio AI Eval Harness"
              excerpt="40-prompt Vitest suite measuring citation accuracy, NDA refusal rate, and latency."
              href="/work/portfolio-ai-evals"
            />
          </div>

          <div className="mt-3 border-t border-[var(--border)] pt-3">
            <FeedbackBar />
          </div>
        </div>

        <ToolCallAccordion
          toolName="retrieve_case_study_chunks"
          status={showError ? "error" : streaming ? "running" : "success"}
          durationMs={streaming ? undefined : 142}
          summary="Matched 2 verified sections from /llms-full.txt"
          detail='{ "query": "human-in-the-loop approval", "hits": ["trellis-partner-hub#tldr", "portfolio-ai-evals#guardrails"] }'
        />

        <ApprovalCard
          title="Approve partner quote #TRL-204"
          summary="AI-drafted renewal quote for Cascadia Channel Group — requires human sign-off."
          diff={[
            { label: "Seats", before: "120", after: "180" },
            { label: "Monthly", before: "$2,160", after: "$3,060" },
            { label: "Discount", before: "0%", after: "5% (Partner Tier)" },
          ]}
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <PromptComposer
            placeholder="Try typing a prompt (Enter to update preview)…"
            onSubmit={(val) => setLastPrompt(val)}
          />
          <CommandPalette
            label="Playground shortcuts"
            actions={[
              {
                id: "toggle-stream",
                label: "Toggle streaming cursor",
                shortcut: "S",
                onSelect: () => setStreaming((v) => !v),
              },
              {
                id: "toggle-conf",
                label: "Toggle low-confidence state",
                shortcut: "C",
                onSelect: () => setLowConfidence((v) => !v),
              },
              {
                id: "toggle-err",
                label: "Simulate retryable error",
                shortcut: "E",
                onSelect: () => setShowError((v) => !v),
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
