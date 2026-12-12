// Direct provider checks for every chat provider in the catalog.
//
// FreeLLMAPI learns about new models from its own signed catalog. Free installs
// get that catalog 30 days late. Here Relay asks each provider for its current
// model list instead: the public list when the provider publishes one, or the
// list your own connected key can see. Each provider marks free models in its
// own way, so every provider has one rule below. Models a rule proves free are
// added automatically. Anything uncertain is listed for review only.
//
// Public lists never receive a credential. A connected key is only ever sent to
// its own provider, through that key's proxy, exactly as the health check does.
import { getDb } from "../db/index.js";
import { getProvider } from "../providers/index.js";
import { OpenAICompatProvider } from "../providers/openai-compat.js";
import { decrypt } from "../lib/crypto.js";
import { decryptProxyUrl } from "../lib/key-proxy.js";
import { withKeyProxy } from "../lib/proxy.js";
import { NO_KEY_SENTINEL } from "../lib/credential.js";
import { savePrices } from "./relay-estimates.js";
import {
  classifyModelId,
  parseModelCatalog,
  readCappedBody,
} from "./model-discovery.js";

export type ProviderRow = {
  platform: string;
  modelId: string;
  displayName: string;
  contextWindow?: number;
  supportsTools?: boolean;
  auto?: boolean;
  // When the provider says it listed the model (ms), if its list dates are reliable.
  listedAt?: number;
  // When the model itself was released (ms), from models.dev.
  releasedAt?: number;
  // Where Relay found it: the provider's list, your key, models.dev or the provider's website.
  via?: string;
};
type Raw = Record<string, any>;
type Ctx = { ceiling?: number; isFree: Map<string, boolean | undefined> };
type Rule = {
  // Where the list comes from. "key" lists need a connected account.
  list: "public" | "key" | "none";
  url?: string;
  // auto: matches are added and routed. credits: matches are added while they
  // draw free credits no faster than models the catalog already includes.
  // review: matches are suggested, never routed until you add them.
  mode: "auto" | "credits" | "review";
  free?: (m: Raw, ctx: Ctx) => boolean;
  price?: (m: Raw) => number;
  why: string;
  // The free tier is gone or now needs a card. Relay adds nothing and pauses its own earlier additions.
  ended?: boolean;
};

const zero = (v: unknown) =>
  v === 0 || (typeof v === "string" && /^0(?:\.0+)?$/.test(v.trim()));
const num = (v: unknown) => {
  const n = typeof v === "string" ? Number(v) : v;
  return typeof n === "number" && Number.isFinite(n) ? n : Infinity;
};
const all = () => true;

// Rules come from each provider's own list fields and published free plan,
// checked against the catalog's existing free models on 2026-12-12.
export const PROVIDER_RULES: Record<string, Rule> = {
  nvidia: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Every chat model in NVIDIA's API catalog is free on a developer account.",
  },
  ovh: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Anonymous OVH AI Endpoints are free. A paid key moves new models to review.",
  },
  modelscope: {
    list: "public",
    mode: "auto",
    free: all,
    why: "ModelScope's API inference is free for every listed model.",
  },
  typhoon: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Typhoon's research API is free.",
  },
  aihorde: {
    list: "public",
    url: "https://aihorde.net/api/v2/status/models?type=text",
    mode: "auto",
    free: all,
    why: "AI Horde is run by volunteers and free. Its models change often.",
  },
  bazaarlink: {
    list: "public",
    mode: "auto",
    free: (m, c) => c.isFree.get(m.id) === true,
    why: "Models listed with a zero price.",
  },
  llmtr: {
    list: "public",
    mode: "auto",
    free: (m, c) => c.isFree.get(m.id) === true,
    why: "Models listed with a zero price.",
  },
  novai: {
    list: "public",
    mode: "auto",
    free: (m) => m.pricing === "free",
    why: "Models NovAI marks as free.",
  },
  xkiro: {
    list: "public",
    mode: "auto",
    free: (m) =>
      m.access_tier === "free" &&
      zero(m.pricing?.input) &&
      zero(m.pricing?.output),
    why: "Free-tier models with a zero price.",
  },
  routeway: {
    list: "public",
    mode: "auto",
    free: (m) =>
      String(m.id).endsWith(":free") &&
      zero(m.pricing?.input?.price_per_million_t) &&
      zero(m.pricing?.output?.price_per_million_t),
    why: "Models ending in :free with a zero price.",
  },
  blockrun: {
    list: "public",
    mode: "auto",
    free: (m) =>
      m.billing_mode === "free" &&
      zero(m.pricing?.input) &&
      zero(m.pricing?.output),
    why: "Models BlockRun bills as free, with a zero price.",
  },
  airforce: {
    list: "public",
    mode: "auto",
    free: (m) =>
      m.tier === "free" &&
      m.supports_chat === true &&
      !m.min_tier &&
      Array.isArray(m.access_tiers) &&
      m.access_tiers.includes("free") &&
      !m.access_tiers.includes("paid_only"),
    why: "Chat models on the free tier.",
  },
  waterfall: {
    list: "public",
    mode: "auto",
    free: (m) => /-free$/.test(String(m.id)),
    why: "Models ending in -free.",
  },
  kiosapi: {
    list: "public",
    mode: "auto",
    free: (m) => m.tier === "free" && m.kind === "text",
    why: "Text models on the free tier.",
  },
  plugsky: {
    list: "public",
    mode: "auto",
    free: (m) => m.tier === "free",
    why: "Models on the free tier.",
  },
  blaze: {
    list: "public",
    mode: "auto",
    free: (m) =>
      m.is_free === true &&
      m.min_plan === "free" &&
      m.type === "chat" &&
      m.available !== false,
    why: "Chat models marked free on the free plan.",
  },
  electronhub: {
    list: "public",
    mode: "credits",
    price: (m) =>
      m.premium_model || m.ultimate_model
        ? Infinity
        : String(m.id).endsWith(":free")
          ? 0
          : m.pricing?.type === "per_million_tokens"
            ? Math.max(num(m.pricing.input), num(m.pricing.output))
            : Infinity,
    why: "Runs on weekly free credits. New models are added when they cost no more than models already included.",
  },
  aion: {
    list: "public",
    mode: "credits",
    price: (m) => Math.max(num(m.pricing?.prompt), num(m.pricing?.completion)),
    why: "Runs on free credits. New models are added when they cost no more than models already included.",
  },
  freemodel: {
    list: "public",
    mode: "credits",
    price: (m) =>
      Math.max(num(m.pricing?.input_per_1k), num(m.pricing?.output_per_1k)),
    why: "Runs on free credits. New models are added when they cost no more than models already included.",
  },
  freeinference: {
    list: "public",
    mode: "credits",
    price: (m) => Math.max(num(m.pricing?.prompt), num(m.pricing?.completion)),
    why: "Runs on free credits. New models are added when they cost no more than models already included.",
  },
  inferbase: {
    list: "public",
    mode: "review",
    free: all,
    why: "Shared free allowance. Its list doesn't say which models it covers.",
  },
  router9: {
    list: "public",
    mode: "review",
    free: all,
    why: "Shared monthly credits. Its list has no prices.",
  },
  logfare: {
    list: "public",
    mode: "review",
    free: (m) => m.access_tier === "standard",
    why: "Its list doesn't say which models are free.",
  },
  // These lists need your key. They are checked once you connect an account.
  groq: {
    list: "key",
    mode: "auto",
    free: all,
    why: "Every model is free on Groq's free plan. Paid tiers bill all models alike.",
  },
  mistral: {
    list: "key",
    mode: "review",
    free: () => false,
    ended: true,
    why: "Mistral's Free mode no longer includes API use: requests fail with error 402 (docs.mistral.ai, checked 2026-12-12).",
  },
  cohere: {
    list: "key",
    mode: "auto",
    free: all,
    why: "Trial keys use every model free within the monthly limit.",
  },
  sealion: {
    list: "key",
    mode: "auto",
    free: all,
    why: "SEA-LION's API is free with no card.",
  },
  radeon: {
    list: "key",
    mode: "auto",
    free: all,
    why: "AMD's public models are free and don't use instance credits.",
  },
  cloudflare: {
    list: "key",
    mode: "auto",
    free: all,
    why: "Every Workers AI model uses the same 10,000 free daily neurons.",
  },
  zhipu: {
    list: "key",
    mode: "auto",
    free: (m) => /flash/i.test(String(m.id)),
    why: "Z.ai's Flash models are free. Other models are paid.",
  },
  powertokens: {
    list: "key",
    mode: "auto",
    free: (m, c) => c.isFree.get(m.id) === true,
    why: "Models listed with a zero price.",
  },
  google: {
    list: "key",
    mode: "review",
    free: all,
    why: "Some Gemini models are paid-only, so new ones need review.",
  },
  agnes: { list: "key", mode: "review", free: all, why: "Its list has no prices." },
  clod: { list: "key", mode: "review", free: all, why: "Its list has no prices." },
  dreamprompting: {
    list: "key",
    mode: "review",
    free: all,
    why: "Its list has no prices.",
  },
  gizmo: { list: "key", mode: "review", free: all, why: "Its list has no prices." },
  nabh: {
    list: "key",
    mode: "review",
    free: all,
    why: "Runs on shared credits. Its list has no prices.",
  },
  septor: { list: "key", mode: "review", free: all, why: "Its list has no prices." },
  simplellm: {
    list: "key",
    mode: "review",
    free: all,
    why: "Its list has no prices.",
  },
  jamai: {
    list: "key",
    mode: "auto",
    free: (m) => String(m.id).startsWith("ellm/"),
    why: "Models JamAI runs itself (ellm/) use the shared free monthly ELLM tokens.",
  },
  moondream: {
    list: "public",
    url: "https://api.moondream.ai/v1/models",
    mode: "auto",
    free: all,
    why: "Vision models on $5 of free monthly credits. Every model draws from the same credit.",
  },
  aclide: {
    list: "key",
    mode: "review",
    free: all,
    why: "Closed to new signups. Relay checks its website list but adds nothing.",
  },

  // Providers FreeLLMAPI supports but sends no models for in its free catalog:
  // newer ones still inside the paid feed's 30-day window, and ones it switched off.
  iteracompute: {
    list: "public",
    mode: "auto",
    free: (m) => m.is_free === true,
    ended: true,
    why: "Its free promotion ended in December 2026 (iteracompute.com/free). Relay adds models only if it marks them free again.",
  },
  meganova: {
    list: "public",
    mode: "auto",
    free: (m) =>
      Array.isArray(m.tags) &&
      m.tags.includes("free") &&
      Object.values(m.pricing ?? { x: 1 }).every(zero),
    why: "Models tagged free with a zero price. Interactive use only; keep paid overages off.",
  },
  voidai: {
    list: "public",
    mode: "auto",
    free: (m) => Array.isArray(m.plan_requirements) && m.plan_requirements.includes("free"),
    why: "Models open to the free plan. Daily credits; needs a verified Discord account.",
  },
  meldport: {
    list: "public",
    mode: "auto",
    free: (m) => String(m.id).endsWith(":free"),
    why: "Models ending in :free. Monthly free tokens.",
  },
  nara: {
    list: "public",
    mode: "auto",
    free: (m) => /-free$/.test(String(m.id)),
    why: "Models ending in -free. Needs Telegram verification.",
  },
  lucidity: {
    list: "public",
    mode: "auto",
    free: (m) => !!m.free_access || !!m.free_model_id,
    why: "Models with free access. Daily free-model requests.",
  },
  huggingface: {
    list: "public",
    mode: "auto",
    free: (m) => Array.isArray(m.providers) && m.providers.some((p: Raw) => p?.is_free === true && p?.status === "live"),
    ended: true,
    why: "Free accounts no longer get monthly router credit. Relay adds only models with a free, live host.",
  },
  cheapllm: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Free tier with no card: at least 5,000 input and 1,000 output tokens an hour.",
  },
  llmkiwi: {
    list: "public",
    mode: "auto",
    free: (m) => m.id === "auto" || m.id === "hrllm",
    why: "The free plan serves auto and hrllm only. 20 requests a minute.",
  },
  kado: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Free interactive chat; replies may include sponsors.",
  },
  munito: {
    list: "public",
    mode: "auto",
    free: all,
    why: "Daily free chat on an unfunded, phone-verified account.",
  },
  silvr: {
    list: "public",
    mode: "auto",
    free: (m) =>
      m.kind === "chat" &&
      zero(m.pricing?.input_per_million_usd) &&
      zero(m.pricing?.output_per_million_usd),
    why: "Chat models with a zero price. $3.50 daily allowance for others.",
  },
  speka: {
    list: "public",
    mode: "review",
    free: () => false,
    ended: true,
    why: "Replaced by a 3-day trial that needs a card (checked 2026-12-12).",
  },
  llm7: {
    list: "public",
    mode: "review",
    free: (m) => m.model_type === "chat" && m.tier !== "pro",
    why: "100 free requests an hour. Its tiers don't clearly mark free models.",
  },
  ollama: {
    list: "public",
    mode: "review",
    free: () => false,
    ended: true,
    why: "Ollama Cloud's pricing shows no free cloud plan, only paid use (checked 2026-12-12).",
  },
  navy: {
    list: "public",
    mode: "review",
    free: (m) => m.premium === false,
    why: "Free plan: 150K tokens a day. FreeLLMAPI switched it off after testing.",
  },
  orcarouter: {
    list: "public",
    mode: "review",
    free: (m) => /(^|[/-])free\b|:free$/.test(String(m.id)),
    why: "$0 free aliases with unpublished limits. FreeLLMAPI switched it off after testing.",
  },
  opencode: {
    list: "public",
    mode: "review",
    free: () => false,
    why: "Free models only work inside the OpenCode app, so Relay adds nothing.",
  },
  ainative: {
    list: "public",
    mode: "review",
    free: () => false,
    why: "Paid plans only, so Relay adds nothing.",
  },
  cerebras: {
    list: "key",
    mode: "review",
    free: () => false,
    ended: true,
    why: "No permanent free tier: $5 of trial credit that expires after 30 days, then pay-as-you-go (inference-docs.cerebras.ai, checked 2026-12-12).",
  },
  longcat: {
    list: "key",
    mode: "review",
    free: all,
    why: "Its docs now show only Token Packs and pay-as-you-go. A free daily quota couldn't be confirmed, so new models wait for review (checked 2026-12-12).",
  },
  xfyun: {
    list: "key",
    mode: "auto",
    free: (m) => /lite/i.test(String(m.id)),
    why: "Spark Lite is free. Needs Chinese real-name verification.",
  },
  volcengine: {
    list: "key",
    mode: "review",
    free: all,
    why: "2M free tokens a day per model. Needs Chinese real-name verification.",
  },
  qianfan: {
    list: "key",
    mode: "review",
    free: () => false,
    ended: true,
    why: "The free ERNIE Speed, Lite and Tiny models shut down on 2026-07-28 (cloud.baidu.com).",
  },
  anyapi: { list: "key", mode: "review", free: all, why: "100K free tokens a day across free and basic models (anyapi.ai/pricing). Its list doesn't mark which are free." },
  bai: { list: "key", mode: "review", free: all, why: "Promotional free model only." },
  tokenreply: { list: "key", mode: "review", free: all, why: "Mixes free, trial and paid models in one list." },
  experiential: { list: "key", mode: "review", free: all, why: "Shared monthly credits; needs a $1 card hold (experientiallabs.ai/pricing)." },
  zro: { list: "key", mode: "review", free: all, why: "Some routes share a daily free allowance; no number published." },
  apinex: { list: "key", mode: "auto", free: (m) => m.allowFree === true && zero(m.dollarsPer1M) && zero(m.outputDollarsPer1M), why: "Models open to free use with a zero price. Shared daily free allowance." },
  onomeo: { list: "none", mode: "review", why: "30 free calls per 5 hours. No model list." },
  puter: { list: "key", mode: "review", free: () => false, why: "Lists 900+ models on one shared monthly credit, with nothing marked free. Relay checks the list but suggests none." },
  sail: { list: "none", mode: "review", why: "Needs a payment method for its monthly credit." },
  reka: { list: "none", mode: "review", why: "No free tier for new accounts." },
  siliconflow: { list: "none", mode: "review", why: "Free models are image and voice only." },
  nutrient: { list: "none", mode: "review", why: "Document tools, not chat." },
  beatapi: { list: "none", mode: "review", why: "Decision tools, not chat." },
};

// Kilo, OpenRouter, Kenari, Requesty and UnoRouter are checked in relay-list.ts.
export const LIST_CHECKED = ["kilo", "openrouter", "kenari", "requesty", "unorouter"];

// Lists that need a key can often be read another way. models.dev is an open,
// community-maintained catalog of each provider's models. Some providers also
// publish their models on a public web page. Used only when no key is connected.
type Keyless = {
  via: string;
  get: (dev: any) => Promise<unknown>;
  free?: (m: Raw) => boolean;
  mode?: Rule["mode"];
};
function devList(...keys: string[]) {
  return async (dev: any) => {
    if (!dev || typeof dev !== "object") throw Error("models.dev unavailable");
    const data = keys.flatMap((k) =>
      Object.values<any>(dev[k]?.models ?? {})
        .filter(
          (m) =>
            m?.status !== "deprecated" &&
            (!Array.isArray(m?.modalities?.output) || m.modalities.output.includes("text")),
        )
        .map((m) => ({
          id: m.id,
          name: m.name,
          tool_call: m.tool_call,
          limit: m.limit,
          release_date: m.release_date,
        })),
    );
    if (!data.length) throw Error("No models.dev entries");
    return { data };
  };
}
async function pageText(url: string) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    redirect: "follow",
    headers: { "User-Agent": UA, Accept: "text/html,application/json" },
  });
  const body = await readCappedBody(res);
  if (!res.ok) throw Error(String(res.status));
  return body;
}
const unescape = (s: string) => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/\\"/g, '"');
export const KEYLESS: Record<string, Keyless> = {
  groq: { via: "models.dev", get: devList("groq") },
  mistral: { via: "models.dev", get: devList("mistral") },
  cohere: { via: "models.dev", get: devList("cohere") },
  google: { via: "models.dev", get: devList("google") },
  zhipu: { via: "models.dev", get: devList("zai", "zhipuai") },
  cloudflare: { via: "models.dev", get: devList("cloudflare-workers-ai") },
  agnes: { via: "models.dev", get: devList("agnes") },
  cerebras: { via: "models.dev", get: devList("cerebras") },
  longcat: { via: "models.dev", get: devList("longcat") },
  volcengine: { via: "models.dev", get: devList("volcengine") },
  anyapi: { via: "models.dev", get: devList("anyapi") },
  zro: { via: "models.dev", get: devList("zro") },
  apinex: {
    via: "APINex website",
    get: async () => {
      const j = JSON.parse(await pageText("https://apinex.bond/api/public/models"));
      if (!Array.isArray(j?.models)) throw Error("No list");
      return {
        data: j.models.map((m: Raw) => ({ ...m, supports_tools: m.supportsTools, display_name: m.name })),
      };
    },
  },
  experiential: {
    via: "Experiential website",
    get: async () => {
      const j = JSON.parse(await pageText("https://api.experientiallabs.ai/api/models"));
      if (!Array.isArray(j?.models)) throw Error("No list");
      return {
        data: j.models
          .map((x: Raw) => x?.model)
          .filter((m: Raw) => m?.slug && (!Array.isArray(m.output_modalities) || m.output_modalities.includes("text")))
          .map((m: Raw) => ({
            id: m.slug,
            display_name: m.display_name,
            context_length: m.context_window,
            release_date: m.release_date,
            tools: m.supported_params?.tools === true,
          })),
      };
    },
  },
  puter: {
    via: "Puter API",
    get: async () => {
      const j = JSON.parse(await pageText("https://api.puter.com/puterai/chat/models"));
      if (!Array.isArray(j?.models)) throw Error("No list");
      return { data: j.models.filter((id: unknown) => typeof id === "string").map((id: string) => ({ id })) };
    },
  },
  radeon: { via: "models.dev", get: devList("amd") },
  clod: {
    via: "CLōD website",
    get: async () => {
      const items = JSON.parse(await pageText("https://api.clod.io/models"))?.items;
      if (!Array.isArray(items)) throw Error("No list");
      return {
        data: items
          .filter((m: Raw) => !m.isDeprecated && typeof m.name === "string")
          .map((m: Raw) => ({
            id: m.name,
            display_name: m.displayName,
            createdAt: m.createdAt,
            context_length: m.contextSize,
            supports_tools: m.supportsTools,
            is_free: m.isFree,
          })),
      };
    },
    // Its list has prices but no free flag on the models FreeLLMAPI includes.
    free: all,
    mode: "review",
  },
  simplellm: {
    via: "SimpleLLM website",
    get: async () => ({ data: JSON.parse(await pageText("https://simplellm.eu/api/models")) }),
    free: (m) => m.is_free === true,
    mode: "auto",
  },
  dreamprompting: {
    via: "DreamPrompting website",
    get: async () => {
      const html = await pageText("https://dreamprompting.com/models");
      const data = [...html.matchAll(/<div class="model-card[^>]*>/g)].flatMap((tag) => {
        const attr = (k: string) => tag[0].match(new RegExp(`data-${k}="([^"]*)"`))?.[1];
        const id = attr("name");
        return id ? [{ id: unescape(id), tier: attr("tier"), tools: attr("tools") === "1" }] : [];
      });
      return { data };
    },
    free: (m) => m.tier === "free",
    mode: "auto",
  },
  gizmo: {
    via: "Gizmo website",
    get: async () => {
      const html = unescape(await pageText("https://gizmoplatforms.com/models"));
      const data = [
        ...html.matchAll(
          /"model_id":"([^"]+)","context_length":(\d+),"prompt_price":"([\d.]+)","completion_price":"([\d.]+)"/g,
        ),
      ].map((m) => ({
        id: m[1],
        context_length: Number(m[2]),
        zero: Number(m[3]) === 0 && Number(m[4]) === 0,
      }));
      return { data };
    },
    free: (m) => m.zero === true,
    mode: "auto",
  },
  septor: {
    via: "Septor website",
    get: async () => {
      const html = await pageText("https://septorlabs.com/models");
      return {
        data: [...new Set([...html.matchAll(/href="\/models\/([^"#?]+)"/g)].map((m) => m[1]))].map(
          (id) => ({ id }),
        ),
      };
    },
    free: (m) => /-free$/.test(String(m.id)),
    mode: "auto",
  },
  nabh: {
    via: "nabh.cloud docs",
    get: async () => {
      const html = await pageText("https://nabh.cloud/docs/models/");
      const data = [
        ...html.matchAll(/<tr><td><code>([^<]+)<\/code><\/td>(?:<td>[^<]*<\/td>)*?<td>(Free|Developer|Pro)<\/td><\/tr>/g),
      ].map((m) => ({ id: m[1], tier: m[2] }));
      return { data };
    },
    free: (m) => m.tier === "Free",
    mode: "auto",
  },
  powertokens: {
    via: "PowerTokens website",
    get: async () => {
      const html = unescape(await pageText("https://powertokens.ai/models"));
      const start = html.indexOf('"initialModels":[');
      if (start < 0) throw Error("No list");
      const data = [
        ...html
          .slice(start, start + 400000)
          .matchAll(/"name":"([^"]+)","upstream_id":"([^"]+)","provider_id":\d+,"model_type":"([^"]+)"[^{}]*?"credit_amount":(null|[\d.]+)/g),
      ].map((m) => ({
        id: m[2],
        display_name: m[1],
        type: m[3] === "text" || m[3] === "chat" || m[3] === "llm" ? "chat" : m[3],
        credits: m[4] === "null" ? null : Number(m[4]),
      }));
      return { data };
    },
    // PowerTokens shows free models as 0 credits.
    free: (m) => m.credits === 0,
    mode: "auto",
  },
  aclide: {
    via: "ACLIDE website",
    get: async () => {
      const html = await pageText("https://aclide.com/models");
      return {
        data: [...new Set([...html.matchAll(/<button aria-label="Cop[^"]*" title="([^"]+)"/g)].map((m) => unescape(m[1])))].map(
          (id) => ({ id }),
        ),
      };
    },
    // Closed to new signups and mostly paid models, so Relay only confirms its list is live.
    free: () => false,
    mode: "review",
  },
  jamai: {
    // JamAI Base is open source. Its cloud's model presets live in the public repo.
    via: "JamAI’s GitHub",
    get: async () => {
      const list = JSON.parse(
        await pageText(
          "https://raw.githubusercontent.com/EmbeddedLLM/JamAIBase/main/services/api/src/owl/configs/preset_models.json",
        ),
      );
      if (!Array.isArray(list)) throw Error("No list");
      return {
        // Models JamAI hosts itself (vLLM) are served as ellm/<id> and use the free ELLM tokens.
        data: list
          .filter(
            (m: Raw) =>
              m?.type === "llm" &&
              (m.capabilities ?? []).includes("chat") &&
              (m.deployments ?? []).some((d: Raw) => d?.provider === "vllm"),
          )
          .map((m: Raw) => ({
            id: "ellm/" + m.id,
            name: m.name,
            context_length: m.context_length,
            tools: (m.capabilities ?? []).includes("tool"),
          })),
      };
    },
    // The repo shows self-hosted defaults, not proof the cloud serves each one, so they wait for review.
    free: all,
    mode: "review",
  },
  sealion: {
    via: "SEA-LION docs",
    get: async () => {
      const md = await pageText("https://docs.sea-lion.ai/guides/inferencing/api.md");
      return {
        data: [...new Set(md.match(/aisingapore\/[A-Za-z0-9._-]+/g) ?? [])].map((id) => ({ id })),
      };
    },
  },
};

const NON_CHAT =
  /(^|[^a-z])(embed|embedding|rerank|guard|safety|reward|whisper|tts|transcri|moderation|ocr|parse|clip|retriever|bge|e5-|gliner|pii|starcoder|lyria)|ocr|[-_/]base$/i;

function listOf(payload: any): Raw[] | null {
  const list = Array.isArray(payload)
    ? payload
    : (payload?.data ?? payload?.models ?? payload?.result);
  return Array.isArray(list) ? list : null;
}
const idOf = (m: Raw) =>
  typeof m?.id === "string" ? m.id : typeof m?.name === "string" ? m.name : "";

export function isChat(m: Raw, spaces = false) {
  const id = idOf(m);
  if (
    !id ||
    id.length > 200 ||
    id.includes("..") ||
    !(spaces ? /^[\w.@-][\w.:/@ -]*$/ : /^[\w.@-][\w.:/@-]*$/).test(id)
  )
    return false;
  if (classifyModelId(id) || NON_CHAT.test(id)) return false;
  if (m.supports_chat === false) return false;
  for (const k of ["kind", "type", "modality"]) {
    const v = typeof m[k] === "string" ? m[k].toLowerCase() : "";
    if (v && !["text", "chat", "model", "llm", "language"].includes(v)) return false;
  }
  const out = m.output_modalities ?? m.architecture?.output_modalities;
  if (Array.isArray(out) && out.length && !out.includes("text")) return false;
  if (m.task?.name && m.task.name !== "Text Generation") return false;
  if (
    Array.isArray(m.supportedGenerationMethods) &&
    !m.supportedGenerationMethods.includes("generateContent")
  )
    return false;
  return true;
}

function contextOf(m: Raw) {
  const v =
    m.context_length ??
    m.context_window ??
    m.engine_context_window ??
    m.inputTokenLimit ??
    m.tokens ??
    m.limit?.context;
  return Number.isSafeInteger(v) && v > 0 ? (v as number) : undefined;
}
function toolsOf(m: Raw): boolean | undefined {
  if (
    m.supported_parameters?.includes?.("tools") ||
    m.capabilities?.tools === true ||
    m.capabilities?.function_calling === true ||
    (Array.isArray(m.capabilities) && m.capabilities.includes("tools")) ||
    [m.tool_call, m.tools, m.supports_tools, m.supports_tool_calling, m.tool_calls].includes(true) ||
    m.chat_capabilities?.tools === true
  )
    return true;
  if (m.capabilities?.tools === false || m.supports_tools === false) return false;
  return undefined;
}
const nameOf = (m: Raw) =>
  String(m.display_name ?? m.displayName ?? m.name ?? idOf(m))
    .replace(/^models\//, "")
    .replace(/\s*\((free)\)\s*$/i, "")
    .slice(0, 200);

/** Apply one provider's rule to its list. Pure, so it can be tested offline. */
export function applyRule(
  platform: string,
  payload: unknown,
  known: Set<string>,
  opts: {
    autoAllowed?: boolean;
    tools?: (id: string) => boolean | undefined;
    name?: (id: string) => string | undefined;
    // A keyless source can mark free models its own way.
    override?: Pick<Keyless, "free" | "mode">;
    via?: string;
  } = {},
): ProviderRow[] | null {
  const base = PROVIDER_RULES[platform];
  const rule: Rule | undefined = base && {
    ...base,
    ...(opts.override?.free ? { free: opts.override.free } : {}),
    ...(opts.override?.mode ? { mode: opts.override.mode } : {}),
  };
  const list = listOf(payload);
  if (!rule || !list || !list.some((m) => idOf(m))) return null;
  const rows = list
    .map((m) =>
      // Google's own list names models "models/<id>"; Cloudflare's uses "@cf/<id>".
      platform === "google" && typeof m.name === "string" && m.name.startsWith("models/")
        ? { ...m, id: m.name.replace(/^models\//, ""), name: m.displayName ?? m.name }
        : platform === "cloudflare" && typeof m.name === "string" && m.name.startsWith("@cf/")
          ? { ...m, id: m.name }
          : m,
    )
    // CLōD uses display names as model IDs.
    .filter((m) => isChat(m, platform === "clod"));
  const isFree = new Map<string, boolean | undefined>();
  if (rule.free && ["bazaarlink", "llmtr", "powertokens"].includes(platform))
    try {
      for (const d of parseModelCatalog(payload)) isFree.set(d.id, d.isFree);
    } catch {
      /* no price data */
    }
  let ceiling: number | undefined;
  if (rule.mode === "credits" && rule.price) {
    const prices = rows
      .filter((m) => known.has(idOf(m)))
      .map(rule.price)
      .filter(Number.isFinite);
    // The median catalog price, so one expensive catalog entry can't open the
    // door to every model. No catalog model to compare against means no ceiling.
    prices.sort((a, b) => a - b);
    ceiling = prices.length ? prices[Math.floor((prices.length - 1) / 2)] : undefined;
  }
  // Some lists stamp every model with today's date or a placeholder. Trust a
  // list's dates only when they vary and are not all from the last few days.
  const stamp = (m: Raw) => {
    const raw = m.created ?? m.added_at ?? m.createdAt ?? m.created_at;
    const n = typeof raw === "string" && !/^\d+$/.test(raw) ? Date.parse(raw) : Number(raw);
    if (!Number.isFinite(n) || n <= 0) return undefined;
    const ms = n < 1e12 ? n * 1000 : n;
    return ms > Date.UTC(2020, 0, 1) && ms < Date.now() + 86400000 ? ms : undefined;
  };
  const stamps = rows.map(stamp).filter((n): n is number => n !== undefined);
  const datesOk =
    stamps.length >= 3 &&
    new Set(stamps).size > stamps.length * 0.5 &&
    stamps.some((n) => Date.now() - n > 3 * 86400000);
  const out = new Map<string, ProviderRow>();
  for (const m of rows) {
    const id = idOf(m);
    let free: boolean;
    let auto = rule.mode === "auto" && opts.autoAllowed !== false;
    if (rule.mode === "credits") {
      const p = rule.price!(m);
      free = ceiling !== undefined && Number.isFinite(p) && p <= ceiling;
      auto = free && opts.autoAllowed !== false;
    } else free = !!rule.free?.(m, { ceiling, isFree });
    if (!free) continue;
    out.set(id, {
      platform,
      modelId: id,
      displayName:
        m.display_name || m.displayName || m.name
          ? nameOf(m)
          : (opts.name?.(id)?.slice(0, 200) ?? nameOf(m)),
      contextWindow: contextOf(m),
      // Unknown means no, so tool requests never land on a model that can't use tools.
      supportsTools: toolsOf(m) ?? opts.tools?.(id) ?? false,
      auto: rule.mode === "review" ? false : auto,
      listedAt: datesOk ? stamp(m) : undefined,
      releasedAt:
        typeof m.release_date === "string" && Number.isFinite(Date.parse(m.release_date))
          ? Date.parse(m.release_date)
          : undefined,
      via: opts.via,
    });
  }
  return [...out.values()];
}

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Relay";
async function readList(res: Response) {
  const body = await readCappedBody(res);
  if (!res.ok) throw Error(String(res.status));
  return JSON.parse(body);
}
async function publicList(url: string) {
  return readList(
    await fetch(url, {
      signal: AbortSignal.timeout(15000),
      redirect: "error",
      headers: { "User-Agent": UA, Accept: "application/json" },
    }),
  );
}

type KeyRow = {
  id: number;
  platform: string;
  encrypted_key: string;
  iv: string;
  auth_tag: string;
  proxy_encrypted?: string | null;
  proxy_iv?: string | null;
  proxy_auth_tag?: string | null;
};
function keysFor(platform: string) {
  const rows = getDb()
    .prepare(
      `SELECT id, platform, encrypted_key, iv, auth_tag, proxy_encrypted, proxy_iv, proxy_auth_tag
         FROM api_keys WHERE platform = ? AND enabled = 1 AND status != 'invalid'
        ORDER BY CASE status WHEN 'healthy' THEN 0 ELSE 1 END, id`,
    )
    .all(platform) as KeyRow[];
  return rows.map((row) => ({ row, secret: decrypt(row.encrypted_key, row.iv, row.auth_tag) }));
}

async function keyedList(platform: string, row: KeyRow, secret: string) {
  return withKeyProxy(decryptProxyUrl(row), async () => {
    const get = (url: string, headers: Record<string, string>) =>
      fetch(url, { signal: AbortSignal.timeout(15000), headers: { ...headers, Accept: "application/json" } }).then(readList);
    if (platform === "google")
      return get("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000", {
        "x-goog-api-key": secret,
      });
    if (platform === "cohere")
      return get("https://api.cohere.ai/v1/models?endpoint=chat&page_size=1000", {
        Authorization: `Bearer ${secret}`,
      });
    if (platform === "jamai") {
      // JamAI keys are stored as project_id:PAT.
      const m = secret.match(/^(proj_[^:]+):(.+)$/);
      if (!m) throw Error("JamAI key format");
      return get("https://api.jamaibase.com/api/v1/models", {
        Authorization: `Bearer ${m[2]}`,
        "X-PROJECT-ID": m[1],
      });
    }
    if (platform === "cloudflare") {
      const sep = secret.indexOf(":");
      if (sep < 1) throw Error("Cloudflare key format");
      const account = encodeURIComponent(secret.slice(0, sep));
      return get(
        `https://api.cloudflare.com/client/v4/accounts/${account}/ai/models/search?task=Text%20Generation&per_page=1000`,
        { Authorization: `Bearer ${secret.slice(sep + 1)}` },
      );
    }
    const provider = getProvider(platform as never);
    if (!(provider instanceof OpenAICompatProvider)) throw Error("No model list");
    return readList(await provider.fetchModelCatalog(secret));
  });
}

export type Coverage = {
  platform: string;
  how: "public" | "key" | "keyless" | "needs-key" | "catalog";
  via?: string;
  checkedAt?: number;
  ended?: boolean;
  // Proven-free models found in the list, added and routed automatically.
  free: number;
  // New models that need your review before Relay uses them.
  review: number;
  ok: boolean;
  why: string;
};

/** Check every chat provider that has a rule. `tools` fills tool support from models.dev. */
export async function checkProviders(
  catalog: Map<string, Set<string>>,
  tools: (platform: string, id: string) => boolean | undefined = () => undefined,
  name: (platform: string, id: string) => string | undefined = () => undefined,
  dev: unknown = null,
) {
  const rows: ProviderRow[] = [];
  const failed: string[] = [];
  const coverage: Coverage[] = [];
  await Promise.all(
    Object.entries(PROVIDER_RULES).map(async ([platform, rule]) => {
      const known = catalog.get(platform) ?? new Set<string>();
      const entry: Coverage = { platform, how: "catalog", free: 0, review: 0, ok: true, why: rule.why, ...(rule.ended ? { ended: true } : {}) };
      coverage.push(entry);
      if (rule.list === "none") return;
      try {
        let payload: unknown;
        let autoAllowed = true;
        let via = "Provider list";
        let override: Keyless | undefined;
        if (rule.list === "public") {
          entry.how = "public";
          if (platform === "ovh") {
            // A paid OVH key can be billed, so anonymous use is the only automatic case.
            const keys = keysFor("ovh");
            autoAllowed = keys.length > 0 && keys.every((k) => k.secret === NO_KEY_SENTINEL);
          }
          const url = rule.url ?? (getProvider(platform as never) as any)?.modelsUrl;
          if (!url) throw Error("No list");
          payload = await publicList(url);
        } else {
          const key = keysFor(platform).find((k) => k.secret && k.secret !== NO_KEY_SENTINEL);
          const keyed = key
            ? await keyedList(platform, key.row, key.secret).catch(() => undefined)
            : undefined;
          if (key && keyed !== undefined) {
            entry.how = "key";
            via = "Your key";
            payload = keyed;
          } else if (KEYLESS[platform]) {
            override = KEYLESS[platform];
            entry.how = "keyless";
            via = override.via;
            payload = await override.get(dev);
          } else {
            entry.how = "needs-key";
            return;
          }
        }
        entry.via = via;
        // Prices let Relay turn a free credit into tokens.
        try {
          savePrices(platform, listOf(payload));
        } catch {
          /* prices are optional */
        }
        const found = applyRule(platform, payload, known, {
          autoAllowed,
          tools: (id) => tools(platform, id),
          name: (id) => name(platform, id),
          override,
          via,
        });
        if (!found) throw Error("Invalid list");
        const fresh = found.filter((m) => m.auto || !known.has(m.modelId));
        entry.free = fresh.filter((m) => m.auto).length;
        entry.review = fresh.filter((m) => !m.auto && !known.has(m.modelId)).length;
        rows.push(...fresh);
        entry.checkedAt = Date.now();
      } catch {
        entry.ok = false;
        // A keyless source is a best-effort extra, so it never blocks the main list.
        if (entry.how !== "keyless") failed.push(platform);
      }
    }),
  );
  coverage.sort((a, b) => a.platform.localeCompare(b.platform));
  return { rows, failed, coverage };
}
