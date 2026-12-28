export type ArtMediumSlug =
  | "photographs"
  | "gouache"
  | "digital-paintings"
  | "digital-collages"
  | "oil-paintings";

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
];

// Real works only. Populated from the artwork manifest once images are supplied.
export const SAMPLE_ARTWORKS: Artwork[] = [];

export function getArtMediumMeta(slug: string): ArtMediumMeta | undefined {
  return ART_MEDIUMS.find((m) => m.slug === slug);
}

export function getArtworksByMedium(medium: ArtMediumSlug): Artwork[] {
  return SAMPLE_ARTWORKS.filter((a) => a.medium === medium);
}

export function getArtworkBySlug(medium: ArtMediumSlug, slug: string): Artwork | undefined {
  return SAMPLE_ARTWORKS.find((a) => a.medium === medium && a.slug === slug);
}
