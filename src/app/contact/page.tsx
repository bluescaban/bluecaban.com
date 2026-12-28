import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${SITE.name} for product design roles, fine art/print inquiries, or collaborations.`,
  alternates: { canonical: `${SITE.url}/contact` },
};

const INTENTS = [
  {
    id: "hiring",
    label: "Hiring for a role",
    description:
      "Product Designer or AI Native Product Designer roles at product companies (remote or Seattle proper).",
    subject: "Product Design Role Inquiry — bluecaban.com",
  },
  {
    id: "art",
    label: "Art / print inquiry",
    description:
      "Questions about archival prints, original gouache/oil works, or exhibition inquiries.",
    subject: "Fine Art / Print Inquiry — bluecaban.com",
  },
  {
    id: "other",
    label: "Something else",
    description: "Collaborations, speaking, open-source Signal UI feedback, or a quick hello.",
    subject: "Hello from bluecaban.com",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        Contact · {SITE.location}
      </p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
        How can I help?
      </h1>
      <p className="mt-3 text-base" style={{ color: "var(--muted)" }}>
        Choose what brings you here so I can respond quickly with the right context.
      </p>

      <div className="mt-8 grid gap-4">
        {INTENTS.map((intent) => (
          <a
            key={intent.id}
            href={`mailto:${SITE.email}?subject=${encodeURIComponent(intent.subject)}`}
            data-contact-intent={intent.id}
            className="block rounded-xl border p-6 transition-colors hover:border-[var(--accent)]"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <h2 className="font-display text-2xl" style={{ color: "var(--ink)" }}>
              {intent.label} →
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              {intent.description}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
