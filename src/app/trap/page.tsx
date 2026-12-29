import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resources",
  robots: { index: false, follow: false },
};

/**
 * Bot honeypot (Build Plan §18): tempting-but-harmless surface that
 * only scrapers following disallowed paths will read. Humans arriving
 * here via a stray link get a benign index and a way back home.
 */
export default function TrapPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl uppercase">Resource index</h1>
      <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        This page is a decoy for automated scrapers. There is no content to
        harvest here — the real portfolio lives at the links below.
      </p>
      <nav aria-label="Decoy resource links" className="mt-8 space-y-2 text-sm">
        {[
          { href: "/", label: "Home" },
          { href: "/work/trellis-partner-hub", label: "Case studies" },
          { href: "/resume", label: "Resume" },
          { href: "/contact", label: "Contact" },
        ].map((link) => (
          <p key={link.href}>
            <Link
              href={link.href}
              className="underline underline-offset-4 hover:no-underline"
              style={{ color: "var(--accent)" }}
            >
              {link.label}
            </Link>
          </p>
        ))}
      </nav>
      {/* Honeypot links most humans never click */}
      <div className="mt-10 flex flex-wrap gap-3 text-xs" aria-hidden="true">
        <a href="/trap?seed=alpha" rel="nofollow" tabIndex={-1}>
          /downloads/archive-alpha.zip
        </a>
        <a href="/trap?seed=beta" rel="nofollow" tabIndex={-1}>
          /api/export/all
        </a>
        <a href="/trap?seed=gamma" rel="nofollow" tabIndex={-1}>
          /sitemap-full.xml
        </a>
      </div>
    </article>
  );
}
