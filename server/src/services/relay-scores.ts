import type { DirectScore } from "./relay-direct.js";
// Reduced, attributed observations from https://llmbenchmark.ai/api (CC BY 4.0).
// Keep one default observation per model and metric. Never compare Elo directly with percentages.
// Store both broad indices independently. Never substitute a single-subject score.
export const quality = ["aa_intelligence_index", "epoch_eci"];
export const speed = [
  "aa_output_tokens_per_second",
  "provider_median",
  "or_output_tokens_per_second",
];
export type Point = {
  metric: string;
  value: number;
  date: string;
  setting?: string;
  percentile: number;
};
export type Result = {
  id: string;
  quality?: Point;
  epoch?: Point;
  coding?: Point;
  // Artificial Analysis Progress Index: a broad index AA also keeps for retired models.
  progress?: Point;
  speed?: Point;
  providerSpeeds?: Record<string, Point>;
  // Single-benchmark component scores (GPQA, HLE, ...), each under its own
  // metric and percentile pool. Shown labelled, never as the AA/Epoch index.
  components?: Record<string, Point>;
  names?: string[];
};
// Component benchmarks already carried by the LLMBenchmark feed, shown under
// their own names. Display only: they never fill the intelligence axes.
export const componentLabels: Record<string, string> = {
  aa_gpqa: "GPQA Diamond",
  aa_hle: "HLE",
  aa_hle_diamond: "HLE-Diamond",
  aa_long_context_reasoning: "Long-Context Reasoning (AA)",
  aa_tau2: "Tau2-Bench (AA)",
  aa_terminal_bench_4: "Terminal-Bench 4 (AA)",
  aa_gdpval: "GDPval (AA)",
  mmlu_pro_accuracy: "MMLU-Pro",
  aa_ifbench: "IFBench",
  aa_scicode: "SciCode",
  aa_livecodebench: "LiveCodeBench (AA)",
  aa_aime_2025: "AIME 2025 (AA)",
};
export type Snapshot = { date: string; rows: Result[] };
type Score = {
  modelId: string;
  metric: string;
  value: number;
  observedAt: string;
  setting?: string;
  variant?: boolean;
};
// Only direct hosts with unambiguous benchmark labels. In particular,
// Google AI Studio and Google's other deployments are different samples.
const hostIds = new Map([
  ["Google AI Studio", "google"],
  ["Groq", "groq"],
  ["Cloudflare", "cloudflare"],
  ["Mistral", "mistral"],
  ["Cohere", "cohere"],
  ["Cerebras", "cerebras"],
  ["Z.AI", "zhipu"],
]);
function median(values: number[]) {
  const i = Math.floor(values.length / 2);
  return values.length % 2 ? values[i] : (values[i - 1] + values[i]) / 2;
}

export function summarize(dataset: {
  generatedAt: string;
  scores: Score[];
  providerEndpoints?: Record<
    string,
    { provider?: string; tps: number | null }[]
  >;
  providerEndpointsAt?: string;
  models?: { id: string; name?: string }[];
}): Snapshot {
  const rows = new Map<string, Result>();
  const observations = dataset.scores.slice();
  const samples = new Map<string, Map<string, number[]>>();
  for (const [modelId, endpoints] of Object.entries(
    dataset.providerEndpoints ?? {},
  )) {
    const values = endpoints
      .map((x) => x.tps)
      .filter(
        (v): v is number =>
          typeof v === "number" && v > 0 && Number.isFinite(v),
      )
      .sort((a, b) => a - b);
    if (!values.length) continue;
    const byHost = new Map<string, number[]>();
    for (const { provider, tps } of endpoints) {
      const platform = provider && hostIds.get(provider);
      if (
        !platform ||
        typeof tps !== "number" ||
        !Number.isFinite(tps) ||
        tps <= 0
      )
        continue;
      const observed = byHost.get(platform) ?? [];
      observed.push(tps);
      byHost.set(platform, observed);
    }
    if (byHost.size) samples.set(modelId, byHost);
    observations.push({
      modelId,
      metric: "provider_median",
      value: median(values),
      observedAt:
        dataset.providerEndpointsAt ?? dataset.generatedAt.slice(0, 10),
      setting: values.length + " endpoints",
    });
  }
  for (const metric of [...quality, ...speed, "arena_text_coding_elo", "aa_progress_index", ...Object.keys(componentLabels)]) {
    const unique = new Map<string, Score>();
    for (const s of observations) {
      if (
        s.metric !== metric ||
        s.variant ||
        !Number.isFinite(s.value) ||
        s.value < 0 ||
        typeof s.modelId !== "string" ||
        typeof s.observedAt !== "string"
      )
        continue;

      const prior = unique.get(s.modelId);
      if (!prior || s.observedAt > prior.observedAt) unique.set(s.modelId, s);
    }
    const sample = [...unique.values()].sort((a, b) => a.value - b.value);
    const axis =
      metric === "aa_progress_index"
        ? "progress"
        : metric === "arena_text_coding_elo"
        ? "coding"
        : metric === "epoch_eci"
          ? "epoch"
          : quality.includes(metric)
            ? "quality"
            : metric in componentLabels
              ? "components"
              : "speed";
    for (const s of sample) {
      const row: Result = rows.get(s.modelId) ?? { id: s.modelId };
      const first = sample.findIndex((x) => x.value === s.value);
      const last =
        sample.length -
        1 -
        [...sample].reverse().findIndex((x) => x.value === s.value);
      const point: Point = {
        metric,
        value: s.value,
        date: s.observedAt,
        setting:
          typeof s.setting === "string" ? s.setting.slice(0, 60) : undefined,
        percentile:
          sample.length > 1
            ? Math.round((100 * (first + last)) / 2 / (sample.length - 1))
            : 50,
      };
      if (axis === "components") (row.components ??= {})[metric] ??= point;
      else row[axis] ??= point;
      rows.set(row.id, row);
    }
  }
  // Throughput has a common unit, so all speed bars must use the same reference set.
  const speeds = [...rows.values()]
    .flatMap((r) => (r.speed ? [r.speed.value] : []))
    .sort((a, b) => a - b);
  for (const row of rows.values())
    if (row.speed && speeds.length > 1) {
      row.speed.percentile = Math.round(
        (50 *
          (speeds.indexOf(row.speed.value) +
            speeds.lastIndexOf(row.speed.value))) /
          (speeds.length - 1),
      );
    }
  // Score each direct host against the same model distribution. Providers
  // with many deployments must not add extra votes to the distribution.
  for (const [id, byHost] of samples) {
    const row = rows.get(id);
    if (!row?.speed || row.speed.metric !== "provider_median") continue;
    row.providerSpeeds = {};
    for (const [platform, values] of byHost) {
      const value = median(values.sort((a, b) => a - b));
      const first = speeds.indexOf(value);
      const percentile =
        first >= 0
          ? speeds.length === 1
            ? 50
            : Math.round(
                (50 * (first + speeds.lastIndexOf(value))) /
                  (speeds.length - 1),
              )
          : Math.round(
              (100 * speeds.filter((v) => v < value).length) / speeds.length,
            );
      row.providerSpeeds[platform] = {
        metric: "provider_endpoint",
        value,
        date: row.speed.date,
        setting:
          values.length + (values.length === 1 ? " endpoint" : " endpoints"),
        percentile,
      };
    }
  }
  // Names let a provider's own label find the row, e.g. "Muse Ember 1.1".
  for (const m of dataset.models ?? []) {
    const row = rows.get(m.id);
    if (!row || typeof m.name !== "string") continue;
    row.names = [...new Set([...(row.names ?? []), m.name.slice(0, 120)])];
  }
  return { date: dataset.generatedAt.slice(0, 10), rows: [...rows.values()] };
}
// A model's name reduced to what identifies it: no vendor prefix, provider
// label, serving precision or "free" marker. Versions and sizes stay, so
// "Muse Ember" and "Muse Ember 1.1" remain different models. Loose mode is for
// provider display names, where brackets hold labels like "(free)".
// "Contributor" is the same model sold cheaper in exchange for training data.
const noise = new Set(["free", "it", "ga", "contributor", "fp8", "fp4", "nvfp4", "bf16", "fp16"]);
const vendors = new Set([
  "nvidia", "meta", "google", "xiaomi", "moonshot", "moonshotai", "zai", "zhipu",
  "ai21", "bytedance", "stepfun", "mistralai", "openai", "anthropic", "microsoft",
  "ibm", "amazon", "tencent", "baidu", "alibaba", "cohere", "xai",
  // ByteDance's consumer brands: Arena lists Seed 2.0 Pro as "Dola Seed 2.0 Pro".
  "dola", "doubao",
]);
export function nameTokens(s: string, loose = false) {
  let t = s
    .toLowerCase()
    .replace(/\+/g, " plus ")
    .replace(/^[a-z0-9 .&\-]+:\s+/, "")
    .replace(/:(free|fp8|fp4|bf16|fp16|ultrafast|fast)$/, "")
    // Cloudflare's speculative-decoding build of the same weights.
    .replace(/-fp8-fast$/, "");
  // Epoch notes the hosted size in brackets: "Qwen 3.5 Plus (hosted 397B-A17B)".
  t = t.replace(/\s*\(hosted [^)]*\)/g, "");
  if (loose) t = t.replace(/\s*[([][^)\]]*[)\]]/g, " ");
  const tokens = t
    .split("/")
    .pop()!
    // Release dates in any spelling end as MMDD: 2025-04-14, 20250414, 250414.
    .replace(/(20\d\d)-(\d\d)-(\d\d)/g, "$2$3")
    .replace(/(\d)\.(\d)/g, "$1p$2")
    .split(/[^a-z0-9]+/)
    .map((x) => (/^20\d{6}$/.test(x) ? x.slice(4) : /^2[4-9]\d{4}$/.test(x) ? x.slice(2) : x))
    .filter((x) => x && !noise.has(x));
  // GGUF quantizations are the same weights at lower precision, like fp8
  // above: "Llama-3.2-3B-Instruct-Q4_K_M" (tokens q4,k,m), "Q8_0", "IQ4_XS".
  const quantTail = (arr: string[]) => {
    const last = arr[arr.length - 1] ?? "";
    const prev = arr[arr.length - 2] ?? "";
    const prev2 = arr[arr.length - 3] ?? "";
    if (/^gguf$/.test(last) || /^(?:q|iq)\d/.test(last)) return 1;
    if (/^(?:q|iq)\d+$/.test(prev) && (/^[a-z]{1,3}$/.test(last) || /^\d$/.test(last))) return 2;
    if (/^[km]$/.test(last) && /^[a-z]$/.test(prev) && /^(?:q|iq)\d+$/.test(prev2)) return 3;
    return 0;
  };
  let cut: number;
  while (tokens.length > 2 && (cut = quantTail(tokens))) tokens.length -= cut;
  while (tokens.length > 1 && vendors.has(tokens[0])) tokens.shift();
  // Same model in another serving mode or tier: Claude fast mode, DeepSeek
  // thinking, MiniMax highspeed serving of the same weights.
  const last = tokens[tokens.length - 1];
  if (tokens.length > 2 && ((tokens[0] === "claude" && last === "fast") ||
      (tokens[0] === "deepseek" && last === "thinking") ||
      (tokens[0] === "minimax" && last === "highspeed")))
    tokens.pop();
  return tokens;
}
// Release codes that vendors document under another name.
const vendorNames: Record<string, string[]> = {
  "mistral-large-2512": ["Mistral Large 3"],
  "mistral-medium-2508": ["Mistral Medium 3.1", "Mistral Medium 3.1 (2508)"],
  "mistral-medium-3.1": ["Mistral Medium 3.1 (2508)"],
  "mistral-medium-2505": ["Mistral Medium 3", "Mistral Medium 3 (2505)"],
  "mistral-medium-3": ["Mistral Medium 3 (2505)"],
  "mistral-small-2506": ["Mistral Small 3.2", "Mistral Small 3.2 (2506)"],
  "mistral-small-3.2": ["Mistral Small 3.2 (2506)"],
  "mistral-small-3.2-24b-instruct": ["Mistral Small 3.2", "Mistral Small 3.2 (2506)"],
  "mistral-small-3.2-24b-instruct-2506": ["Mistral Small 3.2", "Mistral Small 3.2 (2506)"],
  "mistral-small-2503": ["Mistral Small 3.1 24B Instruct (2503)", "Mistral Small 3.1 24B Instruct", "Mistral Small 3.1"],
  "mistral-small-3.1-24b-instruct": ["Mistral Small 3.1 24B Instruct (2503)", "Mistral Small 3.1"],
  "mistral-small-3.1-24b-instruct-2503": ["Mistral Small 3.1 24B Instruct (2503)", "Mistral Small 3.1 24B Instruct", "Mistral Small 3.1"],
  "mistral-small-2501": ["Mistral Small 24B Instruct"],
  "mistral-small-24b-instruct-2501": ["Mistral Small 24B Instruct"],
  "open-mistral-nemo": ["Mistral NeMo"],
  "open-mistral-nemo-2407": ["Mistral NeMo"],
  "mistral-nemo-instruct-2407": ["Mistral NeMo"],
  "mistral-large-2407": ["Mistral Large 2 (2407)", "Mistral Large 2 (Jul 2024)"],
  "mistral-large-instruct-2407": ["Mistral Large 2 (2407)", "Mistral Large 2 (Jul 2024)"],
  "mistral-large-2411": ["Mistral Large (2411)"],
  "ministral-8b-2410": ["Ministral 8B (2410)", "Ministral 8B"],
  "deepseek-r1-0528": ["DeepSeek-R1 (May 2025)"],
  "deepseek-v3-0324": ["DeepSeek-V3 (Mar 2025)"],
  "deepseek-chat-v3-0324": ["DeepSeek-V3 (Mar 2025)"],
  "qwen3-235b-a22b-2507": ["Qwen3-235B-A22B-Instruct"],
  "qwen3-235b-a22b-instruct-2507": ["Qwen3-235B-A22B-Instruct"],
  "qwen3-235b-a22b-thinking-2507": ["Qwen3-235B-A22B-Thinking"],
  "qwen3-30b-a3b-instruct-2507": ["Qwen3-30B-A3B-Instruct"],
  "qwen3-30b-a3b-thinking-2507": ["Qwen3-30B-A3B-Thinking", "Qwen3 30B A3B 2507 (Reasoning)"],
  // AA's "Step 5" page is titled "Step 5 Preview".
  "step-5-preview": ["Step 5"],
  // Xiaomi publishes these weights as MiMo-V2.6-Pro-RL / -Flash-RL.
  "mimo-v2.6-pro-rl": ["MiMo-V2.6-Pro"],
  "mimo-v2.6-flash-rl": ["MiMo-V2.6-Flash"],
  // DeepSeek V4.1 Flash before the 1017 update.
  "deepseek-v4.1-flash": ["DeepSeek-V4.1-Flash-20260910", "DeepSeek V4.1 Flash"],
  "deepseek-v4-1-flash-260910": ["DeepSeek-V4.1-Flash-20260910", "DeepSeek V4.1 Flash"],
  // Aliases each vendor documents as one dated release.
  "gpt-4o": ["GPT-4o (2024-08-06)", "GPT-4o (Aug 2024)"],
  "gpt-4o-mini": ["GPT-4o mini (2024-07-18)", "GPT-4o mini"],
  "command-a": ["Command A (03-2025)"],
  "qwen3-max": ["Qwen3-Max (2025-09-23)", "Qwen3-Max"],
  // Provider release codes for AA pages/rows named by generation + size.
  "ministral-3b-2512": ["Ministral 3 3B"],
  "ministral-8b-2512": ["Ministral 3 8B"],
  "ministral-14b-2512": ["Ministral 3 14B"],
  "ministral-3-3b-2512": ["Ministral 3 3B"],
  "ministral-3-8b-2512": ["Ministral 3 8B"],
  "ministral-3-14b-2512": ["Ministral 3 14B"],
  "granite-4.0-h-micro": ["Granite 4.0 Micro"],
  "glm-4.6v-flash": ["GLM-4.6V"],
};
// Listings whose Artificial Analysis release differs from their other
// benchmarks' name: Experiential's Muse Wonder 1.0 is AA's
// "Muse Wonder Full" (Epoch files it as plain "Muse Wonder").
const aaNames: Record<string, string> = {
  "muse-wonder-1.0": "Muse Wonder Full",
};
let knownByKey: Map<string, string[]> | undefined;
export function knownNames(name: string) {
  knownByKey ??= new Map(Object.entries(vendorNames).map(([k, v]) => [join(nameTokens(k)), v]));
  return knownByKey.get(join(nameTokens(name, true))) ?? [];
}
const join = (t: string[]) => t.join("").replace(/(\d)p(\d)/g, "$1$2");
export const nameKey = (s: string, loose = false) => join(nameTokens(s, loose));
// Parameter counts at the end of a name, like "30b", "120b a12b" or "17b 16e".
const isSize = (t: string) => /^(\d+(p\d+)?[bmt]|a\d+(p\d+)?b|\d+e)$/.test(t);
export function sizeless(t: string[]) {
  const out = t.slice();
  while (out.length > 1 && isSize(out[out.length - 1])) out.pop();
  return out;
}
// A name without the release date at its end: "Claude Opus 4.5 (20251101)",
// "Grok 4 (0709)", "Mistral Medium 3.1 (2508)", "GPT-4o (Aug 2024)".
const months = /^(jan|feb|mar|apr|may|jun|june|jul|aug|sep|sept|oct|nov|dec)[a-z]*$/;
export function undated(t: string[]) {
  const out = t.slice();
  if (out.length > 2 && /^20\d\d$/.test(out[out.length - 1]) && months.test(out[out.length - 2]))
    out.splice(-2);
  else if (
    out.length > 2 &&
    /^20\d\d$/.test(out[out.length - 1]) &&
    /^(0[1-9]|1[0-2])$/.test(out[out.length - 2])
  )
    out.splice(-2);
  else if (
    out.length > 1 &&
    /^((0[1-9]|1[0-2])([0-2]\d|3[01])|2[4-9](0[1-9]|1[0-2]))$/.test(out[out.length - 1])
  )
    out.pop();
  return out;
}
export const undatedKey = (name: string) => join(undated(nameTokens(name)));
// Finds the benchmark row for a model name. In order: the same name; the same
// name where the parameter counts agree as far as both state them (never two
// different counts); the same name without "preview" or "instruct". Names that
// could mean two different models match nothing. Several rows with exactly the
// same name are one model listed twice: the row with the most data wins.
const soft = (t: string[]) => t.filter((x) => x !== "preview" && x !== "instruct");
const startsWith = (a: string[], b: string[]) => b.every((x, i) => a[i] === x);
export function nameResolver<R>(weight: (row: R) => number = () => 0) {
  type Entry = { row: R; tokens: string[]; sizes: string[]; softSizes: string[] };
  const byKey = new Map<string, Entry[]>(),
    byBase = new Map<string, Entry[]>(),
    bySoft = new Map<string, Entry[]>(),
    bySoftBase = new Map<string, Entry[]>();
  const push = (map: Map<string, Entry[]>, key: string, e: Entry) => {
    if (!key) return;
    const list = map.get(key) ?? [];
    if (!list.some((x) => x.row === e.row && join(x.tokens) === join(e.tokens)))
      list.push(e);
    map.set(key, list);
  };
  const add = (name: string, row: R) => {
    const tokens = nameTokens(name);
    if (!tokens.length) return;
    const bare = sizeless(tokens);
    const st = soft(tokens);
    const softBare = sizeless(st);
    const e = {
      row,
      tokens,
      sizes: tokens.slice(bare.length),
      softSizes: st.slice(softBare.length),
    };
    push(byKey, join(tokens), e);
    push(byBase, join(bare), e);
    push(bySoft, join(st), e);
    push(bySoftBase, join(softBare), e);
  };
  const best = (list: Entry[]) =>
    [...new Set(list.map((e) => e.row))].sort((a, b) => weight(b) - weight(a))[0];
  // tiers: 1 = same name only, 2 = also sizes, 3 = everything.
  // exclude: ignore this row's own names.
  const resolve = (
    names: (string | undefined)[],
    loose = true,
    tiers = 3,
    exclude?: R,
  ) => {
    const get = (map: Map<string, Entry[]>, key: string) =>
      (map.get(key) ?? []).filter((e) => e.row !== exclude);
    const all = names
      .filter((n): n is string => !!n && !/latest/i.test(n))
      .map((n) => nameTokens(n, loose))
      .filter((t) => t.length);
    for (const t of all) {
      const list = get(byKey, join(t));
      if (list.length) return best(list);
    }
    if (tiers < 2) return undefined;
    for (const t of all) {
      const bare = sizeless(t);
      const sizes = t.slice(bare.length);
      const list = get(byBase, join(bare));
      const fits = list.filter(
        (e) => startsWith(e.sizes, sizes) || startsWith(sizes, e.sizes),
      );
      if (!fits.length) continue;
      // Every candidate must agree with every other, e.g. "550B" and
      // "550B A55B"; "7B" and "32B" of one family never match a bare name.
      const agree = fits.every((a) =>
        fits.every((b) => startsWith(a.sizes, b.sizes) || startsWith(b.sizes, a.sizes)),
      );
      // A family-level row never stands in for one size of that family.
      const family =
        sizes.length > 0 &&
        fits.some((e) => !e.sizes.length) &&
        list.some((e) => e.sizes.length && !fits.includes(e));
      if (agree && !family) return best(fits);
    }
    if (tiers < 3) return undefined;
    for (const t of all) {
      const list = get(bySoft, join(soft(t)));
      if (list.length && new Set(list.map((e) => join(e.tokens))).size === 1)
        return best(list);
    }
    // Both at once, e.g. "Llama 4 Scout" and "Llama-4-Scout-17B-16E-Instruct".
    // Two names with the same counts but different words, like Qwen3-235B-A22B
    // and its Instruct release, are different models.
    for (const t of all) {
      const st = soft(t);
      const bare = sizeless(st);
      const sizes = st.slice(bare.length);
      const fits = get(bySoftBase, join(bare)).filter(
        (e) => startsWith(e.softSizes, sizes) || startsWith(sizes, e.softSizes),
      );
      if (!fits.length) continue;
      const agree = fits.every((a) =>
        fits.every(
          (b) =>
            (startsWith(a.softSizes, b.softSizes) || startsWith(b.softSizes, a.softSizes)) &&
            (join(a.softSizes) !== join(b.softSizes) || join(a.tokens) === join(b.tokens)),
        ),
      );
      const all2 = get(bySoftBase, join(bare));
      const family =
        sizes.length > 0 &&
        fits.some((e) => !e.softSizes.length) &&
        all2.some((e) => e.softSizes.length && !fits.includes(e));
      if (agree && !family) return best(fits);
    }
    return undefined;
  };
  // Every row listed under exactly this name (or key), best first.
  const every = (name: string, isKey = false) => {
    const list = byKey.get(isKey ? name : join(nameTokens(name))) ?? [];
    return [...new Set(list.map((e) => e.row))].sort((a, b) => weight(b) - weight(a));
  };
  return { add, resolve, every };
}
// Adds scores read straight from the benchmarks. A score joins the feed's row
// for the same model, otherwise it becomes a row of its own.
export function withDirect<
  D extends {
    generatedAt: string;
    scores: Score[];
    models?: { id: string; name?: string }[];
  },
>(dataset: D, direct: DirectScore[], observedAt: string): D {
  const count = new Map<string, number>();
  for (const s of dataset.scores)
    count.set(s.modelId, (count.get(s.modelId) ?? 0) + 1);
  const names = nameResolver<string>((id) => count.get(id) ?? 0);
  const models = [...(dataset.models ?? [])];
  const known = new Set<string>();
  for (const m of models) {
    known.add(m.id);
    names.add(m.id, m.id);
    if (m.name) names.add(m.name, m.id);
    for (const k of knownNames(m.id)) names.add(k, m.id);
  }
  for (const s of dataset.scores)
    if (!known.has(s.modelId)) known.add(s.modelId), names.add(s.modelId, s.modelId);
  // Pass 1: exact names. Names nobody else uses yet get a row of their own.
  const slug = (n: string) => "direct/" + n.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const list = direct.filter((d) => nameKey(d.name));
  const first = list.map((d) => names.resolve([d.name], false, 1) ?? slug(d.name));
  list.forEach((d, i) => names.add(d.name, first[i]));
  // Pass 2: with every name known, join a new row to a row for the same
  // model under a fuller name, e.g. "Nemotron 3 Ultra" and its sized name.
  const remap = new Map<string, string>();
  const owner = (i: number) => remap.get(first[i]) ?? first[i];
  for (const id of new Set(first.filter((x) => x.startsWith("direct/")))) {
    const mine = list.filter((_, i) => first[i] === id);
    let target: string | undefined;
    for (const d of mine) {
      target = names.resolve([d.name], false, 3, id);
      // Dropping "preview"/"instruct" may only join a row of the main feed:
      // between two benchmark-only rows it would join Qwen3-Max to its preview.
      if (target?.startsWith("direct/")) target = names.resolve([d.name], false, 2, id);
      if (target) break;
    }
    while (target && remap.has(target)) target = remap.get(target);
    if (!target || target === id) continue;
    // Two names from one benchmark are two models, e.g. "Qwen3 Max" and
    // "Qwen3 Max Preview": never put both on one row.
    const metrics = new Set(mine.map((d) => d.metric));
    if (list.some((d, i) => owner(i) === target && metrics.has(d.metric))) continue;
    remap.set(id, target);
  }
  // Pass 3: a dated name joins the plain name when it is that model's only
  // tested release: no benchmark lists both the plain name and a dated one,
  // and no benchmark lists two dates. "Claude Opus 4.5 (20251101)" joins
  // "Claude Opus 4.5"; "GPT-4o (2024-05-13)" and "(2024-08-06)" never do.
  const keyOf = list.map((d) => nameKey(d.name));
  const baseOf = list.map((d) => undatedKey(d.name));
  for (const id of new Set(first.filter((x) => x.startsWith("direct/")))) {
    if (remap.has(id)) continue;
    const mine = list.map((d, i) => i).filter((i) => first[i] === id);
    const dated = mine.filter((i) => baseOf[i] !== keyOf[i]);
    if (!dated.length || dated.length !== mine.length) continue;
    const base = baseOf[dated[0]];
    if (dated.some((i) => baseOf[i] !== base)) continue;
    const family = list.map((_, i) => i).filter((i) => baseOf[i] === base);
    const metrics = new Set(family.map((i) => list[i].metric));
    const clash = [...metrics].some((m) => {
      const inMetric = family.filter((i) => list[i].metric === m);
      const plain = inMetric.filter((i) => keyOf[i] === base).length;
      const dates = new Set(inMetric.filter((i) => keyOf[i] !== base).map((i) => keyOf[i]));
      return dates.size > 1 || (plain > 0 && dates.size > 0);
    });
    if (clash) continue;
    let target = names.every(base, true).find((r) => r !== id);
    while (target && remap.has(target)) target = remap.get(target);
    if (!target) continue;
    const mineMetrics = new Set(mine.map((i) => list[i].metric));
    if (list.some((d, i) => owner(i) === target && mineMetrics.has(d.metric))) continue;
    remap.set(id, target);
  }
  const scores: Score[] = [];
  const named = new Set<string>();
  list.forEach((d, i) => {
    const id = owner(i);
    scores.push({
      modelId: id,
      metric: d.metric,
      value: d.value,
      observedAt,
      setting: d.setting,
    });
    if (!named.has(id + "\0" + d.name)) models.push({ id, name: d.name });
    named.add(id + "\0" + d.name);
  });
  return { ...dataset, scores: [...scores, ...dataset.scores], models };
}
export function selectIndex(
  row: Result | undefined,
  index: "epoch" | "aa",
  platform?: string,
) {
  if (!row) return undefined;
  return {
    id: row.id,
    speed:
      platform &&
      row.providerSpeeds &&
      Object.hasOwn(row.providerSpeeds, platform)
        ? row.providerSpeeds[platform]
        : row.speed,
    // When the chosen intelligence test has no result, show the other one,
    // labelled by its own metric. Ranking uses percentiles, so tests compare fairly.
    // Arena Coding is a preference vote, not an intelligence test, so it never fills in.
    quality:
      (index === "epoch" ? row.epoch : row.quality) ??
      (index === "epoch" ? row.quality : row.epoch) ??
      row.progress,
    qualityFallback: !(index === "epoch" ? row.epoch : row.quality),
    aa: row.quality,
    epoch: row.epoch,
    coding: row.coding,
    progress: row.progress,
    components: row.components,
    index,
  };
}
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/:free$/, "")
    // Free routes renamed by gateways: "free/<model>" and "<model>-free".
    .replace(/(^|\/)free\//, "$1")
    .replace(/-free$/, "")
    .replace(/^meta-llama-3_3-70b-instruct$/, "llama-3.3-70b-instruct")
    .replace(
      /^mistral-small-3\.2-24b-instruct-2506$/,
      "mistral-small-3.2-24b-instruct",
    )
    .replace(/[^a-z0-9]/g, "");
// Keep provider-specific release names separate from generic short-ID matching.
// A model family or a "latest" alias does not establish the tested version.
const benchmarkAliases = new Map([
  ["mistral:mistral-large-4", "mistralai/mistral-large-4-0"],
  ["cohere:command-a-plus-05-2026", "cohere/command-a-plus"],
  ["simplellm:free-llama-3.1-8b-instruct", "meta-llama/llama-3.1-8b-instruct"],
  ["septor:gemma-4-31b-it-free", "google/gemma-4-31b-it"],
  [
    "bazaarlink:deepseek/deepseek-v4-flash-0731free:free",
    "deepseek/deepseek-v4-flash-0731",
  ],
]);
// Provider IDs whose name matches a benchmark row but serve another version.
const blocked = new Set<string>([]);
export function indexScores(snapshot: Snapshot) {
  const full = new Map<string, Result>(),
    short = new Map<string, Result | null>(),
    names = nameResolver<Result>(
      (r) => +!!r.quality + +!!r.epoch + +!!r.coding + +!!r.speed,
    );
  for (const row of snapshot.rows) {
    full.set(norm(row.id), row);
    // Feed IDs take part in short-ID matching; rows added from names do not.
    if (!row.id.startsWith("direct/")) {
      const key = norm(row.id.split("/").pop()!);
      short.set(key, short.has(key) ? null : row);
    }
    names.add(row.id, row);
    for (const n of row.names ?? []) names.add(n, row);
  }
  const find = (id: string, platform?: string, name?: string) => {
    const exact = full.get(norm(id));
    if (exact) return exact;
    const alias =
      platform &&
      (benchmarkAliases.get(platform + ":" + id.toLowerCase()) ??
        benchmarkAliases.get(
          platform + ":" + id.toLowerCase().split("/").pop()!,
        ));
    if (alias) return full.get(norm(alias));
    // Provider release names like "-latest" never establish the tested version.
    if (/latest/i.test(id) || blocked.has(platform + ":" + id.toLowerCase()))
      return undefined;
    const byId = short.get(norm(id.split("/").pop()!));
    if (byId !== undefined) return byId ?? undefined;
    return names.resolve([id, name]) ?? onlyRelease(id) ?? (name ? onlyRelease(name) : undefined);
  };
  // A plain name whose only benchmarked release carries a date, e.g.
  // "qwen3.5-plus" and "Qwen3.5 Plus 2026-04-20". Never when a plain row or a
  // second date exists.
  const datedByBase = new Map<string, Set<Result>>();
  const plainKeys = new Set<string>();
  for (const row of snapshot.rows)
    for (const n of [row.id, ...(row.names ?? [])]) {
      const key = nameKey(n), base = undatedKey(n);
      if (key === base) plainKeys.add(key);
      else datedByBase.set(base, (datedByBase.get(base) ?? new Set()).add(row));
    }
  const onlyRelease = (n: string) => {
    if (/latest/i.test(n)) return undefined;
    const key = nameKey(n, true);
    if (key !== undatedKey(n) || plainKeys.has(key)) return undefined;
    const rows = datedByBase.get(key);
    return rows?.size === 1 ? [...rows][0] : undefined;
  };
  return (id: string, platform?: string, name?: string) => {
    // A documented release name can sit on several rows (one per benchmark's
    // spelling): they fill any score the listing's own row lacks.
    const alsoKnown = [...new Set(knownNames(id).flatMap((n) => names.every(n)))];
    const found = find(id, platform, name);
    let row = found ?? alsoKnown[0];
    for (const r of alsoKnown)
      if (row && r !== row && (!row.quality || !row.epoch || !row.coding))
        row = {
          ...row,
          quality: row.quality ?? r.quality,
          epoch: row.epoch ?? r.epoch,
          coding: row.coding ?? r.coding,
          speed: row.speed ?? r.speed,
          providerSpeeds: row.providerSpeeds ?? r.providerSpeeds,
          components: { ...r.components, ...row.components },
        };
    const aa = aaNames[id.toLowerCase().split("/").pop()!.replace(/:free$/, "")];
    const aaRow = aa ? names.resolve([aa], false, 1) : undefined;
    return aaRow?.quality && row ? { ...row, quality: aaRow.quality } : row;
  };
}

// Words and numbers that separate releases of one family. A check flags a
// benchmark entry when a listing matches it once these are ignored.
const releaseWords = new Set([
  "preview", "latest", "exp", "experimental", "chat", "fast", "turbo", "thinking",
  "reasoning", "instant", "beta", "instruct", "it", "base", "dev",
]);
const releaseToken = (t: string) =>
  releaseWords.has(t) ||
  isSize(t) ||
  months.test(t) ||
  /^(20\d\d|\d{4}|\d{6}|\d{8}|v\d+)$/.test(t);
export const familyKey = (name: string, loose = false) =>
  join(nameTokens(name, loose).filter((t) => !releaseToken(t)));
export type BenchmarkCheck = {
  name: string;
  scores: { aa?: number; epoch?: number; coding?: number };
  listings: { platform: string; modelId: string; displayName?: string }[];
};
// Benchmark entries with a score that no listing links to, although a listing
// has the same family name. Pairs already checked by hand are skipped.
export function benchmarkChecks(
  snapshot: Snapshot,
  listings: { platform: string; modelId: string; displayName?: string }[],
  lookup: (id: string, platform?: string, name?: string) => Result | undefined,
  reviewed: Set<string>,
): BenchmarkCheck[] {
  const linked = new Set<Result | string>();
  const byFamily = new Map<string, typeof listings>();
  for (const l of listings) {
    const r = lookup(l.modelId, l.platform, l.displayName);
    if (r) linked.add(r.id);
    for (const k of new Set([familyKey(l.modelId, true), familyKey(l.displayName ?? "", true)])) {
      if (!k) continue;
      const list = byFamily.get(k) ?? [];
      list.push(l);
      byFamily.set(k, list);
    }
  }
  const out: BenchmarkCheck[] = [];
  for (const row of snapshot.rows) {
    if (!(row.quality || row.epoch || row.coding) || linked.has(row.id)) continue;
    const label = row.names?.[row.names.length - 1] ?? row.id;
    const found = new Map<string, (typeof listings)[number]>();
    for (const n of [row.id, ...(row.names ?? [])])
      for (const l of byFamily.get(familyKey(n)) ?? []) {
        const pair = nameKey(label) + ">" + nameKey(l.modelId, true);
        if (!reviewed.has(pair)) found.set(l.platform + "\0" + l.modelId, l);
      }
    if (found.size)
      out.push({
        name: label,
        scores: { aa: row.quality?.value, epoch: row.epoch?.value, coding: row.coding?.value },
        listings: [...found.values()],
      });
  }
  return out;
}
