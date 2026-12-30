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

      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <header className="pt-8 sm:pt-12">
          <h1 className="font-display text-[clamp(3.25rem,9vw,7rem)] !leading-[0.95]">Fine Art</h1>
          <nav
            aria-label="Art mediums"
            className="mt-6 flex flex-wrap gap-x-8 gap-y-3 border-t py-4"
            style={{ borderColor: "var(--ink)" }}
          >
            {ART_MEDIUMS.map((m) => (
              <Link key={m.slug} href={`/art/${m.slug}`} className="underline-offset-4 hover:underline">
                {m.label}
              </Link>
            ))}
          </nav>
        </header>

        <section aria-label="Fine art slideshow" className="pt-4 sm:pt-6">
          <CollectionSlideshow items={slides} />
        </section>

        <section aria-label="Galleries" className="pt-12 sm:pt-16">
          {ART_MEDIUMS.map((m) => (
            <h2 key={m.slug} className="border-t py-3" style={{ borderColor: "var(--border)" }}>
              <Link
                href={`/art/${m.slug}`}
                className="font-display flex items-baseline justify-between gap-4 text-[clamp(1.75rem,4vw,3.5rem)] hover:text-[var(--accent)]"
              >
                {m.label}
                <span aria-hidden="true">→</span>
              </Link>
            </h2>
          ))}
        </section>

        <section className="pt-14 pb-8">
          <Link href="/contact" className="text-lg underline underline-offset-4">
            Ask about prints and originals
          </Link>
        </section>
      </div>
    </>
  );
}
