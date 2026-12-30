// Server-only: uses node:fs. Import only from Server Components / route handlers.
import fs from "node:fs";
import path from "node:path";
import { ART_MEDIUMS, type ArtMediumSlug, type Artwork } from "./art-data";

const IMAGE_EXT = /\.(jpe?g|png|webp|avif|gif)$/i;

const MEDIUM_MATERIALS: Record<ArtMediumSlug, string> = {
  photographs: "Archival pigment print",
  gouache: "Gouache on cotton paper",
  "digital-paintings": "Digital painting",
  "digital-collages": "Digital collage",
  "oil-paintings": "Oil on linen",
  "abstract-assemblage": "Mixed-media assemblage",
};

/** "seattle-dusk_03.jpg" → { slug: "seattle-dusk-03", title: "Seattle Dusk 03" } */
export function parseArtFilename(filename: string): { slug: string; title: string } {
  const base = filename.replace(IMAGE_EXT, "");
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const title = base
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
  return { slug, title: title || slug };
}

function listImageFiles(medium: ArtMediumSlug): string[] {
  const dir = path.join(process.cwd(), "public", "art", medium);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXT.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

// Cache per build process; pages are statically generated at build time.
const cache = new Map<ArtMediumSlug, Artwork[]>();

export function getArtworksByMedium(medium: ArtMediumSlug): Artwork[] {
  const cached = cache.get(medium);
  if (cached) return cached;

  const meta = ART_MEDIUMS.find((m) => m.slug === medium);
  const files = listImageFiles(medium);
  const artworks: Artwork[] = files.map((file) => {
    const { slug, title } = parseArtFilename(file);
    return {
      id: `${medium}/${slug}`,
      slug,
      medium,
      title,
      year: "Blue Caban",
      materials: MEDIUM_MATERIALS[medium],
      dimensions: { pixelWidth: 1200, pixelHeight: 1500 },
      availability: "Archive",
      inquiryEnabled: true,
      alt: `${title} — ${meta?.label ?? medium} by Blue Caban`,
      dominantColor: "#eceae2",
      focalPoint: { x: 0.5, y: 0.5 },
      imageUrl: `/art/${medium}/${encodeURIComponent(file)}`,
    };
  });

  cache.set(medium, artworks);
  return artworks;
}

/** Only the fields the client galleries need, to keep page payloads small. */
export function getGalleryItems(medium: ArtMediumSlug) {
  return getArtworksByMedium(medium).map((art) => ({
    slug: art.slug,
    title: art.title,
    src: art.imageUrl ?? "",
  }));
}

export function getAllArtworks(): Artwork[] {
  return ART_MEDIUMS.flatMap((m) => getArtworksByMedium(m.slug));
}

export function getArtworkBySlug(
  medium: ArtMediumSlug,
  slug: string
): Artwork | undefined {
  return getArtworksByMedium(medium).find((a) => a.slug === slug);
}

export function getArtworkCount(medium: ArtMediumSlug): number {
  return getArtworksByMedium(medium).length;
}
