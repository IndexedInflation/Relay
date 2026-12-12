import { describe, it, expect } from "vitest";
import { usageFor, valueScore, levelFromPrompts } from "./usage";
import type { Model } from "./Relay";

const model = (p: Partial<Model>): Model => ({
  platform: "custom-test",
  modelId: "m",
  displayName: "M",
  enabled: true,
  ...p,
});

describe("free usage", () => {
  it("turns limits into coding prompts and picks the tightest", () => {
    const u = usageFor(model({ rpdLimit: 300, monthlyTokenBudget: "3M" }));
    // 300 requests = 20 prompts; 3M tokens a month = 1 prompt a day.
    expect(u.perDay).toBe(1);
    expect(u.level).toBe("Little");
    expect(u.prompts).toBe("About 1 coding prompt a day");
  });
  it("labels by prompts a day", () => {
    expect(levelFromPrompts(40)).toBe("Plenty");
    expect(levelFromPrompts(12)).toBe("Good");
    expect(levelFromPrompts(4)).toBe("Some");
    expect(levelFromPrompts(1)).toBe("Little");
  });
  it("marks one-request-a-minute limits slow and never better than Some", () => {
    const u = usageFor(model({ rpmLimit: 1 }));
    expect(u.slow).toBe(true);
    expect(u.level).toBe("Some");
    expect(u.rank).toBeLessThan(10);
  });
  it("says unknown when nothing is published", () => {
    const u = usageFor(model({}));
    expect(u.level).toBe("Unknown");
    expect(u.rank).toBe(-1);
  });
  it("ranks a smart model that runs out fast below a decent one with room", () => {
    const smartTiny = model({
      rpdLimit: 15,
      measured: { id: "a", index: "aa", quality: { metric: "aa", value: 70, date: "", percentile: 98 } },
    });
    const goodRoomy = model({
      rpdLimit: 1000,
      measured: { id: "b", index: "aa", quality: { metric: "aa", value: 55, date: "", percentile: 80 } },
    });
    expect(valueScore(goodRoomy)).toBeGreaterThan(valueScore(smartTiny));
  });
});
