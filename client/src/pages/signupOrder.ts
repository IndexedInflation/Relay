import type { Model, Provider } from "./Relay";
import { modelTerms, type ProviderTerms } from "./providerTerms";

// These are preference weights, never projected account balances. A minute
// limit describes pace, not a promise of sustained monthly capacity.
export function allowancePoints(rule: ProviderTerms, platform: string) {
  if (platform === "nvidia") return 22;
  if (platform === "kilo") return 30;
  if (platform === "ovh") return 17;
  if (platform === "cloudflare") return 19;
  const ceilings: number[] = [];
  if (rule.tokens)
    ceilings.push(
      rule.tokens >= 30000000
        ? 30
        : rule.tokens >= 10000000
          ? 25
          : rule.tokens >= 3000000
            ? 18
            : rule.tokens >= 1000000
              ? 12
              : 6,
    );
  if (rule.daily)
    ceilings.push(
      rule.daily >= 1000
        ? 30
        : rule.daily >= 200
          ? 24
          : rule.daily >= 50
            ? 15
            : rule.daily >= 20
              ? 9
              : 4,
    );
  if (rule.rpm)
    ceilings.push(
      rule.rpm >= 20 ? 22 : rule.rpm >= 5 ? 17 : rule.rpm >= 2 ? 12 : 5,
    );
  if (rule.monthlyCalls)
    ceilings.push(
      rule.monthlyCalls >= 5000 ? 20 : rule.monthlyCalls >= 1000 ? 12 : 6,
    );
  if (ceilings.length) return Math.min(...ceilings);
  if (rule.kind === "credits") return 7;
  return 0;
}
export function accessLabel(p: Provider) {
  if (p.keyless) return "No signup";
  if (/Discord/i.test(p.label)) return "Discord required";
  if (/Telegram/i.test(p.label)) return "Telegram required";
  if (/Aliyun/i.test(p.label)) return "Aliyun required";
  if (/real-name/i.test(p.label)) return "ID required";
  if (/payment method/i.test(p.label)) return "Payment method";
  if (/requests logged/i.test(p.label)) return "Requests logged";
  return "Account required";
}

export function observations(m: Model) {
  const s = m.measured;
  return [s?.aa, s?.epoch, s?.coding].filter(
    (v): v is NonNullable<typeof v> =>
      v != null && Number.isFinite(v.percentile),
  );
}
export function scoreLabel(m: Model) {
  const s = m.measured;
  return [
    s?.aa && "AA " + Number(s.aa.value.toFixed(2)),
    s?.epoch && "Epoch " + Number(s.epoch.value.toFixed(2)),
    s?.coding && "Arena Coding " + Math.round(s.coding.value),
  ]
    .filter(Boolean)
    .join(" · ");
}
export function signupPick(p: Provider, list: Model[]) {
  const access = accessLabel(p);
  const candidates = list.flatMap((model) => {
    if (
      !model.modelDbId ||
      !model.enabled ||
      model.retiredUpstream ||
      ["cerebras", "opencode", "huggingface", "custom"].includes(p.value)
    )
      return [];
    const tests = observations(model);

    const quality = tests.length
      ? tests.reduce((sum, x) => sum + x.percentile, 0) / tests.length
      : null;
    const rule = modelTerms(model);
    const allowance = allowancePoints(rule, p.value);
    const setup = p.keyless ? 10 : access === "Account required" ? 5 : 0;
    const total = (quality ?? 0) * 0.6 + allowance + setup;
    return [
      {
        model,
        rule,
        access,
        quality,
        allowance,
        setup,
        total,
        tests: tests.length,
      },
    ];
  });
  return candidates.sort(
    (a, b) =>
      Number(!!b.tests) - Number(!!a.tests) ||
      Number(!!b.model.supportsTools) - Number(!!a.model.supportsTools) ||
      b.total - a.total ||
      b.tests - a.tests ||
      Number(!!specialist(b.model)) - Number(!!specialist(a.model)) ||
      (specialist(b.model)?.[3] ?? 0) - (specialist(a.model)?.[3] ?? 0) ||
      a.model.modelId.localeCompare(b.model.modelId),
  )[0] as (typeof candidates)[number] | undefined;
}
export type SignupPick = NonNullable<ReturnType<typeof signupPick>>;
export function comparePicks(a?: SignupPick, b?: SignupPick) {
  if (!a || !b) return Number(!!b) - Number(!!a);
  const tier = (p: SignupPick) =>
    !p.tests
      ? p.model.supportsTools
        ? 3
        : 4
      : p.model.supportsTools
        ? p.access === "No signup"
          ? 0
          : 1
        : 2;
  return (
    tier(a) - tier(b) ||
    b.total - a.total ||
    b.tests - a.tests ||
    Number(!!specialist(b.model)) - Number(!!specialist(a.model))
  );
}

// Publisher results cover different tasks. Never add them to the percentile average.
const specialistResults = new Map<string, [string, string, string, number?]>([
  [
    "typhoon-v2.5-30b-a3b-instruct",
    [
      "English tasks 66.9",
      "Typhoon’s average across three English tests",
      "https://opentyphoon.ai/blog/en/typhoon2-5-release",
    ],
  ],
  [
    "moondream3-preview",
    [
      "DocVQA 88.3",
      "Answering questions about documents",
      "https://docs.moondream.ai/",
    ],
  ],
  [
    "glm-4.6v-flash",
    [
      "MMMU validation 71.1",
      "Reasoning with images and text",
      "https://huggingface.co/zai-org/GLM-4.6V-Flash",
    ],
  ],
  [
    "aisingapore/Qwen-SEA-LION-v4-32B-IT",
    [
      "SEA-HELM 60.63",
      "Southeast Asian language tasks",
      "https://huggingface.co/aisingapore/Qwen-SEA-LION-v4-32B-IT",
      60.63,
    ],
  ],
  [
    "aisingapore/Gemma-SEA-LION-v4-27B-IT",
    [
      "SEA-HELM 59.74",
      "Southeast Asian language tasks",
      "https://huggingface.co/aisingapore/Qwen-SEA-LION-v4-32B-IT",
      59.74,
    ],
  ],
]);
export function specialist(m: Model) {
  return specialistResults.get(m.modelId);
}
export function evidenceNote(m: Model) {
  return (
    specialist(m)?.[0] ??
    (
      {
        routeway: "Custom Gemma variant",
        plugsky: "Underlying model undisclosed",
        logfare: "Model version unclear",
        agnes: "No matching test",
        xkiro: "Flash Lite not scored",
        aion: "No matching test",
      } as Record<string, string>
    )[m.platform] ??
    "No matching test"
  );
}
