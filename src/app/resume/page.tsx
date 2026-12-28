import type { Metadata } from "next";
import { ANALYTICS_EVENTS } from "@/lib/analytics-shared";
import { SITE } from "@/lib/site";
import { CASE_STUDIES } from "@/lib/work-data";

export const metadata: Metadata = {
  title: "Resume",
  description: `Clean single-column ATS-safe resume for ${SITE.name}, ${SITE.title} in ${SITE.location}.`,
  alternates: { canonical: `${SITE.url}/resume` },
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="border-b pb-6" style={{ borderColor: "var(--border)" }}>
        <h1 className="font-display text-4xl" style={{ color: "var(--ink)" }}>
          {SITE.name}
        </h1>
        <p className="mt-1 text-base font-medium" style={{ color: "var(--accent)" }}>
          {SITE.title} · {SITE.location}
        </p>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            data-track-event={ANALYTICS_EVENTS.outboundLinkClick}
            data-track-props={JSON.stringify({ destination: "linkedin", source: "resume" })}
          >
            LinkedIn
          </a>{" "}
          ·{" "}
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            data-track-event={ANALYTICS_EVENTS.outboundLinkClick}
            data-track-props={JSON.stringify({ destination: "github", source: "resume" })}
          >
            GitHub
          </a>{" "}
          ·{" "}
          <a
            href="/resume.json"
            className="underline"
            data-track-event={ANALYTICS_EVENTS.resumeJsonClick}
            data-track-props={JSON.stringify({ source: "resume" })}
          >
            JSON Resume
          </a>
        </p>
      </header>

      <section className="mt-8">
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
          {SITE.positioning} {SITE.experienceSummary}
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Selected Work &amp; Outcomes
        </h2>
        <ul className="mt-3 space-y-4 text-sm">
          {CASE_STUDIES.slice(0, 6).map((cs) => (
            <li key={cs.slug}>
              <p className="font-medium" style={{ color: "var(--ink)" }}>
                {cs.title} — <span style={{ color: "var(--accent)" }}>{cs.outcomeHighlight}</span>
              </p>
              <p className="mt-0.5 text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                {cs.summary}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Education
        </h2>
        <ul className="mt-2 space-y-1 text-sm" style={{ color: "var(--ink)" }}>
          <li>BFA in Photography — SUNY Purchase College</li>
          <li>Fine Art Residency — Yale Norfolk School of Art</li>
        </ul>
      </section>
    </div>
  );
}
