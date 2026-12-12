import { expect, it } from "vitest";
import { activityPoints } from "./activityPoints";
const sample = (timestamp: string) => ({
  timestamp,
  requests: 2,
  failureCount: 1,
  successCount: 1,
});
it("retains both 2am hours during Sydney's autumn clock change", () => {
  const bars = activityPoints(
    [sample("2026-04-04T15:00:00"), sample("2026-04-04T16:00:00")],
    "24h",
    Date.parse("2026-04-04T17:25:00Z"),
    "Australia/Sydney",
  );
  expect(bars).toHaveLength(25);
  const active = bars.filter((b) => b.requests);
  expect(active).toHaveLength(2);
  expect(active[0].label).not.toBe(active[1].label);
  expect(active[0].key).not.toBe(active[1].key);
});
it("does not double count the hour after a spring clock change", () => {
  const rows = [sample("2026-10-03T16:00:00")];
  const now = Date.parse("2026-10-03T19:35:00Z");
  for (const range of ["24h", "7d", "30d"]) {
    const bars = activityPoints(rows, range, now, "Australia/Sydney");
    expect(bars.reduce((n, b) => n + b.requests, 0)).toBe(2);
  }
});
it("buckets by local day, including the first partial hour", () => {
  const bars = activityPoints(
    [
      sample("2026-05-28T12:00:00"),
      sample("2026-06-04T13:00:00"),
      sample("2026-06-04T14:00:00"),
    ],
    "7d",
    Date.parse("2026-06-04T14:01:00Z"),
    "Australia/Sydney",
  );
  expect(bars.at(-1)?.requests).toBe(2);
  expect(bars.at(-2)?.requests).toBe(2);
  expect(bars.reduce((n, b) => n + b.requests, 0)).toBe(4);
});
