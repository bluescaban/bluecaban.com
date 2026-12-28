"use client";

import { useState } from "react";

export type ToolCallStatus = "running" | "success" | "error";

export interface ToolCallAccordionProps {
  toolName: string;
  status: ToolCallStatus;
  durationMs?: number;
  summary: string;
  detail: string;
}

const STATUS_LABEL: Record<ToolCallStatus, string> = {
  running: "Running",
  success: "Completed",
  error: "Failed",
};

export function ToolCallAccordion({
  toolName,
  status,
  durationMs,
  summary,
  detail,
}: ToolCallAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] text-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
      >
        <div className="min-w-0">
          <span className="font-mono text-xs font-semibold text-[var(--ink)]">
            {toolName}
          </span>
          <span className="ml-2 text-xs text-[var(--muted)]">{summary}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
          <span
            className="rounded-full border border-[var(--border)] px-2 py-0.5"
            style={{
              color: status === "error" ? "#b91c1c" : "var(--accent)",
            }}
          >
            {STATUS_LABEL[status]}
          </span>
          {typeof durationMs === "number" ? (
            <span className="text-[var(--muted)]">{durationMs}ms</span>
          ) : null}
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </div>
      </button>
      {open ? (
        <div className="border-t border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3 font-mono text-xs leading-relaxed text-[var(--ink)]">
          {detail}
        </div>
      ) : null}
    </div>
  );
}
