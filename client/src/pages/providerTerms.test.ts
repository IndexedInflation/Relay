import { describe, expect, it } from "vitest";
import type { Model } from "./Relay";
import { terms } from "./providerTerms";

const model = (platform: string, values: Partial<Model> = {}): Model => ({
  platform,
  modelId: "sample/model:free",
  displayName: "Test model",
  enabled: false,
  ...values,
});

describe("provider allowance wording", () => {
  it("never calls a rate-limited provider unlimited", () => {
    const result = terms("nvidia", [model("nvidia", { rpmLimit: 40 })]);
    expect(result.kind).toBe("rate");
    expect(result.headline).toContain("rate limited");
    expect(result.detail).toBe("No monthly token cap published");
    expect(result.rpm).toBeUndefined();
    expect(result.note).toMatch(/40 requests per minute .*estimate/i);
    expect(result.note).toMatch(/slow or pause requests/i);
    expect(result.kind).not.toBe("unlimited");
  });

  it("describes Kilo's per-IP hourly cap in request units", () => {
    const result = terms("kilo", [model("kilo")]);
    expect(result.detail).toBe("200 requests/hour per IP");
    expect(result.rpm).toBeUndefined();
    expect(result.daily).toBeUndefined();
    expect(result.note).toMatch(/shared across Kilo's free models/i);
  });

  it("shows the published OpenRouter cap only for free variants", () => {
    const free = terms("openrouter", [model("openrouter")]);
    const mixed = terms("openrouter", [
      model("openrouter"),
      model("openrouter", { modelId: "sample/paid" }),
    ]);
    expect(free).toMatchObject({ kind: "rate", rpm: 20, daily: 50 });
    expect(mixed.detail).toBe("Limits vary by model");
    expect(mixed.note).toMatch(/other zero-price models may use different/i);
  });

  it("does not describe OVH anonymous requests as a token budget", () => {
    const result = terms("ovh", [model("ovh")]);
    expect(result).toMatchObject({ kind: "rate", rpm: 2 });
    expect(result.detail).toMatch(/per IP and model/);
    expect(result.tokens).toBeUndefined();
  });

  it("distinguishes compute units from tokens and request counts", () => {
    const result = terms("cloudflare", [
      model("cloudflare", { monthlyTokenBudget: "10,000 neurons/day shared" }),
    ]);
    expect(result).toMatchObject({
      kind: "credits",
      detail: "10,000 neurons/day",
    });
    expect(result.tokens).toBeUndefined();
    expect(result.daily).toBeUndefined();
    expect(result.note).toMatch(/not text tokens/i);
  });

  it("separates shared daily tokens from request limits", () => {
    const result = terms("sample", [
      model("sample", {
        monthlyTokenBudget: "450,000 shared free tokens/day",
      }),
    ]);
    expect(result).toMatchObject({
      kind: "tokens",
      tokens: 13_500_000,
      high: 13_500_000,
    });
    expect(result.detail).toBe("≈450K tokens/day · ≈13.5M/month");
    expect(result.daily).toBeUndefined();
  });

  it("keeps token-per-day, request-per-day and monthly-call units separate", () => {
    const result = terms("sample", [
      model("sample", {
        monthlyTokenBudget: "500K tokens/day · 5,000 req/day",
      }),
    ]);
    expect(result).toMatchObject({
      kind: "tokens",
      tokens: 15_000_000,
      daily: 5_000,
    });
    const calls = terms("sample", [
      model("sample", { monthlyTokenBudget: "1K calls/mo shared" }),
    ]);
    expect(calls).toMatchObject({
      kind: "rate",
      detail: "1K calls/month shared",
    });
    expect(calls.tokens).toBeUndefined();
  });

  it("keeps Google and Groq request caps as per-model limits", () => {
    const google = terms("google", [
      model("google", { rpdLimit: 20 }),
      model("google", { rpdLimit: 5 }),
    ]);
    const groq = terms("groq", [
      model("groq", { rpmLimit: 30, rpdLimit: 14400 }),
    ]);
    expect(google).toMatchObject({ kind: "rate", daily: 20 });
    expect(google.note).toMatch(/depend on the model and project/i);
    expect(groq).toMatchObject({ kind: "rate", rpm: 30, daily: 14400 });
    expect(groq.detail).toMatch(/highest model limit/i);
  });

  it("does not treat a promotional cost per token as shared credits", () => {
    const result = terms("sample", [
      model("sample", { monthlyTokenBudget: "free · promo $0/token" }),
    ]);
    expect(result.kind).toBe("unknown");
    expect(result.headline).toBe("Allowance unconfirmed");
  });

  it("uses only listed token amounts and leaves the account total qualified", () => {
    const result = terms("sample", [
      model("sample", { monthlyTokenBudget: "~50-100M" }),
      model("sample", { monthlyTokenBudget: "~15M" }),
    ]);
    expect(result).toMatchObject({
      kind: "tokens",
      tokens: 50_000_000,
      high: 100_000_000,
    });
    expect(result.detail).toContain("tokens/month");
    expect(result.note).toMatch(
      /not necessarily the provider account's shared total/i,
    );
  });

  it("does not imply Mistral Free mode includes a blanket API quota", () => {
    const result = terms("mistral", [
      model("mistral", { monthlyTokenBudget: "~50-100M" }),
    ]);
    expect(result.kind).toBe("unknown");
    expect(result.note).toMatch(
      /does not establish a blanket free API token allowance/i,
    );
  });

  it("does not invent allowance limits for an unverified provider", () => {
    const result = terms("unknown-provider", [model("unknown-provider")]);
    expect(result.kind).toBe("unknown");
    expect(result.tokens).toBeUndefined();
    expect(result.rpm).toBeUndefined();
    expect(result.daily).toBeUndefined();
  });

  it("keeps each concise provider summary under 44 characters", () => {
    const cases = [
      ["nvidia", model("nvidia", { rpmLimit: 40 })],
      ["kilo", model("kilo")],
      ["openrouter", model("openrouter")],
      ["ovh", model("ovh")],
      ["cloudflare", model("cloudflare")],
      ["google", model("google", { rpdLimit: 1_500 })],
      ["mistral", model("mistral")],
      ["groq", model("groq", { rpdLimit: 14_400 })],
      [
        "generic",
        model("generic", { monthlyTokenBudget: "Shared daily free credits" }),
      ],
      [
        "generic",
        model("generic", {
          monthlyTokenBudget: "450,000 shared free tokens/day",
        }),
      ],
      [
        "generic",
        model("generic", { monthlyTokenBudget: "1K calls/mo shared" }),
      ],
    ] as const;
    for (const [platform, entry] of cases) {
      const result = terms(platform, [entry]);
      expect(
        result.detail.length,
        `${platform}: ${result.detail}`,
      ).toBeLessThanOrEqual(43);
    }
  });
});

describe("units in the local catalog", () => {
  const plan = (monthlyTokenBudget: string) =>
    terms("sample", [model("sample", { monthlyTokenBudget })]);
  it("reads qualified monthly requests without counting tokens", () => {
    expect(
      plan("1,000 free-model requests/month · shared account quota"),
    ).toMatchObject({ kind: "rate", detail: "1K calls/month shared" });
    expect(plan("1K free-model calls/day").tokens).toBeUndefined();
    expect(plan("1K free-model calls/day").daily).toBe(1000);
  });
  it("keeps daily and minute limits visible together", () => {
    expect(
      plan("50 successful free requests/day shared; 5 RPM; no top-up"),
    ).toMatchObject({ kind: "rate", daily: 50, rpm: 5 });
    expect(plan("free · 14.4K rpd")).toMatchObject({
      kind: "rate",
      daily: 14400,
    });
  });
  it("does not present negated credits as a grant", () => {
    expect(
      plan(
        "Ongoing community-provided free API; volunteer capacity, not monthly credits",
      ).kind,
    ).not.toBe("credits");
    expect(plan("$0 model (0 Credits); limits unpublished").kind).not.toBe(
      "credits",
    );
    expect(plan("10,000 credits/month (~$1), shared").kind).toBe("credits");
  });
  it("keeps request and token allowances in the same line separate", () => {
    expect(plan("500K tokens/day · 5,000 requests/day")).toMatchObject({
      kind: "tokens",
      tokens: 15000000,
      daily: 5000,
    });
    expect(
      plan("3M ELLM chat tokens/month shared per organization").tokens,
    ).toBe(3000000);
    expect(plan("5K calls/month shared").tokens).toBeUndefined();
    expect(plan("10K messages/day").tokens).toBeUndefined();
  });
});
it("keeps time-limited trials, compute time and monthly tokens separate", () => {
  expect(terms("iteracompute", []).tokens).toBe(30000000);
  expect(terms("hfspaces", []).detail).toContain("5 minutes");
  expect(terms("huggingface", []).headline).toContain("Paid");
  expect(terms("cohere", []).detail).toContain("1,000 calls/month");
  expect(terms("cerebras", []).headline).toBe("One-time trial");
  for (const id of ["hfspaces", "huggingface", "cerebras", "cohere"])
    expect(terms(id, []).tokens).toBeUndefined();
  expect(
    terms("other", [
      model("other", { monthlyTokenBudget: "free · shared daily allowance" }),
    ]).headline,
  ).toBe("Daily limit");
});
import { modelTerms, hasAmount } from "./providerTerms";
it("compares the scored model's allowance, never a different model's larger cap", () => {
  const top = model("groq", { rpdLimit: 250, rpmLimit: 30 });
  expect(terms("groq", [top, model("groq", { rpdLimit: 14400 })]).daily).toBe(
    14400,
  );
  expect(modelTerms(top).detail).toContain("250 requests/day");
  expect(hasAmount(modelTerms(model("google")))).toBe(false);
  expect(hasAmount(modelTerms(model("kilo")))).toBe(true);
  expect(hasAmount(modelTerms(model("cohere")))).toBe(true);
  expect(hasAmount(modelTerms(model("nvidia")))).toBe(false);
  expect(modelTerms(model("kenari")).daily).toBe(50);
  expect(modelTerms(model("routeway")).daily).toBe(200);
  expect(
    modelTerms(model("typhoon", { modelId: "typhoon-v2.5-30b-a3b-instruct" }))
      .rpm,
  ).toBe(200);
});
