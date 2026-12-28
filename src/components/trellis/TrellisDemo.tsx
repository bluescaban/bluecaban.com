"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ApprovalCard,
  ConfidenceBadge,
  StreamingMarkdown,
} from "../../../packages/signal-ui/src";
import {
  BENEFIT_PACKS,
  DEMO_PARTNER,
  RECOMMENDER_SCRIPT,
  TRELLIS_PRODUCTS,
  TRELLIS_RESELLERS,
  eligibilityExplanation,
  packEligibility,
  usd,
  type BenefitPack,
} from "@/lib/trellis-demo-data";

function useScriptedStream() {
  const [streamed, setStreamed] = useState("");
  const [streaming, setStreaming] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function stop() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setStreaming(false);
  }

  function play(fullText: string) {
    stop();
    const words = fullText.split(" ");
    let index = 0;
    setStreamed("");
    setStreaming(true);
    timerRef.current = setInterval(() => {
      index += 3;
      setStreamed(words.slice(0, index).join(" "));
      if (index >= words.length) {
        stop();
        setStreamed(fullText);
      }
    }, 45);
  }

  useEffect(() => stop, []);

  return { streamed, streaming, play, stop };
}

export function TrellisDemo() {
  const [resetKey, setResetKey] = useState(0);
  const [tab, setTab] = useState<"sales" | "benefits">("sales");

  return (
    <section
      aria-label="Trellis Partner Hub interactive clean-room demo"
      className="my-10 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[var(--accent)] px-5 py-3 text-white">
        <p className="font-mono text-xs uppercase tracking-wider">
          Public Demo — Clean-room agentic commerce prototype using synthetic
          Trellis Cloud data
        </p>
        <button
          type="button"
          onClick={() => {
            setResetKey((k) => k + 1);
            setTab("sales");
          }}
          className="rounded-full border border-white/50 px-3 py-1.5 font-mono text-xs uppercase tracking-wider transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none"
        >
          Reset demo
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Demo scenarios"
        className="flex gap-2 border-b border-[var(--border)] px-5 pt-4"
      >
        {(
          [
            { id: "sales", label: "Sales recommender → quote" },
            { id: "benefits", label: "Benefits checkout & eligibility" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className="rounded-t-lg px-3 py-2 font-mono text-xs uppercase tracking-wider transition focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
            style={
              tab === t.id
                ? {
                    backgroundColor: "var(--surface-subtle)",
                    color: "var(--accent)",
                    fontWeight: 600,
                  }
                : { color: "var(--muted)" }
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-6" key={resetKey}>
        {tab === "sales" ? <SalesScenario /> : <BenefitsScenario />}
      </div>
    </section>
  );
}

function SalesScenario() {
  const { streamed, streaming, play } = useScriptedStream();
  const [selectedId, setSelectedId] = useState(TRELLIS_RESELLERS[0].id);
  const [seats, setSeats] = useState(240);
  const [discountPct, setDiscountPct] = useState(5);
  const [termMonths, setTermMonths] = useState<12 | 24 | 36>(24);
  const [quotePlaced, setQuotePlaced] = useState(false);

  const reseller =
    TRELLIS_RESELLERS.find((r) => r.id === selectedId) ?? TRELLIS_RESELLERS[0];
  const product =
    TRELLIS_PRODUCTS.find((p) => p.id === reseller.recommendedProductId) ??
    TRELLIS_PRODUCTS[0];

  const pricing = useMemo(() => {
    const listMonthly = seats * product.pricePerSeatMo;
    const discountMonthly = (listMonthly * discountPct) / 100;
    const monthly = listMonthly - discountMonthly;
    const termTotal = monthly * termMonths;
    return { listMonthly, discountMonthly, monthly, termTotal };
  }, [seats, product, discountPct, termMonths]);

  function selectReseller(id: string) {
    const next = TRELLIS_RESELLERS.find((r) => r.id === id);
    if (!next) return;
    setSelectedId(id);
    setSeats(next.seats);
    setQuotePlaced(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl uppercase">
            AI-ranked sales opportunities
          </h3>
          <p className="mt-0.5 text-xs text-[var(--muted)]">
            {DEMO_PARTNER.name} · {DEMO_PARTNER.tier} tier ·{" "}
            {usd(DEMO_PARTNER.channelRevenue)} annual channel revenue · 5
            resellers
          </p>
        </div>
        <button
          type="button"
          onClick={() => play(RECOMMENDER_SCRIPT)}
          disabled={streaming}
          className="inline-flex h-10 items-center rounded-full bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none disabled:opacity-50"
        >
          {streaming ? "Streaming…" : "Run recommender"}
        </button>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
        {streamed ? (
          <StreamingMarkdown content={streamed} isStreaming={streaming} />
        ) : (
          <p className="text-[var(--muted)]">
            Scripted recommender (zero-cost deterministic stream). Run it to
            see ranked opportunities with grounded signals.
          </p>
        )}
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {TRELLIS_RESELLERS.map((r) => {
          const p =
            TRELLIS_PRODUCTS.find((x) => x.id === r.recommendedProductId) ??
            TRELLIS_PRODUCTS[0];
          const active = r.id === selectedId;
          return (
            <button
              key={r.id}
              type="button"
              aria-pressed={active}
              onClick={() => selectReseller(r.id)}
              className="rounded-xl border p-3.5 text-left text-xs transition focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
              style={{
                borderColor: active
                  ? "var(--accent)"
                  : "var(--border)",
                backgroundColor: active
                  ? "var(--surface-subtle)"
                  : "var(--surface)",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--ink)]">
                  {r.name}
                </span>
                <span className="rounded-full bg-[var(--accent)] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                  {r.fitScore}
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed text-[var(--muted)]">
                {r.signal}
              </p>
              <p className="mt-2 font-mono text-[var(--accent)]">
                → {p.name} · {usd(p.pricePerSeatMo)}/seat/mo
              </p>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-[var(--border)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display text-lg uppercase">
            Deal calculator — {reseller.name}
          </h4>
          <ConfidenceBadge
            level="high"
            rationale="Deterministic pricing over synthetic fixtures."
          />
        </div>

        <div className="mt-4 grid gap-5 sm:grid-cols-3">
          <div>
            <label
              htmlFor="trellis-seats"
              className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
            >
              Seats: {seats}
            </label>
            <input
              id="trellis-seats"
              type="range"
              min={10}
              max={500}
              step={5}
              value={seats}
              onChange={(e) => {
                setSeats(Number(e.target.value));
                setQuotePlaced(false);
              }}
              className="mt-2 w-full accent-[var(--accent)]"
            />
          </div>
          <div>
            <label
              htmlFor="trellis-discount"
              className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]"
            >
              Partner discount: {discountPct}%
            </label>
            <input
              id="trellis-discount"
              type="range"
              min={0}
              max={20}
              step={1}
              value={discountPct}
              onChange={(e) => {
                setDiscountPct(Number(e.target.value));
                setQuotePlaced(false);
              }}
              className="mt-2 w-full accent-[var(--accent)]"
            />
          </div>
          <fieldset>
            <legend className="font-mono text-xs uppercase tracking-wider text-[var(--muted)]">
              Term
            </legend>
            <div className="mt-2 flex gap-1.5">
              {([12, 24, 36] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={termMonths === m}
                  onClick={() => {
                    setTermMonths(m);
                    setQuotePlaced(false);
                  }}
                  className="rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-xs transition hover:border-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
                  style={
                    termMonths === m
                      ? {
                          borderColor: "var(--accent)",
                          color: "var(--accent)",
                          fontWeight: 600,
                        }
                      : { color: "var(--muted)" }
                  }
                >
                  {m} mo
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <dl className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs sm:grid-cols-4">
          <div className="rounded-lg bg-[var(--surface-subtle)] p-3">
            <dt className="text-[var(--muted)]">List / mo</dt>
            <dd className="mt-1 text-sm font-semibold">
              {usd(pricing.listMonthly)}
            </dd>
          </div>
          <div className="rounded-lg bg-[var(--surface-subtle)] p-3">
            <dt className="text-[var(--muted)]">Discount</dt>
            <dd className="mt-1 text-sm font-semibold text-[var(--accent)]">
              −{usd(pricing.discountMonthly)}
            </dd>
          </div>
          <div className="rounded-lg bg-[var(--surface-subtle)] p-3">
            <dt className="text-[var(--muted)]">Net / mo</dt>
            <dd className="mt-1 text-sm font-semibold">
              {usd(pricing.monthly)}
            </dd>
          </div>
          <div className="rounded-lg bg-[var(--surface-subtle)] p-3">
            <dt className="text-[var(--muted)]">Term total</dt>
            <dd className="mt-1 text-sm font-semibold">
              {usd(pricing.termTotal)}
            </dd>
          </div>
        </dl>
      </div>

      {quotePlaced ? (
        <div
          role="status"
          className="rounded-xl border border-[var(--accent)] bg-[var(--surface-subtle)] p-4 text-sm"
        >
          <p className="font-semibold text-[var(--accent)]">
            Quote approved &amp; placed (synthetic)
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {product.name} for {reseller.name} — {seats} seats at{" "}
            {usd(pricing.monthly)}/mo over {termMonths} months. In production
            this state requires the human diff approval above; countersign to
            continue exploring.
          </p>
        </div>
      ) : (
        <ApprovalCard
          key={`${reseller.id}-${seats}-${discountPct}-${termMonths}`}
          title={`Approve quote — ${reseller.name}`}
          summary="AI recommends, humans approve money. Review every changed number before anything is committed."
          diff={[
            {
              label: "Product",
              before: "Current plan",
              after: product.name,
            },
            { label: "Seats", before: String(reseller.seats), after: String(seats) },
            {
              label: "Monthly",
              before: usd(reseller.currentArr / 12),
              after: usd(pricing.monthly),
            },
            {
              label: "Term total",
              before: "—",
              after: `${usd(pricing.termTotal)} (${termMonths} mo)`,
            },
          ]}
          onApprove={() => setQuotePlaced(true)}
        />
      )}
    </div>
  );
}

function BenefitsScenario() {
  const { streamed, streaming, play } = useScriptedStream();
  const [checkoutPack, setCheckoutPack] = useState<BenefitPack | null>(null);
  const [placedPack, setPlacedPack] = useState<BenefitPack | null>(null);

  return (
    <div className="space-y-5">
      <div>
        <h3 className="font-display text-xl uppercase">
          Trellis Partner Benefit Packs
        </h3>
        <p className="mt-0.5 text-xs text-[var(--muted)]">
          Eligibility is evaluated live against {DEMO_PARTNER.name}&rsquo;s{" "}
          {DEMO_PARTNER.tier} tier and{" "}
          {usd(DEMO_PARTNER.channelRevenue)} channel revenue.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {BENEFIT_PACKS.map((pack) => {
          const { eligible } = packEligibility(pack);
          return (
            <div
              key={pack.id}
              className="flex flex-col rounded-xl border border-[var(--border)] p-4 text-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <h4 className="font-display text-lg uppercase">{pack.name}</h4>
                <span
                  className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase"
                  style={{
                    backgroundColor: eligible
                      ? "var(--accent)"
                      : "var(--surface-subtle)",
                    color: eligible ? "#ffffff" : "var(--muted)",
                    border: "1px solid var(--border)",
                  }}
                >
                  {eligible ? "Eligible" : "Not eligible"}
                </span>
              </div>
              <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--muted)]">
                {pack.blurb}
              </p>
              <p className="mt-3 font-mono text-sm font-semibold">
                {usd(pack.monthlyPrice)}
                <span className="text-xs font-normal text-[var(--muted)]">
                  /mo
                </span>
              </p>
              <p className="mt-1 font-mono text-[11px] text-[var(--muted)]">
                Requires {pack.requiredTier} tier
                {pack.requiredRevenue > 0
                  ? ` · ${usd(pack.requiredRevenue)} revenue`
                  : ""}
              </p>
              {eligible ? (
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutPack(pack);
                    setPlacedPack(null);
                  }}
                  className="mt-3 inline-flex h-10 items-center justify-center rounded-full bg-[var(--accent)] px-4 font-mono text-xs font-semibold uppercase tracking-wider text-white transition hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
                >
                  Buy now
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => play(eligibilityExplanation(pack))}
                  className="mt-3 inline-flex h-10 items-center justify-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
                >
                  Why am I not eligible?
                </button>
              )}
            </div>
          );
        })}
      </div>

      {streamed ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 text-sm">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              Eligibility explanation (rule-backed)
            </span>
            <ConfidenceBadge
              level="high"
              rationale="Deterministic rules over synthetic partner fixtures."
            />
          </div>
          <StreamingMarkdown content={streamed} isStreaming={streaming} />
        </div>
      ) : null}

      {placedPack && !checkoutPack ? (
        <div
          role="status"
          className="rounded-xl border border-[var(--accent)] bg-[var(--surface-subtle)] p-4 text-sm"
        >
          <p className="font-semibold text-[var(--accent)]">
            Order placed — {placedPack.name} (synthetic)
          </p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {usd(placedPack.monthlyPrice)}/mo would bill to Cascadia Channel
            Group&rsquo;s mock billing profile after human approval. No real
            charge exists in this clean-room demo.
          </p>
        </div>
      ) : checkoutPack ? (
        <ApprovalCard
          key={checkoutPack.id}
          title={`Confirm ${checkoutPack.name} purchase`}
          summary="Explicit human-in-the-loop confirmation — the AI never places this order on its own."
          diff={[
            {
              label: "Pack",
              before: "None",
              after: checkoutPack.name,
            },
            {
              label: "Monthly",
              before: "$0",
              after: usd(checkoutPack.monthlyPrice),
            },
            {
              label: "Annual",
              before: "—",
              after: usd(checkoutPack.monthlyPrice * 12),
            },
            {
              label: "Billing",
              before: "—",
              after: "Mock profile · Cascadia Channel Group",
            },
          ]}
          onApprove={() => {
            setPlacedPack(checkoutPack);
            setCheckoutPack(null);
          }}
          onReject={() => setCheckoutPack(null)}
        />
      ) : null}
    </div>
  );
}
