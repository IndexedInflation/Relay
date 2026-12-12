import { name, providers, type Model } from "./Relay";
import { usageFor, type UsageLevel } from "./usage";
import "./usage.css";

const bars: Record<UsageLevel, number> = { Plenty: 4, Good: 3, Some: 2, Little: 1, Unknown: 0 };
const providerName = (platform: string) => {
  const p = providers.find((x) => x.value === platform);
  return p ? name(p) : platform;
};

/** Free usage for one model on its provider: the bar, the exact limit, and what it means in prompts. */
export function UsageCell({ m, compact = false }: { m: Model; compact?: boolean }) {
  const u = usageFor(m);
  const where =
    m.limitSource && u.amount !== "Not published"
      ? m.limitSource
      : u.amount === "Not published"
      ? providerName(m.platform) + " doesn’t publish a free limit"
      : u.scope === "model"
        ? "For this model on " + providerName(m.platform)
        : "Shared across " + providerName(m.platform) + " models";
  return (
    <div
      className={"u-cell u-" + u.level.toLowerCase()}
      title={
        u.amount + " · " + u.prompts + ". " + where +
        ". The estimate assumes a coding agent sends about 15 requests per prompt."
      }
    >
      <span className="u-top">
        <span className="u-bars" aria-hidden>
          {[1, 2, 3, 4].map((i) => (
            <i key={i} className={i <= bars[u.level] ? "on" : ""} />
          ))}
        </span>
        <b>{u.level}</b>
      </span>
      {u.amount !== "Not published" && <span className="u-amount">{u.amount}</span>}
      <small>{u.prompts}</small>
      {(!compact || u.amount === "Not published") && <small className="u-where">{where}</small>}
    </div>
  );
}
