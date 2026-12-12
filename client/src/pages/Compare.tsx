import { specialist } from "./signupOrder";
import { UsageCell } from "./UsageCell";
import { usageFor, valueScore } from "./usage";
import { accountIssue, modelStatus } from "./availability";
import { matchesCatalog } from "./catalogSearch";
import { useState } from "react";
import {
  Link,
  useSearchParams,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  ChevronLeft,
  Info,
  Search,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogPopup,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { apiFetch } from "@/lib/api";
import { toast } from "@/lib/toast";
import { Mark, name, providers, useData, type Model } from "./Relay";
import type { ApiKey } from "../../../shared/types";
import "./relay.css";
import "./compare.css";
type Point = {
  metric: string;
  value: number;
  date: string;
  setting?: string;
  percentile: number;
};
export type Measured = {
  id: string;
  index: "aa" | "epoch";
  aa?: Point;
  epoch?: Point;
  coding?: Point;
  quality?: Point;
  speed?: Point;
  // Single-test results, each under its own name. Never an intelligence index.
  components?: Record<string, Point>;
};
type Sort = "Intelligence" | "Speed" | "Balanced" | "Usage" | "Smart + usage";
const sorts: Sort[] = ["Intelligence", "Speed", "Balanced", "Usage", "Smart + usage"];
const strategies: Partial<Record<Sort, string>> = {
  Intelligence: "smartest",
  Speed: "fastest",
  Balanced: "balanced",
};
const labels: Record<string, string> = {
  arena_text_coding_elo: "Arena Coding",
  aa_intelligence_index: "AA Intelligence Index",
  aa_progress_index: "AA Progress Index",
  aa_output_tokens_per_second: "Artificial Analysis",
  provider_median: "Across providers",
  provider_endpoint: "This provider",
  or_output_tokens_per_second: "OpenRouter",
  epoch_eci: "Epoch Capabilities Index",
  aa_gpqa: "GPQA Diamond",
  aa_hle: "HLE",
  aa_hle_diamond: "HLE-Diamond",
  aa_long_context_reasoning: "Long-Context Reasoning (AA)",
  aa_tau2: "Tau2-Bench (AA)",
  aa_terminal_bench_4: "Terminal-Bench 4 (AA)",
  aa_gdpval: "GDPval (AA)",
  mmlu_pro_accuracy: "MMLU-Pro",
  aa_ifbench: "IFBench",
  aa_scicode: "SciCode",
  aa_livecodebench: "LiveCodeBench (AA)",
  aa_aime_2025: "AIME 2025 (AA)",
};
// Component scores the feed sends as fractions (0–1); GDPval is an Elo-like
// scale instead, so it is shown as a plain number.
const percentMetrics = new Set([
  "aa_gpqa",
  "aa_hle",
  "aa_hle_diamond",
  "aa_long_context_reasoning",
  "aa_tau2",
  "aa_terminal_bench_4",
  "mmlu_pro_accuracy",
  "aa_ifbench",
  "aa_scicode",
  "aa_livecodebench",
  "aa_aime_2025",
]);
const componentOrder = [
  "aa_gpqa",
  "aa_hle",
  "aa_hle_diamond",
  "aa_long_context_reasoning",
  "aa_tau2",
  "aa_terminal_bench_4",
  "aa_gdpval",
  "mmlu_pro_accuracy",
  "aa_ifbench",
  "aa_scicode",
  "aa_livecodebench",
  "aa_aime_2025",
];
const provider = (m: Model) =>
  providers.find((p) => p.value === m.platform) ?? {
    label: m.platform,
    value: m.platform,
    url: "",
  };
const title = (m: Model) =>
  m.displayName.replace(/\s*\((?:free|OVH|Kilo|OpenRouter|NVIDIA)\)$/i, "");
const round = (x: number) => Number(x.toFixed(1)).toLocaleString();
function value(p: Point) {
  if (percentMetrics.has(p.metric)) return round(p.value * 100) + "%";
  return p.metric === "epoch_eci"
    ? Number(p.value.toFixed(2)).toLocaleString()
    : round(p.value);
}
function rating(m: Model, mode: Sort) {
  const q = m.measured?.quality,
    s = m.measured?.speed;
  // Percentile, so a result on another test still ranks fairly.
  if (mode === "Intelligence") return q?.percentile ?? -1;
  if (mode === "Speed") return s?.value ?? -1;
  if (mode === "Usage") return usageFor(m).rank;
  if (mode === "Smart + usage") return valueScore(m);
  return q && s ? (q.percentile + s.percentile) / 2 : -1;
}
function Metric({
  p,
  axis,
  detail = false,
  maxSpeed,
}: {
  p?: Point;
  axis: "quality" | "speed";
  detail?: boolean;
  maxSpeed?: number;
}) {
  if (!p)
    return (
      <div className={"c-metric " + axis}>
        <span>No matching score</span>
      </div>
    );
  const width =
    axis === "speed" && maxSpeed
      ? Math.min(100, (p.value * 100) / maxSpeed)
      : p.percentile;
  return (
    <div className={"c-metric " + axis}>
      <b>
        {value(p)}
        {axis === "speed" ? " tok/s" : p.metric === "epoch_eci" ? " pts" : ""}
      </b>
      <div className="c-meter" aria-hidden>
        <i style={{ width: width + "%" }} />
      </div>
      <small>
        {labels[p.metric]}
        {axis === "quality"
          ? " · Top " + Math.max(1, 100 - p.percentile) + "%"
          : " · benchmark"}
      </small>
      {detail && (
        <small>
          {p.date}
          {p.setting && p.setting !== "None" ? " · " + p.setting : ""}
        </small>
      )}
    </div>
  );
}
function Sources() {
  return (
    <p className="c-source">
      Scores from{" "}
      <a href="https://artificialanalysis.ai/" target="_blank" rel="noreferrer">
        Artificial Analysis
      </a>{" "}
      <a
        href="https://arena.ai/leaderboard/chat/text/coding"
        target="_blank"
        rel="noreferrer"
      >
        Arena Coding
      </a>{" "}
      and{" "}
      <a href="https://epoch.ai/eci" target="_blank" rel="noreferrer">
        Epoch AI
      </a>{" "}
      via{" "}
      <a href="https://llmbenchmark.ai/api" target="_blank" rel="noreferrer">
        LLMBenchmark.ai
      </a>{" "}
      ·{" "}
      <a
        href="https://creativecommons.org/licenses/by/4.0/"
        target="_blank"
        rel="noreferrer"
      >
        CC BY 4.0
      </a>
      . Relay calculates relative rankings and provider medians.
    </p>
  );
}
export default function Compare() {
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const initial = params.get("provider") ?? "";
  const [scope, setScope] = useState(
      params.get("tools") === "1" ? "tools" : "all",
    ),
    [platform, setPlatform] = useState(initial),
    [query, setQuery] = useState(params.get("q") ?? ""),
    [mode, setMode] = useState<Sort>("Intelligence"),
    [picks, setPicks] = useState<number[]>([]),
    [show, setShow] = useState(""),
    [saving, setSaving] = useState(false),
    [limit, setLimit] = useState(30);
  const client = useQueryClient();
  const models = useData<Model[]>("fallback", 60000),
    info = useData<{ date: string; stale: boolean }>(
      "models/relay/scores",
      3600000,
    ),
    keys = useData<ApiKey[]>("keys"),
    routing = useData<{ strategy: string }>("fallback/routing", 60000);
  const rows = models.data ?? [];
  const index = rows.find((m) => m.measured)?.measured?.index ?? "epoch";
  async function changeIndex(index: string) {
    setSaving(true);
    try {
      await apiFetch("/api/models/relay/index", {
        method: "PUT",
        body: JSON.stringify({ index }),
      });
      await client.invalidateQueries({ queryKey: ["relay", "fallback"] });
      toast.success("Updated model rankings and automatic selection");
    } catch {
      toast.error("Could not change intelligence ranking");
    } finally {
      setSaving(false);
    }
  }
  const enabledModels = new Set(
    rows.filter((m) => modelStatus(m, keys.data ?? []) === "Enabled"),
  );
  const active = (m: Model) => enabledModels.has(m);
  const list = rows
    .filter(
      (m) =>
        (!platform || m.platform === platform) &&
        (scope === "all" ||
          (scope === "ready"
            ? active(m)
            : scope === "rated"
              ? !!m.measured?.quality
              : scope === "both"
                ? !!m.measured?.quality && !!m.measured.speed
                : scope === "tools"
                  ? m.supportsTools
                  : m.live)) &&
        matchesCatalog(query, m.displayName, m.modelId, name(provider(m))),
    )
    .sort(
      (a, b) =>
        rating(b, mode) - rating(a, mode) ||
        Number(active(b)) - Number(active(a)) ||
        (mode === "Speed"
          ? (a.speedRank ?? 999) - (b.speedRank ?? 999)
          : (a.intelligenceRank ?? 999) - (b.intelligenceRank ?? 999)) ||
        a.displayName.localeCompare(b.displayName),
    );
  const choices = [
    ...new Map(rows.map((m) => [m.platform, provider(m)])).values(),
  ].sort((a, b) => name(a).localeCompare(name(b)));
  const selected = picks.flatMap(
    (id) => rows.find((m) => m.modelDbId === id) ?? [],
  );
  const details =
    show === "side"
      ? selected
      : rows.filter((m) => String(m.modelDbId) === show);
  const fastest = (models: Model[]) =>
    Math.max(1, ...models.map((m) => m.measured?.speed?.value ?? 0));
  const listSpeed = fastest(list);
  const detailSpeed = show === "side" ? fastest(details) : listSpeed;
  async function apply() {
    setSaving(true);
    try {
      await apiFetch("/api/fallback/routing", {
        method: "PUT",
        body: JSON.stringify({ strategy: strategies[mode] }),
      });
      await client.invalidateQueries();
      toast.success("Automatic routing updated");
    } catch {
      toast.error("Could not change automatic routing");
    } finally {
      setSaving(false);
    }
  }
  function action(m: Model) {
    return active(m) ? (
      <button
        className="r-btn primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(m.canonicalId ?? m.modelId);
            toast.success("Model ID copied");
          } catch {
            toast.error("Clipboard access is off");
          }
        }}
      >
        Copy model ID
      </button>
    ) : (
      <Link
        className="r-btn"
        to={
          keys.data?.some((k) => k.platform === m.platform)
            ? modelStatus(m, keys.data ?? []) === "Off"
              ? "/models/chat"
              : "/keys"
            : "/keys?add=" + m.platform
        }
      >
        {keys.data?.some((k) => k.platform === m.platform)
          ? "Check access"
          : "Add provider"}
      </Link>
    );
  }
  return (
    <div className="relay compare compare-page">
      {location.state?.fromDirectory && (
        <button className="r-link compare-back" onClick={() => navigate(-1)}>
          <ChevronLeft />
          Back to providers
        </button>
      )}
      <div className="r-line compare-heading">
        <h1>Compare models</h1>
        <button className="r-link compare-help" onClick={() => setShow("help")}>
          <Info />
          How scores work
        </button>
      </div>
      <section className="c-index" aria-label="Intelligence ranking settings">
        <div>
          <strong>Intelligence ranking</strong>
          <small>Choose one score to rank models on the same scale.</small>
        </div>
        <label>
          <select
            aria-label="Intelligence ranking"
            value={index}
            disabled={saving || !rows.length}
            onChange={(e) => changeIndex(e.target.value)}
          >
            <option value="epoch">Epoch Capabilities Index</option>
            <option value="aa">Artificial Analysis</option>
          </select>
        </label>
        <span className="c-index-note">Also used by automatic selection</span>
      </section>
      <div className="c-sort compare-ranking">
        <div className="c-segment" role="group" aria-label="Sort models by">
          {sorts.map((v) => (
            <button
              key={v}
              aria-pressed={mode === v}
              onClick={() => setMode(v)}
            >
              {v}
            </button>
          ))}
        </div>
        {strategies[mode] && (
        <button
          className="r-btn c-auto"
          onClick={apply}
          disabled={
            saving ||
            !routing.data ||
            routing.data.strategy === strategies[mode]
          }
        >
          {routing.data?.strategy === strategies[mode] ? (
            <>
              <Check />
              Used by auto
            </>
          ) : saving ? (
            "Saving…"
          ) : (
            "Use " + mode.toLowerCase() + " for auto"
          )}
        </button>
        )}
      </div>
      <p className="c-hint">
        {mode === "Intelligence"
          ? "Higher scores rank first. If a model has no result on the chosen test, its result on another test is shown and ranked by percentile."
          : mode === "Speed"
            ? "Tokens per second measures how quickly a model writes."
            : mode === "Usage"
              ? "Most free coding prompts a day first. A prompt is about 15 requests."
              : mode === "Smart + usage"
                ? "Intelligence (60%) and free usage (40%) together, so a smart model that runs out fast ranks lower."
                : "Intelligence and speed count equally. Missing scores appear last."}{" "}
        {mode === "Usage" || mode === "Smart + usage"
          ? "Estimates from published limits."
          : "Your provider’s speed may vary."}
      </p>
      <div className="r-tools compare-filters">
        <label>
          <Search />
          <input
            aria-label="Find models"
            placeholder="Search models"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label="Clear search" onClick={() => setQuery("")}>
              <X />
            </button>
          )}
        </label>
        <div>
          <select
            aria-label="Provider"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="">All providers</option>
            {choices.map((p) => (
              <option key={p.value} value={p.value}>
                {name(p)}
              </option>
            ))}
          </select>
          <select
            aria-label="Availability"
            value={scope}
            onChange={(e) => setScope(e.target.value)}
          >
            <option value="ready">Available to me</option>
            <option value="all">All models</option>
            <option value="rated">With intelligence scores</option>
            <option value="both">Both scores available</option>
            <option value="tools">Supports tools</option>
            <option value="live">Live additions</option>
          </select>
        </div>
      </div>
      <div className="c-summary" aria-live="polite">
        <span>
          {list.length} {list.length === 1 ? "listing" : "listings"}
        </span>
        <span>
          {list.filter((m) => !!m.measured?.quality).length} with a score
        </span>
        <span>
          {list.filter((m) => !!m.measured?.speed).length} with speed data
        </span>
        <span className="c-score-date">
          {info.data
            ? (info.data.stale ? "Saved · " : "Updated · ") + info.data.date
            : info.isError
              ? "Score date unavailable"
              : "Loading scores…"}
        </span>
      </div>
      {models.isError || keys.isError ? (
        <button className="r-link" onClick={() => client.invalidateQueries()}>
          Couldn’t load models. Retry
        </button>
      ) : models.isLoading ? (
        <p>Loading models…</p>
      ) : !list.length ? (
        <p>
          {scope === "ready" &&
          !!keys.data?.length &&
          accountIssue(keys.data) ? (
            <>
              {accountIssue(keys.data)}.{" "}
              <Link className="r-link" to="/keys">
                Review accounts
              </Link>
              {" · "}
            </>
          ) : scope === "ready" && !keys.data?.some((k) => k.enabled) ? (
            <>
              No providers connected.{" "}
              <Link className="r-link" to="/providers">
                Browse providers
              </Link>
              {" · "}
            </>
          ) : (
            "No models match. "
          )}
          <button
            className="r-link"
            onClick={() => {
              setScope("all");
              setPlatform("");
              setQuery("");
            }}
          >
            Show all models
          </button>
        </p>
      ) : (
        <>
          <div className="c-row c-label" role="row">
            <span />
            <span>Model and provider</span>
            <span>Intelligence score</span>
            <span>Speed</span>
            <span>Free usage</span>
            <span>Context</span>
            <span />
          </div>
          {list.slice(0, limit).map((m) => {
            const selected = picks.includes(m.modelDbId!);
            return (
              <div className="c-row" role="row" key={m.modelDbId}>
                <input
                  type="checkbox"
                  className="c-select"
                  aria-label={"Compare " + m.displayName + " on " + m.platform}
                  checked={selected}
                  disabled={!selected && picks.length >= 3}
                  onChange={() =>
                    setPicks(
                      selected
                        ? picks.filter((x) => x !== m.modelDbId)
                        : [...picks, m.modelDbId!],
                    )
                  }
                />
                <button
                  className="c-name"
                  onClick={() => setShow(String(m.modelDbId))}
                >
                  <Mark p={provider(m)} />
                  <span>
                    <b>{title(m)}</b>
                    <small>{name(provider(m))}</small>
                    {m.live && <span className="c-model-tag">New</span>}
                    {m.supportsTools && (
                      <span className="c-model-tag">Tools</span>
                    )}
                  </span>
                </button>
                <Metric p={m.measured?.quality} axis="quality" />
                <Metric
                  p={m.measured?.speed}
                  axis="speed"
                  maxSpeed={listSpeed}
                />
                <UsageCell m={m} compact />
                <span className="c-context">
                  {m.contextWindow?.toLocaleString() ?? "—"}
                </span>
                <button
                  className="r-link"
                  aria-label={"Details for " + m.displayName}
                  onClick={() => setShow(String(m.modelDbId))}
                >
                  <ChevronRight />
                </button>
              </div>
            );
          })}
          {list.length > limit && (
            <button
              className="r-link r-more"
              onClick={() => setLimit(limit + 30)}
            >
              Show more models
            </button>
          )}
        </>
      )}
      <Sources />
      {selected.length > 0 && (
        <div className="c-dock">
          <span>{selected.length} of 3 selected</span>
          <button className="r-link" onClick={() => setPicks([])}>
            Clear
          </button>
          <button
            className="r-btn primary"
            disabled={selected.length < 2}
            onClick={() => setShow("side")}
          >
            Compare
          </button>
        </div>
      )}
      <Dialog
        open={!!show}
        onOpenChange={(v) => {
          if (!v) setShow("");
        }}
      >
        <DialogPopup
          className="relay r-dialog"
          maxWidth={show === "side" ? "max-w-4xl" : "max-w-xl"}
        >
          <div className="r-line">
            <DialogTitle>
              {show === "help"
                ? "How scores work"
                : show === "side"
                  ? "Side by side"
                  : "Model details"}
            </DialogTitle>
            <DialogClose aria-label="Close">
              <X />
            </DialogClose>
          </div>
          {show === "help" ? (
            <>
              <h3>Intelligence</h3>
              <p>
                Epoch and Artificial Analysis each combine several tests into
                one score. Choose one above to rank every model on the same
                scale. “Top 10%” means the model scored in the highest tenth of
                that test’s results. Missing scores stay unranked.
              </p>
              <p>
                Select up to three models to see both scores side by side.
                Compare numbers within the same index only.
              </p>
              <h3>Speed</h3>
              <p>
                Speed is measured in tokens per second. Relay uses Artificial
                Analysis first, then a measurement for this provider. If neither
                is available, it uses the median across providers or OpenRouter
                data. Speed bars compare models with the fastest result in this
                list. Your free plan may be slower.
              </p>
              <h3>Free usage</h3>
              <p>
                Free usage shows how far this model goes on this provider’s free
                plan. A coding agent sends about 15 requests per prompt, and
                each one resends the conversation. Relay turns the published
                limit into coding prompts a day: Plenty is 30 or more, Good 10
                or more, Some 3 or more, and Little is fewer than 3. Slow means
                1–2 requests a minute. Unknown means the provider doesn’t publish
                a limit. These are estimates, not your account balance.
              </p>
              <h3>Missing results</h3>
              <p>
                Models without a published score appear last. Context is how
                much text a model can handle at once. Tool support lets a model
                take actions through a connected app.
              </p>
              <h3>Automatic selection</h3>
              <p>
                Intelligence or speed can guide future automatic requests. Relay
                also checks reliability, remaining limits and your routing
                rules. Your app may use a different provider offering the same
                model.
              </p>
              <Sources />
            </>
          ) : (
            <div className="c-cards">
              {details.map((m) => (
                <div key={m.modelDbId}>
                  <Mark p={provider(m)} />
                  <h3>{title(m)}</h3>
                  <small>{name(provider(m))}</small>
                  <h3>Epoch</h3>
                  <Metric p={m.measured?.epoch} axis="quality" detail />
                  <h3>Artificial Analysis</h3>
                  <Metric p={m.measured?.aa} axis="quality" detail />
                  {m.measured?.coding && (
                    <>
                      <h3>Arena Coding</h3>
                      <Metric p={m.measured.coding} axis="quality" detail />
                    </>
                  )}
                  {m.measured?.components &&
                    componentOrder.some((k) => m.measured!.components![k]) && (
                      <>
                        <h3>Single-test scores</h3>
                        <p>
                          One test at a time, under its own name. These never
                          stand in for the AA or Epoch index above.
                        </p>
                        {componentOrder
                          .filter((k) => m.measured!.components![k])
                          .map((k) => (
                            <div key={k}>
                              <h3>{labels[k]}</h3>
                              <Metric
                                p={m.measured!.components![k]}
                                axis="quality"
                                detail
                              />
                            </div>
                          ))}
                      </>
                    )}
                  {specialist(m) && (
                    <>
                      <h3>Specialist test</h3>
                      <a
                        className="r-link"
                        href={specialist(m)![2]}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {specialist(m)![0]} · {specialist(m)![1]}{" "}
                        <ArrowUpRight />
                      </a>
                    </>
                  )}
                  <h3>Speed</h3>
                  <Metric
                    p={m.measured?.speed}
                    axis="speed"
                    maxSpeed={detailSpeed}
                    detail
                  />
                  <h3>Free usage on this provider</h3>
                  <UsageCell m={m} />
                  <h3>Capabilities</h3>
                  <p>
                    {m.contextWindow
                      ? m.contextWindow.toLocaleString() + " tokens"
                      : "Unknown context"}
                    <br />
                    {m.supportsTools ? "Tool support" : "Tools unconfirmed"}
                    <br />
                    {m.supportsVision
                      ? "Can read images"
                      : "Images unconfirmed"}
                  </p>
                  {action(m)}
                  {provider(m).url && (
                    <a
                      target="_blank"
                      rel="noreferrer"
                      className="r-link"
                      href={provider(m).url}
                    >
                      Provider site <ArrowUpRight />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </DialogPopup>
      </Dialog>
    </div>
  );
}
