import fs from "node:fs";
import path from "node:path";
import type { ArtMediumSlug } from "./art-data";

/** Overview images: the first files (by name) in public/art/[medium]. */
export function getArtCovers(medium: ArtMediumSlug, limit: number): string[] {
  const dir = path.join(process.cwd(), "public", "art", medium);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => /\.(jpe?g|png|webp|avif)$/i.test(file))
    .sort()
    .slice(0, limit)
    .map((file) => `/art/${medium}/${encodeURIComponent(file)}`);
}
