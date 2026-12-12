import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock,
  KeyRound,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "@/lib/toast";
import { Mark, name, providers, useData, type Model, type Provider } from "./Relay";
import type { Measured } from "./Compare";
import { UsageCell } from "./UsageCell";
import { usageFor, valueScore } from "./usage";
import "./relay.css";
import "./updates.css";

type Found = {
  key: string;
  modelDbId: number | null;
  platform: string;
  modelId: string;
  displayName: string;
  status: "active" | "paused" | "off" | "review";
  supportsTools: boolean;
  supportsVision: boolean;
  contextWindow: number | null;
  rpmLimit: number | null;
  rpdLimit: number | null;
  tpmLimit: number | null;
  tpdLimit: number | null;
  monthlyTokenBudget: string;
  limitSource: string | null;
  measured?: Measured;
  firstSeen: number | null;
  backfilled: boolean;
  listedAt: number | null;
  releasedAt: number | null;
  via: string | null;
};
type Ref = { platform: string; modelId: string };
type Run = {
  at: number;
  ms: number;
  checked: number;
  ok: number;
  failed: string[];
  added: Ref[];
  paused: Ref[];
  resumed: Ref[];
  review: Ref[];
  first?: boolean;
};
type Coverage = {
  platform: string;
  how: "public" | "key" | "keyless" | "needs-key" | "catalog";
  via?: string;
  checkedAt?: number;
  free: number;
  review: number;
  ok: boolean;
  why: string;
  ended?: boolean;
};
type Tokens = {
  listed: number;
  catalog: number;
  realistic: number;
  endedListed: number;
  target: number;
  providers: { platform: string; rows: number; listed: number; max: number; relay: number; ended: boolean }[];
};
type Estimates = {
  published: number;
  calculated: number;
  estimatedLow: number;
  estimatedHigh: number;
  measured: { tokens: number; samples: number } | null;
  estimatedMeasured: number | null;
  endedListed: number;
  realisticLow: number;
  realisticHigh: number;
  verifiedOnce: number;
  counts: { published: number; calculated: number; estimated: number; none: number; ended: number };
  assumptions: { tokensPerRequest: { low: number; high: number }; inputShare: number };
  providers: { platform: string; published: number; calculated: number; low: number; high: number; models: number; none: number; basis: string[] }[];
};
type Data = {
  tokens?: Tokens;
  estimates?: Estimates;
  schedule: {
    lastRun: number | null;
    nextRun: number | null;
    everyMs: number;
    retryMs: number;
    catalog: {
      lastSyncMs: number | null;
      version: string | null;
      tier: string | null;
      failed: boolean;
      everyMs: number;
    };
  };
  runs: Run[];
  coverage: Coverage[];
  models: Found[];
  benchmarks?: {
    date: string;
    stale: boolean;
    missing: string[];
    checks: {
      name: string;
      scores: { aa?: number; epoch?: number; coding?: number };
      listings: { platform: string; modelId: string; displayName?: string }[];
    }[];
  };
};

// Benchmark entries that look like a listed model but did not link to it.
function BenchmarkChecks({ b }: { b: NonNullable<Data["benchmarks"]> }) {
  if (!b.missing.length && !b.checks.length) return null;
  const score = (s: { aa?: number; epoch?: number; coding?: number }) =>
    [
      s.aa !== undefined && "AA " + Number(s.aa.toFixed(1)),
      s.epoch !== undefined && "Epoch " + Number(s.epoch.toFixed(1)),
      s.coding !== undefined && "Arena Coding " + Math.round(s.coding),
    ]
      .filter(Boolean)
      .join(" · ");
  return (
    <section className="up-bench" aria-label="Benchmark checks">
      {b.missing.length > 0 && (
        <p>
          Couldn’t load {b.missing.join(", ")} on the last check. Relay is using its last results and tries again
          within the hour.
        </p>
      )}
      {b.checks.length > 0 && (
        <>
          <p>
            <b>{b.checks.length} benchmark {b.checks.length === 1 ? "result names" : "results name"} a listed model</b>{" "}
            but didn’t link to it. They may be a different release, or a naming gap Relay should learn.
          </p>
          <ul>
            {b.checks.slice(0, 20).map((c) => (
              <li key={c.name}>
                <b>{c.name}</b> <small>{score(c.scores)}</small>
                <span>
                  {[...new Set(c.listings.map((l) => l.displayName || l.modelId))].slice(0, 4).join(", ")}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

const DAY = 86400000;
const billions = (n: number) =>
  n >= 1e9 ? (n / 1e9).toFixed(1) + "B" : n >= 1e6 ? Math.round(n / 1e6) + "M" : n > 0 ? Math.round(n / 1e3) + "K" : "0";
const provider = (platform: string): Provider =>
  providers.find((p) => p.value === platform) ?? {
    value: platform,
    label: platform === "aclide" ? "ACLIDE" : platform[0].toUpperCase() + platform.slice(1),
    url: "",
  };
const pname = (platform: string) => name(provider(platform));
const time = (ms: number) =>
  new Date(ms).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const date = (ms: number) =>
  new Date(ms).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    ...(new Date(ms).getFullYear() !== new Date().getFullYear() ? { year: "numeric" } : {}),
  });
const when = (ms: number) =>
  new Date(ms).toDateString() === new Date().toDateString()
    ? "Today, " + time(ms)
    : new Date(ms + DAY).toDateString() === new Date().toDateString()
      ? "Yesterday, " + time(ms)
      : date(ms) + ", " + time(ms);
function ago(ms: number) {
  const d = Date.now() - ms;
  if (d < 0) {
    const m = Math.round(-d / 60000);
    return m < 1 ? "any moment" : m < 60 ? "in " + m + " min" : "in " + Math.round(m / 60) + " h";
  }
  if (d < 60000) return "just now";
  if (d < 3600000) return Math.round(d / 60000) + " min ago";
  if (d < DAY) return Math.round(d / 3600000) + " h ago";
  const days = Math.round(d / DAY);
  return days < 60 ? days + (days === 1 ? " day ago" : " days ago") : Math.round(days / 30) + " months ago";
}
const asModel = (f: Found): Model => ({
  ...f,
  modelDbId: f.modelDbId ?? undefined,
  enabled: f.status === "active",
  contextWindow: f.contextWindow ?? undefined,
  rpmLimit: f.rpmLimit ?? undefined,
  rpdLimit: f.rpdLimit ?? undefined,
  tpdLimit: f.tpdLimit ?? undefined,
});
const statusLabel: Record<Found["status"], string> = {
  active: "In use",
  paused: "Paused",
  off: "Turned off",
  review: "Needs review",
};
const howLabel: Record<Coverage["how"], string> = {
  public: "Public list",
  key: "Your key",
  keyless: "Without a key",
  "needs-key": "Needs a key",
  catalog: "Main catalog only",
};

type SortKey = "value" | "smart" | "usage" | "relay" | "released" | "name";
const sortLabels: Record<SortKey, string> = {
  value: "Smart + usage",
  smart: "Smartest",
  usage: "Most free usage",
  relay: "Newest in Relay",
  released: "Newest model release",
  name: "Provider A–Z",
};

function Quality({ m }: { m: Found }) {
  const q = m.measured?.quality;
  if (!q) return <span className="up-none">No score yet</span>;
  const label =
    q.metric === "aa_intelligence_index" ? "AA" : q.metric === "epoch_eci" ? "Epoch" : "Arena";
  return (
    <div className="up-quality" title={"Top " + Math.max(1, 100 - q.percentile) + "% on this test"}>
      <b>
        {Number(q.value.toFixed(q.metric === "epoch_eci" ? 1 : 0)).toLocaleString()}
        <small>{label}</small>
      </b>
      <span className="up-meter" aria-hidden>
        <i style={{ width: q.percentile + "%" }} />
      </span>
      <small>Top {Math.max(1, 100 - q.percentile)}%</small>
    </div>
  );
}

function DateCell({
  ms,
  empty,
  note,
  label,
}: {
  ms: number | null;
  empty: string;
  note?: string;
  label: string;
}) {
  if (!ms)
    return (
      <div className="up-date">
        <small className="up-mlabel">{label}</small>
        <span className="up-none" title={empty}>Unknown</span>
      </div>
    );
  return (
    <div className="up-date">
      <small className="up-mlabel">{label}</small>
      <b>{date(ms)}</b>
      <small>{note ?? ago(ms)}</small>
    </div>
  );
}

function TokenPanel({ e, target }: { e: Estimates; target: number }) {
  const sure = e.published + e.calculated;
  const low = sure + e.estimatedLow;
  const high = sure + e.estimatedHigh;
  const scale = Math.max(high, target) || 1;
  const pct = (n: number) => (n / scale) * 100 + "%";
  const [open, setOpen] = useState(false);
  return (
    <section className="up-tokens" aria-label="Free tokens a month">
      <div className="up-tok-head">
        <div>
          <span>Verified free tokens a month, every model counted</span>
          <b>{billions(sure)}</b>
          <small>
            Only published or calculated figures. No assumptions. Models with only a request limit add{" "}
            {e.estimatedMeasured != null
              ? billions(e.estimatedMeasured) + " more at your own typical request size (" +
                e.measured!.tokens.toLocaleString() + " tokens, from your last " + e.measured!.samples + " requests)."
              : billions(low) + " – " + billions(high) + " more, depending on request size (2,000–6,667 tokens)."}
          </small>
        </div>
        {e.estimatedMeasured != null && (
          <div>
            <span>Estimated free tokens a month</span>
            <b>{billions(sure + e.estimatedMeasured)}</b>
            <small>
              Verified figures plus request limits × your own typical request ({e.measured!.tokens.toLocaleString()} tokens)
            </small>
          </div>
        )}
        <div className="up-tok-real">
          <span>Each provider counted once</span>
          <b>{billions(e.verifiedOnce)}</b>
          <small>Verified figures only. Closer to what one person can use.</small>
        </div>
      </div>
      <div className="up-tok-bar" role="img" aria-label="How the total is made up">
        <i className="pub" style={{ width: pct(e.published) }} />
        <i className="calc" style={{ width: pct(e.calculated) }} />
        <i className="est" style={{ width: pct(e.estimatedLow) }} />
        <i className="range" style={{ width: pct(e.estimatedHigh - e.estimatedLow) }} />
        <em style={{ left: pct(target) }} title="FreeLLMAPI's headline">
          <span>FreeLLMAPI says {billions(target)}</span>
        </em>
      </div>
      <ul className="up-tok-legend">
        <li>
          <i className="pub" /> <b>Published</b> {billions(e.published)} · {e.counts.published} models · a token
          figure from the provider or FreeLLMAPI’s list
        </li>
        <li>
          <i className="calc" /> <b>Calculated</b> {billions(e.calculated)} · {e.counts.calculated} models · free
          credit ÷ the model’s published price
        </li>
        <li>
          <i className="est" /> <b>Estimated</b> {billions(e.estimatedLow)} – {billions(e.estimatedHigh)} ·{" "}
          {e.counts.estimated} models · published daily or monthly request limit ×{" "}
          {e.assumptions.tokensPerRequest.low.toLocaleString()}–{e.assumptions.tokensPerRequest.high.toLocaleString()}{" "}
          tokens a request
        </li>
        <li>
          <i className="none" /> <b>No figure</b> {e.counts.none} models · only a speed limit, or nothing published
        </li>
        {e.counts.ended > 0 && (
          <li>
            <i className="none" /> <b>Not counted</b> {billions(e.endedListed)} listed by providers whose free tier
            ended, such as Mistral
          </li>
        )}
      </ul>
      <p className="up-tok-note">
        FreeLLMAPI’s {billions(target)} also mixes in its own estimates and isn’t broken down publicly, so the two
        aren’t a like-for-like race. Speed limits (per minute or hour) aren’t allowances, so they add nothing here.
      </p>
      <button className="r-link" onClick={() => setOpen(!open)}>
        {open ? "Hide" : "See"} the breakdown by provider
      </button>
      {open && (
        <div className="up-tok-table" role="table">
          <div className="up-tok-row up-label" role="row">
            <span>Provider</span>
            <span>Published</span>
            <span>Calculated</span>
            <span>Estimated</span>
            <span>How</span>
          </div>
          {e.providers.map((p) => (
            <div className="up-tok-row" role="row" key={p.platform}>
              <b>{pname(p.platform)}</b>
              <span>{p.published ? billions(p.published) : "—"}</span>
              <span>{p.calculated ? billions(p.calculated) : "—"}</span>
              <span>{p.high ? billions(p.low) + " – " + billions(p.high) : "—"}</span>
              <small>
                {p.basis.join(" · ") || (p.published ? "Published figure" : "No figure")}
                {p.none ? " · " + p.none + " of " + p.models + " models without a figure" : ""}
              </small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default function Updates() {
  const navigate = useNavigate();
  const client = useQueryClient();
  const q = useData<Data>("models/relay/updates", 60000);
  const [tab, setTab] = useState<"models" | "history" | "providers">("models");
  const [search, setSearch] = useState("");
  const [platform, setPlatform] = useState("");
  const [status, setStatus] = useState<"active" | "review" | "paused" | "all">("active");
  const [tools, setTools] = useState(false);
  const [sort, setSort] = useState<SortKey>("value");
  const [limit, setLimit] = useState(40);
  const [quiet, setQuiet] = useState(false);
  const [busy, setBusy] = useState(false);
  const data = q.data;
  const models = useMemo(() => data?.models ?? [], [data]);
  const names = useMemo(() => new Map(models.map((m) => [m.platform + "\u0000" + m.modelId, m.displayName])), [models]);
  const counts = {
    active: models.filter((m) => m.status === "active").length,
    review: models.filter((m) => m.status === "review").length,
    paused: models.filter((m) => m.status === "paused").length,
    week: models.filter((m) => m.status !== "review" && m.firstSeen && Date.now() - m.firstSeen < 7 * DAY).length,
  };
  const coverage = data?.coverage ?? [];
  const direct = coverage.filter((c) => ["public", "key", "keyless"].includes(c.how)).length;
  const keyless = coverage.filter((c) => c.how === "public" || c.how === "keyless").length;

  const list = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const rows = models.filter(
      (m) =>
        (status === "all" ? true : status === "active" ? m.status === "active" || m.status === "off" : m.status === status) &&
        (!platform || m.platform === platform) &&
        (!tools || m.supportsTools) &&
        (!needle ||
          (m.displayName + " " + m.modelId + " " + pname(m.platform)).toLowerCase().includes(needle)),
    );
    const n = (v: number | null | undefined) => v ?? -Infinity;
    const key: Record<SortKey, (m: Found) => number> = {
      value: (m) => valueScore(asModel(m)),
      smart: (m) => m.measured?.quality?.percentile ?? -1,
      usage: (m) => usageFor(asModel(m)).rank,
      relay: (m) => n(m.firstSeen),
      released: (m) => n(m.releasedAt),
      name: () => 0,
    };
    return rows
      .map((m) => ({ m, k: key[sort](m) }))
      .sort(
        (a, b) =>
          (sort === "name"
            ? pname(a.m.platform).localeCompare(pname(b.m.platform))
            : b.k - a.k) ||
          (b.m.measured?.quality?.percentile ?? -1) - (a.m.measured?.quality?.percentile ?? -1) ||
          a.m.displayName.localeCompare(b.m.displayName),
      )
      .map((r) => r.m);
  }, [models, search, platform, status, tools, sort]);

  const choices = [...new Set(models.map((m) => m.platform))].sort((a, b) =>
    pname(a).localeCompare(pname(b)),
  );

  async function checkNow() {
    if (busy) return;
    setBusy(true);
    try {
      const r = await apiFetch<{ ok: boolean; live: { failed: string[]; added: number; paused: number } }>(
        "/api/models/relay/refresh",
        { method: "POST" },
      );
      await client.invalidateQueries();
      const { added, paused, failed } = r.live;
      toast.success(
        failed.length
          ? "Checked. Some lists didn’t respond: " + failed.map(pname).join(", ")
          : added || paused
            ? "Checked · " + added + " added · " + paused + " paused"
            : "Checked every provider · nothing new",
      );
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Couldn’t check now");
    } finally {
      setBusy(false);
    }
  }

  const runs = (data?.runs ?? []).filter(
    (r) => quiet || r.first || r.added.length || r.paused.length || r.resumed.length || r.review.length || r.failed.length,
  );
  const s = data?.schedule;
  // Sources failing in the latest check, and since when they've failed in a row.
  const broken = (data?.runs[0]?.failed ?? []).map((p) => {
    let since = data!.runs[0].at;
    let count = 0;
    for (const r of data!.runs) {
      if (!r.failed.includes(p)) break;
      since = r.at;
      count++;
    }
    return { p, since, count };
  });

  return (
    <div className="relay updates">
      <header className="up-head">
        <div>
          <h1>Model updates</h1>
          <p>
            Every hour, Relay asks each provider for its new free models, so you
            don’t wait 30 days for FreeLLMAPI’s free list.
          </p>
        </div>
        <button className="r-btn primary" onClick={checkNow} disabled={busy}>
          <RefreshCw className={busy ? "spin" : ""} />
          {busy ? "Checking…" : "Check now"}
        </button>
      </header>

      {q.isError ? (
        <button className="r-link" onClick={() => client.invalidateQueries()}>
          Couldn’t load updates. Retry
        </button>
      ) : !data ? (
        <p>Loading updates…</p>
      ) : (
        <>
          {broken.length > 0 && (
            <div className={"up-alert" + (broken.some((b) => b.count >= 3) ? " bad" : "")} role="status">
              <CircleAlert />
              <div>
                <b>
                  {broken.length === 1 ? "1 source" : broken.length + " sources"} couldn’t be
                  checked:{" "}
                  {broken.map((b) => (b.p === "models.dev" ? "models.dev" : pname(b.p))).join(", ")}
                </b>
                <small>
                  Relay kept every model it already had and tries again in 15 minutes.
                  {broken.some((b) => b.count >= 3)
                    ? " Failing for several checks in a row: " +
                      broken
                        .filter((b) => b.count >= 3)
                        .map((b) => (b.p === "models.dev" ? "models.dev" : pname(b.p)) + " since " + when(b.since))
                        .join(", ") +
                      ". The provider probably changed its list or website, so Relay’s reader for it needs updating."
                    : " A one-off failure usually fixes itself."}
                </small>
              </div>
            </div>
          )}
          <section className="up-status" aria-label="Schedule">
            <div className="up-card on">
              <span className="up-icon"><CheckCircle2 /></span>
              <div>
                <b>Automatic checks are on</b>
                <small>
                  {s?.lastRun ? "Last check " + time(s.lastRun) + " · " + ago(s.lastRun) : "First check starting"}
                </small>
                <small>
                  {s?.nextRun
                    ? "Next about " + time(Math.max(s.nextRun, Date.now())) + " · every hour while Relay is open"
                    : "Every hour while Relay is open"}
                </small>
              </div>
            </div>
            <div className={"up-card" + (s?.catalog.failed ? " warn" : "")}>
              <span className="up-icon"><ShieldCheck /></span>
              <div>
                <b>FreeLLMAPI backup</b>
                <small>
                  {s?.catalog.lastSyncMs
                    ? "Synced " + when(s.catalog.lastSyncMs) + " · every 12 hours"
                    : "Syncs every 12 hours"}
                </small>
                <small>
                  {s?.catalog.tier === "live" ? "Live list" : "Free list, up to 30 days behind"}
                  {s?.catalog.failed ? " · last sync failed" : ""}
                </small>
              </div>
            </div>
            <button className="up-card link" onClick={() => setTab("providers")}>
              <span className="up-icon"><KeyRound /></span>
              <div>
                <b>
                  {direct} of {coverage.length} providers checked directly
                </b>
                <small>{keyless} without any key or account</small>
                <small>
                  {coverage.filter((c) => c.how === "needs-key").length} need a key ·{" "}
                  {coverage.filter((c) => c.how === "catalog").length} have no model list
                </small>
              </div>
              <ChevronRight className="up-chev" />
            </button>
          </section>

          <section className="up-stats" aria-label="Totals">
            <button onClick={() => { setTab("models"); setStatus("active"); }}>
              <b>{counts.active.toLocaleString()}</b>
              <span>Free models Relay found</span>
              <small>Not in FreeLLMAPI’s free list</small>
            </button>
            <button onClick={() => { setTab("models"); setStatus("active"); setSort("relay"); }}>
              <b>{counts.week.toLocaleString()}</b>
              <span>Added in the last 7 days</span>
              <small>New to Relay this week</small>
            </button>
            <button onClick={() => { setTab("models"); setStatus("review"); }}>
              <b>{counts.review.toLocaleString()}</b>
              <span>Waiting for your review</span>
              <small>Free status not proven</small>
            </button>
            <button onClick={() => { setTab("models"); setStatus("paused"); }}>
              <b>{counts.paused.toLocaleString()}</b>
              <span>Paused</span>
              <small>The provider stopped listing them</small>
            </button>
          </section>

          {data.benchmarks && <BenchmarkChecks b={data.benchmarks} />}

          {data.estimates && <TokenPanel e={data.estimates} target={data.tokens?.target ?? 10.1e9} />}

          <div className="sorts up-tabs" role="tablist" aria-label="View">
            {(
              [
                ["models", "New models"],
                ["history", "Update history"],
                ["providers", "Providers"],
              ] as const
            ).map(([v, label]) => (
              <button key={v} role="tab" aria-pressed={tab === v} aria-selected={tab === v} onClick={() => setTab(v)}>
                {label}
              </button>
            ))}
          </div>

          {tab === "models" && (
            <section aria-label="New models">
              <div className="up-tools">
                <label className="up-search">
                  <Search />
                  <input
                    aria-label="Search new models"
                    placeholder="Search models or providers"
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setLimit(40); }}
                  />
                  {search && (
                    <button aria-label="Clear search" onClick={() => setSearch("")}>
                      <X />
                    </button>
                  )}
                </label>
                <select aria-label="Status" value={status} onChange={(e) => { setStatus(e.target.value as typeof status); setLimit(40); }}>
                  <option value="active">In use ({counts.active})</option>
                  <option value="review">Needs review ({counts.review})</option>
                  <option value="paused">Paused ({counts.paused})</option>
                  <option value="all">All ({models.length})</option>
                </select>
                <select aria-label="Provider" value={platform} onChange={(e) => { setPlatform(e.target.value); setLimit(40); }}>
                  <option value="">All providers</option>
                  {choices.map((p) => (
                    <option key={p} value={p}>{pname(p)}</option>
                  ))}
                </select>
                <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                  {(Object.keys(sortLabels) as SortKey[]).map((k) => (
                    <option key={k} value={k}>Sort: {sortLabels[k]}</option>
                  ))}
                </select>
                <label className="up-check">
                  <input type="checkbox" checked={tools} onChange={(e) => setTools(e.target.checked)} />
                  Coding tools only
                </label>
              </div>
              <p className="up-hint">
                {sort === "value"
                  ? "Best first: intelligence counts 60% and free usage 40%, so a smart model that runs out after a prompt ranks lower."
                  : sort === "usage"
                    ? "Most free coding prompts a day first. A prompt is about 15 requests."
                    : sort === "relay"
                      ? "Newest finds first. From now on, Relay spots new models within an hour of a provider adding them."
                      : sort === "released"
                          ? "When the model itself came out, from models.dev."
                          : sort === "smart"
                            ? "Highest intelligence score first. Check free usage before relying on it."
                            : "Grouped by provider."}
              </p>
              <div className="up-table" role="table" aria-label="New models">
                <div className="up-row up-label" role="row">
                  <span>Model</span>
                  <span>Intelligence</span>
                  <span>Free usage</span>
                  <span>Model released</span>
                  <span>In Relay since</span>
                  <span>Status</span>
                </div>
                {list.slice(0, limit).map((m) => (
                  <div className="up-row" role="row" key={m.key}>
                    <button
                      className="up-name"
                      onClick={() =>
                        navigate("/compare?q=" + encodeURIComponent(m.modelId) + "&provider=" + m.platform)
                      }
                      title={m.modelId}
                    >
                      <Mark p={provider(m.platform)} />
                      <span>
                        <b>{m.displayName}</b>
                        <small>
                          {pname(m.platform)}
                          {m.via ? " · found via " + m.via : ""}
                        </small>
                        <span className="up-tags">
                          {m.supportsTools && <i>Tools</i>}
                          {m.supportsVision && <i>Images</i>}
                          {m.contextWindow ? <i>{Intl.NumberFormat("en-US", { notation: "compact" }).format(m.contextWindow)} context</i> : null}
                        </span>
                      </span>
                    </button>
                    <Quality m={m} />
                    <UsageCell m={asModel(m)} compact />
                    <DateCell label="Model released" ms={m.releasedAt} empty="No release date on models.dev." />
                    <DateCell
                      label="In Relay since"
                      ms={m.firstSeen}
                      empty="Not seen yet"
                      note={m.backfilled ? "First direct check" : undefined}
                    />
                    <span className={"up-pill " + m.status}>{statusLabel[m.status]}</span>
                  </div>
                ))}
                {!list.length && (
                  <p className="up-empty">
                    No models match.{" "}
                    <button
                      className="r-link"
                      onClick={() => { setSearch(""); setPlatform(""); setStatus("all"); setTools(false); }}
                    >
                      Show all
                    </button>
                  </p>
                )}
              </div>
              {list.length > limit && (
                <button className="r-link up-more" onClick={() => setLimit(limit + 40)}>
                  Show more ({list.length - limit} left)
                </button>
              )}
              <p className="up-foot">
                “Model released” comes from models.dev. “In Relay since” is when
                Relay first saw it. Relay checks hourly, so new models show up
                within an hour of a provider adding them. Free
                usage is an estimate from published limits, not your account
                balance.
              </p>
            </section>
          )}

          {tab === "history" && (
            <section aria-label="Update history">
              <div className="up-tools">
                <p className="up-hint">
                  Each check reads every provider’s list. Relay adds proven-free
                  models and pauses ones a provider drops.
                </p>
                <label className="up-check">
                  <input type="checkbox" checked={quiet} onChange={(e) => setQuiet(e.target.checked)} />
                  Show checks with no changes
                </label>
              </div>
              <ol className="up-timeline">
                {runs.map((r) => {
                  const groups = (refs: Ref[]) => {
                    const by = new Map<string, Ref[]>();
                    for (const ref of refs) by.set(ref.platform, [...(by.get(ref.platform) ?? []), ref]);
                    return [...by.entries()].sort((a, b) => b[1].length - a[1].length);
                  };
                  const changed = r.added.length + r.paused.length + r.resumed.length + r.review.length;
                  return (
                    <li key={r.at} className={r.failed.length ? "warn" : changed ? "changed" : ""}>
                      <span className="up-dot" aria-hidden />
                      <div className="up-run">
                        <div className="up-run-head">
                          <b>{when(r.at)}</b>
                          <span>
                            {r.first ? "First direct check · " : ""}
                            {changed
                              ? [
                                  r.added.length && r.added.length + " added",
                                  r.resumed.length && r.resumed.length + " back",
                                  r.paused.length && r.paused.length + " paused",
                                  r.review.length && r.review.length + " to review",
                                ]
                                  .filter(Boolean)
                                  .join(" · ")
                              : "No changes"}
                          </span>
                        </div>
                        <small>
                          Checked {r.checked} provider lists in {(r.ms / 1000).toFixed(1)} s
                          {r.failed.length ? " · didn’t respond: " + r.failed.map((f) => (f === "models.dev" ? "models.dev" : pname(f))).join(", ") : ""}
                        </small>
                        {changed > 0 && (
                          <details>
                            <summary className="r-link">See models</summary>
                            {(
                              [
                                ["Added", r.added],
                                ["Back after a pause", r.resumed],
                                ["Paused", r.paused],
                                ["Waiting for review", r.review],
                              ] as const
                            )
                              .filter(([, refs]) => refs.length)
                              .map(([label, refs]) => (
                                <div key={label} className="up-group">
                                  <h4>{label}</h4>
                                  {groups(refs).map(([p, items]) => (
                                    <p key={p}>
                                      <b>{pname(p)}</b> ({items.length}) ·{" "}
                                      {items
                                        .slice(0, 12)
                                        .map((i) => names.get(p + "\u0000" + i.modelId) ?? i.modelId)
                                        .join(", ")}
                                      {items.length > 12 ? " and " + (items.length - 12) + " more" : ""}
                                    </p>
                                  ))}
                                </div>
                              ))}
                          </details>
                        )}
                      </div>
                    </li>
                  );
                })}
                {!runs.length && <p className="up-empty">No checks recorded yet.</p>}
              </ol>
            </section>
          )}

          {tab === "providers" && (
            <section aria-label="Providers">
              <p className="up-hint">
                How Relay finds each provider’s models. Public lists and lists
                read without a key need no account. Your key is only sent to its
                own provider.
              </p>
              <div className="up-table providers" role="table" aria-label="Providers">
                <div className="up-row up-label" role="row">
                  <span>Provider</span>
                  <span>How Relay checks</span>
                  <span>Free models</span>
                  <span>To review</span>
                  <span>Last checked</span>
                  <span>Free rule</span>
                </div>
                {[...coverage]
                  .sort((a, b) => b.free - a.free || pname(a.platform).localeCompare(pname(b.platform)))
                  .map((c) => (
                    <div className="up-row" role="row" key={c.platform}>
                      <span className="up-name static">
                        <Mark p={provider(c.platform)} />
                        <span>
                          <b>{pname(c.platform)}</b>
                        </span>
                      </span>
                      <span className={"up-how " + c.how}>
                        {c.ok ? null : <CircleAlert />}
                        {c.how === "keyless" || c.how === "public" ? (c.via ?? howLabel[c.how]) : howLabel[c.how]}
                        <small>{c.ended ? "Free tier ended" : c.ok ? howLabel[c.how] : "Last check failed"}</small>
                      </span>
                      <b className="up-num">{c.free || "—"}</b>
                      <b className="up-num">{c.review || "—"}</b>
                      <span className="up-when">
                        {c.checkedAt ? <><Clock /> {ago(c.checkedAt)}</> : "—"}
                      </span>
                      <small className="up-why">{c.why}</small>
                    </div>
                  ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
