import { describe, expect, it } from "vitest";
import * as SignalUI from "./src";

describe("@blue/signal-ui package exports", () => {
  it("exports all 10 documented AI primitives", () => {
    expect(SignalUI.SIGNAL_UI_PRIMITIVES).toHaveLength(10);
    for (const name of SignalUI.SIGNAL_UI_PRIMITIVES) {
      expect(typeof SignalUI[name], name).toBe("function");
    }
  });
});
