// What Relay's direct checks found, and when. Kept in settings so it survives
// restarts without a schema change. Capped so it stays small.
import { getSetting, setSetting } from "../db/index.js";

export type ModelMeta = {
  // When Relay first saw the model on this provider.
  firstSeen: number;
  // The most recent check that still listed it.
  lastSeen: number;
  // When the provider says it listed the model, if its list dates are reliable.
  listedAt?: number;
  // When the model itself was released, from models.dev.
  releasedAt?: number;
  via?: string;
  // Present before history was recorded, so firstSeen is only the day.
  backfilled?: boolean;
};
export type Run = {
  at: number;
  ms: number;
  checked: number;
  ok: number;
  failed: string[];
  added: string[];
  paused: string[];
  resumed: string[];
  review: string[];
  first?: boolean;
};

const META = "relay_model_meta_v1";
const RUNS = "relay_runs_v1";
const MAX_RUNS = 200;
const MAX_KEYS = 600;

export const modelKey = (platform: string, modelId: string) => platform + "\u0000" + modelId;
export const splitKey = (key: string) => {
  const i = key.indexOf("\u0000");
  return { platform: key.slice(0, i), modelId: key.slice(i + 1) };
};

function read<T>(name: string, fallback: T): T {
  try {
    return (JSON.parse(getSetting(name) ?? "null") as T) ?? fallback;
  } catch {
    return fallback;
  }
}
export const readMeta = () => read<Record<string, ModelMeta>>(META, {});
export const readRuns = () => read<Run[]>(RUNS, []);

type Seen = {
  platform: string;
  modelId: string;
  listedAt?: number;
  releasedAt?: number;
  via?: string;
};

/** Record one check. `existing` are models Relay had already added before history began. */
export function recordRun(input: {
  at: number;
  ms: number;
  checked: number;
  ok: number;
  failed: string[];
  seen: Seen[];
  added: string[];
  paused: string[];
  resumed: string[];
  existing: string[];
}) {
  const meta = readMeta();
  const fresh = Object.keys(meta).length === 0;
  const review: string[] = [];
  for (const key of input.existing)
    if (!meta[key]) meta[key] = { firstSeen: input.at, lastSeen: input.at, backfilled: true };
  for (const m of input.seen) {
    const key = modelKey(m.platform, m.modelId);
    const old = meta[key];
    if (!old && !input.added.includes(key)) review.push(key);
    meta[key] = {
      ...old,
      firstSeen: old?.firstSeen ?? input.at,
      lastSeen: input.at,
      ...(m.listedAt ? { listedAt: m.listedAt } : {}),
      ...(m.releasedAt ? { releasedAt: m.releasedAt } : {}),
      ...(m.via ? { via: m.via } : {}),
      ...(fresh && !old ? { backfilled: true } : {}),
    };
  }
  setSetting(META, JSON.stringify(meta));
  const run: Run = {
    at: input.at,
    ms: input.ms,
    checked: input.checked,
    ok: input.ok,
    failed: input.failed,
    // The first recorded check lists what Relay had already added, so the history starts complete.
    added: (fresh ? [...new Set([...input.existing, ...input.added])] : input.added).slice(0, MAX_KEYS),
    paused: input.paused.slice(0, MAX_KEYS),
    resumed: input.resumed.slice(0, MAX_KEYS),
    review: (fresh ? [] : review).slice(0, MAX_KEYS),
    ...(fresh ? { first: true } : {}),
  };
  setSetting(RUNS, JSON.stringify([run, ...readRuns()].slice(0, MAX_RUNS)));
  return run;
}
