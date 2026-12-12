import {
  nameKey,
  nameTokens,
  sizeless,
  undated,
  undatedKey,
  knownNames,
} from "./relay-scores.js";
// Scores read straight from each benchmark's own public data, so a model
// listed there shows up in Relay even before LLMBenchmark.ai picks it up.
// - Epoch AI Capabilities Index: https://epoch.ai/data/eci_scores.csv (CC BY 4.0)
// - Artificial Analysis Intelligence Index: https://artificialanalysis.ai/leaderboards/models
// - Arena text (coding category): Hugging Face dataset lmarena-ai/leaderboard-dataset (CC BY 4.0)
export type DirectScore = {
  name: string;
  metric: string;
  value: number;
  setting?: string;
};

export function parseCsv(text: string) {
  const rows: string[][] = [];
  let row: string[] = [],
    cell = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') (cell += '"'), i++;
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") row.push(cell), (cell = "");
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell), rows.push(row), (row = []), (cell = "");
    } else cell += c;
  }
  if (cell || row.length) row.push(cell), rows.push(row);
  return rows.filter((r) => r.some((c) => c.trim()));
}

export function parseEpoch(csv: string): DirectScore[] {
  const [head, ...rows] = parseCsv(csv);
  const name = head.indexOf("Display name"),
    model = head.indexOf("Model"),
    eci = head.indexOf("eci");
  if (eci < 0 || (name < 0 && model < 0)) return [];
  return rows.flatMap((r) => {
    const value = Number(r[eci]);
    const n = (r[name] || r[model] || "").trim();
    return n && r[eci] !== "" && Number.isFinite(value)
      ? [{ name: n, metric: "epoch_eci", value }]
      : [];
  });
}

// The leaderboard page embeds every model it lists as JSON in its page data.
export function parseAA(html: string): DirectScore[] {
  let data = "";
  for (const m of html.matchAll(
    /self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g,
  )) {
    try {
      data += JSON.parse('"' + m[1] + '"');
    } catch {
      /* skip unreadable chunk */
    }
  }
  if (!data) data = html;
  // Speed stays with the main feed, which also has per-provider speeds.
  const best = new Map<string, { index?: DirectScore }>();
  const re =
    /\{"id":"[0-9a-f-]{36}","release":\{"slug":"[^"]*","name":"((?:[^"\\]|\\.)+)"\},"name":"(?:[^"\\]|\\.)*","shortName":"(?:[^"\\]|\\.)*","suffix":(null|"(?:[^"\\]|\\.)*")/g;
  const found = [...data.matchAll(re)];
  found.forEach((m, i) => {
    const end = found[i + 1]?.index ?? data.length;
    const body = data.slice(m.index!, end);
    const name = JSON.parse('"' + m[1] + '"') as string;
    const suffix = m[2] === "null" ? undefined : (JSON.parse(m[2]) as string);
    const num = (key: string) => {
      const v = body.match(new RegExp('"' + key + '":(-?[0-9.eE+-]+)'));
      return v ? Number(v[1]) : undefined;
    };
    const entry = best.get(name) ?? {};
    const index = num("intelligenceIndex");
    // A release's headline score is its best tested setting, as on its AA page.
    if (
      index !== undefined &&
      Number.isFinite(index) &&
      (!entry.index || index > entry.index.value)
    ) {
      entry.index = {
        name,
        metric: "aa_intelligence_index",
        value: Math.round(index * 10) / 10,
        setting: suffix,
      };
    }
    best.set(name, entry);
  });
  return [...best.values()].flatMap((e) => (e.index ? [e.index] : []));
}

type ArenaRow = { model_name: string; rating: number; category: string };
// Arena brackets hold either a setting, "(High)", or a release, "(2024-05-13)".
// Settings of one release keep the best score; releases stay separate.
const arenaSetting =
  /^(max|x?high|medium|low|minimal|non-thinking|thinking( \d+k)?|non-reasoning|reasoning|instant|\d+k|nvfp4|fp8|bf16)$/i;
export function parseArena(rows: ArenaRow[]): DirectScore[] {
  const best = new Map<string, DirectScore>();
  for (const r of rows) {
    if (r.category !== "coding" || !Number.isFinite(r.rating)) continue;
    const bracket = r.model_name.match(/\s*\(([^)]*)\)\s*$/);
    const parts = bracket ? bracket[1].split(",").map((p) => p.trim()) : [];
    const settings = parts.filter((p) => arenaSetting.test(p));
    const release = parts.filter((p) => !arenaSetting.test(p));
    const base = bracket ? r.model_name.slice(0, bracket.index).trim() : r.model_name.trim();
    const name = release.length ? base + " (" + release.join(", ") + ")" : base;
    const prior = best.get(name);
    if (!prior || r.rating > prior.value)
      best.set(name, {
        name,
        metric: "arena_text_coding_elo",
        value: r.rating,
        setting: settings.join(", ") || undefined,
      });
  }
  return [...best.values()];
}

// Hugging Face's API can take over a minute on a cold start: wait, then retry.
const get = async (url: string, tries = 3) => {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        headers: { "user-agent": "Mozilla/5.0 (Relay)" },
        signal: AbortSignal.timeout(150000),
      });
      if (res.ok) return res;
      if (res.status < 500 && res.status !== 429) throw Error(url + " " + res.status);
      if (i >= tries) throw Error(url + " " + res.status);
    } catch (e) {
      if (i >= tries || String(e).includes(" 4")) throw e;
    }
    await new Promise((r) => setTimeout(r, 5000 * i));
  }
};

async function arena() {
  const rows: ArenaRow[] = [];
  for (let offset = 0; offset < 5000; offset += 100) {
    const url =
      "https://datasets-server.huggingface.co/filter?dataset=lmarena-ai%2Fleaderboard-dataset&config=text&split=latest&where=" +
      encodeURIComponent("\"category\"='coding'") +
      "&offset=" +
      offset +
      "&length=100";
    const body = (await (await get(url)).json()) as {
      rows: { row: ArenaRow }[];
      num_rows_total: number;
    };
    rows.push(...body.rows.map((r) => r.row));
    if (offset + 100 >= body.num_rows_total || !body.rows.length) break;
  }
  return parseArena(rows);
}

// Artificial Analysis pages embed their data as Next.js stream chunks.
export function decodeNext(html: string) {
  let data = "";
  for (const m of html.matchAll(/self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)/g)) {
    try {
      data += JSON.parse('"' + m[1] + '"');
    } catch {
      /* skip unreadable chunk */
    }
  }
  return data || html;
}

// Every model release Artificial Analysis has a page for, retired ones included.
export function parseAACatalog(html: string) {
  const out = new Map<string, { slug: string; name: string; retired: boolean }>();
  for (const m of decodeNext(html).matchAll(
    /\{"slug":"([a-z0-9-]+)","name":"((?:[^"\\]|\\.)+)","deprecated":(true|false)/g,
  ))
    out.set(m[1], { slug: m[1], name: JSON.parse('"' + m[2] + '"'), retired: m[3] === "true" });
  return [...out.values()];
}

/** One model page: its best Intelligence Index, plus the Progress Index of every
 *  release shown on the page (AA keeps it for retired models too). The other
 *  releases give the Progress Index a full reference range, so older models
 *  aren't ranked only against each other. */
export function parseAAPage(html: string, slug: string): DirectScore[] {
  const data = decodeNext(html);
  const starts = [...data.matchAll(/\{"id":"[0-9a-f-]{36}","slug":"/g)].map((m) => m.index!);
  let best: DirectScore | undefined;
  const progress = new Map<string, DirectScore>();
  starts.forEach((start, i) => {
    const body = data.slice(start, starts[i + 1] ?? start + 20000);
    const release = body.match(/"release":\{"slug":"([a-z0-9-]+)","name":"((?:[^"\\]|\\.)+)"/);
    if (!release) return;
    const name = JSON.parse('"' + release[2] + '"') as string;
    const suffix = body.match(/"suffix":(null|"(?:[^"\\]|\\.)*")/)?.[1];
    const setting = suffix && suffix !== "null" ? (JSON.parse(suffix) as string) : undefined;
    const ii = Number(body.match(/"intelligenceIndex":(-?[0-9.eE+-]+)/)?.[1]);
    const pi = Number(body.match(/"progressIndex":(-?[0-9.eE+-]+)/)?.[1]);
    if (release[1] === slug && Number.isFinite(ii) && (!best || ii > best.value))
      best = { name, metric: "aa_intelligence_index", value: ii, setting };
    if (Number.isFinite(pi) && (!progress.has(name) || pi > progress.get(name)!.value))
      progress.set(name, { name, metric: "aa_progress_index", value: pi, setting });
  });
  return [...(best ? [best] : []), ...progress.values()];
}

/** Choose AA catalog pages for wanted listings. Exact name first, then the
 *  size-agnostic and instruct-agnostic forms, but only when they name one
 *  page (a family with several sizes must stay unmatched). Current releases
 *  are looked up before retired ones, so the daily cap spends itself there. */
export function pickAAPageSlugs(
  catalog: { slug: string; name: string; retired: boolean }[],
  wanted: string[],
  max = 120,
) {
  const join = (t: string[]) => t.join("").replace(/(\d)p(\d)/g, "$1$2");
  const forms = new Map<string, Map<string, Set<string>>>();
  const addForm = (kind: string, key: string, slug: string) => {
    if (!key) return;
    const byKey = forms.get(kind) ?? new Map<string, Set<string>>();
    byKey.set(key, (byKey.get(key) ?? new Set()).add(slug));
    forms.set(kind, byKey);
  };
  for (const c of catalog) {
    for (const text of [c.name, c.slug]) {
      const tokens = nameTokens(text);
      addForm("exact", join(tokens), c.slug);
      addForm("sizeless", join(sizeless(tokens)), c.slug);
      addForm(
        "soft",
        join(tokens.filter((t) => t !== "instruct")),
        c.slug,
      );
      addForm("undated", join(undated(tokens)), c.slug);
    }
  }
  const unique = (kind: string, key: string) => {
    const set = forms.get(kind)?.get(key);
    return set?.size === 1 ? [...set][0] : undefined;
  };
  const parseKey = (s: string) =>
    s
      .replace(/^.*\//, "")
      .replace(/[:-]free$/i, "")
      .replace(/\s*\([^)]*\)\s*$/, "");
  const retired = new Map(catalog.map((c) => [c.slug, c.retired]));
  const picked: string[] = [];
  const seen = new Set<string>();
  const wantedClean = wanted.filter((w) => w && !/latest/i.test(w));
  for (const w of wantedClean) {
    const tokens = nameTokens(parseKey(w));
    const candidates = [
      ...knownNames(w).map((n) => nameKey(n)),
      join(tokens),
    ];
    let slug: string | undefined;
    for (const key of candidates) {
      slug = unique("exact", key);
      if (slug) break;
    }
    slug ??= unique("sizeless", join(sizeless(tokens)));
    slug ??= unique("soft", join(tokens.filter((t) => t !== "instruct")));
    if (!slug && undatedKey(w) !== nameKey(parseKey(w)))
      slug = unique("undated", join(undated(tokens)));
    if (slug && !seen.has(slug)) {
      seen.add(slug);
      picked.push(slug);
    }
  }
  return picked
    .sort(
      (a, b) =>
        Number(retired.get(a) ?? false) - Number(retired.get(b) ?? false),
    )
    .slice(0, max);
}

/** Look up model pages for models the leaderboard doesn't score, a few at a time. */
export async function fetchAAPages(catalogHtml: string, wanted: string[], max = 120) {
  const slugs = pickAAPageSlugs(parseAACatalog(catalogHtml), wanted, max);
  const seen = new Map<string, DirectScore>();
  for (let i = 0; i < slugs.length; i += 4)
    await Promise.all(
      slugs.slice(i, i + 4).map(async (slug) => {
        try {
          const res = await fetch("https://artificialanalysis.ai/models/" + slug, {
            redirect: "follow",
            headers: { "user-agent": "Mozilla/5.0 (Relay)" },
            signal: AbortSignal.timeout(30000),
          });
          if (res.ok)
            for (const d of parseAAPage(await res.text(), slug)) {
              const k = d.metric + "\u0000" + d.name;
              const old = seen.get(k);
              if (!old || d.value > old.value) seen.set(k, d);
            }
        } catch {
          /* a missing page leaves that model unscored */
        }
      }),
    );
  return [...seen.values()];
}

// Each source is optional: a failure keeps the other sources and the base feed.
export async function fetchDirect(wanted: string[] = []) {
  const [epoch, aa, coding] = await Promise.allSettled([
    get("https://epoch.ai/data/eci_scores.csv").then(async (r) =>
      parseEpoch(await r.text()),
    ),
    get("https://artificialanalysis.ai/leaderboards/models").then(async (r) => {
      const html = await r.text();
      const pages = wanted.length ? await fetchAAPages(html, wanted).catch(() => []) : [];
      // The leaderboard's own scores win; pages only add models it leaves out.
      const listed = parseAA(html);
      const seen = new Set(listed.map((d) => nameKey(d.name)));
      return [...listed, ...pages.filter((d) => d.metric === "aa_progress_index" || !seen.has(nameKey(d.name)))];
    }),
    arena(),
  ]);
  const failed: string[] = [];
  // Minimums reject a page that loaded but no longer contains the data.
  const ok = <T,>(r: PromiseSettledResult<T[]>, min: number, name: string) => {
    if (r.status === "fulfilled" && r.value.length >= min) return r.value;
    failed.push(name);
    return [];
  };
  const scores = [
    ...ok(epoch, 100, "Epoch"),
    ...ok(aa, 20, "Artificial Analysis"),
    ...ok(coding, 50, "Arena"),
  ];
  return Object.assign(scores, { failed });
}
