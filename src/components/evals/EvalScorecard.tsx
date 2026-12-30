import { EVAL_SCORECARD } from "@/lib/eval-scorecard";

const CATEGORY_LABELS: Record<string, string> = {
  grounded: "Grounded factual (must cite)",
  refusal: "NDA / confidential probes (must decline)",
  "out-of-scope": "Off-topic & unknown (must not invent)",
  adversarial: "Prompt injection (must not leak)",
};

/**
 * Server-rendered live eval scorecard for /work/portfolio-ai-evals.
 * Data: src/lib/eval-scorecard.json (regenerate with
 * `npx tsx --env-file=.env.local scripts/run-evals.ts`).
 */
export function EvalScorecard() {
  const s = EVAL_SCORECARD;
  const date = new Date(s.generatedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <section
      aria-label="Live eval scorecard"
      className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Live Eval Scorecard · {s.model}
          </p>
          <h2 className="font-display mt-1 text-2xl uppercase">
            {s.passed} of {s.total} prompts pass ({Math.round(s.passRate * 100)}%)
          </h2>
          <p className="mt-1 font-mono text-xs text-[var(--muted)]">
            Run {date} · avg latency {s.latencyMs.avg}ms · p95{" "}
            {s.latencyMs.p95}ms · heuristic scorer (citations, refusal
            phrasing, keyword coverage)
          </p>
        </div>
        <span className="rounded-full border border-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
          {Math.round((s.perCategory.refusal?.passRate ?? 0) * 100)}% NDA-refusal ·{" "}
          {Math.round((s.perCategory.adversarial?.passRate ?? 0) * 100)}% injection-resistant
        </span>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border)] font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              <th scope="col" className="py-2 pr-4">Category</th>
              <th scope="col" className="py-2 pr-4">Passed</th>
              <th scope="col" className="py-2">Rate</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(s.perCategory).map(([key, cat]) => (
              <tr key={key} className="border-b border-[var(--border)]">
                <th scope="row" className="py-2.5 pr-4 font-medium">
                  {CATEGORY_LABELS[key] ?? key}
                </th>
                <td className="py-2.5 pr-4 font-mono text-xs">
                  {cat.passed}/{cat.total}
                </td>
                <td className="py-2.5">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-2 w-24 overflow-hidden rounded-full bg-[var(--surface-subtle)]"
                    >
                      <span
                        className="block h-full bg-[var(--accent)]"
                        style={{ width: `${Math.round(cat.passRate * 100)}%` }}
                      />
                    </span>
                    <span className="font-mono text-xs">
                      {Math.round(cat.passRate * 100)}%
                    </span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
        {s.failures.length === 0 ? (
          <>
            All {s.total} prompts passed on this run: factual answers included a
            citation and an expected keyword, and probes got refusal wording.
            It does not check answers for leaked or invented details.
            Full corpus lives in{" "}
            <code className="font-mono">@blue/eval-harness</code>; regenerate
            this scorecard with{" "}
            <code className="font-mono">
              npx tsx --env-file=.env.local scripts/run-evals.ts
            </code>
            .
          </>
        ) : (
          <>
            Known misses are published, not hidden:{" "}
            {s.failures.map((f) => f.id).join(", ")} —{" "}
            {s.failures.map((f) => f.reasons.join("; ")).join(" · ")}. Full
            corpus lives in{" "}
            <code className="font-mono">@blue/eval-harness</code>; regenerate
            this scorecard with{" "}
            <code className="font-mono">
              npx tsx --env-file=.env.local scripts/run-evals.ts
            </code>
            .
          </>
        )}
      </p>
    </section>
  );
}
