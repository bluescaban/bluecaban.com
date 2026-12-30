import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { GalleryViewer } from "@/components/art/GalleryViewer";
import {
  ART_MEDIUMS,
  getArtMediumMeta,
  type ArtMediumSlug,
} from "@/lib/art-data";
import { getGalleryItems } from "@/lib/art-gallery";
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

  const artworks = getGalleryItems(meta.slug as ArtMediumSlug);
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
    <div className="mx-auto max-w-[100rem] px-4 py-8 sm:px-8 sm:py-12">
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

      {artworks.length > 0 && (
        <div className="mt-8">
          <GalleryViewer items={artworks} label={meta.label} basePath={`/art/${meta.slug}`} />
        </div>
      )}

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
