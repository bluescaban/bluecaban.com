import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArtCovers } from "@/lib/art-covers";
import { ART_MEDIUMS } from "@/lib/art-data";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fine Art",
  description:
    "Fine art by Blue Caban: photographs, gouache, digital paintings, digital collages, and oil paintings.",
  alternates: { canonical: `${SITE.url}/art` },
};

// One large frame and two stacked frames; sides alternate down the page.
const FRAMES = [
  "col-span-2 row-span-2 aspect-[4/3] md:aspect-auto",
  "aspect-[4/5]",
  "aspect-[4/5]",
];

export default function ArtOverviewPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Fine Art — ${SITE.name}`,
          url: `${SITE.url}/art`,
          creator: { "@type": "Person", name: SITE.name, url: SITE.url },
        }}
      />

      <header className="px-4 pt-10 sm:px-8 sm:pt-14">
        <h1 className="font-display text-[clamp(5rem,23vw,24rem)] !leading-[0.95]">Fine Art</h1>
        <nav
          aria-label="Art mediums"
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t py-5"
          style={{ borderColor: "var(--ink)" }}
        >
          {ART_MEDIUMS.map((m) => (
            <a key={m.slug} href={`#${m.slug}`} className="underline-offset-4 hover:underline">
              {m.label}
            </a>
          ))}
        </nav>
      </header>

      {ART_MEDIUMS.map((m, i) => {
        const covers = getArtCovers(m.slug, FRAMES.length);
        return (
          <section key={m.slug} id={m.slug} className="scroll-mt-16 px-4 pt-14 sm:px-8 sm:pt-24">
            <div
              className={`grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 ${
                i % 2 ? "md:[direction:rtl]" : ""
              }`}
            >
              {FRAMES.map((frame, n) => (
                <div
                  key={frame + n}
                  className={`relative overflow-hidden [direction:ltr] ${frame}`}
                  style={{ backgroundColor: "var(--surface-subtle)" }}
                >
                  {covers[n] ? (
                    <Image
                      src={covers[n]}
                      alt={`${m.label} by ${SITE.name}`}
                      fill
                      priority={i === 0 && n === 0}
                      sizes={n === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                      className="object-contain p-2"
                    />
                  ) : (
                    <span className="absolute bottom-3 left-3 text-xs" style={{ color: "var(--muted)" }}>
                      Your image here
                    </span>
                  )}
                </div>
              ))}
            </div>
            <h2 className="mt-4">
              <Link
                href={`/art/${m.slug}`}
                className="font-display flex items-baseline justify-between gap-4 text-[clamp(2.5rem,8vw,7.5rem)] hover:text-[var(--accent)]"
              >
                {m.label}
                <span aria-hidden="true">→</span>
              </Link>
            </h2>
          </section>
        );
      })}

      <section className="px-4 pt-24 sm:px-8">
        <Link href="/contact" className="text-lg underline underline-offset-4">
          Ask about prints and originals
        </Link>
      </section>
    </>
  );
}
