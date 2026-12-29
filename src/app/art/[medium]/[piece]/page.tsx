import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import {
  getArtMediumMeta,
  type ArtMediumSlug,
} from "@/lib/art-data";
import { getAllArtworks, getArtworkBySlug } from "@/lib/art-gallery";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return getAllArtworks().map((art) => ({
    medium: art.medium,
    piece: art.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ medium: string; piece: string }>;
}): Promise<Metadata> {
  const { medium, piece } = await params;
  const art = getArtworkBySlug(medium as ArtMediumSlug, piece);
  if (!art) return {};

  const url = `${SITE.url}/art/${art.medium}/${art.slug}`;
  return {
    title: `${art.title} — Fine Art`,
    description: art.alt,
    alternates: { canonical: url },
  };
}

export default async function ArtPiecePage({
  params,
}: {
  params: Promise<{ medium: string; piece: string }>;
}) {
  const { medium, piece } = await params;
  const meta = getArtMediumMeta(medium);
  const art = getArtworkBySlug(medium as ArtMediumSlug, piece);
  if (!meta || !art) notFound();

  const artworkJsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: art.title,
    artMedium: art.materials,
    artform: meta.label,
    dateCreated: art.year,
    description: art.alt,
    url: `${SITE.url}/art/${art.medium}/${art.slug}`,
    creator: {
      "@type": "Person",
      name: SITE.name,
      url: SITE.url,
    },
  };

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd data={artworkJsonLd} />

      <Link
        href={`/art/${meta.slug}`}
        className="font-mono-tabular text-xs hover:underline"
        style={{ color: "var(--muted)" }}
      >
        ← Back to {meta.label}
      </Link>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border">
          {art.imageUrl ? (
            <Image
              src={art.imageUrl}
              alt={art.alt}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-contain"
              style={{ backgroundColor: art.dominantColor }}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ backgroundColor: art.dominantColor }}
              role="img"
              aria-label={art.alt}
            />
          )}
        </div>

        <div>
          <p className="font-mono-tabular text-xs uppercase" style={{ color: "var(--accent)" }}>
            {meta.label} · {art.year}
          </p>
          <h1 className="font-display mt-2 text-4xl" style={{ color: "var(--ink)" }}>
            {art.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
            {art.alt}
          </p>

          <dl className="mt-6 space-y-2 border-t pt-4 text-xs" style={{ borderColor: "var(--border)" }}>
            <div>
              <dt className="inline font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
                Materials:{" "}
              </dt>
              <dd className="inline" style={{ color: "var(--ink)" }}>
                {art.materials}
              </dd>
            </div>
            {art.dimensions.physicalIn && (
              <div>
                <dt className="inline font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
                  Dimensions:{" "}
                </dt>
                <dd className="inline" style={{ color: "var(--ink)" }}>
                  {art.dimensions.physicalIn} ({art.dimensions.physicalCm})
                </dd>
              </div>
            )}
            <div>
              <dt className="inline font-mono-tabular uppercase" style={{ color: "var(--muted)" }}>
                Status:{" "}
              </dt>
              <dd className="inline" style={{ color: "var(--ink)" }}>
                {art.availability}
              </dd>
            </div>
          </dl>

          {art.inquiryEnabled && (
            <Link
              href="/contact"
              className="mt-6 inline-block rounded-full border px-4 py-2 text-xs font-medium hover:underline"
              style={{ borderColor: "var(--accent)", color: "var(--ink)" }}
            >
              Inquire about prints / original →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
