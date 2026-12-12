import type { Model } from "./Relay";

export type ProviderTerms = {
  kind: "rate" | "tokens" | "credits" | "unknown" | "unlimited";
  headline: string;
  detail: string;
  note: string;
  source?: string;
  rpm?: number;
  daily?: number;
  monthlyCalls?: number;
  tokens?: number;
  high?: number;
};

const sources: Record<string, string> = {
  nvidia: "https://docs.api.nvidia.com/nim/docs/product",
  kilo: "https://kilo.ai/docs/gateway/usage-and-billing",
  openrouter: "https://openrouter.ai/collections/free-models/",
  ovh: "https://docs.ovhcloud.com/en/guides/public-cloud/ai-machine-learning/ai-endpoints-capabilities",
  google: "https://ai.google.dev/gemini-api/docs/rate-limits",
  mistral: "https://docs.mistral.ai/admin/billing-usage/usage-limits/",
  cloudflare: "https://developers.cloudflare.com/workers-ai/platform/pricing/",
  groq: "https://console.groq.com/docs/rate-limits",
};

const compact = (n: number) =>
  n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
const brief = (value: string, max = 42) =>
  value.length > max ? `${value.slice(0, max - 1).trimEnd()}…` : value;

function commonLimit(values: number[]) {
  const known = values.filter((n) => Number.isFinite(n) && n > 0);
  if (!known.length) return undefined;
  return Math.max(...known);
}

type Allowance = { tokens: number; high: number; daily: boolean };

export function tokenAllowance(label = ""): Allowance | undefined {
  const value = label
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/\([^)]*\)/g, " ");
  // Plain catalog magnitudes such as ~50-100M are monthly token estimates.
  // A currency, credit, request or neuron label is never treated as tokens.
  const magnitude = value.match(
    /^\s*~?([\d.]+)(?:\s*-\s*([\d.]+))?\s*([km])\s*$/,
  );
  const explicit = value.match(
    /(?:^|[ ·])~?([\d.]+)(?:\s*-\s*([\d.]+))?\s*([km]?)\s*(?:(?:shared|free|ellm|chat|input\/output)\s*){0,3}(?:tokens?|tok)\s*\/\s*(day|24h|month|mo)\b/,
  );
  const shorthand = value.match(
    /(?:^|[ ·])~?([\d.]+)(?:\s*-\s*([\d.]+))?\s*([km])\s*\/\s*(day|24h|month|mo)\b/,
  );
  const match = explicit ?? magnitude ?? shorthand;
  if (!match || /[$€£]|credits?|neurons?/.test(value)) return undefined;
  const unit = match[3] === "m" ? 1_000_000 : match[3] === "k" ? 1_000 : 1;
  const daily = /day|24h/.test(match[4] ?? "");
  const multiplier = daily ? 30 : 1;
  const low = Number(match[1]) * unit * multiplier;
  const high = Number(match[2] ?? match[1]) * unit * multiplier;
  if (!Number.isFinite(low) || !Number.isFinite(high) || low <= 0 || high < low)
    return undefined;
  return { tokens: low, high, daily };
}

function listedTokens(models: Model[]): Allowance | undefined {
  const offers = models
    .map((model) => tokenAllowance(model.monthlyTokenBudget))
    .filter((offer): offer is Allowance => !!offer)
    .sort((a, b) => b.tokens - a.tokens || b.high - a.high);
  return offers[0];
}

function listedCredits(models: Model[]) {
  const labels = models
    .map((model) => model.monthlyTokenBudget ?? "")
    .filter(
      (label) =>
        /\bcredits?\b/i.test(label) &&
        !/\b(?:no|not|without|0)\s+(?:(?:a|fixed|monthly|dollar|daily)\s+){0,4}credits?\b/i.test(
          label,
        ) &&
        !/[$€£]\s?\d[\d.,]*\s*(?:\/|per)\s*(?:token|1m|million)\b/i.test(label),
    );
  return labels.sort((a, b) => b.length - a.length)[0];
}

// Keep the period attached to its own amount. A model may list both
// request and token limits, or an account may share a monthly call cap.
function listedRate(models: Model[]) {
  const rpm = models.map((m) => m.rpmLimit ?? 0);
  const daily = models.map((m) => m.rpdLimit ?? 0);
  const monthly: number[] = [];
  const pattern =
    /(?:^|[\s·;,])([\d,]+(?:\.\d+)?)\s*([km]?)\s*(?:(?:api|shared|successful|free|free-model|managed)\s+){0,4}(?:(?:req|requests?|calls?)\s*\/\s*(minute|min|day|month|mo)|(rpm|rpd))\b/gi;
  for (const m of models) {
    const label = (m.monthlyTokenBudget ?? "").replace(/\([^)]*\)/g, "");
    for (const match of label.matchAll(pattern)) {
      const unit = match[2].toLowerCase();
      const count =
        Number(match[1].replace(/,/g, "")) *
        (unit === "k" ? 1000 : unit === "m" ? 1000000 : 1);
      const period = (match[3] ?? match[4]).toLowerCase();
      if (["minute", "min", "rpm"].includes(period)) rpm.push(count);
      else if (["day", "rpd"].includes(period)) daily.push(count);
      else monthly.push(count);
    }
  }
  return {
    rpm: commonLimit(rpm),
    daily: commonLimit(daily),
    monthly: commonLimit(monthly),
  };
}

const unknown = (source?: string): ProviderTerms => ({
  kind: "unknown",
  headline: "Allowance unconfirmed",
  detail: "Check your plan",
  note: "Relay could not confirm a fixed free allowance. Limits may vary by model, account and demand. Check the provider's current plan before relying on it.",
  ...(source ? { source } : {}),
});

/** Plain-English account limits, separated from model-specific benchmark data. */
export function terms(platform: string, models: Model[]): ProviderTerms {
  switch (platform) {
    case "kenari":
      return {
        kind: "rate",
        headline: "Shared free account",
        detail: "50 requests/day · 5 req/min",
        daily: 50,
        rpm: 5,
        note: "New accounts get 50 successful free requests a day, shared across free models. Individual models may set different limits.",
        source: "https://kenari.id/en/docs/free-models",
      };
    case "typhoon":
      return {
        kind: "rate",
        headline: "Typhoon 2.5 Instruct",
        detail: "200 requests/min · 5/second",
        rpm: 200,
        note: "These limits apply to typhoon-v2.5-30b-a3b-instruct. Other models have their own limits.",
        source: "https://docs.opentyphoon.ai/en/rate-limits/",
      };
    case "routeway":
      return {
        kind: "rate",
        headline: "Free experimental models",
        detail: "200 requests/day",
        daily: 200,
        note: "The free plan allows one request at a time. Free models use a shared low-priority queue.",
        source: "https://routeway.ai/",
      };
    case "freeinference":
      return {
        kind: "unknown",
        headline: "Variable daily allowance",
        detail: "Resets at midnight UTC",
        note: "FreeInference adjusts your quota based on usage and system load. Check your account for your current amount.",
        source: "https://doc.freeinference.org/integrations",
      };
    case "iteracompute":
      return {
        kind: "tokens",
        headline: "Shared monthly allowance",
        detail: "30M tokens/month",
        tokens: 30000000,
        high: 30000000,
        note: "The free Auto route shares 30 million tokens per month across keys. Queues and rate limits apply.",
        source: "https://platform.iteracompute.com/free/",
      };
    case "hfspaces":
      return {
        kind: "credits",
        headline: "ZeroGPU · free account",
        detail: "5 minutes of GPU time/day",
        note: "The daily allowance is shared across ZeroGPU Spaces. Larger tasks may use it faster. It resets 24 hours after first use.",
        source: "https://huggingface.co/docs/hub/spaces-zerogpu",
      };
    case "huggingface":
      return {
        kind: "credits",
        headline: "Paid credits required",
        detail: "No included monthly credits",
        note: "Hugging Face Inference Providers requires a credit purchase on a free account. ZeroGPU Spaces have a separate allowance.",
        source: "https://huggingface.co/docs/inference-providers/pricing",
      };
    case "cohere": {
      const { rpm } = listedRate(models);
      return {
        kind: "rate",
        headline: "Free trial key",
        monthlyCalls: 1000,
        detail: "1,000 calls/month shared",
        note: "The trial key shares 1,000 calls per month across endpoints. Per-minute limits depend on the model.",
        source: "https://docs.cohere.com/docs/rate-limits",
        ...(rpm ? { rpm } : {}),
      };
    }
    case "opencode":
      return {
        kind: "unknown",
        headline: "Free models need OpenCode",
        detail: "No free chat through Relay",
        note: "OpenCode Zen limits free models to its own client. Using a key in Relay can incur charges.",
        source:
          "https://github.com/tashfeenahmed/freellmapi/blob/main/docs/en/providers/01-supported-platforms.md",
      };
    case "cerebras":
      return {
        kind: "credits",
        headline: "One-time trial",
        detail: "$5 credit · expires after 30 days",
        note: "The trial ends when you use the credit or after 30 days. Continued use requires payment.",
        source: "https://inference-docs.cerebras.ai/support/rate-limits",
      };
    case "aihorde":
      return {
        kind: "unknown",
        headline: "Volunteer queue",
        detail: "Wait times vary with demand",
        note: "Requests are queued on volunteer computers. The catalog does not give a monthly token allowance.",
      };
    case "nvidia": {
      const hasCatalogRpm = models.some((model) => model.rpmLimit === 40);
      return {
        kind: "rate",
        headline: "Free, rate limited",
        detail: "No monthly token cap published",
        note: `Free for development and testing. NVIDIA can slow or pause requests as demand changes. ${hasCatalogRpm ? "Relay lists 40 requests per minute for some models as an estimate. " : ""}Actual limits vary by model.`,
        source: sources.nvidia,
      };
    }
    case "kilo":
      return {
        kind: "rate",
        headline: "Free, rate limited",
        detail: "200 requests/hour per IP",
        note: "The limit is shared across Kilo's free models from this internet address. It is a request limit, not a monthly token allowance.",
        source: sources.kilo,
      };
    case "openrouter": {
      const onlyFreeVariants =
        models.length > 0 &&
        models.every((model) => model.modelId.endsWith(":free"));
      if (!onlyFreeVariants) {
        return {
          kind: "rate",
          headline: "Free models have request limits",
          detail: "Limits vary by model",
          note: "OpenRouter's free variants are limited to 20 requests per minute and 50 per day. Other zero-price models may use different provider limits. Failed attempts can count toward the daily allowance.",
          source: sources.openrouter,
          rpm: 20,
          daily: 50,
        };
      }
      return {
        kind: "rate",
        headline: "Free, rate limited",
        detail: "50 requests/day · 20/min",
        note: "The daily limit is shared across free variants on your account. A $10 credit purchase raises the published daily limit to 1,000 requests. Other $0 models may have different limits.",
        source: sources.openrouter,
        rpm: 20,
        daily: 50,
      };
    }
    case "ovh":
      return {
        kind: "rate",
        headline: "Anonymous use is rate limited",
        detail: "2 requests/min per IP and model",
        note: "This is OVHcloud's anonymous limit. Authenticated projects have a different published request limit, and billing depends on the endpoint and account. Requests per minute are not a token allowance.",
        source: sources.ovh,
        rpm: 2,
      };
    case "cloudflare":
      return {
        kind: "credits",
        headline: "Daily compute allowance",
        detail: "10,000 neurons/day",
        note: "Workers AI's free plan includes 10,000 neurons per day, shared across models. Neurons measure computing use, not text tokens. Some models require a paid plan or prepaid credits.",
        source: sources.cloudflare,
      };
    case "google": {
      const { rpm, daily } = listedRate(models);
      return {
        kind: "rate",
        headline: "Free tier, model-specific limits",
        detail:
          rpm || daily
            ? brief(
                `Up to ${daily ? `${daily.toLocaleString()} requests/day` : `${rpm} requests/min`}`,
              )
            : "Check limits for each model",
        note: "Google AI Studio's free API quotas depend on the model and project. They are request and token rate limits, not one shared monthly token budget. Check the current quota in Google AI Studio.",
        source: sources.google,
        ...(rpm ? { rpm } : {}),
        ...(daily ? { daily } : {}),
      };
    }
    case "mistral": {
      const { rpm } = listedRate(models);
      return {
        kind: "unknown",
        headline: "API allowance varies",
        detail: rpm
          ? `Catalog estimate · ${rpm} requests/min`
          : "Check your account's Limits page",
        ...(rpm ? { rpm } : {}),
        note: "Mistral's API rate limits and included use depend on account tier and model. Its free consumer plan does not establish a blanket free API token allowance. The Mistral console shows your current API limits.",
        source: sources.mistral,
      };
    }
    case "groq": {
      const { rpm, daily } = listedRate(models);
      return {
        kind: "rate",
        headline: "Free tier, per-model limits",
        detail:
          rpm || daily
            ? brief(
                `Highest model limit: ${daily ? `${daily.toLocaleString()} requests/day` : `${rpm} requests/min`}`,
              )
            : "Check each model's limits",
        note: "Groq's free developer plan sets separate requests-per-minute, requests-per-day and token limits for each model. The highest model limit is not a shared account allowance. Check the Groq console for your exact limits.",
        source: sources.groq,
        ...(rpm ? { rpm } : {}),
        ...(daily ? { daily } : {}),
        ...(listedTokens(models)
          ? {
              tokens: listedTokens(models)!.tokens,
              high: listedTokens(models)!.high,
            }
          : {}),
      };
    }
  }

  const limits = listedRate(models);
  const credits = listedCredits(models);
  const allowance = listedTokens(models);
  const calls = limits.monthly;
  const rateLabels = models.some((model) =>
    /\brate.?limited\b|\bfair use\b|\bshared rate limits?\b/i.test(
      model.monthlyTokenBudget ?? "",
    ),
  );

  if (credits) {
    return {
      kind: "credits",
      headline: "Shared account credits",
      detail: brief(
        credits
          .replace(/\s+/g, " ")
          .trim()
          .split(/;|\.\s/)[0],
      ),
      note: credits + " Check the provider’s balance before use.",
      ...(limits.rpm ? { rpm: limits.rpm } : {}),
      ...(limits.daily ? { daily: limits.daily } : {}),
    };
  }
  if (calls) {
    return {
      kind: "rate",
      headline: "Monthly request allowance",
      monthlyCalls: calls,
      detail: `${compact(calls)} calls/month shared`,
      note: "This is a call count, not a token allowance. The listed allowance is shared. Check the provider dashboard for the current account total.",
      ...(limits.rpm ? { rpm: limits.rpm } : {}),
      ...(limits.daily ? { daily: limits.daily } : {}),
    };
  }
  if (allowance) {
    return {
      kind: "tokens",
      headline: allowance.daily
        ? "Daily token allowance"
        : "Listed token allowance",
      detail: brief(
        allowance.daily
          ? `≈${compact(allowance.tokens / 30)} tokens/day · ≈${compact(allowance.tokens)}/month`
          : `≈${compact(allowance.tokens)}${allowance.high === allowance.tokens ? "" : `–${compact(allowance.high)}`} tokens/month`,
      ),
      note: "This is the largest token figure in the model catalog, not necessarily the provider account's shared total. Treat it as an estimate and check the provider's plan and dashboard.",
      tokens: allowance.tokens,
      high: allowance.high,
      ...(limits.rpm ? { rpm: limits.rpm } : {}),
      ...(limits.daily ? { daily: limits.daily } : {}),
    };
  }
  if (limits.rpm || limits.daily || rateLabels) {
    const detail = limits.daily
      ? brief(
          `Up to ${limits.daily.toLocaleString()} requests/day${limits.rpm ? ` · ${limits.rpm} req/min` : ""}`,
        )
      : limits.rpm
        ? `Up to ${limits.rpm} ${limits.rpm === 1 ? "request" : "requests"}/min`
        : "Rate limited · exact cap not listed";
    return {
      kind: "rate",
      headline: "Request limits vary",
      detail,
      note: models.some((m) =>
        /successful (?:free )?requests/i.test(m.monthlyTokenBudget ?? ""),
      )
        ? "The listed daily limit counts successful requests. The provider may also limit how quickly you can send them."
        : "Request limits can vary by model, account and demand.",
      ...(limits.rpm ? { rpm: limits.rpm } : {}),
      ...(limits.daily ? { daily: limits.daily } : {}),
    };
  }
  const daily = models.find((m) =>
    /\bdaily\b.*\b(?:allowance|quota)\b/i.test(m.monthlyTokenBudget ?? ""),
  );
  if (daily)
    return {
      kind: "unknown",
      headline: "Daily limit",
      detail: "Amount unconfirmed",
      note:
        daily.monthlyTokenBudget +
        " · Check your account for the current amount.",
    };
  return unknown();
}

// A provider's most generous limit can belong to a different model.
export function modelTerms(m: Model): ProviderTerms {
  const rule = terms(m.platform, [m]);
  if (m.platform === "groq" && rule.daily)
    return {
      ...rule,
      headline: "Model request limit",
      detail:
        rule.daily.toLocaleString("en-US") +
        " requests/day" +
        (rule.rpm ? " · " + rule.rpm + "/min" : ""),
    };
  if (m.platform === "kenari" && !m.modelId.endsWith(":free"))
    return unknown(rule.source);
  if (m.platform === "openrouter" && !m.modelId.endsWith(":free"))
    return { ...rule, rpm: undefined, daily: undefined };
  if (m.platform === "typhoon" && m.modelId !== "typhoon-v2.5-30b-a3b-instruct")
    return unknown(rule.source);
  return rule;
}
export function hasAmount(rule: ProviderTerms) {
  return Boolean(
    rule.tokens ||
    rule.rpm ||
    rule.daily ||
    (rule.kind === "credits" && /[1-9]/.test(rule.detail)) ||
    (rule.kind === "rate" &&
      /[\d,]+ (?:requests|calls)\/(?:hour|month)/.test(rule.detail)),
  );
}
