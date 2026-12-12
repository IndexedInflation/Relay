// Free tokens a month for models whose provider publishes no token figure.
// Two kinds, kept apart from published figures and from each other:
//  - Calculated: a published free credit divided by the model's published price.
//  - Estimated: a published daily or monthly request cap times an assumed
//    request size, shown as a range (low and high), never one picked number.
// Minute and hour limits are speed limits, not allowances (FreeLLMAPI's own
// signup scoring says the same), so they produce no figure.
import { getDb, getSetting, setSetting } from "../db/index.js";
import { parseBudget } from "../lib/budget.js";

// Tokens one request uses. Low: a short chat turn. High: a coding-agent step
// (Relay's usage estimate: about 100,000 tokens over 15 requests per prompt).
export const TOKENS_PER_REQUEST = { low: 2_000, high: 6_667 };
// No chosen number: the single estimate uses the median size of your own
// requests through Relay (last 30 days), once there are enough of them.
const MIN_SAMPLES = 30;
export function measuredRequestSize(): { tokens: number; samples: number } | null {
  const rows = getDb()
    .prepare(
      "SELECT input_tokens + output_tokens AS t FROM requests WHERE input_tokens > 0 AND created_at >= datetime('now', '-30 days') ORDER BY t",
    )
    .all() as { t: number }[];
  if (rows.length < MIN_SAMPLES) return null;
  const mid = Math.floor(rows.length / 2);
  const median = rows.length % 2 ? rows[mid].t : (rows[mid - 1].t + rows[mid].t) / 2;
  return { tokens: Math.round(median), samples: rows.length };
}
const atSize = (e: { low: number }, size: number) => (e.low / TOKENS_PER_REQUEST.low) * size;
// Share of tokens billed at the input price when turning credit into tokens.
export const INPUT_SHARE = 0.75;
const WEEKS_PER_MONTH = 52 / 12;

// Published free credit in US dollars, with its source.
export const FREE_CREDIT: Record<string, { perMonth: number; label: string; source: string }> = {
  electronhub: {
    perMonth: 0.25 * WEEKS_PER_MONTH,
    label: "$0.25 a week",
    source: "FreeLLMAPI provider list (shared.tsx) and ElectronHub free plan",
  },
  silvr: {
    perMonth: 3.5 * 30,
    label: "$3.50 a day",
    source: "FreeLLMAPI provider list (shared.tsx): SilvR AI ($3.50 shared daily allowance)",
  },
};

const PRICES = "relay_prices_v1";
type Price = { in: number; out: number };
export const readPrices = (): Record<string, Price> => {
  try {
    return JSON.parse(getSetting(PRICES) ?? "{}") ?? {};
  } catch {
    return {};
  }
};
const num = (v: unknown) => (typeof v === "string" ? Number(v) : typeof v === "number" ? v : NaN);

/** Published prices in US dollars per million tokens, read from a provider's model list. */
export function pricesFrom(platform: string, list: any[]): Record<string, Price> {
  const out: Record<string, Price> = {};
  for (const m of list) {
    if (typeof m?.id !== "string") continue;
    let p: Price | undefined;
    if (platform === "electronhub" && m.pricing?.type === "per_million_tokens")
      p = { in: num(m.pricing.input), out: num(m.pricing.output) };
    if (platform === "silvr" && m.pricing)
      p = { in: num(m.pricing.input_per_million_usd), out: num(m.pricing.output_per_million_usd) };
    if (p && Number.isFinite(p.in) && Number.isFinite(p.out) && p.in > 0 && p.out > 0) out[m.id] = p;
  }
  return out;
}
export function savePrices(platform: string, list: unknown) {
  if (!FREE_CREDIT[platform] || !Array.isArray(list)) return;
  const found = pricesFrom(platform, list);
  if (!Object.keys(found).length) return;
  const all = readPrices();
  for (const k of Object.keys(all)) if (k.startsWith(platform + "\u0000")) delete all[k];
  for (const [id, p] of Object.entries(found)) all[platform + "\u0000" + id] = p;
  setSetting(PRICES, JSON.stringify(all));
}

/** Requests a month from a published daily or monthly cap; null when only a speed limit exists. */
export function requestsPerMonth(label: string, rpd: number | null): { requests: number; basis: string } | null {
  if (rpd && rpd > 0) return { requests: rpd * 30, basis: rpd.toLocaleString("en-US") + " requests a day" };
  const text = (label ?? "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/,/g, "");
  const m = text.match(
    /([\d.]+)\s*(k?)\s*(?:(?:free|shared|successful|free-model|api|managed)\s+){0,3}(?:requests?|req|calls?)\s*(?:\/|per|a)\s*(day|month|mo)\b/,
  );
  if (!m) return null;
  const n = Number(m[1]) * (m[2] === "k" ? 1000 : 1);
  if (!Number.isFinite(n) || n <= 0) return null;
  const daily = m[3] === "day";
  return {
    requests: daily ? n * 30 : n,
    basis: n.toLocaleString("en-US") + " requests a " + (daily ? "day" : "month"),
  };
}

export type Estimate = {
  platform: string;
  modelId: string;
  kind: "published" | "calculated" | "estimated" | "none" | "ended";
  low: number;
  high: number;
  basis: string;
};

/** One figure per enabled chat model. Published labels are never changed. */
export function estimateAll(ended: Set<string> = new Set()): Estimate[] {
  const prices = readPrices();
  const rows = getDb()
    .prepare(
      "SELECT platform, model_id, monthly_token_budget AS label, rpd_limit AS rpd, tpd_limit AS tpd FROM models WHERE enabled=1 AND source IN ('catalog','relay')",
    )
    .all() as { platform: string; model_id: string; label: string; rpd: number | null; tpd: number | null }[];
  return rows.map((r) => {
    // A published daily token cap is a token figure too (FreeLLMAPI's own fallback: tokens a day × 30).
    const fromLabel = parseBudget(r.label ?? "");
    const published = fromLabel > 0 ? fromLabel : r.tpd && r.tpd > 0 ? r.tpd * 30 : 0;
    // A free tier that ended counts for nothing, whatever its old label says.
    if (ended.has(r.platform))
      return { platform: r.platform, modelId: r.model_id, kind: "ended", low: published, high: published, basis: "Free tier ended" };
    if (published > 0)
      return {
        platform: r.platform,
        modelId: r.model_id,
        kind: "published",
        low: published,
        high: published,
        basis: fromLabel > 0 ? r.label : r.tpd!.toLocaleString("en-US") + " tokens a day",
      };
    // Safety filters, embedders and the like aren't chat models; their request caps aren't chat tokens.
    if (/(^|[^a-z])(guard|safety|safeguard|moderation|embed|rerank|whisper|tts|ocr)/i.test(r.model_id))
      return { platform: r.platform, modelId: r.model_id, kind: "none", low: 0, high: 0, basis: "Not a chat model" };
    const credit = FREE_CREDIT[r.platform];
    const price = prices[r.platform + "\u0000" + r.model_id];
    if (credit && price) {
      const blended = price.in * INPUT_SHARE + price.out * (1 - INPUT_SHARE);
      const tokens = (credit.perMonth / blended) * 1_000_000;
      return {
        platform: r.platform,
        modelId: r.model_id,
        kind: "calculated",
        low: tokens,
        high: tokens,
        basis: credit.label + " ÷ $" + blended.toFixed(2) + " per million tokens",
      };
    }
    const req = requestsPerMonth(r.label, r.rpd);
    if (req)
      return {
        platform: r.platform,
        modelId: r.model_id,
        kind: "estimated",
        low: req.requests * TOKENS_PER_REQUEST.low,
        high: req.requests * TOKENS_PER_REQUEST.high,
        basis: req.basis,
      };
    return { platform: r.platform, modelId: r.model_id, kind: "none", low: 0, high: 0, basis: r.label || "No published limit" };
  });
}

/** Totals both ways: every model counted (FreeLLMAPI's way) and each provider once. */
export function summarize(list: Estimate[]) {
  const measured = measuredRequestSize();
  // Each provider's largest published or calculated figure, counted once.
  const onceSure = new Map<string, number>();
  for (const e of list)
    if (e.kind === "published" || e.kind === "calculated")
      onceSure.set(e.platform, Math.max(onceSure.get(e.platform) ?? 0, e.low));
  const sum = (pick: (e: Estimate) => number, kinds: Estimate["kind"][]) =>
    list.filter((e) => kinds.includes(e.kind)).reduce((a, e) => a + pick(e), 0);
  const perProvider = new Map<string, { published: number; calculated: number; low: number; high: number; models: number; none: number; basis: Set<string> }>();
  for (const e of list) {
    const p = perProvider.get(e.platform) ?? { published: 0, calculated: 0, low: 0, high: 0, models: 0, none: 0, basis: new Set<string>() };
    p.models++;
    if (e.kind === "published") p.published += e.low;
    if (e.kind === "calculated") p.calculated += e.low;
    if (e.kind === "estimated") {
      p.low += e.low;
      p.high += e.high;
    }
    if (e.kind === "none" || e.kind === "ended") p.none++;
    if (e.kind === "calculated" || e.kind === "estimated") p.basis.add(e.basis.replace(/÷ \$[\d.]+/, "÷ model price"));
    perProvider.set(e.platform, p);
  }
  // Each provider's largest single figure, for the realistic view.
  const once = new Map<string, { low: number; high: number }>();
  for (const e of list) {
    if (e.kind === "ended") continue;
    const o = once.get(e.platform) ?? { low: 0, high: 0 };
    once.set(e.platform, { low: Math.max(o.low, e.low), high: Math.max(o.high, e.high) });
  }
  return {
    published: sum((e) => e.low, ["published"]),
    calculated: sum((e) => e.low, ["calculated"]),
    estimatedLow: sum((e) => e.low, ["estimated"]),
    estimatedHigh: sum((e) => e.high, ["estimated"]),
    measured: measured,
    estimatedMeasured: measured ? sum((e) => atSize(e, measured.tokens), ["estimated"]) : null,
    endedListed: sum((e) => e.low, ["ended"]),
    realisticLow: [...once.values()].reduce((a, o) => a + o.low, 0),
    realisticHigh: [...once.values()].reduce((a, o) => a + o.high, 0),
    verifiedOnce: [...onceSure.values()].reduce((a, v) => a + v, 0),
    counts: {
      published: list.filter((e) => e.kind === "published").length,
      calculated: list.filter((e) => e.kind === "calculated").length,
      estimated: list.filter((e) => e.kind === "estimated").length,
      none: list.filter((e) => e.kind === "none").length,
      ended: list.filter((e) => e.kind === "ended").length,
    },
    assumptions: { tokensPerRequest: TOKENS_PER_REQUEST, inputShare: INPUT_SHARE },
    providers: [...perProvider.entries()]
      .map(([platform, p]) => ({ platform, ...p, basis: [...p.basis].slice(0, 3) }))
      .sort((a, b) => b.published + b.calculated + b.high - (a.published + a.calculated + a.high)),
  };
}
