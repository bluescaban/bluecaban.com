"use client";

export interface CommandPaletteAction {
  id: string;
  label: string;
  shortcut?: string;
  onSelect: () => void;
}

export interface CommandPaletteProps {
  label?: string;
  actions: CommandPaletteAction[];
}

/**
 * Keyboard-first quick-action list with visible shortcut hints.
 */
export function CommandPalette({
  label = "Quick actions",
  actions,
}: CommandPaletteProps) {
  return (
    <nav
      aria-label={label}
      className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2 text-sm"
    >
      <p className="px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
        {label}
      </p>
      <ul className="mt-1 space-y-1">
        {actions.map((action) => (
          <li key={action.id}>
            <button
              type="button"
              onClick={action.onSelect}
              className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs text-[var(--ink)] transition hover:bg-[var(--surface-subtle)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              <span>{action.label}</span>
              {action.shortcut ? (
                <kbd className="rounded border border-[var(--border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                  {action.shortcut}
                </kbd>
              ) : null}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
