import { describe, expect, it } from "vitest";
import {
  classifyConfidence,
  composeRollup,
  retrieveUpdates,
} from "./zettle-data";

describe("zettle retrieval simulation", () => {
  it("ranks the pricing decision first for a pricing question", () => {
    const hits = retrieveUpdates("What did the team decide about pricing?");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].doc.id).toBe("pricing-decision");
  });

  it("finds the onboarding owner doc", () => {
    const hits = retrieveUpdates("Who owns the onboarding redesign?");
    expect(hits[0].doc.id).toBe("onboarding-owner");
  });

  it("returns no hits for an ungrounded revenue-forecast question", () => {
    const hits = retrieveUpdates("What is the revenue forecast for next year?");
    expect(classifyConfidence(hits)).toBe("low");
  });

  it("classifies multi-hit strong matches as high confidence", () => {
    const hits = retrieveUpdates("launch risk blocked auth sso security");
    expect(hits.length).toBeGreaterThanOrEqual(2);
    expect(classifyConfidence(hits)).toBe("high");
  });

  it("composes a rollup with numbered citation markers", () => {
    const hits = retrieveUpdates("pricing seat plan billing annual");
    const rollup = composeRollup(hits);
    expect(rollup).toContain("[1]");
    expect(rollup.toLowerCase()).toContain("pricing");
  });
});
