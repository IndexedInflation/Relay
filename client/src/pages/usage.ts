import type { Model } from "./Relay";
import { modelTerms, type ProviderTerms } from "./providerTerms";
import { allowancePoints } from "./signupOrder";

// A coding agent sends many requests per prompt: every file read and tool call
// is one, and each resends the conversation. These are planning estimates for
// one prompt, never account balances.
export const REQUESTS_PER_PROMPT = 15;
export const TOKENS_PER_PROMPT = 100_000;
// Minute and hour limits are counted over a working day, not 24 hours.
export const ACTIVE_HOURS = 8;

export type UsageLevel = "Plenty" | "Good" | "Some" | "Little" | "Unknown";
export type Usage = {
  level: UsageLevel;
  // Sort key: estimated coding prompts a day, or a stand-in when Relay only knows the plan type.
  rank: number;
  // The free limit in plain words, such as "250 requests a day".
  amount: string;
  // What that means for a coding agent, such as "About 16 coding prompts a day".
  prompts: string;
  perDay?: number;
  slow: boolean;
  // "model": the limit is listed for this model. "provider": it's the provider's plan, shared by its models.
  scope: "model" | "provider";
  terms: ProviderTerms;
};

const whole = (n: number) => Math.max(0, Math.floor(n)).toLocaleString("en-US");
const compact = (n: number) =>
  n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 1 });
const plural = (n: number, word: string) =>
  n.toLocaleString("en-US") + " " + word + (n === 1 ? "" : "s");

export function levelFromPrompts(perDay: number): UsageLevel {
  if (perDay >= 30) return "Plenty";
  if (perDay >= 10) return "Good";
  if (perDay >= 3) return "Some";
  return "Little";
}
const standIn: Record<UsageLevel, number> = { Plenty: 40, Good: 15, Some: 5, Little: 1, Unknown: -1 };

/** How much free use one model gets on its provider, in plain words. */
export function usageFor(m: Model): Usage {
  const terms = modelTerms(m);
  const hourly = Number(
    (terms.detail.match(/([\d,]+)\s*(?:requests?|calls?)\s*\/\s*hour/i)?.[1] ?? "").replace(/,/g, ""),
  );
  const limits = [
    terms.daily ? terms.daily / REQUESTS_PER_PROMPT : undefined,
    terms.tokens ? terms.tokens / 30 / TOKENS_PER_PROMPT : undefined,
    terms.monthlyCalls ? terms.monthlyCalls / 30 / REQUESTS_PER_PROMPT : undefined,
    terms.rpm ? (terms.rpm * 60 * ACTIVE_HOURS) / REQUESTS_PER_PROMPT : undefined,
    hourly ? (hourly * ACTIVE_HOURS) / REQUESTS_PER_PROMPT : undefined,
  ].filter((n): n is number => n !== undefined && Number.isFinite(n) && n > 0);
  // The tightest limit decides how far you get.
  const perDay = limits.length ? Math.min(...limits) : undefined;
  const slow = !!terms.rpm && terms.rpm <= 2;
  const parts: string[] = [];
  if (terms.daily) parts.push(plural(terms.daily, "request") + " a day");
  if (terms.tokens) parts.push(compact(terms.tokens) + " tokens a month");
  if (terms.monthlyCalls) parts.push(plural(terms.monthlyCalls, "request") + " a month");
  if (hourly && !parts.length) parts.push(plural(hourly, "request") + " an hour");
  if (terms.rpm && (!parts.length || slow)) parts.push(plural(terms.rpm, "request") + " a minute");
  // Without a number, show what the provider or catalog says, in its own words.
  const label = (m.monthlyTokenBudget ?? "")
    .replace(/^\s*free\s*·\s*/i, "")
    .replace(/\s+/g, " ")
    .trim();
  const said = label ? label[0].toUpperCase() + label.slice(1) : "";
  const amount = parts.length
    ? parts.join(" · ")
    : terms.kind === "credits"
      ? said || "Shared free credits"
      : terms.kind === "unlimited"
        ? "No published cap"
        : terms.kind === "rate" && terms.detail && !/not listed/i.test(terms.detail)
          ? terms.detail
          : said || "Not published";
  let level: UsageLevel;
  let prompts: string;
  if (perDay !== undefined) {
    level = levelFromPrompts(perDay);
    // One request a minute still adds up, but each prompt takes a long time.
    if (slow && (level === "Plenty" || level === "Good")) level = "Some";
    prompts =
      perDay < 1
        ? "Less than 1 coding prompt a day"
        : perDay < 2
          ? "About 1 coding prompt a day"
          : perDay > 100
            ? "More than 100 coding prompts a day"
            : "About " + whole(perDay) + " coding prompts a day";
    if (slow) prompts += " · slow";
  } else {
    const points = allowancePoints(terms, m.platform);
    level =
      terms.kind === "credits"
        ? "Some"
        : points >= 22
          ? "Good"
          : points > 0
            ? "Some"
            : "Unknown";
    prompts =
      terms.kind === "credits"
        ? "Depends on how much each request costs"
        : points > 0
          ? "Rate limited, no fixed daily amount"
          : said
            ? "No daily number published"
            : "Free amount not published";
  }
  const scope: Usage["scope"] =
    m.rpmLimit || m.rpdLimit || m.tpdLimit || (m.monthlyTokenBudget ?? "").trim()
      ? "model"
      : "provider";
  return {
    scope,
    level,
    // A slow limit ranks with "Some", whatever it adds up to.
    rank: perDay === undefined ? standIn[level] : slow ? Math.min(perDay, 9.9) : perDay,
    amount,
    prompts,
    perDay,
    slow,
    terms,
  };
}

/** Intelligence and free usage together, 0–100. Missing either half counts as zero. */
export function valueScore(m: Model) {
  const q = m.measured?.quality?.percentile ?? 0;
  const r = usageFor(m).rank;
  // 30 or more coding prompts a day counts as full marks for usage.
  const u = r <= 0 ? 0 : Math.min(100, (Math.log10(1 + r) / Math.log10(31)) * 100);
  return q * 0.6 + u * 0.4;
}
