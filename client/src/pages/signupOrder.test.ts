import { describe, it, expect } from "vitest";
import type { Model, Provider } from "./Relay";
import { signupPick, comparePicks, allowancePoints } from "./signupOrder";
const provider: Provider = { value: "example", label: "Example", url: "" };
const point = (percentile: number, value = 40) => ({
  percentile,
  value,
  metric: "test",
  date: "2026-12-12",
});
const model: Model = {
  platform: "example",
  displayName: "Example",
  modelId: "a",
  modelDbId: 1,
  enabled: true,
  supportsTools: true,
  measured: { id: "a", index: "aa", aa: point(80) },
};
describe("Provider signup order", () => {
  it("only ranks active catalog entries", () => {
    for (const change of [
      { enabled: false },
      { modelDbId: undefined },

      { retiredUpstream: true },
    ])
      expect(signupPick(provider, [{ ...model, ...change }])).toBeUndefined();
  });
  it("keeps providers with no comparable test separate without inventing a quality score", () => {
    const unknown = signupPick(provider, [
      { ...model, modelId: "moondream3-preview", measured: undefined },
    ]);
    expect(unknown?.quality).toBeNull();
    expect(comparePicks(signupPick(provider, [model]), unknown)).toBeLessThan(
      0,
    );
    expect(comparePicks(unknown, undefined)).toBeLessThan(0);
  });
  it("compares relative standings and leaves raw scales separate", () => {
    const pick = signupPick(provider, [
      { ...model, measured: { ...model.measured!, coding: point(60, 1480) } },
    ])!;
    expect(pick.quality).toBe(70);
    expect(pick.allowance).toBe(0);
    expect(pick.total).toBe(47);
  });
  it("puts no-signup tools first, followed by accounts with tools, then chat", () => {
    const guest = signupPick({ ...provider, keyless: true }, [
      { ...model, measured: { ...model.measured!, aa: point(10) } },
    ]);
    const account = signupPick(provider, [model]);
    const chat = signupPick({ ...provider, keyless: true }, [
      { ...model, supportsTools: false },
    ]);
    expect(comparePicks(guest, account)).toBeLessThan(0);
    expect(comparePicks(account, chat)).toBeLessThan(0);
    expect(comparePicks(chat, undefined)).toBeLessThan(0);
  });
  it("weights the tighter limit and does not project a monthly total", () => {
    expect(
      allowancePoints(
        {
          kind: "rate",
          headline: "",
          detail: "",
          note: "",
          rpm: 25,
          daily: 20,
        },
        "example",
      ),
    ).toBe(9);
  });
  it("prefers fewer signup requirements for the same model", () => {
    expect(
      comparePicks(
        signupPick(provider, [model]),
        signupPick({ ...provider, label: "Example (Discord)" }, [model]),
      ),
    ).toBeLessThan(0);
  });
  it("breaks ties consistently regardless of input order", () => {
    expect(
      signupPick(provider, [{ ...model, modelId: "z" }, model])?.model.modelId,
    ).toBe("a");
  });
});
