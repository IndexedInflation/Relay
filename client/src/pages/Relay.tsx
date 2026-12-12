import { specialist, scoreLabel, type SignupPick } from "./signupOrder";
import { accountIssue, modelStatus } from "./availability";
import { matchingModels, matchesCatalog } from "./catalogSearch";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Copy,
  RefreshCw,
  X,
  BookOpen,
  Plus,
} from "lucide-react";
import {
  siNvidia,
  siGooglegemini,
  siOpenrouter,
  siMistralai,
  siOvh,
  siCloudflare,
  type SimpleIcon,
} from "simple-icons";
import {
  Dialog,
  DialogPopup,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  LISTED_PLATFORMS,
  CUSTOM_GROUP,
  type HealthData,
} from "@/components/keys/shared";
import { SEARCH_PROVIDERS, isSearchPlatform } from "@/lib/search";
import { apiFetch } from "@/lib/api";
import { toast } from "@/lib/toast";
import type { ApiKey } from "../../../shared/types";
import "./relay.css";
import { Limits } from "./Limits";
import { compact, metrics } from "./allowance";
import { buildPool } from "./limitPools";
import { terms, modelTerms, hasAmount } from "./providerTerms";
import { Directory, ProviderSummary } from "./Directory";
import { Connect, Overview } from "./Workspace";

export type Provider = {
  value: string;
  label: string;
  url: string;
  keyless?: boolean;
};
type Listing = {
  platform: string;
  modelId: string;
  displayName: string;
  contextWindow?: number;
  supportsTools?: boolean;
  auto?: boolean;
};
type Coverage = {
  platform: string;
  how: "public" | "key" | "keyless" | "needs-key" | "catalog";
  via?: string;
  free: number;
  review: number;
  ok: boolean;
  why: string;
};
const coverageText = (c: Coverage | undefined) =>
  !c
    ? "Uses the main catalog. New models can take 30 days to appear."
    : !c.ok
      ? "Couldn’t check this provider’s list. Relay will try again."
      : c.how === "public"
        ? "Relay checks this provider’s public model list every hour."
        : c.how === "keyless"
          ? "Relay reads this provider’s models every hour from " +
            (c.via ?? "a public source") +
            ", no key needed."
          : c.how === "key"
          ? "Relay checks this provider’s model list with your key every hour."
          : c.how === "needs-key"
            ? "Add a key and Relay will check this provider’s model list every hour. Until then it uses the main catalog."
            : "This provider has no model list. Relay uses the main catalog.";
export type Model = Listing & {
  live?: boolean;
  measured?: import("./Compare").Measured;
  speedRank?: number;
  canonicalId?: string;
  keyCount?: number;
  endpointScope?: string | null;
  modelDbId?: number;
  retiredUpstream?: boolean;
  id?: number;
  kind?: string;
  enabled: boolean | number;
  supportsVision?: boolean;
  rpmLimit?: number;
  rpdLimit?: number;
  tpdLimit?: number;
  monthlyTokenBudget?: string;
  intelligenceRank?: number;
  // Where Relay got a found model's free limit.
  limitSource?: string | null;
};
type Counts = {
  totalInputTokens: number;
  totalOutputTokens: number;
  successRate: number;
};
type Usage = Counts & { requests: number; platform: string };
type Limit = { used: number; limit: number };
type WindowRow = { modelDbId: number; rpm?: Limit; rpd?: Limit; tpm?: Limit };
const preferred = [
  "nvidia",
  "kilo",
  "ovh",
  "google",
  "groq",
  "mistral",
  "openrouter",
  "cloudflare",
];
const marks: Record<string, SimpleIcon> = {
  nvidia: siNvidia,
  google: siGooglegemini,
  openrouter: siOpenrouter,
  mistral: siMistralai,
  ovh: siOvh,
  cloudflare: siCloudflare,
};
export const providers: Provider[] = [
  ...LISTED_PLATFORMS,
  ...SEARCH_PROVIDERS,
  CUSTOM_GROUP,
];
export const name = (p: Provider) => p.label.split(" (")[0];
const fmt = (n: number) => n.toLocaleString();
const tokens = (d: Counts) => d.totalInputTokens + d.totalOutputTokens;
export function useData<T>(path: string, interval = 30000, enabled = true) {
  return useQuery({
    queryKey: ["relay", path],
    queryFn: () => apiFetch<T>("/api/" + path),
    refetchInterval: interval,
    enabled,
    refetchOnMount: "always",
    retry: 1,
  });
}
export function Mark({ p }: { p: Provider }) {
  const icon = marks[p.value];
  return (
    <span className={"r-mark " + p.value} aria-hidden>
      {icon ? (
        <svg viewBox="0 0 24 24" fill={"#" + icon.hex}>
          <path d={icon.path} />
        </svg>
      ) : (
        name(p).slice(0, 2)
      )}
    </span>
  );
}
function getPins(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem("relay-stars") || "[]");
    return Array.isArray(saved)
      ? saved.filter((v) => typeof v === "string")
      : [];
  } catch {
    return [];
  }
}
function status(keys: ApiKey[]) {
  const on = keys.filter((k) => k.enabled);
  const issue = accountIssue(keys);
  if (issue) return issue;
  if (!on.length) return "Paused";
  if (on.some((k) => k.status === "healthy"))
    return on.some(
      (k) =>
        k.verificationBasis === "inference_verified" && k.status === "healthy",
    )
      ? "Verified"
      : "Healthy";
  if (on.some((k) => k.status === "unknown")) return "Unchecked";
  if (on.some((k) => k.status === "rate_limited")) return "Limited";
  return "Check key";
}
function Setup({ p, added }: { p: Provider; added: boolean }) {
  return (
    <div className="r-actions">
      {p.url && (
        <a className="r-link" href={p.url} target="_blank" rel="noreferrer">
          {p.keyless ? "Website" : "Sign up"} <ArrowUpRight />
        </a>
      )}
      <Link className="r-btn" to={added ? "/keys" : "/keys?add=" + p.value}>
        {added
          ? "Manage"
          : p.keyless || p.value === "custom"
            ? "Set up"
            : "Add key"}
      </Link>
    </div>
  );
}
function EarlyModel({
  platform,
  existing,
  busy,
  add,
}: {
  platform: string;
  existing: Model[];
  busy: boolean;
  add: (id: string, tools: boolean) => void;
}) {
  const [value, setValue] = useState("");
  const [tools, setTools] = useState(false);
  const [confirmed, confirm] = useState(false);
  const id = value.trim();
  const error = !id
    ? ""
    : !/^[\w.-][\w.:/-]{0,199}$/.test(id) ||
        id.includes("..") ||
        id.includes("://") ||
        /^(sk-|nvapi-|AIza|gsk_|Bearer )/i.test(id)
      ? "Copy only the model ID. Keep your API key private."
      : existing.some((m) => m.modelId === id)
        ? "Already in this provider’s catalog."
        : ["kenari", "unorouter", "openrouter", "kilo"].includes(platform) &&
            !id.endsWith(":free")
          ? "Use the free model ID ending in :free."
          : "";
  const ready = !!id && !error && confirmed && !busy;
  return (
    <details className="early-model">
      <summary className="r-link">Add by model ID</summary>
      <p>
        Copy the exact chat model ID from this provider. Adding it lets Relay
        use it automatically with a connected account. Your provider may charge
        for paid models.
      </p>
      <input
        className="r-find"
        autoComplete="off"
        spellCheck={false}
        aria-label="Model ID"
        placeholder="Model ID"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          confirm(false);
          setTools(false);
        }}
      />
      {error && <p role="alert">{error}</p>}
      <label>
        <input
          type="checkbox"
          checked={tools}
          onChange={(e) => setTools(e.target.checked)}
        />{" "}
        This model supports tools
      </label>
      <label>
        <input
          type="checkbox"
          checked={confirmed}
          onChange={(e) => confirm(e.target.checked)}
        />{" "}
        I checked that this model is free on my plan
      </label>
      <button
        className="r-btn primary"
        disabled={!ready}
        onClick={() => {
          if (ready) add(id, tools);
        }}
      >
        Add to Relay
      </button>
    </details>
  );
}
export default function Relay({
  page = "home",
}: {
  page?: "home" | "providers" | "limits" | "connect";
}) {
  const saved = useLocation().state?.directory;
  const [range, setRange] = useState("24h"),
    [search, setSearch] = useState<string>(saved?.search ?? ""),
    [filter, setFilter] = useState<string>(saved?.filter ?? "Chat"),
    [selected, select] = useState(""),
    [pins, setPins] = useState(getPins),
    [busy, setBusy] = useState(""),
    [review, setReview] = useState(false),
    [find, setFind] = useState("");

  const client = useQueryClient();
  const detail = !!selected && selected !== "guide" && selected !== "catalog";
  const keys = useData<ApiKey[]>("keys"),
    chat = useData<Model[]>(
      "fallback",
      120000,
      page === "providers" || page === "limits" || detail,
    ),
    extra = useData<Model[]>(
      "models/relay/extras",
      120000,
      page === "providers" || detail,
    ),
    health = useData<HealthData>("health", 30000, detail),
    summary = useData<Counts & { totalRequests: number }>(
      "analytics/summary?range=" + range,
      30000,
      page === "home",
    ),
    byModel = useData<(Usage & { modelId: string })[]>(
      "analytics/by-model?range=" + range,
      30000,
      detail,
    ),
    usage = useData<Usage[]>(
      "analytics/by-platform?range=" + range,
      30000,
      page === "home",
    ),
    monthly = useData<{
      models: {
        modelDbId: number;
        enabled: boolean;
        used: number;
      }[];
    }>("fallback/token-usage", 30000, detail || page === "limits"),
    limits = useData<{ rows: WindowRow[] }>(
      "fallback/rate-limit-usage",
      30000,
      detail,
    );
  const live = useData<{
    checked: number;
    added: number;
    paused: number;
    models: Listing[];
    chatProviders?: string[];
    failed: string[];
    catalog?: { checked: number | null; failed: boolean };
    coverage?: Coverage[];
  }>("models/relay/listings", 900000, page === "providers");
  useEffect(() => {
    if (page === "providers" && live.data?.checked)
      void client.invalidateQueries({ queryKey: ["relay", "fallback"] });
  }, [client, live.data?.checked, page]);
  // The directory comparison is local to this page. Browsing a test must not change routing.
  const [directoryIndex, setDirectoryIndex] = useState<"aa" | "epoch">(
    saved?.indexName === "Epoch" ? "epoch" : "aa",
  );
  const models = [...(chat.data ?? []), ...(extra.data ?? [])].map((m) => {
    if (page !== "providers" || !m.measured) return m;
    return {
      ...m,
      measured: {
        ...m.measured,
        index: directoryIndex,
        quality: m.measured[directoryIndex],
      },
    };
  });
  const fresh =
    live.data?.models.filter(
      (m) =>
        !m.auto &&
        chat.data &&
        !chat.data.some(
          (x) => x.platform === m.platform && x.modelId === m.modelId,
        ),
    ) ?? [];
  const directory = [...providers];
  for (const k of keys.data ?? [])
    if (!directory.some((p) => p.value === k.platform))
      directory.push({ value: k.platform, label: k.platform, url: "" });
  const rows = directory
    .map((p) => {
      const accounts = keys.data?.filter((k) => k.platform === p.value) ?? [];
      const counts = new Map<string, number>();
      for (const row of byModel.data ?? [])
        if (row.platform === p.value)
          counts.set(
            row.modelId,
            (counts.get(row.modelId) ?? 0) + row.requests,
          );
      const list = models
        .filter((m) => m.platform === p.value)
        .sort(
          (a, b) => (counts.get(b.modelId) ?? 0) - (counts.get(a.modelId) ?? 0),
        );
      const used = usage.data?.filter((u) => u.platform === p.value) ?? [];
      const requests = used.reduce((a, b) => a + b.requests, 0);
      const score = preferred.indexOf(p.value);
      return {
        p,
        accounts,
        list,
        requests,
        total: used.reduce((a, b) => a + tokens(b), 0),
        stats: metrics(list),
        rule: terms(p.value, list),
        pinned: pins.includes(p.value),
        rank: score < 0 ? 100 : score,
      };
    })
    .sort((a, b) => a.rank - b.rank || name(a.p).localeCompare(name(b.p)));
  const connected = rows.filter((r) => r.accounts.some((k) => k.enabled));
  const unavailable = connected.filter((r) => accountIssue(r.accounts));
  const current = rows.find((r) => r.p.value === selected);
  const usageById = new Map(
    monthly.data?.models.map((row) => [row.modelDbId, row]),
  );
  // The provider estimate includes all active models, even while filtering this list.
  const pool =
    current && current.accounts.length && !monthly.isError
      ? buildPool(
          {
            id: current.p.value,
            label: name(current.p),
            accounts: current.accounts,
            list: current.list,
          },
          usageById,
        )
      : undefined;
  const match = (m: Listing, q: string) =>
    matchesCatalog(q, m.displayName, m.modelId);
  const suggestions = fresh.filter(
    (m) => m.platform === selected && (filter !== "Tools" || m.supportsTools),
  );
  const reviewing = review && suggestions.length > 0;
  const catalogMatches =
    current?.list.filter(
      (m) => match(m, find) && (filter !== "Tools" || m.supportsTools),
    ) ?? [];
  const newMatches = suggestions.filter((m) => match(m, find));
  const comparable = catalogMatches.some((m) => m.modelDbId != null);
  const visible = rows.flatMap((r) => {
    if (!(
      filter === "All" ||
      (filter === "Chat" &&
        (search.trim() ||
          r.list.some((m) => m.modelDbId) ||
          r.accounts.length > 0)) ||
      filter === "Compare" ||
      r.rule.kind === filter ||
      (filter === "Added" && r.accounts.length) ||
      (filter === "Keyless" && r.p.keyless) ||
      filter === "Tools" ||
      (filter === "Saved" && r.pinned) ||
      filter === "Review"
    ))
      return [];
    const modelQuery = matchesCatalog(
      search,
      r.p.value === "zhipu" ? "Z.ai " + r.p.label : r.p.label,
      r.rule.headline,
      r.rule.detail,
    )
      ? ""
      : search.trim();
    const { list, stats } = matchingModels(
      filter === "Chat" && !search.trim()
        ? r.list.filter((m) => m.modelDbId)
        : r.list,
      modelQuery,
      filter === "Tools",
    );
    const pending = fresh.filter(
      (m) =>
        m.platform === r.p.value &&
        match(m, modelQuery) &&
        (filter !== "Tools" || m.supportsTools),
    ).length;
    const winner = list.find(
      (m) => m.measured?.quality?.value === stats.Intelligence,
    );
    const topRule = winner && modelTerms(winner);
    if (
      (filter === "Compare" && (!topRule || !hasAmount(topRule))) ||
      (filter === "Review" && !pending) ||
      (filter === "Tools" && !list.length) ||
      (modelQuery && !list.length && !pending)
    )
      return [];
    return [
      {
        ...r,
        rule: filter === "Compare" && topRule ? topRule : r.rule,
        modelQuery,
        pending,
        list,
        stats:
          filter === "Review" ? { ...metrics([]), Models: pending } : stats,
      },
    ];
  });
  const [signup, setSignup] = useState<SignupPick>();
  function open(v: string, pick?: SignupPick) {
    setSignup(pick);
    select(v);
    const row = visible.find((r) => r.p.value === v);
    setFind(row?.modelQuery ?? "");
    setReview(filter === "Review" || (!!row?.pending && !row.list.length));
  }
  async function act(id: string, run: () => Promise<string>) {
    if (busy) return;
    setBusy(id);
    try {
      const message = await run();
      await client.invalidateQueries();
      toast.success(message);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Could not complete action");
    } finally {
      setBusy("");
    }
  }
  async function copy(v: string) {
    try {
      await navigator.clipboard.writeText(v);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Allow clipboard access to copy");
    }
  }

  const failedLists = [
    ...(live.data?.failed ?? []).map((id) =>
      id === "models.dev"
        ? "Models.dev"
        : name(
            providers.find((p) => p.value === id) ?? {
              value: id,
              label: id,
              url: "",
            },
          ),
    ),
    ...(live.data?.catalog?.failed ? ["Main catalog"] : []),
  ];
  const partial = live.isError || failedLists.length > 0;
  const checkedTime = (ms: number) =>
    new Date(ms).toLocaleString([], {
      ...(new Date(ms).toDateString() !== new Date().toDateString()
        ? { month: "short", day: "numeric" }
        : {}),
      hour: "numeric",
      minute: "2-digit",
    });
  const refresh = () =>
    act("sync", async () => {
      const report = await apiFetch<{
        ok: boolean;
        live: {
          failed: string[];
          checked: number;
          added: number;
          paused: number;
        };
      }>("/api/models/relay/refresh", { method: "POST" });
      if (!report.ok || report.live.failed.length) {
        await client.invalidateQueries();
        throw Error(
          "Some lists couldn’t refresh. Your saved models are still available.",
        );
      }
      if (report.live.checked === live.data?.checked)
        return "Model lists checked recently";
      const { added, paused } = report.live;
      return added || paused
        ? "Catalog updated · " + added + " added · " + paused + " paused"
        : "Model lists checked";
    });
  const quotas = health.data?.quotaStates ?? [];
  const error = [
    monthly,
    byModel,
    keys,
    chat,
    extra,
    summary,
    usage,
    health,
    limits,
  ].some((q) => q.isEnabled && q.isError);
  return (
    <div className="relay">
      <div className="r-line">
        <h1>
          {page === "home"
            ? "Overview"
            : page === "providers"
              ? "Providers"
              : page === "connect"
                ? "Connect an app"
                : "Combined limits"}
        </h1>
        <div className="r-actions">
          <button className="r-link" onClick={() => open("guide")}>
            <BookOpen /> Quick guide
          </button>
          {page === "providers" && (
            <button className="r-btn" disabled={!!busy} onClick={refresh}>
              <RefreshCw className={busy === "sync" ? "animate-spin" : ""} />{" "}
              {busy === "sync" ? "Refreshing…" : "Refresh models"}
            </button>
          )}
        </div>
      </div>
      {error && (
        <p role="alert">
          Some data couldn’t load.{" "}
          <button className="r-link" onClick={() => client.invalidateQueries()}>
            Retry
          </button>
        </p>
      )}
      {page === "connect" && (
        <Connect
          count={connected.length}
          checking={keys.isPending || keys.isError}
          issue={
            unavailable.length === connected.length && unavailable.length
              ? accountIssue(connected.flatMap((r) => r.accounts))
              : ""
          }
        />
      )}
      {page === "home" && (
        <>
          <Overview
            issues={unavailable.length}
            count={connected.length}
            loading={keys.isPending}
            error={keys.isError}
            range={range}
            setRange={setRange}
            summary={summary.data}
          />
          {connected.map(({ p, total, requests, accounts }) => (
            <button
              className="r-item ws-provider"
              key={p.value}
              onClick={() => open(p.value)}
            >
              <Mark p={p} />
              <div>
                {name(p)}
                {accountIssue(accounts) && (
                  <small>{accountIssue(accounts)}</small>
                )}
              </div>
              <span>
                {fmt(requests)} {requests === 1 ? "request" : "requests"} ·{" "}
                {fmt(total)} {total === 1 ? "token" : "tokens"}
              </span>
              <ChevronRight />
            </button>
          ))}
        </>
      )}
      {page === "limits" &&
        !monthly.isError &&
        !keys.isError &&
        !chat.isError && (
          <Limits
            loading={keys.isPending || monthly.isPending || chat.isPending}
            groups={connected.map((r) => ({
              label: name(r.p),
              id: r.p.value,
              list: r.list,
              accounts: r.accounts,
            }))}
            usage={monthly.data?.models ?? []}
            balances={() => open("quota")}
          />
        )}
      {page === "providers" && (
        <Directory
          rows={visible}
          indexName={directoryIndex === "aa" ? "AA" : "Epoch"}
          changeIndex={setDirectoryIndex}
          open={open}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          reviewCount={fresh.length}
          loading={keys.isPending || chat.isPending || extra.isPending}
          setup={({ p, accounts }) => <Setup p={p} added={!!accounts.length} />}
          save={(p) => {
            const next = pins.includes(p.value)
              ? pins.filter((v) => v !== p.value)
              : [...pins, p.value];
            setPins(next);
            try {
              localStorage.setItem("relay-stars", JSON.stringify(next));
            } catch {
              toast.error("Bookmarks are available for this session only.");
            }
          }}
          tools={
            <button className="r-link" onClick={() => open("catalog")}>
              {partial
                ? "Some lists unavailable"
                : live.data
                  ? "Catalog checked " + checkedTime(live.data.checked)
                  : "Checking catalog…"}{" "}
              <ChevronRight />
            </button>
          }
        />
      )}
      <Dialog
        open={!!selected}
        onOpenChange={(v) => {
          if (!v) open("");
        }}
      >
        <DialogPopup maxWidth="max-w-xl" className="relay r-dialog">
          <div className="r-line">
            <DialogTitle>
              {selected === "catalog" ? (
                "Live model lists"
              ) : (
                <>
                  {current
                    ? name(current.p)
                    : selected === "guide"
                      ? "How Relay works"
                      : selected === "connect"
                        ? "Connect an app"
                        : "Remaining limits"}
                </>
              )}
            </DialogTitle>
            <DialogClose aria-label="Close">
              <X />
            </DialogClose>
          </div>
          {selected === "catalog" && (
            <>
              {partial && (
                <div className="catalog-warning" role="status">
                  <b>
                    {live.isError
                      ? "Couldn’t check model lists"
                      : "Couldn’t update " + failedLists.join(", ")}
                  </b>
                  <p>
                    Saved models are still here. Relay retries provider lists
                    automatically.
                  </p>
                  <button className="r-btn" disabled={!!busy} onClick={refresh}>
                    {busy === "sync" ? "Checking…" : "Try again"}
                  </button>
                </div>
              )}
              <h3>Direct checks</h3>
              <p>
                Every hour, Relay asks each provider for its current model
                list, so new models don’t wait for the main catalog. Each
                provider marks free models its own way, so Relay uses one rule
                per provider. Models a rule proves free are added
                automatically. Uncertain ones wait under New models.
              </p>
              {live.data?.coverage && (
                <ul className="coverage-summary">
                  <li>
                    <b>
                      {
                        live.data.coverage.filter(
                          (c) => c.how === "public" && c.ok,
                        ).length
                      }
                    </b>{" "}
                    public lists, no account needed
                  </li>
                  <li>
                    <b>
                      {
                        live.data.coverage.filter(
                          (c) => c.how === "keyless" && c.ok,
                        ).length
                      }
                    </b>{" "}
                    read without a key from models.dev or the provider’s site
                  </li>
                  <li>
                    <b>
                      {
                        live.data.coverage.filter(
                          (c) => c.how === "key" && c.ok,
                        ).length
                      }
                    </b>{" "}
                    checked with your keys
                  </li>
                  <li>
                    <b>
                      {
                        live.data.coverage.filter((c) => c.how === "needs-key")
                          .length
                      }
                    </b>{" "}
                    checked once you add a key
                  </li>
                  <li>
                    <b>
                      {
                        live.data.coverage.filter((c) => c.how === "catalog")
                          .length
                      }
                    </b>{" "}
                    with no model list, using the main catalog
                  </li>
                  <li>
                    <b>
                      {live.data.coverage.reduce((a, c) => a + c.free, 0)}
                    </b>{" "}
                    proven-free models found ·{" "}
                    <b>{fresh.length}</b> waiting for review
                  </li>
                </ul>
              )}
              <details className="coverage-list">
                <summary className="r-link">How each provider is checked</summary>
                <ul>
                  {(live.data?.coverage ?? []).map((c) => (
                    <li key={c.platform}>
                      <b>
                        {name(
                          providers.find((p) => p.value === c.platform) ?? {
                            value: c.platform,
                            label:
                              c.platform === "aclide"
                                ? "ACLIDE"
                                : c.platform[0].toUpperCase() +
                                  c.platform.slice(1),
                            url: "",
                          },
                        )}
                      </b>{" "}
                      · {c.why}
                      {c.how === "needs-key" ? " Needs your key." : ""}
                      {!c.ok ? " Last check failed." : ""}
                    </li>
                  ))}
                </ul>
              </details>
              <h3>Missing a model?</h3>
              <p>
                Open its provider and choose Add by model ID. You can use a
                supported chat model as soon as your provider gives you access.
              </p>
              <h3>Main catalog</h3>
              <p>
                Relay checks twice a day. New models can take 30 days to reach
                this list. Direct provider checks run separately.
                {live.data?.catalog?.checked && (
                  <small>
                    Last successful check ·{" "}
                    {checkedTime(live.data.catalog.checked)}
                  </small>
                )}
              </p>
              <Link className="r-btn primary" to="/updates">
                See model updates
              </Link>
            </>
          )}
          {selected === "guide" && (
            <>
              <h3>Connect an app</h3>
              <p>
                Choose a provider first. Open Connect an app for your address
                and local key. Requests go to the providers you enable.
              </p>
              <h3>Add more capacity</h3>
              <p>
                Choose Sign up to open a provider’s site. Create a free key and
                paste it into Add key. Relay stores provider keys encrypted on
                this Mac. Keep paid overages off at the provider.
              </p>
              <h3>Choose a model</h3>
              <p>
                A provider hosts models. Select its name to see what it offers.
                Tools let a coding agent request actions. Context is the amount
                of text a model can handle at once.
              </p>
              <h3>Control routing</h3>
              <p>
                Auto tries eligible models in your active chain. If one fails,
                another provider may receive the conversation. Use Routing to
                turn models off or choose a specific model. Healthy can mean the
                provider accepted a key. Verified means a request worked.
              </p>
              <h3>Understand usage</h3>
              <p>
                One prompt can make several requests. If a provider hits a limit
                and a second one replies, that counts as two requests and one
                success. Tokens are pieces of text sent and received. The totals
                cover traffic through Relay only. Check the provider for usage
                outside this Mac.
              </p>
              <Link className="r-btn primary" to="/models/chat">
                Routing settings <ArrowRight />
              </Link>
            </>
          )}
          {selected === "quota" && (
            <>
              <p>
                Providers reset at different times and can share limits across
                models. Adding their allowances would overstate what you have
                left.
              </p>
              {quotas.map((q, i) => (
                <div className="r-item" key={i}>
                  <div>
                    {q.keyLabel || q.platform} · {q.quotaPoolKey}
                    <small>
                      {q.metric} ·{" "}
                      {q.resetAt
                        ? "Resets " + new Date(q.resetAt).toLocaleString()
                        : "Reset time unknown"}
                    </small>
                  </div>
                  <b>
                    {q.remaining == null
                      ? "Unknown"
                      : fmt(q.remaining) + " left"}
                  </b>
                </div>
              ))}
              {!quotas.length && (
                <p>
                  No remaining balance reported yet. Select a provider below for
                  estimated limits based on local requests.
                </p>
              )}
              {connected.map(({ p, accounts, list }) => {
                const daily =
                  accounts.length > 0
                    ? list.flatMap(
                        (m) =>
                          limits.data?.rows.find(
                            (w) => w.modelDbId === m.modelDbId,
                          )?.rpd ?? [],
                      )
                    : [];
                return (
                  <button
                    className="r-item"
                    key={p.value}
                    onClick={() => open(p.value)}
                  >
                    <Mark p={p} />
                    <div>
                      {name(p)}
                      <small>
                        {daily.length
                          ? daily.filter((w) => w.used < w.limit).length +
                            " of " +
                            daily.length +
                            " tracked models below daily cap"
                          : "Daily cap unknown"}
                      </small>
                      {accounts.map(
                        (k) =>
                          k.monthlyUsage && (
                            <small key={k.id}>
                              {k.label ? k.label + " · " : ""}
                              {k.monthlyTokenCap
                                ? fmt(
                                    Math.max(
                                      0,
                                      k.monthlyTokenCap - k.monthlyUsage.tokens,
                                    ),
                                  ) + " tokens left under your cap"
                                : fmt(k.monthlyUsage.tokens) +
                                  " tokens this month"}
                              {k.monthlyRequestCap
                                ? " · " +
                                  fmt(
                                    Math.max(
                                      0,
                                      k.monthlyRequestCap -
                                        k.monthlyUsage.requests,
                                    ),
                                  ) +
                                  " requests left"
                                : ""}
                            </small>
                          ),
                      )}
                    </div>
                    <ChevronRight />
                  </button>
                );
              })}
              <Link className="r-link" to="/keys?tab=quotaSignals">
                Full quota details <ArrowRight />
              </Link>
            </>
          )}
          {current && (
            <>
              <ProviderSummary
                pick={
                  !find &&
                  !reviewing &&
                  signup?.model.platform === current.p.value
                    ? signup
                    : undefined
                }
                row={{ ...current, list: reviewing ? [] : catalogMatches }}
              />
              <Setup p={current.p} added={!!current.accounts.length} />
              {pool && pool.active.length > 0 && pool.stats.low > 0 && (
                <p>
                  ≈ {compact(pool.remaining)} tokens left this month
                  <progress
                    aria-label="Monthly tokens used in Relay"
                    max={pool.stats.low}
                    value={pool.used}
                  />
                  {compact(pool.used)} used in Relay · Based on one{" "}
                  {compact(pool.stats.low)} token allowance.{" "}
                  <Link className="r-link" to="/limits">
                    Combined limits
                  </Link>
                </p>
              )}
              {current.accounts.map((k) => (
                <p key={k.id}>
                  {k.label || name(current.p)} · {status([k])}
                  {k.modelScope
                    ? " · " + k.modelScope.length + " selected models"
                    : ""}
                  {k.lastHealthError ? " · " + k.lastHealthError : ""}
                </p>
              ))}
              {isSearchPlatform(current.p.value) ? (
                <Link className="r-link" to="/models/search">
                  View search engines <ArrowRight />
                </Link>
              ) : (
                <>
                  {live.data?.chatProviders?.includes(current.p.value) && (
                    <p className="list-source">
                      <b>Model updates</b> ·{" "}
                      {coverageText(
                        live.data.coverage?.find(
                          (c) => c.platform === current.p.value,
                        ),
                      )}{" "}
                      {live.data.coverage?.find(
                        (c) => c.platform === current.p.value,
                      )?.why ?? ""}
                    </p>
                  )}
                  {live.data?.chatProviders?.includes(current.p.value) && (
                    <EarlyModel
                      key={current.p.value + ":" + current.list.length}
                      platform={current.p.value}
                      existing={current.list}
                      busy={!!busy}
                      add={(modelId, supportsTools) =>
                        act("early", async () => {
                          await apiFetch("/api/models", {
                            method: "POST",
                            body: JSON.stringify({
                              platform: current.p.value,
                              modelId,
                              supportsTools,
                            }),
                          });
                          return "Added to your model list";
                        })
                      }
                    />
                  )}
                  {suggestions.length > 0 ? (
                    <div
                      className="sorts model-section"
                      role="group"
                      aria-label="Model list"
                    >
                      <button
                        aria-pressed={!reviewing}
                        onClick={() => setReview(false)}
                      >
                        {filter === "Tools" ? "With tools" : "Catalog"} (
                        {catalogMatches.length})
                      </button>
                      <button
                        aria-pressed={reviewing}
                        onClick={() => setReview(true)}
                      >
                        To review ({newMatches.length})
                      </button>
                    </div>
                  ) : (
                    <h3>
                      {catalogMatches.length}{" "}
                      {filter === "Tools"
                        ? "with tools"
                        : catalogMatches.length === 1
                          ? "catalog model"
                          : "catalog models"}
                    </h3>
                  )}
                  <p>
                    {reviewing
                      ? "These models are outside your catalog. Check your provider’s free plan before adding one."
                      : "Access depends on your plan. Models can share one allowance."}
                  </p>
                  {!reviewing && comparable && (
                    <Link
                      className="r-link model-compare"
                      state={{ fromDirectory: page === "providers" }}
                      to={
                        "/compare?" +
                        new URLSearchParams({
                          provider: current.p.value,
                          ...(filter === "Tools" ? { tools: "1" } : {}),
                          ...(find.trim() ? { q: find.trim() } : {}),
                        })
                      }
                    >
                      {find.trim()
                        ? "Compare matching text models"
                        : "Compare this provider’s text models"}{" "}
                      <ArrowRight />
                    </Link>
                  )}
                  {(current.list.length + suggestions.length > 5 || !!find) && (
                    <input
                      className="r-find"
                      aria-label="Filter models"
                      placeholder="Filter models"
                      value={find}
                      onChange={(e) => setFind(e.target.value)}
                    />
                  )}
                  {reviewing &&
                    newMatches.map((m) => (
                      <div className="r-item" key={m.modelId}>
                        <div>
                          {m.displayName}
                          <small>{m.modelId}</small>
                          <small>
                            {m.platform === "ovh"
                              ? "OVH · Use without a key. Adding a paid key later can incur charges."
                              : m.platform === "unorouter" ||
                                  m.platform === "requesty"
                                ? "Provider listing · Check access and pricing before adding."
                                : "Models.dev · Confirm your free allowance first."}
                          </small>
                        </div>
                        <button
                          className="r-btn"
                          disabled={!!busy}
                          onClick={() =>
                            act(m.modelId, async () => {
                              await apiFetch("/api/models", {
                                method: "POST",
                                body: JSON.stringify(
                                  m.platform === "ovh"
                                    ? { ...m, rpmLimit: 2 }
                                    : m,
                                ),
                              });
                              return "Added to your model list";
                            })
                          }
                        >
                          <Plus /> Add model
                        </button>
                      </div>
                    ))}
                  {find &&
                    !(reviewing ? newMatches : catalogMatches).length && (
                      <p>
                        No matching models.{" "}
                        <button className="r-link" onClick={() => setFind("")}>
                          Show all
                        </button>
                      </p>
                    )}
                  {!reviewing &&
                    catalogMatches.map((m) => {
                      const served =
                        byModel.data?.filter(
                          (row) =>
                            row.platform === m.platform &&
                            row.modelId === m.modelId,
                        ) ?? [];
                      const calls = served.reduce(
                        (sum, row) => sum + row.requests,
                        0,
                      );
                      const month = m.modelDbId
                        ? usageById.get(m.modelDbId)
                        : undefined;
                      const win = limits.data?.rows.find(
                        (w) => w.modelDbId === m.modelDbId,
                      );
                      const result = specialist(m);
                      const path =
                        m.kind === "embedding"
                          ? "embeddings"
                          : m.kind === "transcription"
                            ? "audio"
                            : m.kind || "chat";
                      return (
                        <div
                          className="r-item"
                          key={path + ":" + (m.modelDbId ?? m.id)}
                        >
                          <div>
                            {calls > 0 && (
                              <small className="r-served">
                                {fmt(calls)}{" "}
                                {calls === 1 ? "request" : "requests"} ·{" "}
                                {fmt(
                                  served.reduce(
                                    (sum, row) => sum + tokens(row),
                                    0,
                                  ),
                                )}{" "}
                                tokens · {range === "all" ? "all time" : range}
                              </small>
                            )}
                            {m.modelDbId && !m.keyCount ? (
                              <b>{m.displayName}</b>
                            ) : (
                              <Link
                                to={
                                  "/models/" +
                                  path +
                                  (m.modelDbId
                                    ? "/" +
                                      encodeURIComponent(
                                        m.canonicalId ?? m.modelId,
                                      )
                                    : "")
                                }
                              >
                                <b>{m.displayName}</b>
                              </Link>
                            )}
                            {result && (
                              <small>
                                <a
                                  className="r-link"
                                  href={result[2]}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  {result[0]} · {result[1]} ↗
                                </a>
                              </small>
                            )}
                            <small>
                              {[
                                scoreLabel(m),
                                m.kind || "Text",
                                modelStatus(m, current.accounts),
                                m.supportsTools ? "Tools" : "",
                                m.supportsVision ? "Vision" : "",
                                m.contextWindow
                                  ? fmt(m.contextWindow) + " context"
                                  : "",
                                m.rpmLimit && current.p.value !== "nvidia"
                                  ? m.rpmLimit + " requests/min"
                                  : "",
                                m.rpdLimit
                                  ? fmt(m.rpdLimit) + " requests/day"
                                  : "",
                                current.rule.kind === "tokens"
                                  ? m.monthlyTokenBudget
                                  : "",
                              ]
                                .filter(Boolean)
                                .join(" · ")}
                            </small>
                            {month && month.used > 0 && (
                              <small>
                                {fmt(month.used)} tokens used this month
                              </small>
                            )}
                            {(
                              [
                                ["rpm", "requests this minute"],
                                ["rpd", "requests today"],
                                ["tpm", "tokens this minute"],
                              ] as const
                            ).map(([k, label]) => {
                              const w = win?.[k];
                              return (
                                w && (
                                  <small key={k}>
                                    {fmt(Math.max(0, w.limit - w.used))} of{" "}
                                    {fmt(w.limit)} {label} left
                                    <progress
                                      aria-label={label + " used"}
                                      max={w.limit}
                                      value={w.used}
                                    />
                                  </small>
                                )
                              );
                            })}
                          </div>
                          <button
                            className="r-link"
                            aria-label={"Copy ID " + m.modelId}
                            onClick={() => copy(m.modelId)}
                          >
                            <Copy />
                          </button>
                        </div>
                      );
                    })}
                  {!reviewing && !find && !current.list.length && (
                    <p>
                      No catalog models here yet. Check the provider’s model
                      list for availability.
                    </p>
                  )}
                </>
              )}
            </>
          )}
        </DialogPopup>
      </Dialog>
    </div>
  );
}
