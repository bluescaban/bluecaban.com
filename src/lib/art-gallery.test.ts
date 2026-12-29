import { describe, expect, it } from "vitest";
import { parseArtFilename, getAllArtworks } from "./art-gallery";
import { ART_MEDIUMS } from "./art-data";

describe("art filename parsing", () => {
  it("slugifies and title-cases filenames", () => {
    expect(parseArtFilename("seattle-dusk_03.JPG")).toEqual({
      slug: "seattle-dusk-03",
      title: "Seattle Dusk 03",
    });
  });

  it("handles plain names", () => {
    expect(parseArtFilename("untitled.png").slug).toBe("untitled");
  });
});

describe("art gallery manifest", () => {
  it("does not crash with empty medium folders", () => {
    const all = getAllArtworks();
    expect(Array.isArray(all)).toBe(true);
    for (const art of all) {
      expect(ART_MEDIUMS.some((m) => m.slug === art.medium)).toBe(true);
      expect(art.imageUrl).toBeTruthy();
    }
  });
});
