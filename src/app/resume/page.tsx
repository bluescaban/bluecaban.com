import type { Metadata } from "next";
import { EDUCATION, EXPERIENCE, RESUME_FILES, RESUME_SUMMARY, SKILLS } from "@/lib/resume-data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description: `Clean single-column ATS-safe resume for ${SITE.name}, ${SITE.title} in ${SITE.location}.`,
  alternates: { canonical: `${SITE.url}/resume` },
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <header
        className="flex flex-wrap items-start justify-between gap-4 border-b pb-6"
        style={{ borderColor: "var(--ink)" }}
      >
        <div>
          <h1 className="font-display text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
            {SITE.name}
          </h1>
          <p className="mt-1 text-base font-medium" style={{ color: "var(--accent)" }}>
            {SITE.title} · {SITE.location}
          </p>
          <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
            <a href={`mailto:${SITE.email}`} className="underline">
              {SITE.email}
            </a>{" "}
            ·{" "}
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              LinkedIn
            </a>{" "}
            ·{" "}
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              GitHub
            </a>{" "}
            ·{" "}
            <a href="/resume.json" className="underline">
              JSON Resume
            </a>
          </p>
        </div>

        <div className="flex flex-wrap gap-2 print:hidden">
          <a
            href={RESUME_FILES.pdf}
            download
            className="font-mono-tabular border px-4 py-2 text-xs font-medium text-white transition-transform active:scale-98"
            style={{ backgroundColor: "var(--accent)", borderColor: "var(--accent)" }}
          >
            Download PDF
          </a>
          <a
            href={RESUME_FILES.docx}
            download
            className="font-mono-tabular border px-4 py-2 text-xs font-medium transition-transform active:scale-98"
            style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
          >
            Download DOCX
          </a>
        </div>
      </header>

      <section className="mt-8">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Summary
        </h2>
        <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
          {RESUME_SUMMARY}
        </p>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Experience
        </h2>
        <div className="mt-4 space-y-10">
          {EXPERIENCE.map((job) => (
            <div key={job.company}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold" style={{ color: "var(--ink)" }}>
                  {job.role} · {job.company}
                </h3>
                <span className="font-mono-tabular text-xs" style={{ color: "var(--muted)" }}>
                  {job.dates}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {job.summary}
              </p>

              <div className="mt-4 space-y-4">
                {job.highlights.map((block) => (
                  <div key={block.heading}>
                    <h4 className="text-sm font-semibold" style={{ color: "var(--ink)" }}>
                      {block.heading}
                    </h4>
                    <ul
                      className="mt-1.5 list-disc space-y-1.5 pl-5 text-sm leading-relaxed"
                      style={{ color: "var(--muted)" }}
                    >
                      {block.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Skills
        </h2>
        <dl className="mt-3 space-y-2 text-sm">
          {SKILLS.map((group) => (
            <div key={group.label}>
              <dt className="inline font-semibold" style={{ color: "var(--ink)" }}>
                {group.label}:{" "}
              </dt>
              <dd className="inline" style={{ color: "var(--muted)" }}>
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2
          className="font-mono-tabular text-xs uppercase tracking-wider"
          style={{ color: "var(--accent)" }}
        >
          Education &amp; Residencies
        </h2>
        <ul className="mt-2 space-y-1 text-sm" style={{ color: "var(--ink)" }}>
          {EDUCATION.map((e) => (
            <li key={e.name}>
              <strong>{e.name}</strong>, {e.detail}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
