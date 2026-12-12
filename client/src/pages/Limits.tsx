import { accountIssue } from "./availability";
import { Link } from "react-router-dom";
import { Gauge } from "lucide-react";
import { useMemo, useState } from "react";
import {
  buildPool,
  summarizePools,
  type Pool,
  type Group,
  type Usage,
} from "./limitPools";
import {
  metricLabel,
  compact,
  modes,
  type Mode,
  budgetText,
} from "./allowance";

import "./limits.css";

export function Sorter({
  mode,
  change,
  providers = false,
}: {
  mode: Mode;
  change: (v: Mode) => void;
  providers?: boolean;
}) {
  return (
    <div className="sorts" role="group" aria-label="Sort by">
      {modes
        .filter((k) => providers || (k !== "Models" && k !== "Requests/day"))
        .map((k) => (
          <button
            key={k}
            type="button"
            aria-pressed={mode === k}
            onClick={() => change(k)}
          >
            {k}
          </button>
        ))}
    </div>
  );
}

function dailyAllowance(pool: Pool) {
  return pool.terms.daily ?? 0;
}
function minuteAllowance(pool: Pool) {
  return pool.terms.rpm ?? 0;
}

function poolSort(a: Pool, b: Pool, mode: Mode) {
  return b.stats[mode] - a.stats[mode] || a.label.localeCompare(b.label);
}

function UsageBar({ pool }: { pool: Pool }) {
  const allowance = pool.stats.low;
  if (!allowance) return null;
  const percent = Math.min(100, (pool.used / allowance) * 100);
  return (
    <span
      className="l-track"
      role="meter"
      aria-label={pool.label + " of estimated monthly token allowance used"}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(percent)}
    >
      <span style={{ width: percent + "%" }} />
    </span>
  );
}

export function Limits({
  groups,
  usage,
  balances,
  loading,
}: {
  groups: Group[];
  usage: Usage[];
  balances: () => void;
  loading: boolean;
}) {
  const [mode, setMode] = useState<Mode>("Budget");
  const usageById = useMemo(
    () => new Map(usage.map((row) => [row.modelDbId, row])),
    [usage],
  );
  const pools = useMemo(
    () =>
      groups
        .map((group) => buildPool(group, usageById))
        .filter((pool) => pool.active.length > 0)
        .sort((a, b) => poolSort(a, b, mode)),
    [groups, usageById, mode],
  );
  const {
    known,
    minEstimate,
    maxEstimate,
    remaining,
    budgetedUsage,
    totalUsed,
  } = summarizePools(pools);
  const palette = [
    "#076ad2",
    "#20857d",
    "#ac5f18",
    "#8c5fbe",
    "#b44769",
    "#518434",
  ];
  const poolColor = (pool: Pool) =>
    palette[
      known
        .map((p) => p.id)
        .sort()
        .indexOf(pool.id) % palette.length
    ];

  const rateLimited = pools.filter(
    (pool) =>
      pool.terms.kind === "rate" ||
      dailyAllowance(pool) > 0 ||
      minuteAllowance(pool) > 0,
  );

  if (loading) {
    return <p className="l-loading">Loading your connected provider limits…</p>;
  }

  if (!pools.length) {
    return (
      <section className="l-empty">
        <span className="l-empty-mark" aria-hidden="true">
          <Gauge size={18} />
        </span>
        <h2>
          {groups.length ? "No active models yet" : "No providers connected"}
        </h2>
        <p>
          {groups.length
            ? "Choose which connected models Relay can use to see their limits here."
            : "Connect a provider to see its models, limits and monthly usage here."}
        </p>
        <Link
          className="r-btn primary"
          to={groups.length ? "/models/chat" : "/providers"}
        >
          {groups.length ? "Choose models" : "Browse providers"}
        </Link>
      </section>
    );
  }

  return (
    <div className="l-limits">
      <section className="l-summary" aria-labelledby="l-summary-title">
        <div className="l-summary-heading">
          <div>
            <h2 id="l-summary-title">Limits at a glance</h2>
            <p>
              One estimate per provider. Daily limits are projected over 30
              days.
            </p>
          </div>
          <button className="r-btn" type="button" onClick={balances}>
            Provider balances
          </button>
        </div>

        <div className="l-kpis">
          <div className="l-kpi l-kpi-primary">
            <span>Monthly token estimate</span>
            <strong>
              {minEstimate
                ? "≈ " + budgetText({ low: minEstimate, high: maxEstimate })
                : "No token estimate"}
            </strong>
            <small>
              {known.length
                ? "Across " +
                  known.length +
                  (known.length === 1 ? " provider" : " providers")
                : "Rate limits can still apply"}
            </small>
          </div>
          <div className="l-kpi">
            <span>Used this month</span>
            <strong>{compact(totalUsed)} tokens</strong>
            <small>Enabled accounts · UTC</small>
          </div>
          <div className="l-kpi">
            <span>Request limits</span>
            <strong>{rateLimited.length}</strong>
            <small>
              {rateLimited.length === 1 ? "provider" : "providers"} with a
              request limit
            </small>
          </div>
        </div>

        {minEstimate > 0 && (
          <div
            className="l-total-visual"
            aria-label="Estimated monthly token allowances by provider"
          >
            {known.map((pool) => (
              <span
                key={pool.id}
                title={
                  pool.label + " · " + budgetText(pool.stats) + " tokens/month"
                }
                style={{ flex: pool.stats.low, background: poolColor(pool) }}
              />
            ))}
          </div>
        )}
        {!!known.length && (
          <div className="pool-key">
            {known.map((pool) => (
              <span key={pool.id}>
                <i style={{ background: poolColor(pool) }} />
                {pool.label} <b>{budgetText(pool.stats)}</b>
              </span>
            ))}
          </div>
        )}
        <div className="l-summary-foot">
          {known.length > 0 && (
            <span>
              {compact(budgetedUsage)} tokens used on these plans · ≈{" "}
              {compact(remaining)} left at the low estimate
            </span>
          )}
          <span>Only usage through Relay is tracked.</span>
        </div>
      </section>

      <section className="l-section" aria-labelledby="l-provider-title">
        <div className="l-section-heading">
          <div>
            <h2 id="l-provider-title">By provider</h2>
            <p>Plan estimates stay visible during temporary limits.</p>
          </div>
          <Sorter mode={mode} change={setMode} providers />
        </div>

        <div className="l-provider-list">
          {pools.map((pool) => {
            const daily = dailyAllowance(pool);
            // NVIDIA's free endpoints have model and demand dependent limits.
            // Avoid presenting one model's RPM as a provider-wide promise.
            const minute = pool.id === "nvidia" ? 0 : minuteAllowance(pool);
            const tokenBudget = pool.stats.low > 0;
            const kind = pool.terms.kind;
            const label = tokenBudget
              ? "Estimated monthly tokens"
              : pool.terms.headline;
            const amount = tokenBudget
              ? budgetText(pool.stats) + " tokens/month"
              : pool.terms.detail;
            const requestCap = [
              minute ? minute.toLocaleString("en-US") + " requests/min" : "",
              daily ? daily.toLocaleString("en-US") + " requests/day" : "",
            ]
              .filter(Boolean)
              .join(" · ");
            return (
              <article className="l-provider" key={pool.id}>
                <div className="l-provider-main">
                  <span
                    className={
                      "l-status " +
                      (tokenBudget
                        ? "l-status-blue"
                        : kind === "unknown"
                          ? "l-status-muted"
                          : "l-status-amber")
                    }
                    aria-hidden="true"
                  />
                  <div className="l-provider-name">
                    <h3>{pool.label}</h3>
                    {mode !== "Budget" && mode !== "Models" && (
                      <small>{metricLabel(pool.stats, mode)}</small>
                    )}
                    {!pool.available && (
                      <Link to="/keys" className="r-link">
                        {accountIssue(pool.accounts) || "Check availability"}
                      </Link>
                    )}
                    <span>
                      {pool.available} of {pool.active.length}{" "}
                      {pool.active.length === 1 ? "model" : "models"} available
                    </span>
                  </div>
                  <div className="l-cap">
                    <span>{label}</span>
                    <strong>{amount}</strong>
                    {requestCap && tokenBudget && (
                      <small className="l-cap-rate">
                        Up to {requestCap} · varies by model
                      </small>
                    )}

                    {tokenBudget && (
                      <small className="l-cap-detail">
                        Largest listed model allowance. Models may share it.
                      </small>
                    )}
                    {kind === "unknown" && !tokenBudget && (
                      <small className="l-cap-detail">
                        Check the provider's account limits.
                      </small>
                    )}
                  </div>
                  <div className="l-used">
                    <span>Used in Relay</span>
                    <strong>{compact(pool.used)} tokens</strong>
                    <UsageBar pool={pool} />
                    {tokenBudget && (
                      <small>
                        ≈ {compact(pool.remaining)} tokens left at the low
                        estimate
                      </small>
                    )}
                  </div>
                  <Link
                    className="l-provider-link"
                    to={"/compare?provider=" + encodeURIComponent(pool.id)}
                    aria-label={"View " + pool.label + " models"}
                  >
                    View models <span aria-hidden="true">›</span>
                  </Link>
                </div>
                {pool.localCaps.length > 0 && (
                  <div className="l-local">
                    <Link to="/keys">Your monthly Relay limits</Link>
                    {pool.localCaps.map((cap, i) => (
                      <div key={i}>
                        {pool.accounts.length > 1 && <b>{cap.label} · </b>}
                        {[
                          cap.tokens
                            ? cap.tokensLeft == null
                              ? compact(cap.tokens) + " tokens"
                              : compact(cap.tokensLeft) +
                                " of " +
                                compact(cap.tokens) +
                                " tokens left"
                            : "",
                          cap.requests
                            ? cap.requestsLeft == null
                              ? compact(cap.requests) + " requests"
                              : compact(cap.requestsLeft) +
                                " of " +
                                compact(cap.requests) +
                                " requests left"
                            : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </div>
                    ))}
                  </div>
                )}
                {(pool.terms.source || pool.terms.note) && (
                  <details className="l-more">
                    <summary>About this limit</summary>
                    <p>{pool.terms.note}</p>
                    {pool.terms.source && (
                      <a
                        href={pool.terms.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Provider limit details
                      </a>
                    )}
                  </details>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
