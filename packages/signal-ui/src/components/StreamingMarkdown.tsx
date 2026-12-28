"use client";

import { useEffect, useState } from "react";

export interface StreamingMarkdownProps {
  /** Current streamed text content. */
  content: string;
  /** Whether tokens are actively arriving. */
  isStreaming?: boolean;
  /** Milliseconds between screen-reader aria-live flushes (default 900ms). */
  announceIntervalMs?: number;
  className?: string;
}

/**
 * Renders streamed AI prose while buffering screen-reader announcements
 * to sentence/interval boundaries instead of spamming per token.
 */
export function StreamingMarkdown({
  content,
  isStreaming = false,
  announceIntervalMs = 900,
  className = "",
}: StreamingMarkdownProps) {
  const [announced, setAnnounced] = useState(content);

  useEffect(() => {
    if (!isStreaming) {
      setAnnounced(content);
      return;
    }
    const timer = setInterval(() => {
      setAnnounced((prev) => (prev === content ? prev : content));
    }, announceIntervalMs);
    return () => clearInterval(timer);
  }, [content, isStreaming, announceIntervalMs]);

  return (
    <div className={className}>
      <div className="sr-only" aria-live="polite" aria-atomic="false">
        {announced}
      </div>
      <div aria-busy={isStreaming} className="whitespace-pre-wrap leading-relaxed">
        {content}
        {isStreaming ? (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-4 w-1.5 animate-pulse align-middle bg-[var(--accent)]"
          />
        ) : null}
      </div>
    </div>
  );
}
