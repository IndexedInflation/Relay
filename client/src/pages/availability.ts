import type { ApiKey } from "../../../shared/types";
import type { Model } from "./Relay";

export function atCap(k: ApiKey) {
  const u = k.monthlyUsage;
  const { monthlyRequestCap: requests = 0, monthlyTokenCap: tokens = 0 } = k;
  return (
    !!u &&
    ((requests > 0 && u.requests >= requests) ||
      (tokens > 0 && u.tokens >= tokens))
  );
}

export function accountIssue(keys: ApiKey[]) {
  const enabled = keys.filter((k) => k.enabled);
  if (!enabled.length) return keys.length ? "Paused" : "Not connected";
  const usable = enabled.filter(
    (k) => k.status === "healthy" || k.status === "unknown",
  );
  if (usable.some((k) => !atCap(k))) return "";
  if (enabled.some((k) => k.status === "rate_limited" && !atCap(k)))
    return "Temporarily limited";
  return usable.length ? "Monthly limit reached" : "Check key";
}

export function covers(k: ApiKey, m: Model) {
  if (!k.enabled || k.platform !== m.platform) return false;
  if (
    m.platform === "custom" &&
    m.endpointScope &&
    k.baseUrl?.trim().replace(/\/+$/, "") !== m.endpointScope
  )
    return false;
  return !k.modelScope?.length || k.modelScope.includes(m.modelId);
}

export function modelStatus(m: Model, keys: ApiKey[]) {
  const provider = keys.filter((k) => k.platform === m.platform);
  if (!provider.some((k) => k.enabled)) return accountIssue(provider);
  if (!m.enabled) return "Off";
  const matches = provider.filter((k) => covers(k, m));
  if (!matches.length) return "Outside key access";
  const issue = accountIssue(matches);
  if (issue) return issue;
  if (m.modelDbId && !m.keyCount) return "Check access";
  return matches.some(
    (k) =>
      !accountIssue([k]) &&
      !k.cooldowns?.some((c) => c.modelId === m.modelId && c.remainingMs > 0),
  )
    ? "Enabled"
    : "Temporarily limited";
}
