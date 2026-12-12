import { it, expect } from "vitest";
import {
  nameKey,
  undatedKey,
  summarize,
  indexScores,
  selectIndex,
  type Snapshot,
} from "../services/relay-scores.js";
import { pickAAPageSlugs } from "../services/relay-direct.js";
import { aliasTargetsOf } from "../services/relay-list.js";

const point = (metric: string, value: number) => ({
  metric,
  value,
  date: "2026-12-12",
  percentile: 50,
});

it("treats GGUF quantizations as the same weights", () => {
  expect(nameKey("Llama-3.2-3B-Instruct-Q4_K_M")).toBe(
    nameKey("Llama-3.2-3B-Instruct"),
  );
  expect(nameKey("model-e4b-q4km")).toBe(nameKey("model-e4b"));
  expect(nameKey("some-model-q8_0")).toBe(nameKey("some-model"));
  // A bare size-like ending is never eaten.
  expect(nameKey("some-model-8b")).not.toBe(nameKey("some-model"));
});

it("collapses serving tiers, but only the documented ones", () => {
  expect(nameKey("minimax-m2.5-highspeed")).toBe(nameKey("minimax-m2.5"));
  expect(nameKey("llama-3.1-8b:ultrafast")).toBe(nameKey("llama-3.1-8b"));
  expect(nameKey("some-model-fast")).not.toBe(nameKey("some-model"));
});

it("drops numeric MM-YYYY release tails when undating", () => {
  expect(undatedKey("Command A (03-2025)")).toBe(nameKey("Command A"));
  expect(undatedKey("Command R (08-2024)")).toBe(nameKey("Command R"));
});

it("finds rows through documented release-code aliases", () => {
  const snapshot: Snapshot = {
    date: "2026-12-12",
    rows: [
      {
        id: "ministral-row",
        quality: point("aa_intelligence_index", 30),
        names: ["Ministral 3 8B"],
      },
    ],
  };
  const lookup = indexScores(snapshot);
  expect(lookup("ministral-8b-2512")?.quality?.value).toBe(30);
});

it("keeps component scores separate from the intelligence axes", () => {
  const snapshot = summarize({
    generatedAt: "2026-12-12T00:00:00Z",
    scores: [
      { modelId: "m1", metric: "aa_gpqa", value: 72, observedAt: "2026-12-12" },
      { modelId: "m1", metric: "aa_ifbench", value: 0.7, observedAt: "2026-12-12" },
      { modelId: "m1", metric: "aa_scicode", value: 0.6, observedAt: "2026-12-12" },
      { modelId: "m1", metric: "aa_livecodebench", value: 0.5, observedAt: "2026-12-12" },
      { modelId: "m1", metric: "aa_aime_2025", value: 0.9, observedAt: "2026-12-12" },
      { modelId: "m1", metric: "aa_intelligence_index", value: 40, observedAt: "2026-12-12" },
      { modelId: "m2", metric: "aa_gpqa", value: 50, observedAt: "2026-12-12" },
    ],
  });
  const row = snapshot.rows.find((r) => r.id === "m1")!;
  expect(row.components?.aa_gpqa?.value).toBe(72);
  expect(row.components?.aa_ifbench?.value).toBe(0.7);
  expect(row.components?.aa_scicode?.percentile).toBe(50);
  expect(row.components?.aa_livecodebench?.value).toBe(0.5);
  expect(row.components?.aa_aime_2025?.value).toBe(0.9);
  expect(row.quality?.value).toBe(40);
  const sel = selectIndex(row, "aa");
  expect(sel?.components?.aa_gpqa?.percentile).toBe(100);
  expect(sel?.quality?.value).toBe(40);
});

it("picks AA pages by sizeless name, refuses ambiguous families", () => {
  const catalog = [
    { slug: "mistral-small-3-1", name: "Mistral Small 3.1", retired: true },
    { slug: "nemotron-3-5-lightning", name: "Nemotron 3.5 Lightning", retired: false },
    { slug: "qwen3-coder-480b-a35b-instruct", name: "Qwen3 Coder 480B A35B Instruct", retired: true },
    { slug: "qwen3-coder-30b-a3b-instruct", name: "Qwen3 Coder 30B A3B Instruct", retired: true },
    { slug: "mistral-large-4-preview", name: "Mistral Large 4 Preview", retired: false },
  ];
  const picked = pickAAPageSlugs(catalog, [
    "mistralai/mistral-small-3.1-24b-instruct",
    "nvidia/nemotron-3.5-lightning-30b-a3b",
    "qwen3-coder-free",
    "mistral-large-4-preview",
  ]);
  expect(picked).toContain("mistral-small-3-1");
  expect(picked).toContain("nemotron-3-5-lightning");
  expect(picked).toContain("mistral-large-4-preview");
  expect(picked.some((s) => s.includes("qwen3-coder"))).toBe(false);
  // Current releases come before retired ones when the cap binds.
  expect(pickAAPageSlugs(catalog, ["mistralai/mistral-small-3.1-24b-instruct", "nvidia/nemotron-3.5-lightning-30b-a3b"], 1)).toEqual([
    "nemotron-3-5-lightning",
  ]);
});

it("reads moving-name targets only from OpenRouter and Kilo rows", () => {
  expect(
    aliasTargetsOf("openrouter", [
      { id: "~deepseek/deepseek-flash-latest", alias_target: { slug: "deepseek/deepseek-v4.1-flash-1017" } },
      { id: "openai/gpt-chat-latest", canonical_slug: "openai/gpt-chat-latest-20260505" },
      { id: "plain/model", canonical_slug: "plain/model" },
    ]),
  ).toEqual({
    "openrouter:~deepseek/deepseek-flash-latest": "deepseek/deepseek-v4.1-flash-1017",
    "openrouter:openai/gpt-chat-latest": "openai/gpt-chat-latest-20260505",
  });
  expect(
    aliasTargetsOf("kilo", [
      { id: "~google/gemini-hydrogen-latest", alias_target: "google/gemini-4-hydrogen" },
    ]),
  ).toEqual({ "kilo:~google/gemini-hydrogen-latest": "google/gemini-4-hydrogen" });
  expect(
    aliasTargetsOf("nvidia", [{ id: "x-latest", canonical_slug: "x-1" }]),
  ).toEqual({});
});
