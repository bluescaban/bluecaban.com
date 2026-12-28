import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Notes",
  description:
    "Essays by Blue Caban on AI UX, evaluation harnesses, accessible streaming interfaces, and design engineering.",
  alternates: { canonical: `${SITE.url}/notes` },
};

const PLANNED_NOTES = [
  {
    title: "Designing Human-in-the-Loop Approval Flows People Actually Trust",
    status: "Coming soon",
    summary:
      "Lessons from 5 alliance manager interviews: why 'AI suggests, humans approve money' beats silent automation.",
  },
  {
    title: "Fixing Screen-Reader Token Spam in Streaming AI Interfaces",
    status: "Coming soon",
    summary:
      "How Signal UI buffers aria-live='polite' announcements per sentence for calm WCAG 2.2 AA streaming.",
  },
  {
    title: "Why I Built a 40-Prompt Eval Suite for My Own Portfolio",
    status: "Coming soon",
    summary:
      "Measuring citation accuracy, NDA refusal rates, and latency with Vitest instead of shipping an ungrounded chatbot.",
  },
];

export default function NotesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        Notes &amp; AI UX Writing
      </p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
        Notes
      </h1>
      <p className="mt-3 text-base" style={{ color: "var(--muted)" }}>
        Monthly essays on AI product design, evaluation harnesses, accessible UI primitives, and
        front-end craft.
      </p>

      <div className="mt-10 space-y-6">
        {PLANNED_NOTES.map((note) => (
          <article
            key={note.title}
            className="rounded-xl border p-5"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <span className="font-mono-tabular text-xs" style={{ color: "var(--accent)" }}>
              {note.status}
            </span>
            <h2 className="font-display mt-1 text-2xl" style={{ color: "var(--ink)" }}>
              {note.title}
            </h2>
            <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
              {note.summary}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
