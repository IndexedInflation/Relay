// Public price lists only. Never send a dashboard token or a provider credential.
const feeds = {
  kenari: "https://kenari.id/v1/models",
  kilo: "https://api.kilo.ai/api/gateway/models",
  openrouter: "https://openrouter.ai/api/v1/models",
};
type Listing = {
  id: string;
  name?: string;
  endpoints?: string[];
  protocols?: string[];
  modalities?: { output?: string[] };
  tool_call?: boolean;
  sunset_at?: number | null;
  pricing?: Record<string, unknown>;
  context_length?: number;
  supported_parameters?: string[];
  architecture?: { output_modalities?: string[] };
  // OpenRouter/Kilo publish which concrete model a moving alias serves.
  alias_target?: { slug?: string } | string | null;
  canonical_slug?: string;
};
/** Moving-name rows ("…-latest") a provider maps to one concrete release,
 *  in the provider's own list. Keys are "platform:model id" lowercase. */
export function aliasTargetsOf(platform: string, data: Listing[]) {
  const out: Record<string, string> = {};
  if (platform !== "openrouter" && platform !== "kilo") return out;
  for (const row of data ?? []) {
    if (typeof row?.id !== "string") continue;
    const target =
      (typeof row.alias_target === "string"
        ? row.alias_target
        : row.alias_target?.slug) || row.canonical_slug;
    if (
      typeof target === "string" &&
      target &&
      target !== row.id &&
      // A dated snapshot ("…-latest-20260505") is concrete; a bare moving
      // name is not a target.
      (!/latest/i.test(target) || /-\d{6,8}$/.test(target))
    )
      out[platform + ":" + row.id.toLowerCase()] = target;
  }
  return out;
}
export function freeChat(row: Listing) {
  const zero = (v: unknown) =>
    v === 0 || (typeof v === "string" && /^0(?:\.0+)?$/.test(v));
  return (
    typeof row?.id === "string" &&
    row.id.endsWith(":free") &&
    zero(row.pricing?.prompt) &&
    zero(row.pricing?.completion) &&
    Object.values(row.pricing ?? {}).every(zero) &&
    row.architecture?.output_modalities?.includes("text")
  );
}
// Kenari has an explicit free flag and a separate free-only route.
export function kenariChat(row: Listing) {
  const price = row?.pricing;
  return (
    typeof row?.id === "string" &&
    /^[a-zA-Z0-9_.-]+:free$/.test(row.id) &&
    price?.free === true &&
    ["input", "output", "cache_read", "cache_write"].every(
      (k) => price[k] == null || price[k] === 0,
    ) &&
    Array.isArray(price.tiers) &&
    !price.tiers.length &&
    row.endpoints?.includes("chat") &&
    row.protocols?.includes("openai-chat") &&
    row.modalities?.output?.includes("text") &&
    (row.sunset_at == null || row.sunset_at * 1000 > Date.now())
  );
}

const reviewFeeds = {
  requesty: "https://router.requesty.ai/v1/models",
  unorouter: "https://api.unorouter.com/v1/models",
};
type Candidate = {
  id: string;
  api?: string;
  supports_output_text?: boolean;
  supports_tool_calling?: boolean;
  pricing?: Record<string, unknown>[];
  context_window?: number;
  context_length?: number;
  supported_endpoint_types?: string[];
  max_output_tokens?: number;
  input_price?: number;
  output_price?: number;
};
function zeroTier(tier: Record<string, unknown>) {
  return (
    tier?.input_price === 0 &&
    tier.output_price === 0 &&
    Object.entries(tier).every(([key, v]) => !key.endsWith("_price") || v === 0)
  );
}
export function reviewRows(platform: string, data: Candidate[]) {
  const entries = new Map<string, LiveRow>();
  for (const m of data) {
    if (
      typeof m?.id !== "string" ||
      !/^[\w.-][\w.:/-]{0,199}$/.test(m.id) ||
      m.id.includes("..")
    )
      continue;
    if (platform === "requesty") {
      if (
        m.api !== "chat" ||
        m.supports_output_text !== true ||
        !zeroTier(m) ||
        !Array.isArray(m.pricing) ||
        !m.pricing.length ||
        !m.pricing.every(zeroTier)
      )
        continue;
    } else if (
      platform !== "unorouter" ||
      !m.id.endsWith(":free") ||
      !Array.isArray(m.supported_endpoint_types) ||
      !m.supported_endpoint_types.includes("openai") ||
      m.supported_endpoint_types.includes("embedding") ||
      !(Number(m.max_output_tokens) > 0)
    )
      continue;
    const contextWindow =
      platform === "requesty" ? m.context_window : m.context_length;
    if (
      !contextWindow ||
      !Number.isSafeInteger(contextWindow) ||
      contextWindow < 1
    )
      continue;
    entries.set(m.id, {
      platform,
      modelId: m.id,
      displayName: m.id.replace(/:free$/, ""),
      contextWindow,
      supportsTools: m.supports_tool_calling === true,
    });
  }
  return [...entries.values()];
}
async function readFeed([platform, url]: [string, string]) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    redirect: "error",
  });
  if (!response.ok) throw new Error(platform);
  const { data } = (await response.json()) as { data: Listing[] };
  const targets = aliasTargetsOf(platform, data);
  if (Object.keys(targets).length) {
    try {
      const merged = {
        ...JSON.parse(getSetting("relay_alias_targets_v1") ?? "{}"),
        ...targets,
      };
      setSetting("relay_alias_targets_v1", JSON.stringify(merged));
    } catch {
      /* the in-memory map below still helps this run */
    }
    noteAliasTargets(targets);
  }
  return data
    .filter(platform === "kenari" ? kenariChat : freeChat)
    .map((row) => ({
      platform,
      modelId: row.id,
      displayName: row.name || row.id,
      contextWindow: row.context_length,
      supportsTools:
        platform === "kenari"
          ? row.tool_call === true
          : (row.supported_parameters?.includes("tools") ?? false),
    }));
}
import { getDb, getSetting, setSetting } from "../db/index.js";
import { registerDiscoveredModels } from "./builtin-model-discovery.js";
import { refreshScores, noteAliasTargets } from "./relay-benchmarks.js";
import { modelKey, recordRun } from "./relay-history.js";
import { fillLimits } from "./relay-limits.js";
import { getProvider, hasProvider } from "../providers/index.js";
import {
  checkProviders,
  PROVIDER_RULES,
  type Coverage,
  type ProviderRow,
} from "./relay-providers.js";
import type { Scheduler } from "../lib/scheduler.js";
type LiveRow = ProviderRow;
type Feed = {
  checked: number;
  models: LiveRow[];
  failed: string[];
  added: number;
  paused: number;
  coverage?: Coverage[];
  releasedFor?: (id: string) => number | undefined;
};
const cacheKey = "relay_live_v5";
const hour = 3600000;
let ongoing: Promise<Feed> | undefined;
function saved(): Feed {
  try {
    return (
      JSON.parse(getSetting(cacheKey) ?? "null") ?? {
        checked: 0,
        models: [],
        failed: [],
        added: 0,
        paused: 0,
      }
    );
  } catch {
    return { checked: 0, models: [], failed: [], added: 0, paused: 0 };
  }
}
async function publicJSON(url: string) {
  const r = await fetch(url, {
    signal: AbortSignal.timeout(18000),
    redirect: "error",
  });
  if (!r.ok) throw Error("Feed unavailable");
  return (await r.json()) as any;
}
// Other services sell tokens on some accounts. Offer their entries for review only.
// Used only for providers whose own list needs a key you haven't connected.
function suggestions(map: any, skip: Set<string>) {
  if (
    !map ||
    typeof map !== "object" ||
    !Object.keys(map).some((key) => map[key]?.models)
  )
    throw Error("Invalid model list");
  const models: LiveRow[] = [];
  for (const [key, platform] of Object.entries({
    zai: "zhipu",
    google: "google",
    groq: "groq",
    cohere: "cohere",
    agnes: "agnes",
    amd: "radeon",
  })) {
    if (skip.has(platform)) continue;
    for (const m of Object.values<any>(map[key]?.models ?? {})) {
      if (
        m.cost?.input !== 0 ||
        m.cost?.output !== 0 ||
        !m.modalities?.input?.includes("text") ||
        !m.modalities?.output?.includes("text") ||
        m.status === "deprecated"
      )
        continue;
      if (typeof m.id !== "string" || !m.id || m.id.length > 200) continue;
      models.push({
        platform,
        modelId: m.id,
        displayName: m.name || m.id,
        contextWindow: m.limit?.context,
        supportsTools: m.tool_call === true,
      });
    }
  }
  return models;
}
// Changes made during the current check, for the update history.
let events: { added: string[]; paused: string[]; resumed: string[]; held: string[] } | null = null;
export function reconcile(platform: string, rows: LiveRow[]) {
  const db = getDb();
  if (
    !rows.length ||
    !(
      Object.hasOwn(feeds, platform) ||
      Object.hasOwn(reviewFeeds, platform) ||
      Object.hasOwn(PROVIDER_RULES, platform)
    )
  )
    return { added: 0, paused: 0 };
  return db.transaction(() => {
    const valid = new Set(rows.map((m) => m.modelId));
    const old = db
      .prepare(
        "SELECT id,model_id FROM models WHERE platform=? AND source='relay' AND enabled=1",
      )
      .all(platform) as { id: number; model_id: string }[];
    let paused = 0;
    // A list that suddenly loses most of Relay's models is more likely broken
    // (a site redesign, a half-loaded page) than real. Keep them and flag it.
    const missing = old.filter((m) => !valid.has(m.model_id));
    const held = missing.length > 3 && missing.length > old.length * 0.5;
    if (held) events?.held.push(platform);
    if (!held) for (const m of missing) {
        db.prepare(
          "UPDATE models SET enabled=0, source='relay-paused' WHERE id=?",
        ).run(m.id);
        paused++;
        events?.paused.push(modelKey(platform, m.model_id));
    }
    // A manually disabled entry keeps source=relay and never resumes here.
    const resume = db.prepare(
      "UPDATE models SET enabled=1, source='relay' WHERE platform=? AND model_id=? AND source='relay-paused'",
    );
    for (const id of valid)
      if (resume.run(platform, id).changes)
        events?.resumed.push(modelKey(platform, id));
    const result = registerDiscoveredModels(db, platform, rows, {
      explicit: false,
    });
    // Unknown tool support keeps the discovery default.
    const update = db.prepare(
      "UPDATE models SET source='relay',display_name=?,supports_tools=COALESCE(?,supports_tools) WHERE platform=? AND model_id=? AND source='discovered'",
    );
    // Give earlier additions a readable name once one is known.
    const rename = db.prepare(
      "UPDATE models SET display_name=? WHERE platform=? AND model_id=? AND source IN ('relay','relay-paused') AND display_name=model_id AND ?<>model_id",
    );
    for (const m of rows) rename.run(m.displayName, platform, m.modelId, m.displayName);
    for (const m of rows)
      if (result.created.includes(m.modelId))
        update.run(
          m.displayName,
          m.supportsTools == null ? null : Number(m.supportsTools),
          platform,
          m.modelId,
        );
    for (const id of result.created) events?.added.push(modelKey(platform, id));
    return { added: result.created.length, paused };
  })();
}
async function collect() {
  const started = Date.now();
  events = { added: [], paused: [], resumed: [], held: [] };
  const out: Feed = {
    checked: Date.now(),
    failed: [],
    models: [],
    added: 0,
    paused: 0,
  };
  await Promise.all([
    ...Object.entries(feeds).map(async (pair) => {
      const [platform] = pair;
      try {
        const rows = (await readFeed(pair)).filter(
          (m) =>
            (platform === "kenari" ||
              /^[\w.-]+\/[\w.:/-]+:free$/.test(m.modelId)) &&
            m.modelId.length <= 200,
        );
        if (!rows.length) throw Error();
        const { added, paused } = reconcile(platform, rows);
        out.added += added;
        out.paused += paused;
        out.models.push(...rows.map((m) => ({ ...m, auto: true })));
      } catch {
        out.failed.push(platform);
      }
    }),
    ...Object.entries(reviewFeeds).map(async ([platform, url]) => {
      try {
        const data = (await publicJSON(url))?.data;
        if (
          !Array.isArray(data) ||
          !data.some((row) => typeof row?.id === "string")
        )
          throw Error();
        // Explicit zero prices on every tier, or UnoRouter's :free IDs.
        const rows = reviewRows(platform, data).map((m) => ({
          ...m,
          auto: true,
        }));
        const { added, paused } = reconcile(platform, rows);
        out.added += added;
        out.paused += paused;
        out.models.push(...rows);
      } catch {
        out.failed.push(platform);
      }
    }),
    (async () => {
      const map = await publicJSON("https://models.dev/api.json").catch(
        () => null,
      );
      if (!map) out.failed.push("models.dev");
      const devKey: Record<string, string> = {
        groq: "groq",
        mistral: "mistral",
        cohere: "cohere",
        google: "google",
        zhipu: "zai",
        nvidia: "nvidia",
        cloudflare: "cloudflare-workers-ai",
      };
      const tools = (platform: string, id: string) => {
        const t = map?.[devKey[platform]]?.models?.[id]?.tool_call;
        return typeof t === "boolean" ? t : undefined;
      };
      const catalog = new Map<string, Set<string>>();
      for (const r of getDb()
        .prepare("SELECT platform, model_id FROM models WHERE source='catalog'")
        .all() as { platform: string; model_id: string }[]) {
        if (!catalog.has(r.platform)) catalog.set(r.platform, new Set());
        catalog.get(r.platform)!.add(r.model_id);
      }
      // Model release dates from models.dev, matched loosely across providers.
      const norm = (id: string) =>
        id
          .toLowerCase()
          .replace(/^.*\//, "")
          .replace(/[:-]free$/, "")
          .replace(/[^a-z0-9]/g, "");
      const released = new Map<string, number>();
      const named = new Map<string, string>();
      for (const provider of Object.values<any>(map ?? {}))
        for (const m of Object.values<any>(provider?.models ?? {})) {
          const t = Date.parse(m?.release_date ?? "");
          const k = typeof m?.id === "string" ? norm(m.id) : "";
          if (k && Number.isFinite(t) && (!released.has(k) || t < released.get(k)!))
            released.set(k, t);
          if (k && typeof m?.name === "string" && m.name.trim() && !named.has(k))
            named.set(k, m.name.trim());
        }
      // A readable name for lists that only give IDs: this provider's entry first, then any provider's.
      const devName = (platform: string, id: string) => {
        const n = map?.[devKey[platform]]?.models?.[id]?.name;
        return typeof n === "string" && n.trim() ? n.trim() : named.get(norm(id));
      };
      out.releasedFor = (id: string) => released.get(norm(id));
      const direct = await checkProviders(catalog, tools, devName, map);
      out.coverage = direct.coverage;
      out.failed.push(...direct.failed);
      const byPlatform = new Map<string, LiveRow[]>();
      for (const m of direct.rows) {
        out.models.push(m);
        if (!m.auto) continue;
        byPlatform.set(m.platform, [...(byPlatform.get(m.platform) ?? []), m]);
      }
      for (const [platform, rows] of byPlatform) {
        try {
          const { added, paused } = reconcile(platform, rows);
          out.added += added;
          out.paused += paused;
        } catch {
          out.failed.push(platform);
        }
      }
      const keyed = new Set(
        direct.coverage.filter((c) => c.how === "key").map((c) => c.platform),
      );
      if (map)
        try {
          out.models.push(...suggestions(map, keyed));
        } catch {
          out.failed.push("models.dev");
        }
    })(),
  ]);
  const feedRules: Record<string, string> = {
    kilo: "Models ending in :free with zero prices.",
    openrouter: "Models ending in :free with zero prices.",
    kenari: "Models flagged free with no prices.",
    requesty: "Models with a zero price on every tier.",
    unorouter: "Models ending in :free.",
  };
  out.coverage = [
    ...Object.entries(feedRules).map(([platform, why]) => ({
      platform,
      how: "public" as const,
      free: out.models.filter((m) => m.platform === platform && m.auto).length,
      review: 0,
      ok: !out.failed.includes(platform),
      checkedAt: out.failed.includes(platform) ? undefined : Date.now(),
      why,
    })),
    ...(out.coverage ?? []),
  ].sort((a, b) => a.platform.localeCompare(b.platform));
  // One entry per model. An automatic entry wins over a suggestion.
  const seen = new Map<string, LiveRow>();
  for (const m of out.models) {
    const k = m.platform + "\u0000" + m.modelId;
    if (!seen.has(k) || (m.auto && !seen.get(k)!.auto)) seen.set(k, m);
  }
  out.models = [...seen.values()];
  out.failed = [...new Set(out.failed)];
  const releasedFor = out.releasedFor;
  delete out.releasedFor;
  for (const m of out.models) {
    m.via ??= "Provider list";
    m.releasedAt ??= releasedFor?.(m.modelId);
  }
  const happened = events;
  events = null;
  // Free tiers that ended: stop routing Relay's own additions there.
  const pause = getDb().prepare(
    "UPDATE models SET enabled=0, source='relay-paused' WHERE platform=? AND source='relay' AND enabled=1",
  );
  for (const [platform, rule] of Object.entries(PROVIDER_RULES))
    if (rule.ended) {
      const ids = (
        getDb()
          .prepare("SELECT model_id FROM models WHERE platform=? AND source='relay' AND enabled=1")
          .all(platform) as { model_id: string }[]
      ).map((r) => r.model_id);
      if (ids.length) {
        pause.run(platform);
        happened.paused.push(...ids.map((id) => modelKey(platform, id)));
      }
    }
  // Providers removed from the rules entirely: pause Relay's own additions there too.
  // Feed platforms and still-registered providers keep their additions.
  for (const { platform } of getDb()
    .prepare("SELECT DISTINCT platform FROM models WHERE source='relay' AND enabled=1")
    .all() as { platform: string }[])
    if (!(platform in PROVIDER_RULES) && !(platform in feeds) && !hasProvider(platform as never)) {
      const ids = (
        getDb()
          .prepare("SELECT model_id FROM models WHERE platform=? AND source='relay' AND enabled=1")
          .all(platform) as { model_id: string }[]
      ).map((r) => r.model_id);
      if (ids.length) {
        pause.run(platform);
        happened.paused.push(...ids.map((id) => modelKey(platform, id)));
      }
    }
  for (const platform of happened.held) {
    out.failed.push(platform);
    const c = out.coverage?.find((x) => x.platform === platform);
    if (c) c.ok = false;
  }
  out.failed = [...new Set(out.failed)];
  // New models get their free limits from the provider's page or its other free models.
  await fillLimits((p) => String((getProvider(p as never) as any)?.name ?? p).split(" (")[0]).catch(
    (e) => console.warn("Relay limits not filled", e),
  );
  try {
    const existing = (
      getDb()
        .prepare("SELECT platform, model_id FROM models WHERE source IN ('relay','relay-paused')")
        .all() as { platform: string; model_id: string }[]
    ).map((r) => modelKey(r.platform, r.model_id));
    recordRun({
      at: out.checked,
      ms: Date.now() - started,
      checked: out.coverage?.filter((c) => c.how !== "catalog" && c.how !== "needs-key").length ?? 0,
      ok: out.coverage?.filter((c) => c.ok && c.how !== "catalog" && c.how !== "needs-key").length ?? 0,
      failed: out.failed,
      seen: out.models,
      added: happened.added,
      paused: happened.paused,
      resumed: happened.resumed,
      existing,
    });
  } catch (e) {
    console.warn("Relay update history not saved", e);
  }
  setSetting(cacheKey, JSON.stringify(out));
  return out;
}
export async function listings(force: boolean) {
  const prev = saved();
  if (ongoing) return ongoing;
  if (
    Date.now() - prev.checked <
    (force
      ? prev.failed.length
        ? 0
        : 60000
      : prev.failed.length
        ? 900000
        : hour)
  )
    return prev;
  ongoing ??= collect().finally(() => {
    ongoing = undefined;
  });
  return ongoing;
}
export function startRelay(scheduler: Scheduler) {
  const run = () => {
    void listings(false)
      .catch(() => console.warn("Relay catalog refresh failed"))
      // Also fill limits between checks, e.g. right after an update.
      .then(() =>
        fillLimits((p) => String((getProvider(p as never) as any)?.name ?? p).split(" (")[0]),
      )
      .catch(() => console.warn("Relay limits not filled"));
    void refreshScores();
  };
  scheduler.after(2500, run);
  scheduler.every(900000, run, { name: "relay-catalog" });
}
