"use client";

import { useEffect, useState } from "react";

export interface ApprovalDiffRow {
  label: string;
  before: string;
  after: string;
}

export interface ApprovalCardProps {
  title: string;
  summary: string;
  diff: ApprovalDiffRow[];
  undoWindowSec?: number;
  onApprove?: () => void;
  onReject?: () => void;
}

/**
 * Human-in-the-loop approval gate for AI-suggested actions involving
 * money, commitments, or external side effects — with explicit diff and
 * a timed undo window.
 */
export function ApprovalCard({
  title,
  summary,
  diff,
  undoWindowSec = 8,
  onApprove,
  onReject,
}: ApprovalCardProps) {
  const [state, setState] = useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (state !== "approved" || secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [state, secondsLeft]);

  function handleApprove() {
    setState("approved");
    setSecondsLeft(undoWindowSec);
    onApprove?.();
  }

  function handleReject() {
    setState("rejected");
    setSecondsLeft(0);
    onReject?.();
  }

  function handleUndo() {
    setState("pending");
    setSecondsLeft(0);
  }

  return (
    <section
      aria-label={title}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Human approval required
          </p>
          <h3 className="mt-1 font-semibold text-[var(--ink)]">{title}</h3>
          <p className="mt-1 text-xs text-[var(--muted)]">{summary}</p>
        </div>
        <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-xs uppercase">
          {state}
        </span>
      </div>

      <dl className="mt-3 divide-y divide-[var(--border)] rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-xs">
        {diff.map((row) => (
          <div
            key={row.label}
            className="grid grid-cols-3 gap-2 px-3 py-2 font-mono"
          >
            <dt className="text-[var(--muted)]">{row.label}</dt>
            <dd className="line-through opacity-70">{row.before}</dd>
            <dd className="font-semibold text-[var(--accent)]">{row.after}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {state === "pending" ? (
          <>
            <button
              type="button"
              onClick={handleApprove}
              className="inline-flex h-10 items-center rounded-full bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              Approve &amp; apply
            </button>
            <button
              type="button"
              onClick={handleReject}
              className="inline-flex h-10 items-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              Decline
            </button>
          </>
        ) : state === "approved" ? (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-3 text-xs text-[var(--accent)]"
          >
            <span>Approved.</span>
            {secondsLeft > 0 ? (
              <button
                type="button"
                onClick={handleUndo}
                className="underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              >
                Undo ({secondsLeft}s)
              </button>
            ) : null}
          </div>
        ) : (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-3 text-xs text-[var(--muted)]"
          >
            <span>Declined — no changes applied.</span>
            <button
              type="button"
              onClick={handleUndo}
              className="underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              Review again
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
