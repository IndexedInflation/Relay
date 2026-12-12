import { tokenAllowance } from "./providerTerms";
import type { Model } from "./Relay";
export const compact = (n: number) =>
  n.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 });
// Catalog values can be prices, requests or credits. Only count token amounts.
export function allowance(m: Model) {
  const offer = tokenAllowance(m.monthlyTokenBudget);
  if (offer) return { low: offer.tokens, high: offer.high };
  const daily = (m.tpdLimit ?? 0) * 30;
  return { low: daily, high: daily };
}
export const budgetText = ({ low, high }: { low: number; high: number }) =>
  high
    ? low === high
      ? compact(high)
      : compact(low) + "–" + compact(high)
    : "—";
export const modes = [
  "Budget",
  "Intelligence",
  "Speed",
  "Requests/day",
  "Models",
] as const;
export type Mode = (typeof modes)[number];
export function metrics(list: Model[]) {
  const best = list.reduce(
    (acc, m) => {
      const a = allowance(m);
      return a.low > acc.low || (a.low === acc.low && a.high > acc.high)
        ? a
        : acc;
    },
    { low: 0, high: 0 },
  );
  const iq = Math.max(-1, ...list.map((m) => m.measured?.quality?.value ?? -1));
  const speed = Math.max(0, ...list.map((m) => m.measured?.speed?.value ?? 0));
  return {
    ...best,
    Budget: best.low,
    index: list.find((m) => m.measured?.quality)?.measured?.index,
    Intelligence: iq,
    Speed: speed,
    "Requests/day": Math.max(0, ...list.map((m) => m.rpdLimit ?? 0)),
    Models: list.length,
  };
}
export function metricLabel(m: ReturnType<typeof metrics>, mode: Mode) {
  if (mode === "Budget")
    return m.high ? "≈ " + budgetText(m) + " tokens/mo" : "No token figure";
  if (mode === "Intelligence")
    return m.Intelligence < 0
      ? "No score"
      : (m.index === "aa" ? "AA " : "Epoch ") +
          Number(m.Intelligence.toFixed(2));
  if (mode === "Speed")
    return m.Speed ? compact(m.Speed) + " tokens/sec" : "No speed data";
  if (mode === "Requests/day")
    return m[mode]
      ? m[mode].toLocaleString("en-US") + " requests/day"
      : "No daily figure";
  return m.Models + (m.Models === 1 ? " model" : " models");
}
