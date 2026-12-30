import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import {
  ART_MEDIUMS,
  getArtMediumMeta,
  type ArtMediumSlug,
} from "@/lib/art-data";
import { getArtworksByMedium } from "@/lib/art-gallery";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return ART_MEDIUMS.map((m) => ({ medium: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ medium: string }>;
}): Promise<Metadata> {
  const { medium } = await params;
  const meta = getArtMediumMeta(medium);
  if (!meta) return {};

  const url = `${SITE.url}/art/${meta.slug}`;
  return {
    title: `${meta.label} — Fine Art`,
    description: meta.description,
    alternates: { canonical: url },
  };
}

export default async function ArtMediumPage({
  params,
}: {
  params: Promise<{ medium: string }>;
}) {
  const { medium } = await params;
  const meta = getArtMediumMeta(medium);
  if (!meta) notFound();

  const artworks = getArtworksByMedium(meta.slug as ArtMediumSlug);
  const idx = ART_MEDIUMS.findIndex((m) => m.slug === meta.slug);
  const nextMedium = ART_MEDIUMS[(idx + 1) % ART_MEDIUMS.length];

  const galleryJsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${meta.label} — ${SITE.name}`,
    description: meta.description,
    url: `${SITE.url}/art/${meta.slug}`,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={galleryJsonLd} />

      {/* Persistent Medium Filter Nav */}
      <nav aria-label="Art mediums" className="flex flex-wrap gap-2 text-xs">
        <Link
          href="/art"
          className="rounded-full border px-3 py-1"
          style={{ borderColor: "var(--border)", color: "var(--muted)" }}
        >
          All work
        </Link>
        {ART_MEDIUMS.map((m) => (
          <Link
            key={m.slug}
            href={`/art/${m.slug}`}
            aria-current={m.slug === meta.slug ? "page" : undefined}
            className="rounded-full border px-3 py-1"
            style={{
              borderColor: m.slug === meta.slug ? "var(--accent)" : "var(--border)",
              color: m.slug === meta.slug ? "var(--ink)" : "var(--muted)",
              backgroundColor: m.slug === meta.slug ? "var(--surface-subtle)" : "transparent",
            }}
          >
            {m.label}
          </Link>
        ))}
      </nav>

      <header className="mt-8 max-w-2xl">
        <p className="font-mono-tabular text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          Fine Art
        </p>
        <h1 className="font-display mt-2 text-4xl sm:text-5xl" style={{ color: "var(--ink)" }}>
          {meta.label}
        </h1>
        <p className="mt-3 text-base" style={{ color: "var(--muted)" }}>
          {meta.description}
        </p>
      </header>

      {artworks.length === 0 && (
        <p className="mt-10 border-t pt-6" style={{ borderColor: "var(--border)", color: "var(--muted)" }}>
          Work from this series is being added.
        </p>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {artworks.map((art) => (
          <Link
            key={art.id}
            href={`/art/${art.medium}/${art.slug}`}
            className="group overflow-hidden rounded-xl border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div
              className="relative aspect-[4/5] w-full overflow-hidden"
              style={{ backgroundColor: "var(--surface-subtle)" }}
            >
              {art.imageUrl ? (
                <Image
                  src={art.imageUrl}
                  alt={art.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain p-2"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: art.dominantColor }}
                  aria-label={art.alt}
                  role="img"
                />
              )}
            </div>
            <div className="p-4">
              <p className="font-display text-lg group-hover:underline" style={{ color: "var(--ink)" }}>
                {art.title}
              </p>
              <p className="font-mono-tabular mt-1 text-xs" style={{ color: "var(--muted)" }}>
                {art.materials}
              </p>
            </div>
          </Link>
        ))}
      </div>

      <nav className="mt-16 border-t pt-6" style={{ borderColor: "var(--border)" }}>
        <p className="font-mono-tabular text-xs uppercase" style={{ color: "var(--muted)" }}>
          Next Medium
        </p>
        <Link
          href={`/art/${nextMedium.slug}`}
          className="font-display mt-1 inline-block text-2xl hover:underline"
          style={{ color: "var(--ink)" }}
        >
          {nextMedium.label} →
        </Link>
      </nav>
    </div>
  );
}
