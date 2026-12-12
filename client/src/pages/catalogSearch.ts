import type { Model } from "./Relay";
import { metrics } from "./allowance";

// Match display names and API identifiers with the same punctuation rules.
export function matchesCatalog(query: string, ...fields: string[]) {
  const clean = (s: string) => s.toLowerCase().replace(/[\s._:/-]+/g, "");
  const needle = clean(query);
  return needle ? fields.some((f) => clean(f).includes(needle)) : !query.trim();
}

export function matchingModels(
  models: Model[],
  query: string,
  toolsOnly: boolean,
) {
  const list = models.filter(
    (m) =>
      (!toolsOnly || m.supportsTools) &&
      matchesCatalog(query, m.displayName, m.modelId),
  );
  return { list, stats: metrics(list) };
}
