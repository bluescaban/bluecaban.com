import Link from "next/link";
import { ART_MEDIUMS } from "@/lib/art-data";
import { RESUME_FILES } from "@/lib/resume-data";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer
      className="mt-24 border-t py-12 text-sm"
      style={{ borderColor: "var(--border)", color: "var(--muted)" }}
    >
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-lg" style={{ color: "var(--ink)" }}>
            {SITE.name}
          </p>
          <p className="mt-1 text-xs">
            {SITE.title} · {SITE.location}
          </p>
          <p className="mt-3 text-xs leading-relaxed">
            Built with Next.js App Router, TypeScript, Tailwind CSS, and WCAG 2.2 AA standards.
          </p>
        </div>

        <div>
          <p
            className="font-mono-tabular text-xs uppercase tracking-wider"
            style={{ color: "var(--ink)" }}
          >
            Navigation
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/" className="hover:underline">
                Product Design Home
              </Link>
            </li>
            <li>
              <Link href="/art" className="hover:underline">
                Fine Art ({ART_MEDIUMS.length} Mediums)
              </Link>
            </li>
            <li>
              <Link href="/resume" className="hover:underline">
                Resume
              </Link>
            </li>
            <li>
              <a href={RESUME_FILES.pdf} className="hover:underline">
                Resume PDF
              </a>
            </li>
            <li>
              <Link href="/notes" className="hover:underline">
                Notes &amp; AI UX Writing
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p
            className="font-mono-tabular text-xs uppercase tracking-wider"
            style={{ color: "var(--ink)" }}
          >
            For AI &amp; Recruiters
          </p>
          <ul className="mt-3 space-y-2 text-xs">
            <li>
              <Link href="/for-ai" className="hover:underline">
                For AI &amp; recruiters (/for-ai)
              </Link>
            </li>
            <li>
              <a href="/llms.txt" className="hover:underline">
                /llms.txt
              </a>
            </li>
            <li>
              <a href="/resume.json" className="hover:underline">
                /resume.json
              </a>
            </li>
            <li>
              <a href="/sitemap.xml" className="hover:underline">
                /sitemap.xml
              </a>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline">
                Privacy &amp; Analytics
              </Link>
            </li>
            <li className="flex gap-4 pt-1">
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                LinkedIn
              </a>
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
