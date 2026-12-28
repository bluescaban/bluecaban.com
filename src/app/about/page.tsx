import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: SITE.experienceSummary,
  alternates: { canonical: `${SITE.url}/about` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        About · {SITE.location}
      </p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
        {SITE.name}
      </h1>
      <p className="mt-4 text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
        {SITE.positioning}
      </p>

      <div className="mt-8 space-y-5 text-base leading-relaxed" style={{ color: "var(--ink)" }}>
        <p>{SITE.experienceSummary}</p>
        <p>{SITE.availability}</p>
        <p>
          Outside of product design, I maintain a prolific fine art practice spanning over 1,000
          works across photography, gouache, digital painting, digital collage, and oil painting.
          You can explore that studio side anytime via the{" "}
          <Link href="/art" className="underline" style={{ color: "var(--accent)" }}>
            Fine Art
          </Link>{" "}
          mode switch in the header.
        </p>
      </div>
    </div>
  );
}
