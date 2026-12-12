import { it, expect } from "vitest";
import { metrics, allowance } from "./allowance";
import type { Model } from "./Relay";
const model = (monthlyTokenBudget: string) => ({ monthlyTokenBudget }) as Model;
it("does not convert rate limits or credits into tokens", () => {
  for (const s of [
    "40 RPM",
    "14.4K rpd",
    "1K calls/mo shared",
    "1K free-model calls/day",
    "2K credits/day",
    "$3/month per 1M tokens",
    "10,000 credits/month (~$1)",
    "10,000 neurons/day shared",
    "",
  ])
    expect(allowance(model(s)).high).toBe(0);
});
it("preserves ranges, daily renewal and shared pools", () => {
  expect(allowance(model("~50-100M"))).toEqual({ low: 50e6, high: 100e6 });
  expect(allowance(model("450,000 shared free tokens/day")).low).toBe(13.5e6);
  expect(
    allowance(model("free · 500K tokens/day (1M with Telegram)")).high,
  ).toBe(15e6);
  expect(allowance(model("free · 7M/day shared")).low).toBe(210e6);
  expect(allowance(model("1M shared input/output tokens/month")).low).toBe(1e6);
  expect(metrics([model("~3M"), model("~3M"), model("~6M")]).Budget).toBe(6e6);
});
