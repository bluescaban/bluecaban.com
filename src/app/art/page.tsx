import type { Metadata } from "next";
import Link from "next/link";
import { CollectionSlideshow } from "@/components/art/CollectionSlideshow";
import { JsonLd } from "@/components/seo/JsonLd";
import { ART_MEDIUMS } from "@/lib/art-data";
import { getGalleryItems } from "@/lib/art-gallery";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fine Art",
  description:
    "Fine art by Blue Caban: photographs, gouache, digital paintings, digital collages, oil paintings, and abstract assemblage.",
  alternates: { canonical: `${SITE.url}/art` },
};

export default function ArtOverviewPage() {
  const slides = ART_MEDIUMS.flatMap((m) =>
    getGalleryItems(m.slug).map((item) => ({
      ...item,
      mediumLabel: m.label,
      href: `/art/${m.slug}`,
    }))
  );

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
            <Link key={m.slug} href={`/art/${m.slug}`} className="underline-offset-4 hover:underline">
              {m.label}
            </Link>
          ))}
        </nav>
      </header>

      <section aria-label="Fine art slideshow" className="px-4 pt-6 sm:px-8 sm:pt-10">
        <CollectionSlideshow items={slides} />
      </section>

      <section aria-label="Galleries" className="px-4 pt-14 sm:px-8 sm:pt-24">
        {ART_MEDIUMS.map((m) => (
          <h2 key={m.slug} className="border-t py-3" style={{ borderColor: "var(--border)" }}>
            <Link
              href={`/art/${m.slug}`}
              className="font-display flex items-baseline justify-between gap-4 text-[clamp(2.5rem,8vw,7.5rem)] hover:text-[var(--accent)]"
            >
              {m.label}
              <span aria-hidden="true">→</span>
            </Link>
          </h2>
        ))}
      </section>

      <section className="px-4 pt-24 sm:px-8">
        <Link href="/contact" className="text-lg underline underline-offset-4">
          Ask about prints and originals
        </Link>
      </section>
    </>
  );
}
