import { seed } from "./relay-seed.js";
import {
  selectIndex,
  indexScores,
  summarize,
  withDirect,
  type Snapshot,
} from "./relay-scores.js";
import { fetchDirect } from "./relay-direct.js";
import { benchmarkChecks } from "./relay-scores.js";
import { reviewedPairs } from "./relay-reviewed.js";
import { getDb, getSetting, setSetting } from "../db/index.js";
let current = seed;
let lookup = indexScores(seed);
let running: Promise<void> | undefined;
let stale = false;
// Benchmark lists that failed on the last check; retried hourly until they load.
let missing: string[] = [];
// Bump when matching changes: a saved snapshot keeps the old matches.
const cache = "relay_scores_v12";
export const selectedIndex = (read = getSetting) =>
  read("relay_intelligence_index") === "aa"
    ? ("aa" as const)
    : ("epoch" as const);
// Concrete releases that moving-name listings ("…-latest") currently serve,
// from the provider's own list (see relay-list.ts). Keyed "platform:id".
let aliasMap: Record<string, string> = {};
export function noteAliasTargets(entries: Record<string, string>) {
  Object.assign(aliasMap, entries);
}
const aliasTarget = (platform: string | undefined, model: string) =>
  platform ? aliasMap[platform + ":" + model.toLowerCase()] : undefined;
export const scoreFor = (
  model: string,
  index: "epoch" | "aa",
  platform?: string,
  name?: string,
) =>
  selectIndex(
    lookup(aliasTarget(platform, model) ?? model, platform, name),
    index,
    platform,
  );
export const benchmarks = () => ({ ...current, stale, missing });
// Benchmark entries no listing links to, although one has the same family name.
export const checkListings = (
  listings: { platform: string; modelId: string; displayName?: string }[],
) => benchmarkChecks(current, listings, lookup, reviewedPairs);
function apply(next: Snapshot) {
  current = next;
  lookup = indexScores(next);
}
export function refreshScores() {
  if (running) return running;
  running = (async () => {
    try {
      const saved = getSetting(cache);
      const legacy = !saved && getSetting("relay_scores_v5");
      if (legacy) {
        try {
          const { snapshot } = JSON.parse(legacy);
          if (snapshot?.date > current.date) {
            const bundled = new Map(seed.rows.map((r) => [r.id, r.coding]));
            apply({
              ...snapshot,
              rows: snapshot.rows.map((r: Snapshot["rows"][number]) => ({
                ...r,
                coding: bundled.get(r.id),
              })),
            });
          }
        } catch {
          /* retain bundled scores */
        }
      }
      if (saved) {
        const { updated, snapshot, failed = [] } = JSON.parse(saved);
        if (snapshot.date >= current.date) apply(snapshot);
        missing = failed;
        const ttl = failed.length ? 3600000 : 86400000;
        if (Date.now() - updated < ttl && snapshot.date >= current.date)
          return;
      }
      const all = ["Epoch", "Artificial Analysis", "Arena"];
      // Moving-name listings score through the concrete release they serve.
      try {
        Object.assign(
          aliasMap,
          JSON.parse(getSetting("relay_alias_targets_v1") ?? "{}"),
        );
      } catch {
        /* no saved alias targets yet */
      }
      // Models Relay lists without an intelligence score, to look up one by one.
      let wanted: string[] = [];
      try {
        wanted = (
          getDb()
            .prepare("SELECT platform, model_id, display_name FROM models WHERE enabled = 1")
            .all() as { platform: string; model_id: string; display_name: string }[]
        )
          .filter((m) => !selectIndex(lookup(aliasTarget(m.platform, m.model_id) ?? m.model_id, m.platform, m.display_name), "aa", m.platform)?.quality)
          .flatMap((m) => [
            m.model_id,
            aliasTarget(m.platform, m.model_id),
            m.display_name,
          ])
          .filter((v): v is string => !!v);
      } catch {
        /* no database yet */
      }
      const direct = fetchDirect(wanted).catch(() => Object.assign([], { failed: all }));
      const res = await fetch("https://api.llmbenchmark.ai/v1/export", {
        redirect: "error",
        signal: AbortSignal.timeout(60000),
      });
      if (!res.ok) throw Error();
      const dataset = ((await res.json()) as any).dataset;
      const got = await direct;
      const next = summarize(
        withDirect(dataset, got, new Date().toISOString().slice(0, 10)),
      );
      if (
        next.rows.filter((r) => r.epoch).length < 50 ||
        next.rows.filter((r) => r.quality).length < 30 ||
        next.rows.length < 100 ||
        next.rows.filter((r) => r.coding).length < 30 ||
        next.date < current.date ||
        !next.rows.some((r) => r.quality?.metric === "aa_intelligence_index") ||
        !next.rows.some((r) => r.speed)
      )
        throw Error();
      setSetting(
        cache,
        JSON.stringify({ snapshot: next, updated: Date.now(), failed: got.failed }),
      );
      apply(next);
      missing = got.failed;
      stale = false;
    } catch {
      stale = true;
    }
  })().finally(() => {
    running = undefined;
  });
  return running;
}
