import { it, expect, vi } from "vitest";
import {
  applyRule,
  checkProviders,
  PROVIDER_RULES,
} from "../services/relay-providers.js";
import { initDb, getDb } from "../db/index.js";
import { encrypt } from "../lib/crypto.js";
import { reconcile } from "../services/relay-list.js";

const ids = (rows: { modelId: string }[] | null) =>
  (rows ?? []).map((r) => r.modelId).sort();

it("uses each provider's own free marker", () => {
  const none = new Set<string>();
  expect(
    ids(
      applyRule(
        "xkiro",
        {
          data: [
            { id: "a/free", access_tier: "free", pricing: { input: 0, output: 0 } },
            { id: "a/paid", access_tier: "paid", pricing: { input: 1, output: 2 } },
            { id: "a/odd", access_tier: "free", pricing: { input: 0, output: 1 } },
          ],
        },
        none,
      ),
    ),
  ).toEqual(["a/free"]);
  expect(
    ids(
      applyRule(
        "routeway",
        {
          data: [
            {
              id: "m:free",
              pricing: {
                input: { price_per_million_t: 0 },
                output: { price_per_million_t: 0 },
              },
            },
            {
              id: "m",
              pricing: {
                input: { price_per_million_t: 0 },
                output: { price_per_million_t: 0 },
              },
            },
          ],
        },
        none,
      ),
    ),
  ).toEqual(["m:free"]);
  expect(
    ids(
      applyRule(
        "airforce",
        {
          data: [
            { id: "ok", tier: "free", supports_chat: true, access_tiers: ["free"] },
            { id: "paid", tier: "paid", supports_chat: true, access_tiers: ["free"] },
            {
              id: "locked",
              tier: "free",
              supports_chat: true,
              min_tier: "paid_only",
              access_tiers: ["paid_only"],
            },
          ],
        },
        none,
      ),
    ),
  ).toEqual(["ok"]);
  expect(
    ids(applyRule("waterfall", { data: [{ id: "x-free" }, { id: "x" }] }, none)),
  ).toEqual(["x-free"]);
  expect(
    ids(
      applyRule(
        "zhipu",
        { data: [{ id: "glm-5-flash" }, { id: "glm-5" }] },
        none,
      ),
    ),
  ).toEqual(["glm-5-flash"]);
});

it("skips non-chat models and rejects unreadable lists", () => {
  const rows = applyRule(
    "nvidia",
    {
      data: [
        { id: "org/chat-model" },
        { id: "nvidia/nv-embedqa-e5-v5" },
        { id: "meta/llama-guard-4-12b" },
        { id: "bigcode/starcoder2-15b" },
        { id: "org/model-base" },
        { id: "bad id with spaces" },
      ],
    },
    new Set(),
  );
  expect(ids(rows)).toEqual(["org/chat-model"]);
  expect(applyRule("nvidia", { data: [] }, new Set())).toBeNull();
  expect(applyRule("nvidia", "<html>", new Set())).toBeNull();
  expect(applyRule("unknown", { data: [{ id: "x" }] }, new Set())).toBeNull();
});

it("adds credit models only up to the catalog's median price", () => {
  const list = {
    data: [
      { id: "cheap", pricing: { type: "per_million_tokens", input: 0.1, output: 0.2 } },
      { id: "mid", pricing: { type: "per_million_tokens", input: 1, output: 2 } },
      { id: "pricey", pricing: { type: "per_million_tokens", input: 5, output: 20 } },
      { id: "new-cheap", pricing: { type: "per_million_tokens", input: 0.5, output: 1 } },
      { id: "new-pricey", pricing: { type: "per_million_tokens", input: 3, output: 9 } },
      { id: "premium", premium_model: true, pricing: { type: "per_million_tokens", input: 0, output: 0 } },
    ],
  };
  const rows = applyRule("electronhub", list, new Set(["cheap", "mid", "pricey"]));
  expect(ids(rows)).toEqual(["cheap", "mid", "new-cheap"]);
  expect(rows!.every((r) => r.auto)).toBe(true);
  // Without a catalog model to compare against there is no safe ceiling.
  expect(applyRule("electronhub", list, new Set())).toEqual([]);
});

it("never routes review providers or a paid OVH key automatically", () => {
  expect(
    applyRule("router9", { data: [{ id: "a/b" }] }, new Set())!.every((r) => !r.auto),
  ).toBe(true);
  expect(
    applyRule("ovh", { data: [{ id: "m" }] }, new Set(), { autoAllowed: false })![0]
      .auto,
  ).toBe(false);
  // Unknown tool support counts as no tools.
  expect(
    applyRule("nvidia", { data: [{ id: "a/b" }] }, new Set())![0].supportsTools,
  ).toBe(false);
});

it("sends a key only to its own provider and never to public lists", async () => {
  initDb(":memory:");
  const db = getDb();
  const secret = "gsk_test_secret";
  const { encrypted, iv, authTag } = encrypt(secret);
  db.prepare(
    "INSERT INTO api_keys (platform, label, encrypted_key, iv, auth_tag, status, enabled) VALUES ('groq','',?,?,?,'healthy',1)",
  ).run(encrypted, iv, authTag);
  const calls: { url: string; auth: string | null }[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string, init?: RequestInit) => {
      calls.push({
        url: String(url),
        auth: new Headers(init?.headers).get("authorization"),
      });
      if (String(url).includes("groq.com"))
        return Response.json({ data: [{ id: "new-groq-model" }, { id: "whisper-large-v3" }] });
      return Response.json({ data: [{ id: "org/x" }] });
    }),
  );
  try {
    const result = await checkProviders(new Map());
    const groq = calls.filter((c) => c.url.includes("groq.com"));
    expect(groq).toHaveLength(1);
    expect(groq[0].auth).toBe("Bearer " + secret);
    expect(calls.filter((c) => !c.url.includes("groq.com")).every((c) => !c.auth)).toBe(true);
    expect(result.rows.filter((r) => r.platform === "groq").map((r) => r.modelId)).toEqual([
      "new-groq-model",
    ]);
    const coverage = new Map(result.coverage.map((c) => [c.platform, c]));
    expect(coverage.get("groq")?.how).toBe("key");
    expect(coverage.get("mistral")?.how).toBe("keyless");
    expect(coverage.get("powertokens")?.how).toBe("keyless");
    expect(coverage.get("nvidia")?.how).toBe("public");
    expect(coverage.get("jamai")?.how).toBe("keyless");
    expect(calls.some((c) => c.url.includes("mistral.ai"))).toBe(false);
    expect(calls.some((c) => c.url.includes("jamaibase"))).toBe(false);
    expect(result.coverage).toHaveLength(Object.keys(PROVIDER_RULES).length);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("pauses its own additions when a direct list drops them", () => {
  initDb(":memory:");
  const row = (id: string) => ({
    platform: "nvidia",
    modelId: id,
    displayName: id,
    supportsTools: false,
    auto: true,
  });
  expect(reconcile("nvidia", [row("org/a"), row("org/b")]).added).toBe(2);
  expect(reconcile("nvidia", [row("org/a")]).paused).toBe(1);
  expect(
    getDb()
      .prepare("SELECT source FROM models WHERE platform='nvidia' AND model_id='org/b'")
      .pluck()
      .get(),
  ).toBe("relay-paused");
});

it("names ID-only models from models.dev and renames earlier additions", () => {
  initDb(":memory:");
  const rows = applyRule("nvidia", { data: [{ id: "org/kimi-x" }, { id: "org/plain" }] }, new Set(), {
    name: (id) => (id === "org/kimi-x" ? "Kimi X" : undefined),
  })!;
  expect(rows.map((r) => r.displayName).sort()).toEqual(["Kimi X", "org/plain"]);
  reconcile("nvidia", [{ platform: "nvidia", modelId: "org/kimi-x", displayName: "org/kimi-x", auto: true }]);
  reconcile("nvidia", rows);
  expect(
    getDb().prepare("SELECT display_name FROM models WHERE model_id='org/kimi-x'").pluck().get(),
  ).toBe("Kimi X");
});

import { recordRun, readRuns, readMeta, modelKey } from "../services/relay-history.js";
import { KEYLESS } from "../services/relay-providers.js";
it("keeps an update history with first-seen dates", () => {
  initDb(":memory:");
  const k = modelKey("nvidia", "org/a");
  const first = recordRun({
    at: 1000, ms: 5, checked: 40, ok: 40, failed: [],
    seen: [{ platform: "nvidia", modelId: "org/a" }], added: [], paused: [], resumed: [], existing: [k],
  });
  expect(first.first).toBe(true);
  expect(first.added).toEqual([k]);
  expect(readMeta()[k].backfilled).toBe(true);
  const b = modelKey("nvidia", "org/b");
  const second = recordRun({
    at: 2000, ms: 5, checked: 40, ok: 39, failed: ["ovh"],
    seen: [{ platform: "nvidia", modelId: "org/a" }, { platform: "nvidia", modelId: "org/b", listedAt: 1500 }, { platform: "router9", modelId: "x" }],
    added: [b], paused: [], resumed: [], existing: [k, b],
  });
  expect(second.first).toBeUndefined();
  expect(second.added).toEqual([b]);
  expect(second.review).toEqual([modelKey("router9", "x")]);
  expect(readMeta()[b]).toMatchObject({ firstSeen: 2000, listedAt: 1500 });
  expect(readMeta()[k].firstSeen).toBe(1000);
  expect(readRuns().map((r) => r.at)).toEqual([2000, 1000]);
});

it("reads models.dev for key-only providers and trusts only varied list dates", async () => {
  const dev = {
    groq: { models: { "new-model": { id: "new-model", name: "New", tool_call: true, release_date: "2026-12-01", modalities: { output: ["text"] } }, old: { id: "old", status: "deprecated" } } },
  };
  const rows = applyRule("groq", await KEYLESS.groq.get(dev), new Set(), { override: KEYLESS.groq, via: "models.dev" })!;
  expect(rows.map((r) => [r.modelId, r.supportsTools, r.via, r.releasedAt])).toEqual([
    ["new-model", true, "models.dev", Date.parse("2026-12-01")],
  ]);
  const now = Math.floor(Date.now() / 1000);
  const same = applyRule("nvidia", { data: [1, 2, 3].map((i) => ({ id: "a/" + i, created: now })) }, new Set())!;
  expect(same.every((r) => r.listedAt === undefined)).toBe(true);
  const varied = applyRule("nvidia", { data: [1, 2, 3].map((i) => ({ id: "a/" + i, created: now - i * 30 * 86400 })) }, new Set())!;
  expect(varied[0].listedAt).toBe((now - 30 * 86400) * 1000);
});

import { parseGroqLimits, amount, providerDefaults, fillLimits, readLimitSources } from "../services/relay-limits.js";
it("reads per-model limits from Groq's table and shared limits from the catalog", async () => {
  expect(amount("14.4K")).toBe(14400);
  expect(amount("1.2M")).toBe(1200000);
  expect(amount("\\-")).toBeNull();
  const groq = parseGroqLimits(
    "| MODEL ID | RPM | RPD | TPM | TPD |\n| -------- | --- |\n| openai/gpt-oss-120b | 30 | 1K | 8K | 200K | \\- |\n| whisper-large-v3 | 20 | 2K | \\- | \\- |",
  );
  expect(groq.get("openai/gpt-oss-120b")).toEqual({ rpm: 30, rpd: 1000, tpm: 8000, tpd: 200000, budget: "" });
  initDb(":memory:");
  const db = getDb();
  const add = db.prepare(
    "INSERT INTO models (platform, model_id, display_name, intelligence_rank, speed_rank, rpm_limit, monthly_token_budget, source) VALUES ('testprov', ?, ?, 1, 1, ?, ?, ?)",
  );
  add.run("a", "a", 40, "free · 40 RPM", "catalog");
  add.run("b", "b", 40, "free · 40 RPM", "catalog");
  add.run("c", "c", 10, "", "catalog");
  add.run("new", "new", null, "", "relay");
  expect(providerDefaults().get("testprov")).toMatchObject({ rpm: 40, budget: "free · 40 RPM" });
  expect(await fillLimits(() => "NVIDIA NIM")).toBeGreaterThanOrEqual(1);
  expect(db.prepare("SELECT rpm_limit FROM models WHERE platform='testprov' AND model_id='new'").pluck().get()).toBe(40);
  expect(readLimitSources()[modelKey("testprov", "new")]).toBe("Same as NVIDIA NIM’s other free models");
});

it("keeps models when a list suddenly loses most of them", () => {
  initDb(":memory:");
  const row = (id: string) => ({ platform: "septor", modelId: id, displayName: id, supportsTools: false, auto: true });
  const ids = ["a", "b", "c", "d", "e", "f"].map((x) => "m-" + x + "-free");
  expect(reconcile("septor", ids.map(row)).added).toBe(6);
  // A broken page returns 1 of 6: nothing is paused.
  expect(reconcile("septor", [row(ids[0])]).paused).toBe(0);
  expect(getDb().prepare("SELECT COUNT(*) FROM models WHERE platform='septor' AND source='relay' AND enabled=1").pluck().get()).toBe(6);
  // A normal change still pauses the dropped model.
  expect(reconcile("septor", ids.slice(1).map(row)).paused).toBe(1);
});

import { parseBudget } from "../lib/budget.js";
it("gives found models a sourced token figure FreeLLMAPI's parser reads", async () => {
  initDb(":memory:");
  const db = getDb();
  db.prepare(
    "INSERT INTO models (platform, model_id, display_name, intelligence_rank, speed_rank, monthly_token_budget, source) VALUES ('septor', 'x-free', 'x', 1, 1, '', 'relay')",
  ).run();
  await fillLimits(() => "Septor");
  const label = db.prepare("SELECT monthly_token_budget FROM models WHERE model_id='x-free'").pluck().get() as string;
  expect(parseBudget(label)).toBe(7_500_000);
  expect(readLimitSources()[modelKey("septor", "x-free")]).toBe("From septorlabs.com/pricing");
});
