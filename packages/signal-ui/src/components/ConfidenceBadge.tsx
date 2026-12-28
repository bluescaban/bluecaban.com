export type ConfidenceLevel = "high" | "medium" | "low" | "uncertain";

export interface ConfidenceBadgeProps {
  level: ConfidenceLevel;
  rationale?: string;
}

const CONFIG: Record<ConfidenceLevel, { label: string; dot: string }> = {
  high: { label: "High confidence", dot: "#1e4d3b" },
  medium: { label: "Medium confidence", dot: "#92400e" },
  low: { label: "Low confidence — verify", dot: "#b91c1c" },
  uncertain: { label: "Uncertain — insufficient source data", dot: "#525b55" },
};

export function ConfidenceBadge({ level, rationale }: ConfidenceBadgeProps) {
  const { label, dot } = CONFIG[level];
  return (
    <span
      title={rationale}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--ink)]"
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: dot }}
      />
      <span>{label}</span>
    </span>
  );
}
