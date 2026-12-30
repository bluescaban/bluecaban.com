import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE } from "@/lib/site";
import { CASE_STUDIES, PLANNED_PROJECTS } from "@/lib/work-data";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} — ${SITE.title} (${SITE.location})` },
  description: SITE.positioning,
  alternates: { canonical: SITE.url },
};

const PAPER = "#f6f5f0";
const FOREST = "#1e4d3b";

export default function HomePage() {
  const projects = CASE_STUDIES.filter((cs) => cs.slug !== "kintaro-go");

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: SITE.url,
          mainEntity: {
            "@type": "Person",
            name: SITE.name,
            jobTitle: SITE.title,
            url: SITE.url,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Seattle",
              addressRegion: "WA",
              addressCountry: "US",
            },
            sameAs: [...SITE.sameAs],
            description: SITE.positioning,
          },
        }}
      />

      <section className="px-4 pt-10 pb-8 sm:px-8 sm:pt-14" style={{ backgroundColor: FOREST, color: PAPER }}>
        <div className="mx-auto max-w-7xl">
          <h1 className="font-display text-[clamp(2.75rem,6.5vw,5.75rem)]">
            I turn rough AI ideas into working software
          </h1>
          <div className="mt-8 grid gap-6 border-t pt-5 md:grid-cols-3" style={{ borderColor: PAPER }}>
            <p>
              {SITE.name}
              <br />
              {SITE.title}
              <br />
              {SITE.location}
            </p>
            <p className="max-w-md">
              Five years designing enterprise products and building them in code. I also paint and
              make photographs.
            </p>
            <p className="flex gap-6 md:justify-end">
              <Link href="/resume" className="underline underline-offset-4">
                Resume
              </Link>
              <Link href="/contact" className="underline underline-offset-4">
                Contact
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="kintaro" className="px-4 pt-10 sm:px-8 sm:pt-14">
        <div className="mx-auto max-w-7xl">
          <Link href="/work/kintaro-go" className="group block">
            <div className="overflow-hidden bg-[#020617]">
              <Image
                src="/work/kintaro-go.png"
                alt="Kintaro Go: an orange 13 by 13 Go board on black, beside a coaching panel with a proverb from Kintaro"
                width={1600}
                height={1000}
                priority
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="mx-auto max-h-[68vh] w-full object-contain transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transition-none"
              />
            </div>
            <div className="grid gap-3 pt-5 md:grid-cols-[2fr_1fr] md:items-end">
              <h2 id="kintaro" className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)]">
                Kintaro Go
              </h2>
              <p className="max-w-md pb-2 text-base leading-snug sm:text-lg">
                An AI opponent that teaches you Go as you play. Designed and built solo, with ten
                board themes.
              </p>
            </div>
          </Link>
        </div>
      </section>

      <section className="px-4 pt-16 sm:px-8 sm:pt-24" aria-labelledby="projects">
        <div className="mx-auto max-w-7xl">
          <h2 id="projects" className="text-lg font-medium">
            More projects
          </h2>
          <ul className="mt-4 border-b" style={{ borderColor: "var(--ink)" }}>
            {projects.map((cs) => (
              <li key={cs.slug} className="border-t" style={{ borderColor: "var(--ink)" }}>
                <Link
                  href={`/work/${cs.slug}`}
                  className="-mx-4 grid gap-2 px-4 py-5 transition-colors hover:bg-[#1e4d3b] hover:text-[#f6f5f0] sm:-mx-6 sm:px-6 md:grid-cols-[2fr_1fr] md:items-center md:gap-8"
                >
                  <h3 className="font-display text-[clamp(1.75rem,3.5vw,3rem)]">
                    {cs.title.replace(/ \(.*\)$/, "")}
                  </h3>
                  <div>
                    <p className="font-medium">{cs.outcomeHighlight.split(" · ")[0]}</p>
                    <p className="mt-1 text-sm leading-relaxed">{cs.subtitle.replace(/ \(.*\)$/, "")}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl" style={{ color: "var(--muted)" }}>
            In the works: {PLANNED_PROJECTS.map((p) => p.title).join(", ")}.
          </p>
        </div>
      </section>

      <section className="mt-16 sm:mt-24" style={{ backgroundColor: "#111312", color: "#f4f3ee" }}>
        <Link href="/art" className="group block px-4 py-12 sm:px-8 sm:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="font-display flex items-baseline justify-between text-[clamp(3rem,8vw,6.5rem)]">
              Fine Art
              <span aria-hidden="true" className="text-[0.55em] transition-transform group-hover:translate-x-2">
                →
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg">Photographs, gouache, oil, digital painting and collage.</p>
          </div>
        </Link>
      </section>
    </>
  );
}
