"use client";

import * as Popover from "@radix-ui/react-popover";

export interface CitationPopoverProps {
  index: number;
  title: string;
  excerpt: string;
  href: string;
}

/**
 * Keyboard-focusable inline source citation pill with quote preview.
 */
export function CitationPopover({
  index,
  title,
  excerpt,
  href,
}: CitationPopoverProps) {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          type="button"
          aria-label={`Citation ${index}: ${title}`}
          className="mx-0.5 inline-flex items-center rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)] transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
        >
          [{index}]
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          sideOffset={6}
          className="z-50 w-72 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 text-sm text-[var(--ink)] shadow-lg outline-none"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Source [{index}]
          </p>
          <p className="mt-1 font-semibold">{title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
            &ldquo;{excerpt}&rdquo;
          </p>
          <a
            href={href}
            className="mt-2.5 inline-block text-xs font-medium text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
          >
            Open source →
          </a>
          <Popover.Arrow className="fill-[var(--surface)]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
