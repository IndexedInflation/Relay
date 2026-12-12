import { expect, it } from "vitest";
import { accountIssue, modelStatus } from "./availability";
import type { ApiKey } from "../../../shared/types";
const key = (fields: Partial<ApiKey> = {}) =>
  ({
    enabled: true,
    status: "healthy",
    platform: "nvidia",
    monthlyUsage: { tokens: 100, requests: 4, resetsAt: "" },
    ...fields,
  }) as ApiKey;
const m = {
  modelDbId: 1,
  modelId: "text",
  displayName: "Text",
  enabled: true,
  keyCount: 1,
  platform: "nvidia",
};
it("distinguishes a personal cap from key and provider errors", () => {
  expect(accountIssue([key({ monthlyTokenCap: 100 })])).toBe(
    "Monthly limit reached",
  );
  expect(accountIssue([key({ monthlyRequestCap: 4 })])).toBe(
    "Monthly limit reached",
  );
  expect(
    accountIssue([key({ monthlyTokenCap: 0, monthlyRequestCap: 0 })]),
  ).toBe("");
  expect(accountIssue([key({ status: "invalid" })])).toBe("Check key");
  expect(accountIssue([key({ status: "rate_limited" })])).toBe(
    "Temporarily limited",
  );
  expect(accountIssue([key({ enabled: false })])).toBe("Paused");
});
it("requires a single eligible key satisfying all conditions", () => {
  const capped = key({ monthlyTokenCap: 1 }),
    unrelated = key({ modelScope: ["image"] });
  expect(modelStatus(m, [capped, unrelated])).toBe("Monthly limit reached");
  expect(modelStatus(m, [capped, key()])).toBe("Enabled");
  expect(modelStatus(m, [unrelated])).toBe("Outside key access");
  expect(
    modelStatus(m, [
      key({
        cooldowns: [
          {
            modelId: "text",
            remainingMs: 5000,
            expiresAtMs: Date.now() + 5000,
          },
        ],
      }),
    ]),
  ).toBe("Temporarily limited");
  expect(
    modelStatus(m, [
      key({
        cooldowns: [
          {
            modelId: "other",
            remainingMs: 5000,
            expiresAtMs: Date.now() + 5000,
          },
        ],
      }),
    ]),
  ).toBe("Enabled");
});
it("keeps custom endpoints separate even with the same model name", () => {
  const custom = {
    ...m,
    platform: "custom",
    endpointScope: "https://a.example/v1",
  };
  const one = key({
    platform: "custom",
    baseUrl: "https://a.example/v1/",
    monthlyRequestCap: 4,
  });
  const two = key({ platform: "custom", baseUrl: "https://b.example/v1" });
  expect(modelStatus(custom, [one, two])).toBe("Monthly limit reached");
  expect(modelStatus(custom, [two])).toBe("Outside key access");
});
