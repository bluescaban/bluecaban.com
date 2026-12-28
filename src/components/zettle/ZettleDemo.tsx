"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CitationPopover,
  ConfidenceBadge,
  ErrorRecoveryBanner,
  FeedbackBar,
  PromptComposer,
  StreamingMarkdown,
  ToolCallAccordion,
} from "../../../packages/signal-ui/src";
import {
  LOW_CONFIDENCE_MESSAGE,
  SUGGESTED_QUESTIONS,
  classifyConfidence,
  composeRollup,
  retrieveUpdates,
  type RetrievalHit,
  type ZettleConfidence,
} from "@/lib/zettle-data";

interface Turn {
  question: string;
  answer: string;
  hits: RetrievalHit[];
  confidence: ZettleConfidence;
}

export function ZettleDemo() {
  const [turn, setTurn] = useState<Turn | null>(null);
  const [streamed, setStreamed] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [toolStatus, setToolStatus] = useState<"running" | "success" | "error">(
    "success"
  );
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const lowConfidenceHits: RetrievalHit[] = useMemo(() => {
    // Citation targets for the grounded fallback sentences in the
    // low-confidence message: pricing decision [1], hiring plan [2].
    const pricing = retrieveUpdates("pricing seat plan");
    const hiring = retrieveUpdates("hiring plan q1");
    return [pricing[0], hiring[0]].filter(Boolean) as RetrievalHit[];
  }, []);

  useEffect(
    () => () => {
      if (timerRef.current) clearInterval(timerRef.current);
    },
    []
  );

  function ask(question: string) {
    const hits = retrieveUpdates(question);
    const confidence = classifyConfidence(hits);
    const degraded = confidence === "low";
    const answer = degraded
      ? LOW_CONFIDENCE_MESSAGE
      : composeRollup(hits);
    const displayHits = degraded ? lowConfidenceHits : hits.slice(0, 3);

    setTurn({ question, answer, hits: displayHits, confidence });
    setToolStatus("running");
    setStreamed("");
    setStreaming(true);

    const words = answer.split(" ");
    let index = 0;
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      index += 3;
      setStreamed(words.slice(0, index).join(" "));
      if (index >= words.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setStreamed(answer);
        setStreaming(false);
        setToolStatus(degraded ? "error" : "success");
      }
    }, 40);
  }

  const degraded = turn?.confidence === "low";

  return (
    <section
      aria-label="Zettle synthetic RAG demo"
      className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="border-b border-[var(--border)] pb-4">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Public Demo — Synthetic Kestrel Labs data
        </p>
        <h3 className="font-display mt-1 text-2xl uppercase">
          Team second brain, with citations
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
          Ask a question; the demo retrieves from six synthetic team updates,
          streams a cited rollup, and — when retrieval confidence is low —
          degrades gracefully instead of inventing an answer.
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Try:
        </span>
        {SUGGESTED_QUESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => ask(q)}
            className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            {q}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <PromptComposer
          placeholder="Ask the synthetic team brain…"
          maxChars={240}
          busy={streaming}
          onSubmit={ask}
        />
      </div>

      {turn ? (
        <div className="mt-5 space-y-4">
          <p className="text-sm text-[var(--muted)]">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              You asked:{" "}
            </span>
            {turn.question}
          </p>

          <ToolCallAccordion
            toolName="retrieve_team_updates"
            status={toolStatus}
            summary={
              degraded
                ? "No source cleared the confidence threshold"
                : `Matched ${turn.hits.length} synthetic update${turn.hits.length === 1 ? "" : "s"}`
            }
            detail={JSON.stringify(
              {
                query: turn.question,
                hits: turn.hits.map((h) => ({
                  doc: h.doc.id,
                  team: h.doc.team,
                  score: h.score,
                })),
                confidence: turn.confidence,
              },
              null,
              2
            )}
          />

          {degraded ? (
            <ErrorRecoveryBanner
              title="Low-confidence retrieval — degraded gracefully"
              message="No invented answer. Showing only verified fallback facts with citations."
              actionLabel="Ask a grounded question"
              onRetry={() => ask("What did the team decide about pricing?")}
            />
          ) : null}

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                Cited rollup
              </span>
              <ConfidenceBadge
                level={
                  turn.confidence === "high"
                    ? "high"
                    : turn.confidence === "medium"
                      ? "medium"
                      : "low"
                }
                rationale={`Retrieval confidence: ${turn.confidence} over ${turn.hits.length} hit(s).`}
              />
            </div>
            <StreamingMarkdown content={streamed} isStreaming={streaming} />
            <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-[var(--muted)]">
              <span>Sources:</span>
              {turn.hits.map((hit, i) => (
                <CitationPopover
                  key={hit.doc.id}
                  index={i + 1}
                  title={`${hit.doc.team} · ${hit.doc.author} · ${hit.doc.date} — ${hit.doc.title}`}
                  excerpt={hit.doc.excerpt}
                  href="/work/zettle"
                />
              ))}
            </div>
            <div className="mt-3 border-t border-[var(--border)] pt-3">
              <FeedbackBar />
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-5 text-sm text-[var(--muted)]">
          No question asked yet — try “What did the team decide about
          pricing?” or the intentionally ungrounded revenue-forecast probe to
          see graceful degradation.
        </p>
      )}

    </section>
  );
}
