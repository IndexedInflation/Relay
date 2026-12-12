// Free limits for models Relay found itself. Provider model lists don't carry
// free limits, so Relay fills them from the provider's own rate-limit page when
// it publishes one per model (Groq), or from the limit the provider's other free
// models share in FreeLLMAPI's checked catalog. Only empty rows Relay added are filled.
import { getDb, getSetting, setSetting } from "../db/index.js";
import { readCappedBody } from "./model-discovery.js";
import { modelKey } from "./relay-history.js";

export type Limits = {
  rpm: number | null;
  rpd: number | null;
  tpm: number | null;
  tpd: number | null;
  budget: string;
};
const SOURCES = "relay_limit_source_v1";

// Free token allowances with a published source, checked 2026-12-12. Labels use
// FreeLLMAPI's budget format so its parseBudget reads them (daily figures × 30).
// Only figures a provider (or FreeLLMAPI's open docs) states in tokens are here.
export const SOURCED_BUDGETS: Record<string, { label: string; source: string }> = {
  groq: { label: "free · 200K tokens/day per model", source: "https://console.groq.com/docs/rate-limits" },
  munito: { label: "free · 2M tokens/day per model", source: "https://docs.munito.ai/rate-limits" },
  nara: { label: "free · 7M tokens/day per model class", source: "https://router.bynara.id/docs" },
  kado: { label: "free · 2M tokens/day per user", source: "https://kado.so/docs/products/llm" },
  meldport: { label: "free · 3M tokens/month shared", source: "https://meldport.com/free-models" },
  xkiro: { label: "free · 500K tokens/day shared", source: "https://xkiro.com/pricing" },
  septor: { label: "free · 250K tokens/day shared", source: "https://septorlabs.com/pricing" },
  dreamprompting: { label: "free · 500K tokens/day shared", source: "https://dreamprompting.com/pricing" },
  jamai: { label: "free · 3M tokens/month shared", source: "https://www.jamaibase.com/pricing" },
  freemodel: { label: "free · 1M tokens/month shared", source: "https://freemodel.in/docs/free-plan" },
  anyapi: { label: "free · 100K tokens/day shared", source: "https://anyapi.ai/pricing" },
  navy: { label: "free · 150K tokens/day shared", source: "FreeLLMAPI docs: 01-supported-platforms.md" },
  experiential: { label: "1M tokens/day shared · needs a $1 card hold", source: "https://experientiallabs.ai/pricing" },
};

export const readLimitSources = (): Record<string, string> => {
  try {
    return JSON.parse(getSetting(SOURCES) ?? "{}") ?? {};
  } catch {
    return {};
  }
};

/** "1K" → 1000, "14.4K" → 14400, "1.2M" → 1200000, "-" → null. */
export function amount(text: string): number | null {
  const m = text.trim().replace(/,/g, "").match(/^([\d.]+)\s*([kKmM]?)$/);
  if (!m) return null;
  const n = Number(m[1]) * (/k/i.test(m[2]) ? 1e3 : /m/i.test(m[2]) ? 1e6 : 1);
  return Number.isFinite(n) && n > 0 ? Math.round(n) : null;
}

/** Groq's rate-limit page lists RPM, RPD, TPM and TPD for every model. */
export function parseGroqLimits(markdown: string) {
  const out = new Map<string, Limits>();
  for (const line of markdown.split("\n")) {
    const cells = line.split("|").map((c) => c.trim());
    if (cells.length < 6) continue;
    const [, id, rpm, rpd, tpm, tpd] = cells;
    if (!id || !/^[\w.@/-]+$/.test(id) || /^-+$/.test(id) || id === "MODEL ID") continue;
    const row = { rpm: amount(rpm), rpd: amount(rpd), tpm: amount(tpm), tpd: amount(tpd), budget: "" };
    if (row.rpm || row.rpd) out.set(id, row);
  }
  return out;
}

/** The limit most of a provider's catalog models share, when at least half share it. */
export function providerDefaults() {
  const rows = getDb()
    .prepare(
      "SELECT platform, rpm_limit AS rpm, rpd_limit AS rpd, tpm_limit AS tpm, tpd_limit AS tpd, monthly_token_budget AS budget FROM models WHERE source='catalog'",
    )
    .all() as (Limits & { platform: string })[];
  const by = new Map<string, Map<string, { limits: Limits; n: number }>>();
  const totals = new Map<string, number>();
  for (const r of rows) {
    const limits = { rpm: r.rpm, rpd: r.rpd, tpm: r.tpm, tpd: r.tpd, budget: r.budget ?? "" };
    if (!limits.rpm && !limits.rpd && !limits.tpm && !limits.tpd && !limits.budget.trim()) continue;
    const key = JSON.stringify(limits);
    const group = by.get(r.platform) ?? new Map();
    group.set(key, { limits, n: (group.get(key)?.n ?? 0) + 1 });
    by.set(r.platform, group);
    totals.set(r.platform, (totals.get(r.platform) ?? 0) + 1);
  }
  const out = new Map<string, Limits>();
  for (const [platform, group] of by) {
    const top = [...group.values()].sort((a, b) => b.n - a.n)[0];
    if (top && top.n / totals.get(platform)! >= 0.5) out.set(platform, top.limits);
  }
  return out;
}

async function groqPage() {
  const res = await fetch("https://console.groq.com/docs/rate-limits.md", {
    signal: AbortSignal.timeout(15000),
    headers: { "User-Agent": "Mozilla/5.0 (Macintosh) Relay", Accept: "text/markdown,text/plain" },
  });
  if (!res.ok) throw Error(String(res.status));
  return parseGroqLimits(await readCappedBody(res));
}

/** Fill empty limits on models Relay added. Returns how many rows changed. */
export async function fillLimits(providerName: (platform: string) => string = (p) => p) {
  const db = getDb();
  const empty = db
    .prepare(
      `SELECT id, platform, model_id FROM models
        WHERE source IN ('relay','relay-paused') AND rpm_limit IS NULL AND rpd_limit IS NULL
          AND tpm_limit IS NULL AND tpd_limit IS NULL AND TRIM(monthly_token_budget) = ''`,
    )
    .all() as { id: number; platform: string; model_id: string }[];
  const changed0 = applySourced();
  if (!empty.length) return changed0;
  const groq = empty.some((r) => r.platform === "groq") ? await groqPage().catch(() => null) : null;
  const defaults = providerDefaults();
  const sources = readLimitSources();
  const update = db.prepare(
    "UPDATE models SET rpm_limit=?, rpd_limit=?, tpm_limit=?, tpd_limit=?, monthly_token_budget=? WHERE id=?",
  );
  let changed = 0;
  db.transaction(() => {
    for (const r of empty) {
      const own = r.platform === "groq" ? groq?.get(r.model_id) : undefined;
      const limits = own ?? defaults.get(r.platform);
      if (!limits) continue;
      update.run(limits.rpm, limits.rpd, limits.tpm, limits.tpd, limits.budget, r.id);
      sources[modelKey(r.platform, r.model_id)] = own
        ? "From Groq’s rate-limit page"
        : "Same as " + providerName(r.platform) + "’s other free models";
      changed++;
    }
  })();
  setSetting(SOURCES, JSON.stringify(sources));
  return changed + changed0 + applySourced();
}

/** Give Relay's own rows a sourced token figure when they have none or only a copied one. */
function applySourced() {
  const db = getDb();
  const sources = readLimitSources();
  const rows = db
    .prepare("SELECT id, platform, model_id, monthly_token_budget AS budget FROM models WHERE source IN ('relay','relay-paused')")
    .all() as { id: number; platform: string; model_id: string; budget: string }[];
  const update = db.prepare("UPDATE models SET monthly_token_budget=? WHERE id=?");
  let changed = 0;
  db.transaction(() => {
    for (const r of rows) {
      const sourced = SOURCED_BUDGETS[r.platform];
      if (!sourced || r.budget === sourced.label) continue;
      const key = modelKey(r.platform, r.model_id);
      const copied = !sources[key] || sources[key].startsWith("Same as") || sources[key].startsWith("From ");
      if (!copied && r.budget.trim()) continue;
      update.run(sourced.label, r.id);
      sources[key] = "From " + sourced.source.replace(/^https?:\/\//, "");
      changed++;
    }
  })();
  if (changed) setSetting(SOURCES, JSON.stringify(sources));
  return changed;
}
