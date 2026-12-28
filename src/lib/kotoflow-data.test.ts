import { describe, expect, it } from "vitest";
import {
  KOTOFLOW_CARDS,
  assignVariant,
  buildOptions,
  gradeAnswer,
  normalizeRomaji,
  orderForAdaptive,
} from "./kotoflow-data";

const card = KOTOFLOW_CARDS.find((c) => c.id === "gakkou")!;

describe("kotoflow grading", () => {
  it("grades exact (and macron-folded) answers as clear", () => {
    expect(gradeAnswer("gakkou", card).tier).toBe("clear");
    expect(gradeAnswer("Gakkō!", card).passed).toBe(true);
  });

  it("grades doubled-consonant slips as close-but-passed", () => {
    const result = gradeAnswer("gakou", card);
    expect(result.tier).toBe("close");
    expect(result.passed).toBe(true);
    expect(result.hint).toContain(card.romaji);
  });

  it("grades unrelated answers as needs-work without penalty language", () => {
    const result = gradeAnswer("banana", card);
    expect(result.tier).toBe("needs-work");
    expect(result.passed).toBe(false);
    expect(result.hint).toContain(card.romaji);
  });

  it("normalizes romaji forgivingly", () => {
    expect(normalizeRomaji(" Ōhayō ")).toBe("ouhayou");
  });
});

describe("kotoflow experiment assignment", () => {
  it("is deterministic per visitor id", () => {
    expect(assignVariant("visitor-123")).toBe(assignVariant("visitor-123"));
  });

  it("splits a sample of ids across both variants", () => {
    const variants = new Set(
      Array.from({ length: 40 }, (_, i) => assignVariant(`visitor-${i}`))
    );
    expect(variants).toEqual(new Set(["static", "adaptive"]));
  });

  it("builds 3 distinct options including the card", () => {
    const options = buildOptions(card, 42);
    expect(options).toHaveLength(3);
    expect(new Set(options.map((o) => o.id)).size).toBe(3);
    expect(options.some((o) => o.id === card.id)).toBe(true);
  });

  it("adaptive ordering surfaces weak topics first", () => {
    const ordered = orderForAdaptive(KOTOFLOW_CARDS, { food: 3 });
    expect(ordered[0].topic).toBe("food");
  });
});
