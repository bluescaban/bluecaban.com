"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ConfidenceBadge,
  ErrorRecoveryBanner,
} from "../../../packages/signal-ui/src";
import {
  KOTOFLOW_CARDS,
  assignVariant,
  buildOptions,
  gradeAnswer,
  orderForAdaptive,
  whyThisCard,
  type ExperimentVariant,
  type GradeResult,
  type KotoCard,
  type ReviewEvent,
} from "@/lib/kotoflow-data";

type Phase = "onboarding" | "drill" | "summary";

async function capture(event: string, props: Record<string, unknown>) {
  try {
    const posthog = (await import("posthog-js")).default;
    if (typeof window !== "undefined" && posthog?.capture) {
      posthog.capture(event, props);
    }
  } catch {
    // Analytics must never block the drill.
  }
}

function speak(text: string) {
  try {
    if (!("speechSynthesis" in window)) return false;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.85;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function KotoflowDemo() {
  const [phase, setPhase] = useState<Phase>("onboarding");
  const [variant, setVariant] = useState<ExperimentVariant>("adaptive");
  const [topic, setTopic] = useState<KotoCard["topic"]>("daily");
  const [deck, setDeck] = useState<KotoCard[]>([]);
  const [index, setIndex] = useState(0);
  const [reviews, setReviews] = useState<ReviewEvent[]>([]);
  const [weaknesses, setWeaknesses] = useState<Record<string, number>>({});
  const [typed, setTyped] = useState("");
  const [feedback, setFeedback] = useState<GradeResult | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const [showWhy, setShowWhy] = useState(false);
  const [showRomaji, setShowRomaji] = useState(false);
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    // Sticky assignment: PostHog flag wins when present, else localStorage,
    // else deterministic hash of a persisted visitor id.
    async function resolveVariant() {
      try {
        const posthog = (await import("posthog-js")).default;
        const flag = posthog?.getFeatureFlag?.("kotoflow-adaptive");
        if (flag === true || flag === "true") {
          setVariant("adaptive");
          return;
        }
        if (flag === false || flag === "false") {
          setVariant("static");
          return;
        }
      } catch {
        // fall through to local assignment
      }
      const stored = window.localStorage.getItem("kotoflow-variant");
      if (stored === "static" || stored === "adaptive") {
        setVariant(stored);
        return;
      }
      let visitorId = window.localStorage.getItem("kotoflow-visitor");
      if (!visitorId) {
        visitorId = crypto.randomUUID();
        window.localStorage.setItem("kotoflow-visitor", visitorId);
      }
      const assigned = assignVariant(visitorId);
      window.localStorage.setItem("kotoflow-variant", assigned);
      setVariant(assigned);
    }
    void resolveVariant();
  }, []);

  const card = deck[index];
  const options = useMemo(
    () => (card ? buildOptions(card, index + reviews.length) : []),
    [card, index, reviews.length]
  );

  function startDrill() {
    const pool = KOTOFLOW_CARDS.filter(
      (c) => c.topic === topic || c.difficulty === 1
    );
    const ordered =
      variant === "adaptive"
        ? orderForAdaptive(pool, weaknesses)
        : pool;
    setDeck(ordered.slice(0, 8));
    setReviews([]);
    setIndex(0);
    setFeedback(null);
    setTyped("");
    setShowWhy(false);
    startedAtRef.current = Date.now();
    setPhase("drill");
    void capture("kotoflow_onboarding_complete", { variant, goalTopic: topic });
  }

  function recordReview(passed: boolean, tier: GradeResult["tier"], mode: ReviewEvent["mode"]) {
    if (!card) return;
    const event: ReviewEvent = {
      cardId: card.id,
      mode,
      passed,
      tier,
      durationMs: Date.now() - startedAtRef.current,
    };
    setReviews((prev) => [...prev, event]);
    if (!passed) {
      setWeaknesses((prev) => ({
        ...prev,
        [card.topic]: (prev[card.topic] ?? 0) + 1,
        [card.id]: (prev[card.id] ?? 0) + 1,
      }));
    }
    void capture("kotoflow_review", { variant, ...event });
    startedAtRef.current = Date.now();
  }

  function submitTyped() {
    if (!card || feedback) return;
    const result = gradeAnswer(typed, card);
    setFeedback(result);
    recordReview(result.passed, result.tier, "type");
  }

  function submitTap(choice: KotoCard) {
    if (!card || feedback) return;
    const correct = choice.id === card.id;
    const result: GradeResult = correct
      ? { tier: "clear", passed: true, hint: "Clear — that matches naturally." }
      : {
          tier: "needs-work",
          passed: false,
          hint: `Not quite — “${card.kana}” means “${card.english}”. You’ll see it again soon.`,
        };
    setFeedback(result);
    recordReview(result.passed, result.tier, "tap");
  }

  function startListening() {
    const SpeechRecognitionCtor =
      (window as unknown as Record<string, unknown>).SpeechRecognition ??
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      setMicError(
        "Voice input isn't available in this browser — type your answer instead. Tap drills always work."
      );
      return;
    }
    try {
      const recognition = new (SpeechRecognitionCtor as new () => {
        lang: string;
        interimResults: boolean;
        onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        start: () => void;
      })();
      recognition.lang = "ja-JP";
      recognition.interimResults = false;
      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setTyped(transcript);
        setMicError(null);
      };
      recognition.onerror = () =>
        setMicError(
          "Microphone didn't catch that (noise or permission). Type your answer instead — same drill, no penalty."
        );
      recognition.start();
    } catch {
      setMicError("Voice input failed to start — typing works just as well.");
    }
  }

  function next() {
    setFeedback(null);
    setTyped("");
    setShowRomaji(false);
    setShowWhy(false);
    setMicError(null);
    if (index + 1 >= deck.length) {
      setPhase("summary");
      void capture("kotoflow_drill_complete", {
        variant,
        reviewed: reviews.length + (feedback ? 1 : 0),
        passed: reviews.filter((r) => r.passed).length,
      });
    } else {
      setIndex((i) => i + 1);
    }
  }

  const passedCount = reviews.filter((r) => r.passed).length;

  if (phase === "summary") {
    return (
      <section
        aria-label="KotoFlow drill summary"
        className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
          Drill complete · Variant {variant === "adaptive" ? "B — Adaptive" : "A — Static"}
        </p>
        <h3 className="font-display mt-2 text-3xl uppercase">
          {passedCount} of {reviews.length} clear
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
          {variant === "adaptive"
            ? "Missed cards will resurface sooner in your adaptive path; clears graduate to longer gaps."
            : "The static deck rotates in fixed order — KotoFlow's adaptive variant personalizes this spacing per learner."}
        </p>
        <button
          type="button"
          onClick={() => setPhase("onboarding")}
          className="mt-5 inline-flex h-11 items-center rounded-full bg-[var(--accent)] px-6 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
        >
          Drill again
        </button>
      </section>
    );
  }

  if (phase === "drill" && card) {
    return (
      <section
        aria-label="KotoFlow practice drill"
        className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            Card {index + 1} of {deck.length} · Variant{" "}
            {variant === "adaptive" ? "B — Adaptive" : "A — Static"}
          </p>
          <ConfidenceBadge
            level={feedback?.tier === "clear" ? "high" : feedback ? "medium" : "uncertain"}
            rationale="Forgiving grader: exact = clear, near-miss = close."
          />
        </div>

        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--surface-subtle)]"
          role="progressbar"
          aria-valuenow={index}
          aria-valuemax={deck.length}
          aria-label="Drill progress"
        >
          <div
            className="h-full bg-[var(--accent)] transition-all"
            style={{ width: `${(index / deck.length) * 100}%` }}
          />
        </div>

        <div className="mt-6 text-center">
          <p className="font-display text-5xl sm:text-6xl">{card.kana}</p>
          {variant === "static" || showRomaji ? (
            <p className="mt-2 font-mono text-sm text-[var(--muted)]">
              {card.romaji} · {card.english}
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setShowRomaji(true)}
              className="mt-2 font-mono text-xs text-[var(--muted)] underline underline-offset-2 hover:text-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              Show romaji hint
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => speak(card.kana)}
            className="inline-flex h-10 items-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            Listen (ja-JP)
          </button>
          <button
            type="button"
            onClick={() => setShowWhy((v) => !v)}
            aria-expanded={showWhy}
            className="inline-flex h-10 items-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
          >
            Why this card?
          </button>
        </div>

        {showWhy ? (
          <p
            role="status"
            className="mx-auto mt-4 max-w-lg rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-center text-xs leading-relaxed text-[var(--muted)]"
          >
            {whyThisCard(card, variant, weaknesses)}
          </p>
        ) : null}

        {micError ? (
          <div className="mt-4">
            <ErrorRecoveryBanner
              title="Voice unavailable — tap mode engaged"
              message={micError}
              actionLabel="Got it"
              onRetry={() => setMicError(null)}
            />
          </div>
        ) : null}

        {variant === "adaptive" ? (
          <form
            className="mx-auto mt-6 max-w-md"
            onSubmit={(e) => {
              e.preventDefault();
              submitTyped();
            }}
          >
            <label
              htmlFor="kotoflow-answer"
              className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
            >
              Type or speak the romaji
            </label>
            <div className="mt-2 flex gap-2">
              <input
                id="kotoflow-answer"
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                disabled={!!feedback}
                placeholder="e.g. gakkou"
                className="min-w-0 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-3 text-sm focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-60"
              />
              <button
                type="button"
                onClick={startListening}
                disabled={!!feedback}
                className="inline-flex h-11 shrink-0 items-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-50"
              >
                Speak
              </button>
              <button
                type="submit"
                disabled={!!feedback || typed.trim().length === 0}
                className="inline-flex h-11 shrink-0 items-center rounded-full bg-[var(--accent)] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-50"
              >
                Check
              </button>
            </div>
            <p className="mt-2 text-center font-mono text-[11px] text-[var(--muted)]">
              Forgiving grading: near-misses count as &ldquo;close&rdquo;, never a dead end.
            </p>
          </form>
        ) : (
          <div className="mx-auto mt-6 grid max-w-md gap-2">
            <p className="text-center font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              What does this mean? (tap)
            </p>
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                disabled={!!feedback}
                onClick={() => submitTap(option)}
                className="rounded-full border border-[var(--border)] px-4 py-3 text-sm transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-70"
                style={
                  feedback && option.id === card.id
                    ? { borderColor: "var(--accent)", color: "var(--accent)", fontWeight: 600 }
                    : undefined
                }
              >
                {option.english}
              </button>
            ))}
          </div>
        )}

        {feedback ? (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mt-5 max-w-md rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-center text-sm"
          >
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {feedback.tier === "clear"
                ? "Clear"
                : feedback.tier === "close"
                  ? "Close — counts as a pass"
                  : "Keep going"}
            </p>
            <p className="mt-1.5 leading-relaxed">{feedback.hint}</p>
            <button
              type="button"
              onClick={next}
              className="mt-3 inline-flex h-10 items-center rounded-full bg-[var(--accent)] px-5 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            >
              {index + 1 >= deck.length ? "See summary" : "Next card"}
            </button>
          </div>
        ) : null}
      </section>
    );
  }

  return (
    <section
      aria-label="KotoFlow onboarding"
      className="my-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
        Live demo · PostHog A/B test instrumented
      </p>
      <h3 className="font-display mt-1 text-3xl uppercase">
        Voice-first Japanese, forgiving by design
      </h3>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono text-xs">
          Assigned: Variant {variant === "adaptive" ? "B — Adaptive (voice + type)" : "A — Static (tap deck)"}
        </span>
        <span className="font-mono text-xs text-[var(--muted)]">
          Sticky per visitor · flag <code>kotoflow-adaptive</code> overrides when set
        </span>
      </div>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
        Pick a goal topic, then run an 8-card drill. Variant A is a static
        JLPT N5 tap deck; Variant B is voice-calibrated and adaptive —
        misses resurface sooner, near-misses count as &ldquo;close&rdquo;,
        and &ldquo;Why this card?&rdquo; explains every pick.
      </p>

      <fieldset className="mt-5">
        <legend className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
          Goal topic
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(
            [
              { id: "daily", label: "Daily life" },
              { id: "food", label: "Food & drink" },
              { id: "travel", label: "Travel" },
              { id: "greetings", label: "Greetings" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={topic === t.id}
              onClick={() => setTopic(t.id)}
              className="rounded-full border border-[var(--border)] px-4 py-2 text-sm transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              style={
                topic === t.id
                  ? { borderColor: "var(--accent)", color: "var(--accent)", fontWeight: 600 }
                  : undefined
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        onClick={startDrill}
        className="mt-6 inline-flex h-12 items-center rounded-full bg-[var(--accent)] px-7 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
      >
        Start 8-card drill
      </button>
    </section>
  );
}
