import { it, expect } from "vitest";
import { freeChat, kenariChat, reviewRows } from "../services/relay-list.js";
const item = {
  id: "example:free",
  pricing: { prompt: "0", completion: "0.00" },
  architecture: { output_modalities: ["text"] },
};
it("only accepts explicitly free text models", () => {
  expect(freeChat(item)).toBe(true);
  expect(freeChat({ ...item, id: "example" })).toBeFalsy();
  expect(freeChat({ ...item, pricing: undefined })).toBeFalsy();
  expect(
    freeChat({ ...item, pricing: { ...item.pricing, request: "0.2" } }),
  ).toBeFalsy();
  expect(
    freeChat({ ...item, architecture: { output_modalities: ["image"] } }),
  ).toBeFalsy();
});
import {
  summarize,
  indexScores,
  selectIndex,
} from "../services/relay-scores.js";
import { seed } from "../services/relay-seed.js";
it("prefers primary results, respects tied scores and does not mix raw scales", () => {
  const score = (
    modelId: string,
    metric: string,
    value: number,
    variant = false,
  ) => ({ modelId, metric, value, variant, observedAt: "2026-12-01" });
  const data = summarize({
    generatedAt: "2026-12-01",
    scores: [
      score("org/a", "arena_text_elo", 1200),
      score("org/b", "epoch_eci", 142),
      score("org/d", "epoch_gpqa_diamond", 0.999),
      score("org/e", "epoch_eci", 155),
      score("org/a", "aa_intelligence_index", 10),
      score("org/a", "aa_intelligence_index", 92, true),
      score("org/b", "aa_intelligence_index", 10),
      score("org/c", "aa_intelligence_index", 20),
      score("org/c", "aa_output_tokens_per_second", 32),
    ],
    providerEndpoints: {
      "org/a": [{ tps: 22 }, { tps: 2 }],
      "org/c": [{ tps: 88 }],
    },
  });
  const get = indexScores(data);
  expect(get("org/d")).toBeUndefined();
  // A missing index falls back to the other intelligence test, marked as such.
  expect(selectIndex(get("org/a"), "epoch")?.quality?.metric).toBe("aa_intelligence_index");
  expect(selectIndex(get("org/a"), "epoch")?.qualityFallback).toBe(true);
  expect(selectIndex(get("org/e"), "aa")?.quality?.metric).toBe("epoch_eci");
  expect(selectIndex(get("org/b"), "aa")?.qualityFallback).toBe(false);
  expect(selectIndex(get("org/b"), "epoch")?.quality?.value).toBe(142);
  expect(selectIndex(get("org/b"), "aa")?.quality?.value).toBe(10);
  expect(get("org/a:free")?.quality?.percentile).toBe(25);
  expect(get("org/a")?.speed?.value).toBe(12);
  expect(get("org/c")?.speed?.value).toBe(32);
  expect(get("org/a:paid")).toBeUndefined();
  expect(get("org/a-mini")).toBeUndefined();
});
it("does not silently choose between ambiguous short IDs", () => {
  const get = indexScores({
    date: "",
    rows: [{ id: "one/same" }, { id: "two/same" }],
  });
  expect(get("same")).toBeUndefined();
  expect(get("one/same:free")?.id).toBe("one/same");
  expect(indexScores(seed)("Qwen3.8-27B")?.quality?.metric).toBe(
    "aa_intelligence_index",
  );
});
import { initDb, getDb } from "../db/index.js";
import { reconcile } from "../services/relay-list.js";
it("resumes only automatically paused models and ignores empty feeds", () => {
  initDb(":memory:");
  const db = getDb();
  const rows = ["first", "second", "third"].map((id) => ({
    platform: "kilo",
    modelId: "sample/" + id + ":free",
    displayName: id,
    supportsTools: true,
    contextWindow: 8192,
  }));
  const state = () =>
    db
      .prepare(
        "SELECT enabled FROM models WHERE model_id LIKE 'sample/%' ORDER BY model_id",
      )
      .pluck()
      .all();
  expect(reconcile("kilo", rows).added).toBe(3);
  db.prepare("UPDATE models SET enabled=0 WHERE model_id=?").run(
    rows[0].modelId,
  );
  reconcile("kilo", []);
  expect(state()).toEqual([0, 1, 1]);
  expect(reconcile("kilo", rows.slice(2)).paused).toBe(1);
  expect(state()).toEqual([0, 0, 1]);
  reconcile("kilo", rows);
  expect(state()).toEqual([0, 1, 1]);
});

import { vi } from "vitest";
import { listings } from "../services/relay-list.js";

it("lets a manual retry recover immediately after a partial outage and keeps working entries", async () => {
  initDb(":memory:");
  let failed = true;
  const request = vi.fn(async (url: string) => {
    if (url.includes("kenari.id")) return Response.json({ data: [kenari] });
    if (url.includes("models.dev"))
      return Response.json({ nvidia: { models: {} } });
    if (url.includes("integrate.api.nvidia.com"))
      return Response.json(failed ? { data: [] } : { data: [{ id: "model" }] });
    if (url.includes("kepler.ai"))
      return Response.json({ data: [{ id: "sample" }] });
    if (failed && url.includes("openrouter")) throw Error("Offline");
    return Response.json({ data: [{ ...item, id: "sample/test:free" }] });
  });
  vi.stubGlobal("fetch", request);
  try {
    const first = await listings(true);
    expect(first.failed.sort()).toEqual(["nvidia", "openrouter"]);
    expect(first.models.some((m) => m.platform === "kilo")).toBe(true);
    expect(first.models.some((m) => m.platform === "kenari")).toBe(true);
    expect(
      getDb()
        .prepare(
          "SELECT source FROM models WHERE platform='kenari' AND model_id='sample:free'",
        )
        .pluck()
        .get(),
    ).toBe("relay");
    const count = request.mock.calls.length;
    expect((await listings(false)).failed).toHaveLength(2);
    expect(request).toHaveBeenCalledTimes(count);
    failed = false;
    const [second, simultaneous] = await Promise.all([
      listings(true),
      listings(true),
    ]);
    expect(second.failed).toEqual([]);
    expect(simultaneous).toEqual(second);
    expect(request).toHaveBeenCalledTimes(count * 2);
    await listings(true);
    expect(request).toHaveBeenCalledTimes(count * 2);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("distinguishes a provider speed from the cross-provider median and keeps AA first", () => {
  const snapshot = summarize({
    generatedAt: "2026-12-11",
    scores: [
      {
        modelId: "vendor/primary",
        metric: "aa_output_tokens_per_second",
        value: 202,
        observedAt: "2026-12-11",
      },
    ],
    providerEndpoints: {
      "vendor/model": [
        { provider: "Groq", tps: 380 },
        { provider: "Groq", tps: 400 },
        { provider: "Other", tps: 12 },
        { provider: "Other", tps: 30 },
        { provider: "Other", tps: 149 },
        { provider: "Groq", tps: 0 },
      ],
      "vendor/primary": [{ provider: "Groq", tps: 92 }],
      "vendor/google": [
        { provider: "Google", tps: 400 },
        { provider: "Google AI Studio", tps: 120 },
      ],
    },
  });
  const get = indexScores(snapshot);
  const measure = (id: string, platform: string) =>
    selectIndex(get("vendor/" + id), "epoch", platform)?.speed;
  expect(measure("model", "groq")).toMatchObject({
    metric: "provider_endpoint",
    value: 390,
  });
  expect(measure("model", "cloudflare")).toMatchObject({
    metric: "provider_median",
    value: 149,
  });
  expect(measure("primary", "groq")).toMatchObject({
    metric: "aa_output_tokens_per_second",
    value: 202,
  });
  expect(measure("google", "google")?.value).toBe(120);
  expect(measure("model", "groq")!.percentile).toBeGreaterThan(
    measure("model", "cloudflare")!.percentile,
  );
});

const kenari = {
  id: "sample:free",
  endpoints: ["chat"],
  protocols: ["openai-chat"],
  modalities: { output: ["text"] },
  pricing: { free: true, input: null, output: null, tiers: [] },
};
it("requires an active free Kenari chat route and rejects conflicting prices", () => {
  expect(kenariChat(kenari)).toBe(true);
  for (const override of [
    { id: "sample" },
    { sunset_at: 1 },
    { protocols: [] },
    { endpoints: ["embed"] },
    { pricing: { ...kenari.pricing, input: 1 } },
    { pricing: { ...kenari.pricing, free: false } },
    { pricing: { ...kenari.pricing, tiers: [{ input: 1 }] } },
  ])
    expect(kenariChat({ ...kenari, ...override })).toBeFalsy();
});
it("checks all Requesty price tiers and never assumes tool support", () => {
  const tier = { input_price: 0, output_price: 0 };
  const m = {
    ...tier,
    id: "org/sample",
    api: "chat",
    supports_output_text: true,
    context_window: 4000,
    pricing: [tier],
  };
  expect(reviewRows("requesty", [m, m])).toMatchObject([
    { modelId: m.id, supportsTools: false },
  ]);
  expect(
    reviewRows("requesty", [
      { ...m, pricing: [tier, { ...tier, output_price: 1 }] },
      { ...m, pricing: [] },
      { ...m, cached_price: 1 } as typeof m,
      { ...m, api: "images" },
    ]),
  ).toEqual([]);
});
it("excludes non-chat, paid and malformed UnoRouter listings", () => {
  const m = {
    id: "sample:free",
    supported_endpoint_types: ["openai"],
    context_length: 4000,
    max_output_tokens: 512,
  };
  expect(
    reviewRows("unorouter", [
      m,
      { ...m, id: "paid" },
      { ...m, id: "../bad:free" },
      {
        ...m,
        id: "embed:free",
        supported_endpoint_types: ["openai", "embedding"],
      },
    ]),
  ).toMatchObject([{ modelId: m.id, supportsTools: false }]);
});

it("matches provider release names only when the tested version is known", () => {
  const lookup = indexScores(seed);
  expect(lookup("mistral-large-4", "mistral")?.epoch?.value).toBe(154.93);
  expect(lookup("mistral-large-4", "another")?.epoch?.value).toBe(154.93);
  expect(lookup("mistral-large-latest", "mistral")).toBeUndefined();
  expect(lookup("command-a-plus-05-2026", "cohere")?.quality?.value).toBe(6.2);
  expect(lookup("gemma-4-31b-it-free", "septor")?.epoch?.value).toBe(145.5);
  expect(lookup("free-Llama-3.1-8B-Instruct", "simplellm")?.epoch?.value).toBe(
    111.04,
  );
  expect(
    lookup("deepseek/deepseek-v4-flash-0731free:free", "bazaarlink")?.id,
  ).toBe("deepseek/deepseek-v4-flash-0731");
  expect(lookup("glm-4.7-flash", "zhipu")?.epoch).toBeUndefined();
});
it("keeps Arena coding preferences independent from general intelligence and speed", () => {
  const snapshot = summarize({
    generatedAt: "2026-12-12",
    scores: [1050, 1150, 1250].map((value, i) => ({
      modelId: "org/chat-" + i,
      value,
      metric: "arena_text_coding_elo",
      observedAt: "2026-12-11",
    })),
  });
  const get = indexScores(snapshot);
  for (const index of ["aa", "epoch"] as const) {
    const observation = selectIndex(get("chat-1"), index);
    expect(observation?.coding).toMatchObject({ percentile: 50, value: 1150 });
    expect(observation?.quality).toBeUndefined();
    expect(observation?.speed).toBeUndefined();
  }
});

import { parseAA, parseArena, parseEpoch } from "../services/relay-direct.js";
import { withDirect, nameKey } from "../services/relay-scores.js";
it("reads each benchmark's own data and keeps the best tested setting", () => {
  const epoch = parseEpoch(
    'Model,Display name,eci,eci_ci_low\nMuse Ember 1.1,Muse Ember 1.1,160.3,157\n"A, B",,150,1\nNo score,No score,,\n',
  );
  expect(epoch).toEqual([
    { name: "Muse Ember 1.1", metric: "epoch_eci", value: 160.3 },
    { name: "A, B", metric: "epoch_eci", value: 150 },
  ]);
  const model = (id: string, name: string, suffix: string, index: string) =>
    `{"id":"${id}","release":{"slug":"x","name":"${name}"},"name":"${name} (${suffix})","shortName":"x","suffix":"${suffix}","intelligenceIndex":${index}}`;
  const page =
    "<script>self.__next_f.push([1," +
    JSON.stringify(
      "[" +
        [
          model("00000000-0000-0000-0000-000000000001", "Muse Ember 1.1", "xHigh", "38.2"),
          model("00000000-0000-0000-0000-000000000002", "Muse Ember 1.1", "Max", "40.76"),
          model("00000000-0000-0000-0000-000000000003", "Untested", "Max", "null"),
        ].join(",") +
        "]",
    ) +
    "])</script>";
  expect(parseAA(page)).toEqual([
    { name: "Muse Ember 1.1", metric: "aa_intelligence_index", value: 40.8, setting: "Max" },
  ]);
  expect(
    parseArena([
      { model_name: "Muse Wonder (Max)", rating: 1522, category: "coding" },
      { model_name: "Muse Wonder", rating: 1500, category: "coding" },
      { model_name: "Muse Wonder (Max)", rating: 1600, category: "overall" },
    ]),
  ).toEqual([{ name: "Muse Wonder", metric: "arena_text_coding_elo", value: 1522, setting: "Max" }]);
});
it("scores a model the feed has not listed yet under every provider's name", () => {
  const dataset = {
    generatedAt: "2026-12-12T00:00:00Z",
    models: [{ id: "meta/muse-ember", name: "Meta: Muse Ember" }],
    scores: [
      { modelId: "meta/muse-ember", metric: "aa_intelligence_index", value: 36, observedAt: "2026-12-09" },
    ],
  };
  const snapshot = summarize(
    withDirect(
      dataset,
      [
        { name: "Muse Ember 1.1", metric: "epoch_eci", value: 160.3 },
        { name: "Muse Ember", metric: "epoch_eci", value: 158.27 },
        { name: "Muse Ember 1.1", metric: "aa_intelligence_index", value: 40.8 },
      ],
      "2026-12-12",
    ),
  );
  const get = indexScores(snapshot);
  for (const [id, platform, name] of [
    ["meta/muse-ember-1.1:free", "openrouter", "Meta: Muse Ember 1.1 (free)"],
    ["muse-ember-1-1:free", "kenari", "Muse Ember 1.1"],
    ["muse-ember-1.1-free", "waterfall", "Muse Ember 1.1"],
    ["anything", "gizmo", "Muse Ember 1.1"],
  ]) {
    const row = get(id, platform, name);
    expect(row?.quality?.value).toBe(40.8);
    expect(row?.epoch?.value).toBe(160.3);
  }
  // The older release keeps its own scores.
  expect(get("meta/muse-ember")?.quality?.value).toBe(36);
  expect(get("meta/muse-ember")?.epoch?.value).toBe(158.27);
});
it("matches names only when they cannot mean a different model", () => {
  const snapshot = summarize(
    withDirect(
      { generatedAt: "2026-12-12T00:00:00Z", scores: [] },
      [
        { name: "Qwen3-235B-A22B", metric: "arena_text_coding_elo", value: 1397 },
        { name: "Qwen3-235B-A22B-Instruct", metric: "arena_text_coding_elo", value: 1444 },
        { name: "Qwen3-Max-Preview", metric: "arena_text_coding_elo", value: 1456 },
        { name: "Qwen3-Max", metric: "arena_text_coding_elo", value: 1438 },
        { name: "K2 Horizon 7B", metric: "aa_intelligence_index", value: 10 },
        { name: "K2 Horizon 32B", metric: "aa_intelligence_index", value: 14 },
        { name: "Nemotron 3 Ultra", metric: "epoch_eci", value: 147 },
        { name: "Nemotron 3 Ultra 550B A55B", metric: "aa_intelligence_index", value: 11.8 },
        { name: "Mistral Large 3", metric: "arena_text_coding_elo", value: 1449 },
        { name: "Llama 4 Scout", metric: "epoch_eci", value: 127.8 },
        { name: "Command A", metric: "arena_text_coding_elo", value: 1330 },
      ],
      "2026-12-12",
    ),
  );
  const get = indexScores(snapshot);
  expect(get("qwen3-235b-a22b")?.coding?.value).toBe(1397);
  expect(get("qwen3-235b-a22b-instruct")?.coding?.value).toBe(1444);
  expect(get("qwen/qwen3-max:free")?.coding?.value).toBe(1438);
  expect(get("k2-horizon:free")).toBeUndefined();
  const ultra = get("nvidia/nemotron-3-ultra-550b", "blockrun");
  expect([ultra?.epoch?.value, ultra?.quality?.value]).toEqual([147, 11.8]);
  expect(get("mistral-large-2512")?.coding?.value).toBe(1449);
  expect(get("mistral-large-latest", "mistral")).toBeUndefined();
  expect(get("@cf/meta/llama-4-scout-17b-16e-instruct", "cloudflare")?.epoch?.value).toBe(127.8);
  expect(get("command-a-reasoning-08-2025", "cohere")).toBeUndefined();
  expect(nameKey("Meta: Muse Ember 1.1 (free)", true)).toBe(nameKey("muse-ember-1-1:free"));
  expect(nameKey("Muse Ember")).not.toBe(nameKey("Muse Ember 1.1"));
});
it("keeps Arena releases apart and joins a model's only tested release", () => {
  const arena = parseArena(
    [
      ["GPT-4o (2024-05-13)", 1297],
      ["GPT-4o (2024-08-06)", 1283],
      ["Command R (08-2024)", 1169],
      ["Command R", 1128],
      ["Claude Opus 4.5 (Thinking 32K, 20251101)", 1503],
      ["Claude Opus 4.5 (20251101)", 1490],
      ["Qwen3-Max-Preview", 1456],
      ["Qwen3-Max (2025-09-23)", 1438],
      ["Muse Spark 1.3 (Max)", 1510],
    ].map(([model_name, rating]) => ({ model_name: model_name as string, rating: rating as number, category: "coding" })),
  );
  expect(arena.find((a) => a.name === "Claude Opus 4.5 (20251101)")).toMatchObject({ value: 1503, setting: "Thinking 32K" });
  expect(arena.map((a) => a.name)).toContain("GPT-4o (2024-05-13)");
  const snapshot = summarize(
    withDirect(
      {
        generatedAt: "2026-12-12T00:00:00Z",
        models: [{ id: "openai/gpt-4o", name: "OpenAI: GPT-4o" }],
        scores: [{ modelId: "openai/gpt-4o", metric: "epoch_eci", value: 127.19, observedAt: "2026-12-12" }],
      },
      [
        ...arena,
        { name: "Claude Opus 4.5", metric: "epoch_eci", value: 151.7 },
        { name: "Qwen3-Max", metric: "epoch_eci", value: 142.46 },
        { name: "Muse Wonder", metric: "aa_intelligence_index", value: 43.7 },
        { name: "Muse Wonder", metric: "epoch_eci", value: 161.59 },
        { name: "Muse Wonder Full", metric: "aa_intelligence_index", value: 49.9 },
      ],
      "2026-12-12",
    ),
  );
  const get = indexScores(snapshot);
  const opus = get("claude-opus-4-5-20251101");
  expect([opus?.epoch?.value, opus?.coding?.value]).toEqual([151.7, 1503]);
  expect(get("claude-opus-4.5")?.coding?.value).toBe(1503);
  // Documented alias of one dated release: gpt-4o is 2024-08-06.
  expect([get("gpt-4o")?.epoch?.value, get("gpt-4o")?.coding?.value]).toEqual([127.19, 1283]);
  expect(get("command-r-08-2024")?.coding?.value).toBe(1169);
  expect(get("qwen/qwen3-max:free")?.coding?.value).toBe(1438);
  expect(get("qwen/qwen3-max:free")?.epoch?.value).toBe(142.46);
  expect(get("qwen3-max-preview")?.epoch).toBeUndefined();
  // Contributor tiers are the same model.
  expect(get("meta/muse-spark-1.3-contributor:free")?.coding?.value).toBe(1510);
  // Muse Wonder 1.0 takes AA's "Muse Wonder Full", Epoch's "Muse Wonder".
  const wonder = get("muse-wonder-1.0", "experiential", "Muse Wonder");
  expect([wonder?.quality?.value, wonder?.epoch?.value]).toEqual([49.9, 161.59]);
});
import { benchmarkChecks } from "../services/relay-scores.js";
it("lists benchmark results that name a listed model but did not link", () => {
  const snapshot = summarize(
    withDirect(
      { generatedAt: "2026-12-12T00:00:00Z", scores: [] },
      [
        { name: "Qwen3-Max-Preview", metric: "arena_text_coding_elo", value: 1456 },
        { name: "Qwen3-Max", metric: "arena_text_coding_elo", value: 1438 },
        { name: "Muse Ember 1.1", metric: "epoch_eci", value: 160.3 },
      ],
      "2026-12-12",
    ),
  );
  const listings = [
    { platform: "a", modelId: "qwen/qwen3-max:free" },
    { platform: "b", modelId: "muse-ember-1-1:free" },
  ];
  const get = indexScores(snapshot);
  const checks = benchmarkChecks(snapshot, listings, get, new Set());
  expect(checks.map((c) => c.name)).toEqual(["Qwen3-Max-Preview"]);
  expect(benchmarkChecks(snapshot, listings, get, new Set(["qwen3maxpreview>qwen3max"]))).toEqual([]);
});
