import { it, expect } from "vitest";
import { buildPool, summarizePools, type Group } from "./limitPools";
import type { ApiKey } from "../../../shared/types";
const account = (tokens: number, overrides: Partial<ApiKey> = {}) =>
  ({
    status: "healthy",
    enabled: true,
    monthlyUsage: { requests: 4, tokens, resetsAt: "" },
    ...overrides,
  }) as ApiKey;
const usage = new Map(
  [1, 2].map((id) => [id, { modelDbId: id, enabled: true, used: 20 }]),
);
function pool(id: string, accounts: ApiKey[], budget = "~1M") {
  const group: Group = {
    id,
    label: id,
    accounts: accounts.map((k) => ({
      ...k,
      platform: id as ApiKey["platform"],
    })),
    list: [1, 2].map((n) => ({
      modelDbId: n,
      platform: id,
      modelId: "sample" + n,
      displayName: "Test",
      enabled: true,
      keyCount: 1,
      monthlyTokenBudget: budget,
    })),
  };
  return buildPool(group, usage);
}
it("keeps personal caps separate from NVIDIA's variable limits", () => {
  const p = pool("nvidia", [
    account(250, { monthlyTokenCap: 1000, monthlyRequestCap: 3 }),
  ]);
  expect(p.stats.low).toBe(0);
  expect(p.available).toBe(0);
  expect(p.localCaps[0]).toMatchObject({ tokensLeft: 750, requestsLeft: 0 });
  expect(summarizePools([p]).remaining).toBe(0);
});
it("counts a shared plan once and includes usage outside the current model list", () => {
  const p = pool("example", [
    account(100),
    account(300),
    account(700, { enabled: false }),
  ]);
  expect(p.active).toHaveLength(2);
  expect(p.remaining).toBe(999600);
  expect(summarizePools([p])).toMatchObject({
    totalUsed: 400,
    minEstimate: 1000000,
    remaining: 999600,
  });
});
it("does not deduct unknown-plan usage or one plan's overage from another", () => {
  const a = pool("one", [account(1100000)]);
  const b = pool("two", [account(100)], "~2-3M");
  const c = pool("nvidia", [account(200000)]);
  expect([a.remaining, b.remaining, c.remaining]).toEqual([0, 1999900, 0]);
  expect(summarizePools([a, b, c])).toMatchObject({
    minEstimate: 3000000,
    maxEstimate: 4000000,
    remaining: 1999900,
    totalUsed: 1300100,
    budgetedUsage: 1100100,
  });
});
it("does not pool a local cap across keys or treat missing usage as a full balance", () => {
  const p = pool("one", [
    account(700, { monthlyTokenCap: 500 }),
    account(0, { monthlyUsage: undefined, monthlyTokenCap: 500 }),
  ]);
  expect(p.localCaps.map((c) => c.tokensLeft)).toEqual([0, undefined]);
  expect(p.used).toBe(40);
});
