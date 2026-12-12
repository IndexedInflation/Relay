export type Hour = {
  timestamp: string;
  requests: number;
  failureCount: number;
  successCount: number;
};
type Bar = {
  key: number;
  label: string;
  requests: number;
  fail: number;
  success: number;
};
const hour = 3600000;

// Read UTC buckets, then group by local day. Two 2 AM hours can occur on
// the same day, so keep the instant as the hourly identity, never the label.
export function activityPoints(
  rows: Hour[],
  range: string,
  now = Date.now(),
  timeZone?: string,
) {
  const hourly = range === "24h";
  const hours = hourly ? 24 : range === "7d" ? 168 : 720;
  const last = Math.floor(now / hour) * hour;
  const byInstant = new Map(
    rows.map((r) => [Date.parse(r.timestamp + "Z"), r]),
  );
  const day = new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    timeZone,
  });
  const time = new Intl.DateTimeFormat(undefined, {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  });
  const points: Bar[] = [];
  const seen = new Map<string, Bar>();
  const disambiguate = new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    day: "numeric",
    month: "short",
    timeZone,
    timeZoneName: "shortOffset",
  });
  for (let key = last - hours * hour; key <= last; key += hour) {
    const label = hourly ? time.format(key) : day.format(key);
    const previous = seen.get(label);
    const row = byInstant.get(key);
    let bar = previous;
    if (hourly || !bar) {
      bar = { key, label, requests: 0, fail: 0, success: 0 };
      if (previous) {
        previous.label = disambiguate.format(previous.key);
        bar.label = disambiguate.format(key);
      }
      seen.set(label, bar);
      points.push(bar);
    }
    bar.requests += row?.requests ?? 0;
    bar.fail += row?.failureCount ?? 0;
    bar.success += row?.successCount ?? 0;
  }
  return points;
}
