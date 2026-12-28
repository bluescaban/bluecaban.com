"use client";

import { useState, type FormEvent, type KeyboardEvent } from "react";

export interface PromptComposerProps {
  maxChars?: number;
  placeholder?: string;
  busy?: boolean;
  onSubmit: (value: string) => void;
}

/**
 * Accessible prompt input with live character/token budget guard,
 * Enter-to-send, and Shift+Enter for newlines.
 */
export function PromptComposer({
  maxChars = 500,
  placeholder = "Ask a question…",
  busy = false,
  onSubmit,
}: PromptComposerProps) {
  const [value, setValue] = useState("");
  const remaining = maxChars - value.length;
  const overLimit = remaining < 0;

  function submit() {
    const trimmed = value.trim();
    if (!trimmed || busy || overLimit) return;
    onSubmit(trimmed);
    setValue("");
  }

  function handleForm(event: FormEvent) {
    event.preventDefault();
    submit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  }

  return (
    <form
      onSubmit={handleForm}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3"
    >
      <label htmlFor="signal-prompt-composer" className="sr-only">
        Prompt
      </label>
      <textarea
        id="signal-prompt-composer"
        rows={2}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={busy}
        aria-invalid={overLimit}
        className="w-full resize-none bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
      />
      <div className="mt-2 flex items-center justify-between gap-2">
        <span
          className="font-mono text-xs"
          style={{ color: overLimit ? "#b91c1c" : "var(--muted)" }}
        >
          {remaining} chars left (~{Math.ceil(value.length / 4)} tokens)
        </span>
        <button
          type="submit"
          disabled={busy || overLimit || value.trim().length === 0}
          className="inline-flex h-9 items-center rounded-full bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-50"
        >
          {busy ? "Sending…" : "Send"}
        </button>
      </div>
    </form>
  );
}
