"use client";

import { useState } from "react";

export interface FeedbackBarProps {
  onRate?: (rating: "up" | "down") => void;
}

export function FeedbackBar({ onRate }: FeedbackBarProps) {
  const [rating, setRating] = useState<"up" | "down" | null>(null);

  function choose(next: "up" | "down") {
    setRating(next);
    onRate?.(next);
  }

  return (
    <div
      role="group"
      aria-label="Rate this AI response"
      className="inline-flex items-center gap-2 text-xs text-[var(--muted)]"
    >
      <span>Was this helpful?</span>
      <button
        type="button"
        aria-pressed={rating === "up"}
        onClick={() => choose("up")}
        className="rounded-full border border-[var(--border)] px-3 py-1 font-mono transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
        style={
          rating === "up"
            ? { borderColor: "var(--accent)", color: "var(--accent)" }
            : undefined
        }
      >
        Yes
      </button>
      <button
        type="button"
        aria-pressed={rating === "down"}
        onClick={() => choose("down")}
        className="rounded-full border border-[var(--border)] px-3 py-1 font-mono transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
        style={
          rating === "down"
            ? { borderColor: "var(--accent)", color: "var(--accent)" }
            : undefined
        }
      >
        No
      </button>
      {rating ? (
        <span role="status" aria-live="polite" className="text-[var(--accent)]">
          Thanks for the signal.
        </span>
      ) : null}
    </div>
  );
}
