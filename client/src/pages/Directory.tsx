import {
  signupPick,
  specialist,
  evidenceNote,
  comparePicks,
  accessLabel,
  scoreLabel,
  type SignupPick,
} from "./signupOrder";
import { accountIssue } from "./availability";
import type { ApiKey } from "../../../shared/types";
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BadgeHelp,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Coins,
  Gauge,
  Infinity as Infinite,
  Search,
  SlidersHorizontal,
  Timer,
  X,
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Mark, name, type Model, type Provider } from "./Relay";
import { terms, modelTerms } from "./providerTerms";
import { budgetText, compact, metrics } from "./allowance";
import "./directory.css";
type Rule = ReturnType<typeof terms>;
type Row = {
  p: Provider;
  list: Model[];
  pinned: boolean;
  modelQuery?: string;
  pending?: number;
  rule: Rule;
  stats: ReturnType<typeof metrics>;
  accounts: ApiKey[];
};
const icons = {
  rate: Timer,
  tokens: Gauge,
  credits: Coins,
  unknown: BadgeHelp,
  unlimited: Infinite,
};
const measures = [
  "Featured",
  "Intelligence",
  "Speed",
  "Monthly tokens",
  "Requests/day",
  "Requests/min",
  "Models",
  "Name",
] as const;
type Sort = (typeof measures)[number];
function amount(row: Row, mode: Sort) {
  const { stats, rule } = row;
  switch (mode) {
    case "Intelligence":
      return stats.Intelligence;
    case "Speed":
      return stats.Speed;
    case "Monthly tokens":
      return rule.tokens ?? 0;
    case "Requests/day":
      return rule.daily ?? 0;
    case "Requests/min":
      return rule.rpm ?? 0;
    case "Models":
      return stats.Models;
    default:
      return 0;
  }
}
function display(row: Row, mode: Sort) {
  const v = amount(row, mode);
  if (mode === "Intelligence")
    return v >= 0
      ? (row.stats.index === "epoch" ? "Epoch " : "AA ") + Number(v.toFixed(2))
      : "";
  if (!v) return "";
  if (mode === "Monthly tokens")
    return "≈ " + budgetText({ low: v, high: row.rule.high || v });
  if (mode === "Speed") return compact(v) + " tokens/s";
  return v.toLocaleString();
}
const explanation: Record<Sort, string> = {
  Featured: "A selection of providers for coding, followed by the full list.",
  Name: "Providers in alphabetical order.",
  Intelligence:
    "Highest score per provider, with the allowance for that model or account.",
  Speed:
    "Best model benchmark in tokens per second. Open Models to see the source.",
  "Monthly tokens":
    "Estimated tokens per month, sorted by the lower estimate. Daily allowances use 30 days.",
  "Requests/day":
    "Daily request limits. A missing figure does not mean unlimited use.",
  "Requests/min":
    "Requests per minute. Providers with variable limits have no fixed ranking.",
  Models: "Number of models matching your filters.",
};
export function RuleLabel({ rule }: { rule: Rule }) {
  const Icon = icons[rule.kind] ?? BadgeHelp;
  return (
    <span className={"rule-label " + rule.kind}>
      <span>
        <Icon aria-hidden />
        {rule.headline}
      </span>
      <small>{rule.detail}</small>
    </span>
  );
}
export function ProviderSummary({
  row,
  pick,
}: {
  row: Row;
  pick?: SignupPick;
}) {
  const { p, list } = row;
  const best =
    pick?.model ??
    list
      .filter((m) => m.measured?.quality)
      .sort(
        (a, b) => b.measured!.quality!.value - a.measured!.quality!.value,
      )[0];
  const rule = best ? modelTerms(best) : row.rule;
  return (
    <div className="provider-summary">
      <div className="r-item">
        <Mark p={p} />
        <RuleLabel rule={rule} />
      </div>
      <p>{rule.note}</p>
      {rule.source && (
        <a
          className="r-link"
          href={rule.source}
          target="_blank"
          rel="noreferrer"
        >
          Check provider terms <ArrowUpRight />
        </a>
      )}
      {pick && (
        <div className="why-pick">
          <strong>{pick.model.displayName}</strong>
          <small>{scoreLabel(pick.model) || evidenceNote(pick.model)}</small>
          {!pick.tests && specialist(pick.model) && (
            <a
              className="r-link"
              target="_blank"
              rel="noreferrer"
              href={specialist(pick.model)![2]}
            >
              {specialist(pick.model)![1]} · View test <ArrowUpRight />
            </a>
          )}
          <p>
            {pick.access} ·{" "}
            {pick.model.supportsTools
              ? "Supports coding tools"
              : "No confirmed tool support"}
          </p>
          <small>
            {pick.quality === null
              ? "No comparable score. Ranked by tools, usage and setup only. "
              : "Recommendation points · " +
                Number((pick.quality * 0.6).toFixed(1)) +
                "/60 model quality · "}{" "}
            {pick.allowance}/30 usage · {pick.setup}/10 setup
          </small>
        </div>
      )}
      {best && !pick && (
        <div className="standout">
          <small>
            Best of {list.filter((m) => m.measured?.quality).length} scored
          </small>
          <b>{best.displayName}</b>
          <span>
            {best.measured?.index === "epoch" ? "Epoch" : "AA"}{" "}
            {Number(best.measured?.quality?.value.toFixed(2))}
          </span>
        </div>
      )}
    </div>
  );
}
export function Directory({
  rows,
  indexName,
  changeIndex,
  open,
  search,
  setSearch,
  filter,
  setFilter,
  save,
  setup,
  loading,
  reviewCount,
  tools,
}: {
  rows: Row[];
  indexName: "AA" | "Epoch";
  changeIndex: (index: "aa" | "epoch") => void;
  open: (id: string, pick?: SignupPick) => void;
  search: string;
  setSearch: (q: string) => void;
  filter: string;
  setFilter: (f: string) => void;
  save: (p: Provider) => void;
  setup: (row: Row) => ReactNode;
  loading: boolean;
  reviewCount: number;
  tools: ReactNode;
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [restore] = useState(() => location.state?.directory);
  const [includeMissing, setIncludeMissing] = useState(
    restore?.includeMissing === true,
  );
  const [reverse, setReverse] = useState(restore?.reverse === true);
  useEffect(() => {
    if (loading || !restore?.provider) return;
    const frame = requestAnimationFrame(() => {
      const target = Array.from(
        document.querySelectorAll<HTMLButtonElement>(
          ".directory [data-provider]",
        ),
      ).find((e) => e.dataset.provider === restore.provider);
      if (target) {
        window.scrollTo(0, restore.scroll ?? 0);
        target.focus({ preventScroll: true });
        const rect = target.getBoundingClientRect();
        if (rect.top < 100 || rect.bottom > window.innerHeight)
          target.scrollIntoView({ block: "center" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [loading, restore]);
  const [preference, chooseSort] = useState<Sort>(() => {
    if (measures.includes(restore?.preference)) return restore.preference;
    try {
      return (
        measures.find(
          (m) => m === sessionStorage.getItem("relay-provider-sort"),
        ) ?? "Featured"
      );
    } catch {
      return "Featured";
    }
  });
  const reviewOnly = filter === "Review";
  const sort =
    reviewOnly && ["Featured", "Intelligence", "Speed"].includes(preference)
      ? "Models"
      : preference;
  function setSort(value: Sort) {
    setReverse(false);
    setIncludeMissing(false);
    chooseSort(value);
    try {
      sessionStorage.setItem("relay-provider-sort", value);
    } catch {
      /* Keep the in-memory choice. */
    }
  }
  const metric = ["Featured", "Name"].includes(sort)
    ? reviewOnly
      ? "Models"
      : "Intelligence"
    : sort;
  function headerSort(next: Sort) {
    if (next === sort) setReverse((v) => !v);
    else setSort(next);
  }
  const Direction = (sort === "Name") !== reverse ? ArrowUp : ArrowDown;
  const recommending = sort === "Featured";
  const picks = new Map(
    rows.map((r) => [r, recommending ? signupPick(r.p, r.list) : undefined]),
  );
  const ordered = [...rows].sort((a, b) => {
    if (recommending) {
      return (
        comparePicks(picks.get(a), picks.get(b)) ||
        name(a.p).localeCompare(name(b.p))
      );
    }
    const byName = name(a.p).localeCompare(name(b.p));
    if (sort === "Name") return reverse ? -byName : byName;
    const left = amount(a, sort),
      right = amount(b, sort);
    const missing = sort === "Intelligence" ? -1 : 0;
    if (left === missing || right === missing) return right - left || byName;
    return (reverse ? left - right : right - left) || byName;
  });
  const ranked = !["Name", "Featured", "Models"].includes(sort);
  const measuredRows = ranked
    ? ordered.filter((r) => display(r, sort))
    : ordered;
  const omitted = ordered.length - measuredRows.length;
  const sorted =
    includeMissing || search.trim() || !measuredRows.length
      ? ordered
      : measuredRows;
  const ranks = new Map(
    sorted
      .filter((r) => picks.get(r) && !r.accounts.length)
      .map((r, i) => [r, i + 1]),
  );
  const hasSearch = !!search.trim();
  const services = filter === "All" || (filter === "Chat" && hasSearch);
  const max = Math.max(1, ...sorted.map((r) => amount(r, metric)));
  const width = (r: Row) =>
    metric === "Intelligence"
      ? Math.max(0, ...r.list.map((m) => m.measured?.quality?.percentile ?? 0))
      : Math.min(100, (amount(r, metric) * 100) / max);

  const filters = [
    ["Chat", hasSearch ? "All matches" : "Chat providers"],
    ["Compare", "Score + limit"],
    ["All", "All services"],
    ["Added", "My providers"],
    ["Saved", "Saved"],
    ["Keyless", "No key needed"],
    ["Tools", "Coding tools"],
    ["rate", "Rate limited"],
    ["tokens", "Token allowance"],
    ["credits", "Credits"],
    ["unknown", "Limits unknown"],
    ["Review", "New models (" + reviewCount + ")"],
  ];
  return (
    <section className="directory">
      <div className="dir-controls">
        <label>
          <Search />
          <input
            aria-label="Search providers or models"
            placeholder="Search providers or models"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button aria-label="Clear search" onClick={() => setSearch("")}>
              <X />
            </button>
          )}
        </label>
        <select
          aria-label="Filter providers"
          value={filter}
          onChange={(e) => {
            setReverse(false);
            setIncludeMissing(false);
            if (e.target.value === "Compare") setSort("Intelligence");
            setFilter(e.target.value);
          }}
        >
          {filters.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
        <label className="dir-sort">
          <SlidersHorizontal />
          <select
            aria-label="Sort providers"
            value={sort}
            onChange={(e) => {
              if (e.target.value === "Featured" && filter === "Compare")
                setFilter("Chat");
              setSort(e.target.value as Sort);
            }}
          >
            {measures
              .filter(
                (s) =>
                  !reviewOnly ||
                  !["Featured", "Intelligence", "Speed"].includes(s),
              )
              .map((s) => (
                <option key={s} value={s}>
                  {reviewOnly && s === "Models"
                    ? "Sort by new models"
                    : s === "Featured"
                      ? "Recommended"
                      : "Sort by " + s.toLowerCase()}
                </option>
              ))}
          </select>
        </label>
      </div>
      {(metric === "Intelligence" || filter === "Compare") && (
        <div className="dir-test">
          <div
            className="ws-picker"
            role="group"
            aria-label="Compare intelligence scores"
          >
            {filter !== "Compare" && (
              <button
                aria-pressed={recommending}
                onClick={() => setSort("Featured")}
              >
                Recommended
              </button>
            )}
            <button
              aria-pressed={!recommending && indexName === "AA"}
              onClick={() => {
                changeIndex("aa");
                setSort("Intelligence");
              }}
            >
              Artificial Analysis
            </button>
            <button
              aria-pressed={!recommending && indexName === "Epoch"}
              onClick={() => {
                changeIndex("epoch");
                setSort("Intelligence");
              }}
            >
              Epoch
            </button>
          </div>
          {tools}
        </div>
      )}
      <div className="dir-caption">
        <span aria-live="polite">
          {loading
            ? "Checking providers…"
            : ranked && !hasSearch
              ? measuredRows.length + " of " + ordered.length + " ranked"
              : sorted.length +
                " " +
                (services
                  ? sorted.length === 1
                    ? "service"
                    : "services"
                  : sorted.length === 1
                    ? "provider"
                    : "providers")}
          {recommending &&
            !loading &&
            !!ranks.size &&
            " · " +
              ranks.size +
              " ranked · " +
              sorted.filter((r) => ranks.has(r) && picks.get(r)?.tests).length +
              " with comparable tests"}
          {!loading &&
            !recommending &&
            !ranked &&
            metric === "Intelligence" &&
            sorted.length > 0 &&
            " · " +
              sorted.filter((r) => r.stats.Intelligence >= 0).length +
              " with " +
              indexName +
              " scores"}
          {!!omitted && !!measuredRows.length && !hasSearch && (
            <button
              className="r-link"
              aria-pressed={includeMissing}
              onClick={() => setIncludeMissing((v) => !v)}
            >
              {includeMissing
                ? "Hide unranked"
                : "Show " + omitted + " unranked"}
            </button>
          )}
        </span>
        {metric !== "Intelligence" && filter !== "Compare" && tools}
      </div>
      {recommending && (
        <details className="dir-guide">
          <summary>How the order works</summary>
          <p>
            Try a provider without signing up first. Then compare accounts with
            coding tools. Models without confirmed tool support come last.
            Providers without comparable tests follow in a separate group,
            sorted by tool support, usage and setup. Specialist results are
            shown for context only. Existing accounts stay unranked.
          </p>
          <p>
            Within each group, the selected model earns up to 60 points for its
            average standing on available tests, 30 for free usage and 10 for
            easy setup. AA and Epoch measure general ability. Arena Coding
            reflects user preferences on coding tasks. Raw scores stay separate.
          </p>
          <p>
            Usage points are estimates. Tight daily or minute limits reduce
            them. A missing monthly cap never means unlimited use. Check the
            provider before sharing personal information or sending sensitive
            prompts.
          </p>
        </details>
      )}
      {sort !== "Featured" && !(reviewOnly && sort === "Models") && (
        <p className="dir-explain">{explanation[sort]}</p>
      )}
      {filter === "Review" && (
        <p>
          Open a provider to review new models. Confirm your free plan first.
        </p>
      )}
      {!!sorted.length && (
        <div className="dir-header">
          <button onClick={() => headerSort("Name")}>
            Provider
            {sort === "Name" && (
              <Direction aria-label={reverse ? "Descending" : "Ascending"} />
            )}
          </button>
          <span>Free allowance</span>
          <button onClick={() => headerSort(metric)}>
            {recommending
              ? "Suggested model"
              : reviewOnly && metric === "Models"
                ? "New models"
                : metric === "Intelligence"
                  ? "Best score"
                  : metric === "Speed"
                    ? "Best speed"
                    : metric}{" "}
            {sort === metric && (
              <Direction aria-label={reverse ? "Ascending" : "Descending"} />
            )}
          </button>
          <span>Access</span>
        </div>
      )}
      {sorted.map((r, i) => {
        const { p, rule, list, accounts, pinned } = r;
        const count = list.length;
        const chatModels = list.filter((m) => m.modelDbId);
        const scored = chatModels.filter((m) => m.measured?.quality).length;
        const pick = picks.get(r);
        const rank = ranks.get(r);
        const label = display(r, metric);
        const best = recommending
          ? pick?.model
          : metric === "Intelligence"
            ? list.find(
                (m) => m.measured?.quality?.value === r.stats.Intelligence,
              )
            : metric === "Speed"
              ? list.find((m) => m.measured?.speed?.value === r.stats.Speed)
              : undefined;
        const alternate = indexName === "AA" ? "Epoch" : "AA";
        const otherScore = list.some((m) =>
          indexName === "AA" ? m.measured?.epoch : m.measured?.aa,
        );
        const missing =
          r.pending && !count
            ? "Pending review"
            : !list.some((m) => m.modelDbId)
              ? count
                ? "No chat models"
                : "No chat listing"
              : metric === "Speed"
                ? "No speed data"
                : otherScore
                  ? alternate + " score only"
                  : "No " + indexName + " score";
        const toolCount = list.filter((m) => m.supportsTools).length;
        const desc = p.label.slice(name(p).length).replace(/^ *\(|\)$/g, "");
        const on = accounts.some((k) => k.enabled);
        const warning = accounts.length ? accountIssue(accounts) : "";
        const benefit =
          filter === "Review" || (!count && r.pending)
            ? r.pending + " to review"
            : count
              ? count +
                (r.modelQuery
                  ? count === 1
                    ? " match"
                    : " matches"
                  : count === 1
                    ? " model"
                    : " models") +
                (toolCount ? " · " + toolCount + " with tools" : "")
              : desc || "View details";
        return (
          <div key={p.value} className={"dir-row" + (on ? " connected" : "")}>
            {recommending &&
              !!rank &&
              !pick?.tests &&
              (i === 0 || !!picks.get(sorted[i - 1])?.tests) && (
                <div className="dir-section">
                  No comparable test · ranked by tools, usage and setup
                </div>
              )}
            {recommending &&
              !!rank &&
              !!pick?.tests &&
              (i === 0 ||
                (picks.get(sorted[i - 1])?.access === "No signup" &&
                  pick?.access !== "No signup") ||
                (picks.get(sorted[i - 1])?.model.supportsTools &&
                  !pick?.model.supportsTools)) && (
                <div className="dir-section">
                  {!pick?.model.supportsTools
                    ? "Chat only or tools unconfirmed"
                    : pick.access === "No signup"
                      ? "Try first · no signup"
                      : "Accounts to consider"}
                </div>
              )}
            {recommending &&
              !rank &&
              !accounts.length &&
              i > 0 &&
              ranks.has(sorted[i - 1]) && (
                <div className="dir-section">
                  More services · no ranked model
                </div>
              )}
            <button
              aria-label={(pinned ? "Unsave " : "Save ") + name(p)}
              aria-pressed={pinned}
              className="dir-save"
              onClick={() => save(p)}
            >
              <Bookmark fill={pinned ? "currentColor" : "none"} />
            </button>
            <button
              className="dir-main"
              data-provider={p.value}
              onClick={() => {
                // Save only this history entry so a fresh sidebar visit starts clean.
                navigate(location.pathname + location.search, {
                  replace: true,
                  state: {
                    directory: {
                      search,
                      filter,
                      preference,
                      reverse,
                      includeMissing,
                      indexName,
                      provider: p.value,
                      scroll: window.scrollY,
                    },
                  },
                });
                open(p.value, pick);
              }}
            >
              <span className="dir-provider">
                {rank ? (
                  <span className="dir-rank" aria-label={"Rank " + rank}>
                    #{rank}
                  </span>
                ) : (
                  <Mark p={p} />
                )}
                <span>
                  <b>{name(p)}</b>
                  {on && !warning && <CheckCircle2 aria-label="Connected" />}
                  {warning && <small className="dir-warning">{warning}</small>}
                  <small>
                    {recommending && chatModels.length
                      ? (on ? "Connected" : accessLabel(p)) +
                        (pick?.model.supportsTools
                          ? " · Tools"
                          : pick || !toolCount
                            ? " · No tools"
                            : "")
                      : metric === "Intelligence" &&
                          !reviewOnly &&
                          chatModels.length &&
                          !r.modelQuery
                        ? scored +
                          " of " +
                          chatModels.length +
                          " scored" +
                          (toolCount ? " · " + toolCount + " with tools" : "")
                        : benefit}
                  </small>
                </span>
              </span>
              <RuleLabel rule={best ? modelTerms(best) : rule} />
              <span className="dir-measure">
                {recommending && pick ? (
                  <>
                    <b className="dir-choice">
                      {pick.model.displayName.replace(/ \([^()]+\)$/, "")}
                    </b>
                    <small title={scoreLabel(pick.model)}>
                      {scoreLabel(pick.model).split(" · ")[0] ||
                        (list.some(specialist) && !specialist(pick.model)
                          ? "Other models tested"
                          : evidenceNote(pick.model))}
                      {pick.tests > 1 ? " · " + pick.tests + " tests" : ""}
                    </small>
                  </>
                ) : label ? (
                  <>
                    <b>{label}</b>
                    {best && (
                      <small className="dir-winner" title={best.displayName}>
                        {best.displayName.replace(/ \([^()]+\)$/, "")}
                      </small>
                    )}
                    <span
                      className="dir-meter"
                      title={
                        metric === "Intelligence"
                          ? "Compared with all measured models"
                          : "Compared with the largest value in this list"
                      }
                    >
                      <i
                        style={{
                          width: width(r) + "%",
                        }}
                      />
                    </span>
                  </>
                ) : (
                  <small>
                    {["Speed", "Intelligence"].includes(metric)
                      ? missing
                      : "No figure"}
                  </small>
                )}
              </span>
              <ChevronRight className="dir-chevron" />
            </button>
            {setup(r)}
          </div>
        );
      })}
      {!sorted.length && !loading && (
        <div className="dir-empty">
          <Search />
          <h2>
            {search.trim()
              ? "No matching providers"
              : filter === "Saved"
                ? "No saved providers"
                : filter === "Added"
                  ? "No providers added"
                  : "No matching providers"}
          </h2>
          <p>
            {!search.trim() && filter === "Saved"
              ? "Use the bookmark beside a provider to save it here."
              : "Try another name or clear the filters."}
          </p>
          <button
            className="r-btn"
            onClick={() => {
              setSearch("");
              setFilter("All");
            }}
          >
            Show all services
          </button>
        </div>
      )}
      <Link className="r-link" to="/keys">
        Manage accounts and keys <ChevronRight />
      </Link>
    </section>
  );
}
