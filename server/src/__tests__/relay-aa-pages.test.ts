import { it, expect } from "vitest";
import { parseAAPage, parseAACatalog } from "../services/relay-direct.js";

const page = (data: string) => `<script>self.__next_f.push([1,${JSON.stringify(data)}])</script>`;
const entry = (slug: string, name: string, suffix: string | null, ii: number | null, pi: number | null) =>
  `{"id":"0121d27b-5b8a-4901-8684-${String(Math.random()).slice(2, 14).padEnd(12, "0")}","slug":"${slug}-x","name":"${name}","suffix":${suffix ? `"${suffix}"` : "null"},"release":{"slug":"${slug}","name":"${name}"},"intelligenceIndex":${ii},"progressIndex":${pi}}`;

it("reads a retired model's Progress Index and its peers for a fair baseline", () => {
  const html = page(
    "[" + [entry("old-model", "Old Model", "Reasoning", null, 227.5), entry("old-model", "Old Model", null, null, 210), entry("new-model", "New Model", null, 60, 360)].join(",") + "]",
  );
  const got = parseAAPage(html, "old-model");
  expect(got.find((d) => d.name === "Old Model")).toMatchObject({ metric: "aa_progress_index", value: 227.5, setting: "Reasoning" });
  expect(got.find((d) => d.name === "New Model")?.metric).toBe("aa_progress_index");
  // The peer's Intelligence Index belongs to its own page, not this one.
  expect(got.some((d) => d.metric === "aa_intelligence_index")).toBe(false);
  expect(parseAAPage(html, "new-model").find((d) => d.metric === "aa_intelligence_index")?.value).toBe(60);
});

it("lists every release in the catalog, retired ones included", () => {
  const html = page('{"slug":"glm-4-7-flash","name":"GLM-4.7-Flash","deprecated":true},{"slug":"glm-5","name":"GLM-5","deprecated":false}');
  expect(parseAACatalog(html)).toEqual([
    { slug: "glm-4-7-flash", name: "GLM-4.7-Flash", retired: true },
    { slug: "glm-5", name: "GLM-5", retired: false },
  ]);
});
