import { covers, modelStatus } from "./availability";
import type { Model } from "./Relay";
import type { ApiKey } from "../../../shared/types";
import { metrics } from "./allowance";
import { terms } from "./providerTerms";
export type Group = {
  accounts: ApiKey[];
  label: string;
  id: string;
  list: Model[];
};
export type Usage = { modelDbId: number; used: number; enabled: boolean };
export type Pool = Group & {
  active: Model[];
  available: number;
  used: number;
  remaining: number;
  stats: ReturnType<typeof metrics>;
  terms: ReturnType<typeof terms>;
  localCaps: ReturnType<typeof localCaps>;
};

export function buildPool(group: Group, usageById: Map<number, Usage>): Pool {
  const active = group.list.filter(
    (m) =>
      m.modelDbId &&
      m.enabled &&
      usageById.get(m.modelDbId)?.enabled &&
      group.accounts.some((k) => covers(k, m)),
  );
  const available = active.filter(
    (m) => modelStatus(m, group.accounts) === "Enabled",
  ).length;
  // The key ledger spans profiles. A chain can omit models used earlier this month.
  const enabled = group.accounts.filter((key) => key.enabled);
  const used =
    enabled.length && enabled.every((key) => key.monthlyUsage)
      ? enabled.reduce((sum, key) => sum + key.monthlyUsage!.tokens, 0)
      : group.list.reduce(
          (sum, model) =>
            sum +
            (model.modelDbId ? (usageById.get(model.modelDbId)?.used ?? 0) : 0),
          0,
        );
  const stats = metrics(active);
  const providerTerms = terms(group.id, active.length ? active : group.list);
  // User-set ceilings can restrict routing but never create a free allowance.
  stats.low = stats.Budget = providerTerms.tokens ?? 0;
  stats.high = providerTerms.high ?? stats.low;
  stats["Requests/day"] = providerTerms.daily ?? 0;
  return {
    ...group,
    active,
    available,
    used,
    remaining: Math.max(0, stats.low - used),
    stats,
    terms: providerTerms,
    localCaps: localCaps(enabled),
  };
}

function localCaps(keys: ApiKey[]) {
  return keys.flatMap((key, index) => {
    const tokens = key.monthlyTokenCap ?? 0;
    const requests = key.monthlyRequestCap ?? 0;
    if (!tokens && !requests) return [];
    const remaining = (cap: number, used?: number) =>
      used == null ? undefined : Math.max(0, cap - used);
    return [
      {
        label: key.label || "Key " + (index + 1),
        tokens,
        requests,
        tokensLeft: remaining(tokens, key.monthlyUsage?.tokens),
        requestsLeft: remaining(requests, key.monthlyUsage?.requests),
      },
    ];
  });
}
export function summarizePools(pools: Pool[]) {
  const known = pools.filter((p) => p.stats.low > 0);
  const sum = (items: Pool[], value: (pool: Pool) => number) =>
    items.reduce((a, p) => a + value(p), 0);
  return {
    known,
    minEstimate: sum(known, (p) => p.stats.low),
    maxEstimate: sum(known, (p) => p.stats.high),
    remaining: sum(known, (p) => p.remaining),
    budgetedUsage: sum(known, (p) => p.used),
    totalUsed: sum(pools, (p) => p.used),
  };
}
