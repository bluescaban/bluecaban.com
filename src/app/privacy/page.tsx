import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy & Analytics",
  description:
    "Transparent disclosure for cookieless PostHog analytics, masked session replays, and bot classification on bluecaban.com.",
  alternates: { canonical: `${SITE.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        Disclosure
      </p>
      <h1 className="font-display mt-2 text-4xl" style={{ color: "var(--ink)" }}>
        Privacy &amp; Analytics
      </h1>
      <div className="mt-6 space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          <strong>bluecaban.com</strong> uses cookieless PostHog analytics and Vercel Web Analytics
          &amp; Speed Insights to understand which case studies, audio summaries, and fine art
          galleries are most useful—without selling data or running third-party ad trackers.
        </p>
        <p>
          Session replays mask all text inputs by default. Next.js middleware also classifies
          aggregate traffic into Humans, Good Search Bots, Verified AI Crawlers, and Suspicious
          Bots for site reliability and observability.
        </p>
      </div>
    </div>
  );
}
