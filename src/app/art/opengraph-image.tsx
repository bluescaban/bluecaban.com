import { join } from "node:path";
import sharp from "sharp";
import { getGalleryItems } from "@/lib/art-gallery";
import { OG_SIZE, renderShareImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Fine art by Blue Caban";

export default async function Image() {
  const piece = getGalleryItems("photographs")[0];
  // The card renderer cannot read WebP, so convert the artwork first.
  const jpeg = piece
    ? await sharp(join(process.cwd(), "public", decodeURIComponent(piece.src)))
        .resize({ width: 880, height: 1004, fit: "inside" })
        .jpeg({ quality: 85 })
        .toBuffer()
    : undefined;
  return renderShareImage({
    title: "Fine Art",
    line: "Photographs, paintings, collage and assemblage",
    dark: true,
    imageDataUri: jpeg && `data:image/jpeg;base64,${jpeg.toString("base64")}`,
  });
}
