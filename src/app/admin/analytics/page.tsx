import type { Metadata } from "next";
import { headers } from "next/headers";
import { ANALYTICS_EVENTS, BOT_CATEGORY_HEADER } from "@/lib/analytics-shared";
import { BOT_CATEGORY_INFO, type BotCategory } from "@/lib/bot-classifier";

export const metadata: Metadata = {
  title: "Admin Analytics",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <tr className="border-t" style={{ borderColor: "var(--border)" }}>
      <td className="py-2 pr-4 font-medium" style={{ color: "var(--ink)" }}>
        {label}
      </td>
      <td className="font-mono-tabular py-2" style={{ color: "var(--muted)" }}>
        {value}
      </td>
    </tr>
  );
}

export default async function AdminAnalyticsPage() {
  const requestHeaders = await headers();
  const ownCategory = (requestHeaders.get(BOT_CATEGORY_HEADER) ??
    "human") as BotCategory;

  const posthogConfigured = Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY);
  const secretConfigured = Boolean(process.env.ADMIN_ANALYTICS_SECRET);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
        Private · Auth-Gated
      </p>
      <h1 className="font-display mt-2 text-4xl" style={{ color: "var(--ink)" }}>
        Analytics Dashboard
      </h1>
      <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        Cookieless PostHog analytics (heatmaps + masked session replay), Vercel Web Analytics
        &amp; Speed Insights, and middleware bot classification. Raw numbers live in PostHog and
        the Vercel dashboard; this page is the operating index — and a monthly check on which AI
        crawlers actually fetch <code>/llms.txt</code>, <code>/for-ai</code>, and{" "}
        <code>/resume.json</code>.
      </p>

      <section className="mt-8">
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Configuration Status
        </h2>
        <table className="mt-3 w-full text-sm">
          <tbody>
            <StatusRow
              label="PostHog (cookieless)"
              value={posthogConfigured ? "Configured" : "Not configured (NEXT_PUBLIC_POSTHOG_KEY unset)"}
            />
            <StatusRow label="Vercel Analytics + Speed Insights" value="Enabled in root layout" />
            <StatusRow
              label="Admin secret"
              value={secretConfigured ? "Set" : "Unset — set ADMIN_ANALYTICS_SECRET"}
            />
            <StatusRow label="This request classified as" value={BOT_CATEGORY_INFO[ownCategory].label} />
          </tbody>
        </table>
      </section>

      <section className="mt-10">
        <h2 className="font-mono-tabular text-xs uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Bot Classification (middleware)
        </h2>
        <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
          Non-human requests are reported to PostHog as{" "}
          <code>{ANALYTICS_EVENTS.botSeen}</code> events with a{" "}
          <code>bot_category</code> property. Filter on that property to separate humans, search
          bots, verified AI crawlers, and suspicious bots.
        </p>
        <table className="mt-4 w-full text-sm">
          <tbody>
            {(Object.keys(BOT_CATEGORY_INFO) as BotCategory[]).map((category) => (
              <tr key={category} className="border-t align-top" style={{ borderColor: "var(--border)" }}>
                <td className="font-mono-tabular py-2 pr-4" style={{ color: "var(--ink)" }}>
                  {category}
                </td>
                <td className="py-2" style={{ color: "var(--muted)" }}>
                  <strong style={{ color: "var(--ink)" }}>{BOT_CATEGORY_INFO[category].label}.</strong>{" "}
                  {BOT_CATEGORY_INFO[category].description}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
