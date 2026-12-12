import { activityPoints, type Hour } from "./activityPoints";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Copy,
  Layers,
  Monitor,
  Plug,
  Settings2,
  KeyRound,
} from "lucide-react";
import { apiFetch } from "@/lib/api";
import { toast } from "@/lib/toast";
import { useData } from "./Relay";
import "./workspace.css";
export function Connect({
  count,
  checking,
  issue,
}: {
  count: number;
  checking: boolean;
  issue: string;
}) {
  const [protocol, set] = useState("OpenAI");
  const [busy, change] = useState(false);
  async function copy(value?: string) {
    change(true);
    try {
      const text =
        value ??
        (await apiFetch<{ apiKey: string }>("/api/settings/api-key")).apiKey;
      if (!text) throw Error();
      await navigator.clipboard.writeText(text);
      toast.success(value ? "Copied" : "Local key copied. Keep it private.");
    } catch {
      toast.error(
        "Couldn’t copy. Check clipboard access or open Accounts & keys.",
      );
    } finally {
      change(false);
    }
  }
  const fields = [
    ["Server address", location.origin + (protocol === "OpenAI" ? "/v1" : "")],
    ["Local API key", undefined],
    ["Model", "auto"],
  ];
  return (
    <section className="connect-page">
      {!checking && issue && (
        <Link className="setup-warning" to="/keys">
          <Layers />
          {issue} · Review accounts
          <ChevronRight />
        </Link>
      )}
      {!checking && !count && (
        <Link className="setup-warning" to="/providers">
          <Layers /> Choose a provider before sending requests <ChevronRight />
        </Link>
      )}
      <div className="r-line">
        <h2>Connection settings</h2>
        <div className="ws-picker">
          {["OpenAI", "Anthropic"].map((label) => (
            <button
              aria-pressed={protocol === label}
              onClick={() => set(label)}
              key={label}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <p>
        Choose the format your app supports. Copy these settings into that app.
      </p>
      <div className="copy-list">
        {fields.map(([label, value]) => (
          <div className="copy-line" key={label}>
            <span>{label}</span>
            <code>{value ?? "••••••••••••••••"}</code>
            <button
              disabled={busy}
              className="r-btn"
              aria-label={"Copy " + label}
              onClick={() => copy(value)}
            >
              <Copy /> Copy
            </button>
          </div>
        ))}
      </div>
      <small>
        Keep Relay running on this Mac. Anyone with your local key and access to
        Relay can use your providers.
      </small>
      <div className="ws-list">
        <Link to="/agents">
          <Plug />
          <span>
            Coding assistants
            <small>Setup instructions for OpenCode and other tools</small>
          </span>
          <ChevronRight />
        </Link>
        <Link to="/keys?tab=apiKey">
          <KeyRound />
          <span>
            Manage the local key
            <small>View or replace the key used by your apps</small>
          </span>
          <ChevronRight />
        </Link>
        <Link to="/models/chat">
          <Settings2 />
          <span>
            Automatic selection<small>Choose which models Relay can use</small>
          </span>
          <ChevronRight />
        </Link>
      </div>
    </section>
  );
}
function History({ range }: { range: string }) {
  const series = useData<Hour[]>(
    "analytics/timeline?range=" + range + "&interval=hour&tzOffset=0",
  );
  const points = useMemo(
    () => activityPoints(series.data ?? [], range),
    [series.data, range, series.dataUpdatedAt],
  );
  const [hover, setHover] = useState<number | null>(null);
  const [focus, setFocus] = useState<number | null>(null);
  if (series.isPending) return <p>Loading activity…</p>;
  if (series.isError)
    return (
      <button className="r-link" onClick={() => series.refetch()}>
        Retry loading activity
      </button>
    );
  const details = (
    <Link to="/analytics" state={{ range }} className="r-link">
      Usage details <ChevronRight />
    </Link>
  );
  if (!series.data.length)
    return (
      <>
        <div className="no-activity">No requests in this period</div>
        <div className="ws-bottom">{details}</div>
      </>
    );
  const totals = points.reduce(
    (a, p) => ({
      success: a.success + p.success,
      fail: a.fail + p.fail,
      other: a.other + Math.max(0, p.requests - p.success - p.fail),
    }),
    { success: 0, fail: 0, other: 0 },
  );
  const current = hover ?? focus;
  const bar = current == null ? undefined : points[current];
  const description = (p: (typeof points)[number]) =>
    p.requests.toLocaleString() +
    (p.requests === 1 ? " request" : " requests") +
    ", " +
    p.fail.toLocaleString() +
    " failed" +
    (p.requests - p.success - p.fail > 0
      ? ", " + (p.requests - p.success - p.fail).toLocaleString() + " canceled"
      : "");
  const active = points.flatMap((p, i) => (p.requests ? [i] : []));
  const max = Math.max(1, ...points.map((x) => x.requests));
  return (
    <div className="ws-chart">
      <div
        className="ws-columns"
        role="group"
        aria-label="Request activity"
        onPointerLeave={() => setHover(null)}
      >
        {points.map((p, i) => (
          <div
            key={p.key}
            role="img"
            aria-label={p.label + " · " + description(p)}
            tabIndex={i === active[0] ? 0 : -1}
            onFocus={() => setFocus(i)}
            onBlur={() => setFocus(null)}
            onPointerEnter={() => setHover(i)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setHover(null);
                setFocus(null);
                return;
              }
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
                return;
              e.preventDefault();
              const target =
                e.key === "Home"
                  ? active[0]
                  : e.key === "End"
                    ? active.at(-1)
                    : e.key === "ArrowRight"
                      ? active.find((x) => x > i)
                      : [...active].reverse().find((x) => x < i);
              setHover(null);
              if (target != null)
                (
                  e.currentTarget.parentElement?.children[target] as HTMLElement
                )?.focus();
            }}
            data-selected={i === current || undefined}
          >
            <i style={{ height: (p.requests * 100) / max + "%" }}>
              <b style={{ height: (p.fail * 100) / (p.requests || 1) + "%" }} />
              <em
                style={{
                  height:
                    (Math.max(0, p.requests - p.success - p.fail) * 100) /
                      (p.requests || 1) +
                    "%",
                }}
              />
            </i>
          </div>
        ))}
        {bar && (
          <output
            className="ws-hint"
            style={{
              left:
                "clamp(min(115px, 50%), " +
                ((current! + 0.5) * 100) / points.length +
                "%, max(50%, 100% - 115px))",
            }}
          >
            <strong>{bar.label}</strong>
            {description(bar)}
          </output>
        )}
      </div>
      <small>
        <span>{points[0].label}</span>
        <span>Now</span>
      </small>
      <div className="ws-bottom">
        <div className="ws-legend">
          <span>{totals.success.toLocaleString()} successful</span>
          <span>{totals.fail.toLocaleString()} failed</span>
          {totals.other > 0 && (
            <span>{totals.other.toLocaleString()} canceled</span>
          )}
        </div>
        {details}
      </div>
    </div>
  );
}
export function Overview({
  count,
  issues,
  loading,
  error,
  range,
  setRange,
  summary,
}: {
  count: number;
  issues: number;
  loading: boolean;
  error: boolean;
  range: string;
  setRange: (v: string) => void;
  summary?: {
    totalRequests: number;
    totalInputTokens: number;
    totalOutputTokens: number;
    successRate: number;
  };
}) {
  const calls = summary?.totalRequests;
  return (
    <>
      <section className="connection-flow">
        <Link to="/connect">
          <Monitor />
          <span>
            Your apps<small>Connection settings</small>
          </span>
        </Link>
        <ArrowRight />
        <Link to="/models/chat">
          <img width="34" src="/favicon.svg" alt="" />
          <span>
            Relay<small>{error ? "Check connection" : "On this Mac"}</small>
          </span>
        </Link>
        <ArrowRight />
        <Link to={count > 0 && issues === count ? "/keys" : "/providers"}>
          <Layers />
          <span>
            Providers
            <small>
              {loading
                ? "Checking…"
                : error
                  ? "Check providers"
                  : count
                    ? issues === count
                      ? "Check accounts"
                      : count + " enabled"
                    : "None connected"}
            </small>
          </span>
        </Link>
      </section>
      {!count && !loading && !error && (
        <section className="first-provider">
          <div>
            <h2>Choose your first provider</h2>
            <p>Compare free plans or get started with one that needs no key.</p>
          </div>
          <Link className="r-btn primary" to="/providers">
            Browse providers
          </Link>
        </section>
      )}
      <section className="ws-activity">
        <div className="r-line">
          <h2>Activity</h2>
          <div className="ws-picker">
            {Object.entries({
              "24h": "24 hours",
              "7d": "7 days",
              "30d": "30 days",
            }).map(([v, label]) => (
              <button
                key={v}
                aria-pressed={range === v}
                onClick={() => setRange(v)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="ws-readings">
          <Link to="/history" state={{ range }}>
            Requests<b>{calls?.toLocaleString() ?? "—"}</b>
          </Link>
          <Link to="/analytics" state={{ range }}>
            Tokens used
            <b>
              {summary
                ? (
                    summary.totalInputTokens + summary.totalOutputTokens
                  ).toLocaleString()
                : "—"}
            </b>
          </Link>
          <Link to="/history" state={{ range }}>
            Success rate<b>{calls ? summary!.successRate + "%" : "—"}</b>
          </Link>
        </div>
        <History range={range} key={range} />
      </section>
      {count > 0 && (
        <div className="r-line">
          <h2>Enabled providers</h2>
          <Link className="r-link" to="/limits">
            Combined limits <ChevronRight />
          </Link>
        </div>
      )}
    </>
  );
}
