import { it, expect } from "vitest";
import { initDb, getDb } from "../db/index.js";
import { requestsPerMonth, pricesFrom, estimateAll, summarize, savePrices } from "../services/relay-estimates.js";

it("reads only daily and monthly request caps, never speed limits", () => {
  expect(requestsPerMonth("free · 50 req/day account-wide", null)?.requests).toBe(1500);
  expect(requestsPerMonth("5,000 requests/month; shared", null)?.requests).toBe(5000);
  expect(requestsPerMonth("", 1000)?.requests).toBe(30000);
  expect(requestsPerMonth("free · 40 RPM", null)).toBeNull();
  expect(requestsPerMonth("free · 200/hr per IP", null)).toBeNull();
  expect(requestsPerMonth("free · 2/min per IP", null)).toBeNull();
});

it("keeps published, calculated, estimated and ended figures apart", () => {
  initDb(":memory:");
  const db = getDb();
  const add = db.prepare(
    "INSERT INTO models (platform, model_id, display_name, intelligence_rank, speed_rank, monthly_token_budget, rpd_limit, source, enabled) VALUES (?, ?, ?, 1, 1, ?, ?, 'relay', 1)",
  );
  add.run("tp-pub", "a", "a", "free · 1M tokens/day", null);
  add.run("tp-req", "b", "b", "", 100);
  add.run("tp-speed", "c", "c", "free · 40 RPM", null);
  add.run("tp-end", "d", "d", "~1000M", null);
  add.run("electronhub", "m-x", "m", "$0.25/week shared", null);
  expect(pricesFrom("electronhub", [{ id: "m-x", pricing: { type: "per_million_tokens", input: 1, output: 1 } }])).toEqual({ "m-x": { in: 1, out: 1 } });
  savePrices("electronhub", [{ id: "m-x", pricing: { type: "per_million_tokens", input: 1, output: 1 } }]);
  const list = estimateAll(new Set(["tp-end"]));
  const get = (p: string) => list.find((e) => e.platform === p)!;
  expect(get("tp-pub")).toMatchObject({ kind: "published", low: 30_000_000 });
  expect(get("tp-req")).toMatchObject({ kind: "estimated", low: 3000 * 2000, high: 3000 * 6667 });
  expect(get("tp-speed").kind).toBe("none");
  expect(get("tp-end").kind).toBe("ended");
  expect(get("electronhub")).toMatchObject({ kind: "calculated" });
  expect(Math.round(get("electronhub").low)).toBe(Math.round(0.25 * (52 / 12) * 1_000_000));
  const s = summarize(list.filter((e) => e.platform.startsWith("tp-") || e.platform === "electronhub"));
  expect(s.endedListed).toBe(1_000_000_000);
  expect(s.published).toBe(30_000_000);
});
