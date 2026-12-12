import { expect, it } from "vitest";
import { matchingModels, matchesCatalog } from "./catalogSearch";
it("matches common variations of provider and model names", () => {
  for (const q of ["glm5.3 flash", "GLM-5.3-Flash", " glm 5 3-flash "])
    expect(matchesCatalog(q, "GLM 5.3 Flash (NV)")).toBe(true);
  expect(matchesCatalog("open router", "OpenRouter")).toBe(true);
  expect(matchesCatalog("GLM 5.4", "GLM 5.3 Flash")).toBe(false);
  expect(matchesCatalog(" ", "NVIDIA")).toBe(true);
  expect(matchesCatalog("-", "NVIDIA")).toBe(false);
});

it("only ranks models matching the search and tool filter", () => {
  const models = [100, 90, 80].map((value, i) => ({
    modelId: "model-" + i,
    platform: "example",
    enabled: false,
    displayName: i === 0 ? "Unrelated" : "Flash " + i,
    supportsTools: i !== 1,
    measured: {
      id: "" + i,
      index: "epoch" as const,
      quality: { metric: "epoch_eci", date: "", percentile: 50, value },
    },
  }));
  expect(matchingModels(models, "flash", false).stats.Intelligence).toBe(90);
  expect(matchingModels(models, "Flash", true).stats.Intelligence).toBe(80);
  expect(matchingModels(models, "Absent", false).stats.Intelligence).toBe(-1);
});
