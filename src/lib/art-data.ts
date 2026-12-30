export type ArtMediumSlug =
  | "photographs"
  | "gouache"
  | "digital-paintings"
  | "digital-collages"
  | "oil-paintings"
  | "abstract-assemblage";

export interface ArtMediumMeta {
  slug: ArtMediumSlug;
  label: string;
  galleryTone: "darkroom" | "wall";
  description: string;
  presentationNote: string;
}

export interface Artwork {
  id: string;
  slug: string;
  medium: ArtMediumSlug;
  series?: string;
  title: string;
  year: string;
  materials: string;
  dimensions: {
    physicalIn?: string;
    physicalCm?: string;
    pixelWidth: number;
    pixelHeight: number;
  };
  availability: "Available" | "Sold" | "Archive";
  inquiryEnabled: boolean;
  alt: string;
  dominantColor: string;
  focalPoint: { x: number; y: number };
  imageUrl?: string; // External CDN URL (Cloudflare Images / Cloudinary / Sanity)
}

export const ART_MEDIUMS: ArtMediumMeta[] = [
  {
    slug: "photographs",
    label: "Photographs",
    galleryTone: "darkroom",
    description:
      "Darkroom-sequenced photographic studies, including SUNY Purchase BFA and Yale Norfolk residency work.",
    presentationNote: "Darkroom charcoal viewing mode · sRGB calibrated",
  },
  {
    slug: "gouache",
    label: "Gouache",
    galleryTone: "wall",
    description:
      "Matte opaque watercolor studies on heavy cotton paper with physical scale and pigment detail.",
    presentationNote: "Matte gallery wall · High-fidelity AVIF (84–88)",
  },
  {
    slug: "digital-paintings",
    label: "Digital Paintings",
    galleryTone: "darkroom",
    description:
      "High-resolution digital paintings built for edge-to-edge inspection and tonal subtlety.",
    presentationNote: "Crisp gallery frame · sRGB gradient fidelity",
  },
  {
    slug: "digital-collages",
    label: "Digital Collages",
    galleryTone: "darkroom",
    description:
      "Layered photographic and typographic composites with process breakdowns.",
    presentationNote: "Editorial grid · Optional layer inspection",
  },
  {
    slug: "oil-paintings",
    label: "Oil Paintings",
    galleryTone: "wall",
    description:
      "Oil on linen and panel works captured with cross-polarized lighting to preserve impasto and surface texture.",
    presentationNote: "Matte gallery wall · Brushwork zoom & physical scale",
  },
  {
    slug: "abstract-assemblage",
    label: "Abstract Assemblage",
    galleryTone: "wall",
    description:
      "Mixed-media abstract assemblages exploring form, surface tension, and found-material composition.",
    presentationNote: "Matte gallery wall · Physical texture detail",
  },
];

// Artworks are filesystem-manifested (see src/lib/art-gallery.ts — server-only).
// Drop images into public/art/[medium]/ and they appear automatically.
export function getArtMediumMeta(slug: string): ArtMediumMeta | undefined {
  return ART_MEDIUMS.find((m) => m.slug === slug);
}
