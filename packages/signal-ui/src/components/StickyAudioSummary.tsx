"use client";

import { useState } from "react";

export interface StickyAudioSummaryProps {
  title: string;
  durationLabel: string;
  transcript: string;
}

/**
 * Compact audio summary bar with playback rate toggle and accessible
 * inline transcript disclosure.
 */
export function StickyAudioSummary({
  title,
  durationLabel,
  transcript,
}: StickyAudioSummaryProps) {
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState<1 | 1.25 | 1.5>(1);
  const [showTranscript, setShowTranscript] = useState(false);

  function cycleRate() {
    setRate((r) => (r === 1 ? 1.25 : r === 1.25 ? 1.5 : 1));
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex h-9 items-center rounded-full bg-[var(--accent)] px-4 font-mono font-semibold uppercase tracking-wider text-white focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            {playing ? "Pause" : "Listen"}
          </button>
          <div>
            <p className="font-semibold text-[var(--ink)]">{title}</p>
            <p className="font-mono text-[var(--muted)]">{durationLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleRate}
            aria-label={`${rate}× — Playback speed ${rate}x`}
            className="rounded-full border border-[var(--border)] px-2.5 py-1 font-mono text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            {rate}×
          </button>
          <button
            type="button"
            aria-expanded={showTranscript}
            onClick={() => setShowTranscript((v) => !v)}
            className="underline underline-offset-2 text-[var(--muted)] hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            {showTranscript ? "Hide transcript" : "Transcript"}
          </button>
        </div>
      </div>
      {showTranscript ? (
        <p className="mt-3 border-t border-[var(--border)] pt-3 leading-relaxed text-[var(--muted)]">
          {transcript}
        </p>
      ) : null}
    </div>
  );
}
