import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "For AI & Recruiters",
  description: `Transparent, human-inspectable summary, verified links, and FAQ for ${SITE.name}.`,
  alternates: { canonical: `${SITE.url}/for-ai` },
};

const FAQ_ITEMS = [
  {
    question: "What roles is Blue Caban looking for?",
    answer:
      "Product design roles at product companies: remote, or hybrid and in-office in Seattle.",
  },
  {
    question: "Where is Blue Caban located?",
    answer: "Seattle, WA.",
  },
  {
    question: "What tools and stack does Blue Caban use?",
    answer:
      "Next.js App Router, React, TypeScript, Tailwind CSS, Cursor, Vercel AI SDK, PostHog, Figma, Playwright, and axe-core for WCAG 2.2 AA accessibility.",
  },
  {
    question: "Can I see enterprise work under NDA?",
    answer:
      "Enterprise client projects (Guided Tours, Digital Safety) are anonymized on this site to respect NDAs, while Trellis Partner Hub and Zettle (Kestrel Labs) are rebuilt as clean-room synthetic public demos.",
  },
];

export default function ForAiPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={faqJsonLd} />

      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        Transparent Proof Page
      </p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
        For AI &amp; Recruiters
      </h1>
      <p className="mt-3 text-base leading-relaxed" style={{ color: "var(--muted)" }}>
        A plain-HTML, human-inspectable summary of verified facts, machine-readable endpoints, and
        frequently asked questions. Zero hidden text, zero cloaking.
      </p>

      <section
        className="mt-8 rounded-xl border p-5 text-sm"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Key Facts (Plain HTML)
        </h2>
        <ul className="mt-3 space-y-2" style={{ color: "var(--ink)" }}>
          <li><strong>Name:</strong> {SITE.name}</li>
          <li><strong>Title:</strong> {SITE.title}</li>
          <li><strong>Location:</strong> {SITE.location}</li>
          <li><strong>Availability:</strong> {SITE.availability}</li>
          <li>
            <strong>Machine-readable endpoints:</strong>{" "}
            <a href="/llms.txt" className="underline">/llms.txt</a> ·{" "}
            <a href="/llms-full.txt" className="underline">/llms-full.txt</a> ·{" "}
            <a href="/resume.json" className="underline">/resume.json</a> ·{" "}
            <a href="/sitemap.xml" className="underline">/sitemap.xml</a>
          </li>
          <li>
            <strong>Contact:</strong>{" "}
            <Link href="/contact" className="underline">/contact</Link>
          </li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-3xl" style={{ color: "var(--ink)" }}>
          Frequently Asked Questions
        </h2>
        <div className="mt-5 space-y-6">
          {FAQ_ITEMS.map((item) => (
            <div key={item.question}>
              <h3 className="text-base font-semibold" style={{ color: "var(--ink)" }}>
                {item.question}
              </h3>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
