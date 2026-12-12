// LLMBenchmark.ai, Epoch AI, Artificial Analysis and LMArena (CC BY 4.0 where stated).
// Selected and normalized by relay-scores.ts and relay-direct.ts.
import type { Snapshot } from "./relay-scores.js";
export const seed: Snapshot = {
 "date": "2026-12-12",
 "rows": [
  {
   "id": "direct/lfm3-vl-2b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 1.7,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "LFM3-VL-2B"
   ]
  },
  {
   "id": "direct/nvidia-nemotron-3-nano-4b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 1.8,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "NVIDIA Nemotron 3 Nano 4B"
   ]
  },
  {
   "id": "direct/k2-horizon-0.9b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 2.7,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "K2 Horizon 0.9B"
   ]
  },
  {
   "id": "direct/north-mini-code",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 3.4,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "North Mini Code"
   ]
  },
  {
   "id": "openai/gpt-oss-120b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 3.8,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 4
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.24,
    "date": "2026-12-12",
    "percentile": 49
   },
   "speed": {
    "metric": "provider_median",
    "value": 193,
    "date": "2026-12-12",
    "setting": "19 endpoints",
    "percentile": 92
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1379.389183951066,
    "date": "2026-12-12",
    "percentile": 55
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.781818181818182,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 45
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.196014828544949,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 45
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.038,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 2
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.52,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 26
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.657894736842105,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 49
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 618.31,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 20
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7917000000000001,
     "date": "2026-12-12",
     "percentile": 19
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.689795918367347,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 64
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.340277777777778,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 12
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.878306878306878,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 97
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.934416666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 91
    }
   },
   "providerSpeeds": {
    "cerebras": {
     "metric": "provider_endpoint",
     "value": 1040.5,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 100
    },
    "groq": {
     "metric": "provider_endpoint",
     "value": 345,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 99
    }
   },
   "names": [
    "OpenAI: gpt-oss-120b",
    "gpt-oss-120b"
   ]
  },
  {
   "id": "google/gemma-4-26b-a4b-it",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 4,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 5
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.77,
    "date": "2026-12-12",
    "percentile": 53
   },
   "speed": {
    "metric": "provider_median",
    "value": 90,
    "date": "2026-12-12",
    "setting": "14 endpoints",
    "percentile": 61
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1446.7580788791588,
    "date": "2026-12-12",
    "percentile": 74
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.791919191919192,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 47
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.193234476367006,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 45
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.062,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.656666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.435672514619883,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 575.58,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 19
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.724489795918367,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 75
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.400462962962963,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    }
   },
   "providerSpeeds": {
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 51,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 23
    }
   },
   "names": [
    "Google: Gemma 4 26B A4B",
    "Gemma 4 26B A4B"
   ]
  },
  {
   "id": "mistralai/mistral-small-2603",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 4.3,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 6
   },
   "speed": {
    "metric": "provider_median",
    "value": 196,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 93
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.768686868686869,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0987025023169602,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 31
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.044,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 5
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.496666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 24
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.412280701754386,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 372.4,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 10
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.481632653061224,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.387731481481481,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 21
    }
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 196,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 93
    }
   },
   "names": [
    "Mistral: Mistral Small 4",
    "Mistral Small 4"
   ]
  },
  {
   "id": "google/gemma-4-31b-it",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 4.4,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 7
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 145.5,
    "date": "2026-12-12",
    "percentile": 61
   },
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "21 endpoints",
    "percentile": 42
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1459.291448360433,
    "date": "2026-12-12",
    "percentile": 80
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.856565656565657,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 64
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.236329935125116,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 52
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.072,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 20
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.696666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.654970760233918,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 48
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 629.64,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 22
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.75578231292517,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 85
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.454861111111111,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    }
   },
   "names": [
    "Google: Gemma 4 31B",
    "Gemma 4 31B IT",
    "Gemma 4 31B"
   ]
  },
  {
   "id": "mistralai/mistral-medium-3-5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 4.6,
    "date": "2026-12-12",
    "percentile": 8
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.22,
    "date": "2026-12-12",
    "percentile": 49
   },
   "speed": {
    "metric": "provider_median",
    "value": 113,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 75
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1460.8426241265497,
    "date": "2026-12-12",
    "percentile": 81
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.748484848484849,
     "date": "2026-12-09",
     "percentile": 36
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.137627432808156,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.047,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.693333333333333,
     "date": "2026-12-09",
     "percentile": 42
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.941520467836257,
     "date": "2026-12-09",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 771.67,
     "date": "2026-12-09",
     "percentile": 26
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7533,
     "date": "2026-12-12",
     "percentile": 11
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.687755102040816,
     "date": "2026-12-09",
     "percentile": 63
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.40162037037037,
     "date": "2026-12-09",
     "percentile": 26
    }
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 113,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 75
    }
   },
   "names": [
    "Mistral: Mistral Medium 3.5",
    "Mistral Medium 3.5"
   ]
  },
  {
   "id": "direct/gemma-4-e4b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 4.8,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 9
   },
   "names": [
    "Gemma 4 E4B"
   ]
  },
  {
   "id": "nvidia/nemotron-3.5-lightning",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 5.5,
    "date": "2026-12-12",
    "percentile": 10
   },
   "speed": {
    "metric": "provider_median",
    "value": 165,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 88
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1381.4623235309234,
    "date": "2026-12-12",
    "setting": "NVFP4",
    "percentile": 55
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.743434343434343,
     "date": "2026-12-09",
     "percentile": 35
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.105653382761817,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.045,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.603333333333333,
     "date": "2026-12-09",
     "percentile": 31
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 648.29,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.320601851851852,
     "date": "2026-12-09",
     "percentile": 10
    }
   },
   "names": [
    "NVIDIA: Nemotron 3.5 Lightning",
    "Nemotron 3.5 Lightning",
    "NVIDIA-Nemotron-3.5-Lightning-30B-A3B"
   ]
  },
  {
   "id": "liquid/lfm-3-1.7b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 6,
    "date": "2026-12-12",
    "percentile": 11
   },
   "speed": {
    "metric": "provider_median",
    "value": 306,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 98
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.038,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    }
   },
   "names": [
    "LiquidAI: LFM3-1.7B",
    "LFM3-1.7B"
   ]
  },
  {
   "id": "google/gemini-3.1-flash-lite-preview",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 6,
    "date": "2026-12-12",
    "percentile": 11
   },
   "speed": {
    "metric": "provider_median",
    "value": 150,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 84
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1400.2887456946257,
    "date": "2026-12-12",
    "percentile": 60
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8623999999999999,
     "date": "2026-12-12",
     "percentile": 59
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 150,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 84
    }
   },
   "names": [
    "Google: Gemini 3.1 Flash Lite Preview",
    "Gemini 3.1 Flash-Lite Preview"
   ]
  },
  {
   "id": "cohere/command-a-plus",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 6.2,
    "date": "2026-12-12",
    "percentile": 13
   },
   "speed": {
    "metric": "provider_median",
    "value": 153,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 85
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 153,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 85
    }
   },
   "names": [
    "Cohere: Command A+",
    "Command A+"
   ]
  },
  {
   "id": "meta/muse-glimmer-30b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 6.3,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 14
   },
   "speed": {
    "metric": "provider_median",
    "value": 88,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 59
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1417.719280693461,
    "date": "2026-12-12",
    "percentile": 64
   },
   "names": [
    "Meta: Muse Glimmer 30B",
    "Muse Glimmer"
   ]
  },
  {
   "id": "anthropic/claude-haiku-4.5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 7,
    "date": "2026-12-12",
    "percentile": 15
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 142.02,
    "date": "2026-12-12",
    "percentile": 55
   },
   "speed": {
    "metric": "provider_median",
    "value": 79,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 52
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.5493628091467,
    "date": "2026-12-12",
    "percentile": 77
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7872,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 17
    }
   },
   "names": [
    "Anthropic: Claude Haiku 4.5",
    "Claude Haiku 4.5",
    "Claude Haiku 4.5 (20251001)"
   ]
  },
  {
   "id": "direct/k-exaone-2.0",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 7.6,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "K-EXAONE 2.0"
   ]
  },
  {
   "id": "direct/k2-horizon-3.7b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 8,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "K2 Horizon 3.7B"
   ]
  },
  {
   "id": "direct/a.x-k2",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 9,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "A.X-K2"
   ]
  },
  {
   "id": "direct/k2-horizon-7b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 10.6,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "K2 Horizon 7B"
   ]
  },
  {
   "id": "kt/midm-k-3.0-pro",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 10.6,
    "date": "2026-12-12",
    "percentile": 19
   },
   "speed": {
    "metric": "provider_median",
    "value": 195,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 93
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.106,
     "date": "2026-12-09",
     "percentile": 29
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0202020202020202,
     "date": "2026-12-09",
     "percentile": 48
    }
   },
   "names": [
    "KT: Mi:dm K 3.0 Pro",
    "Mi:dm K 3.0 Pro"
   ]
  },
  {
   "id": "direct/minicpm5-15b-a2.5b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 10.9,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "MiniCPM5-15B-A2.5B"
   ]
  },
  {
   "id": "google/gemini-3.5-flash-lite",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 11.7,
    "date": "2026-12-12",
    "percentile": 22
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 145.5,
    "date": "2026-12-12",
    "percentile": 61
   },
   "speed": {
    "metric": "provider_median",
    "value": 138.5,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 82
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.666951116689,
    "date": "2026-12-12",
    "percentile": 78
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.838383838383838,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.188137164040778,
     "date": "2026-12-09",
     "percentile": 44
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.099,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.76,
     "date": "2026-12-09",
     "percentile": 58
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 997.5,
     "date": "2026-12-09",
     "percentile": 38
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8584,
     "date": "2026-12-12",
     "percentile": 50
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.413194444444444,
     "date": "2026-12-09",
     "percentile": 29
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 143,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 83
    }
   },
   "names": [
    "Google: Gemini 3.5 Flash Lite",
    "Gemini 3.5 Flash-Lite"
   ]
  },
  {
   "id": "nvidia/nemotron-3-ultra-550b-a55b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 11.8,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 23
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.33,
    "date": "2026-12-12",
    "percentile": 66
   },
   "speed": {
    "metric": "provider_median",
    "value": 133.75,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 81
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1467.8567650157577,
    "date": "2026-12-12",
    "setting": "NVFP4",
    "percentile": 84
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.866666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 68
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.284059314179796,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 60
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.085,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 24
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.793333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 60
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1023.04,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8576,
     "date": "2026-12-12",
     "percentile": 48
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.813605442176871,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 99
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.402777777777778,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 27
    }
   },
   "names": [
    "NVIDIA: Nemotron 3 Ultra",
    "Nemotron 3 Ultra",
    "Nemotron 3 Ultra 550B A55B",
    "NVIDIA-Nemotron-3-Ultra-550B-A55B"
   ]
  },
  {
   "id": "thinkingmachines/inkling",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 12.5,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 24
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 148.47,
    "date": "2026-12-12",
    "percentile": 68
   },
   "speed": {
    "metric": "provider_median",
    "value": 74,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 48
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1467.3337009016127,
    "date": "2026-12-12",
    "percentile": 83
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.871717171717172,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 70
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.318813716404078,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 65
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.106,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 29
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.773333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 62
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1083.7,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 46
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.863,
     "date": "2026-12-12",
     "percentile": 61
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.469907407407407,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 43
    }
   },
   "names": [
    "Thinking Machines: Inkling",
    "Inkling"
   ]
  },
  {
   "id": "thinkingmachines/inkling-small",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 13,
    "date": "2026-12-12",
    "percentile": 25
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 150.78,
    "date": "2026-12-12",
    "percentile": 71
   },
   "speed": {
    "metric": "provider_median",
    "value": 182,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 91
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1451.4036957293304,
    "date": "2026-12-12",
    "percentile": 76
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.894949494949495,
     "date": "2026-12-09",
     "percentile": 76
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.333178869323448,
     "date": "2026-12-09",
     "percentile": 66
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.121,
     "date": "2026-12-09",
     "percentile": 34
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.756666666666667,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1135.87,
     "date": "2026-12-09",
     "percentile": 51
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8556999999999999,
     "date": "2026-12-12",
     "percentile": 46
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.496527777777778,
     "date": "2026-12-09",
     "percentile": 53
    }
   },
   "names": [
    "Thinking Machines: Inkling Small",
    "Inkling-Small"
   ]
  },
  {
   "id": "nvidia/nemotron-3.5-super-vl",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 13.6,
    "date": "2026-12-12",
    "percentile": 26
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 331.676513959172,
    "date": "2026-12-09",
    "percentile": 99
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1432.846473427795,
    "date": "2026-12-12",
    "setting": "NVFP4",
    "percentile": 68
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 282.35913400961,
    "date": "2026-12-12",
    "percentile": 75
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.307228915662651,
     "date": "2026-12-09",
     "percentile": 65
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.088,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.69,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1162.41,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.478009259259259,
     "date": "2026-12-09",
     "percentile": 47
    }
   },
   "names": [
    "NVIDIA: Nemotron 3.5 Super VL",
    "Nemotron 3.5 Super VL",
    "NVIDIA-Nemotron-3.5-Super-VL-120B-A12B"
   ]
  },
  {
   "id": "direct/apodex-1.1",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 13.7,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Apodex 1.1"
   ]
  },
  {
   "id": "direct/k2-horizon-mova-36b-a4b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 13.8,
    "date": "2026-12-12",
    "percentile": 28
   },
   "names": [
    "K2 Horizon MoVA 36B A4B"
   ]
  },
  {
   "id": "direct/k2-horizon-32b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 13.9,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "K2 Horizon 32B"
   ]
  },
  {
   "id": "upstage/solar-pro4",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 14.2,
    "date": "2026-12-12",
    "percentile": 30
   },
   "speed": {
    "metric": "provider_median",
    "value": 73,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 47
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1437.088418193189,
    "date": "2026-12-12",
    "percentile": 71
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 277.618213186461,
    "date": "2026-12-12",
    "percentile": 72
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.890909090909091,
     "date": "2026-12-09",
     "percentile": 74
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.298424467099166,
     "date": "2026-12-09",
     "percentile": 63
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.047,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.706666666666667,
     "date": "2026-12-09",
     "percentile": 44
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1105.73,
     "date": "2026-12-09",
     "percentile": 47
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.480324074074074,
     "date": "2026-12-09",
     "percentile": 49
    }
   },
   "names": [
    "Upstage: Solar Pro 4",
    "Solar Pro 4"
   ]
  },
  {
   "id": "direct/nanbeige4.3-3b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 14.9,
    "date": "2026-12-12",
    "percentile": 31
   },
   "names": [
    "Nanbeige4.3-3B"
   ]
  },
  {
   "id": "moonshotai/kimi-k3",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 17,
    "date": "2026-12-12",
    "percentile": 32
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.41,
    "date": "2026-12-12",
    "percentile": 89
   },
   "speed": {
    "metric": "provider_median",
    "value": 100,
    "date": "2026-12-12",
    "setting": "29 endpoints",
    "percentile": 68
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1505.6364931641442,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 96
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.935353535353535,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.468952734012975,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 90
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.269,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 69
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.886666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.126262626262626,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 62
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1545.77,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8797,
     "date": "2026-12-12",
     "percentile": 80
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.594907407407407,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 90
    }
   },
   "names": [
    "MoonshotAI: Kimi K3",
    "Kimi K3"
   ]
  },
  {
   "id": "reflection/beam-1.0-501b-a23b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 17.7,
    "date": "2026-12-12",
    "percentile": 33
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.17,
    "date": "2026-12-12",
    "percentile": 72
   },
   "speed": {
    "metric": "provider_median",
    "value": 159,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 86
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1474.6587164926236,
    "date": "2026-12-12",
    "percentile": 86
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 295.622238096132,
    "date": "2026-12-12",
    "percentile": 79
   },
   "names": [
    "Reflection: Beam 1.0 501B A23B",
    "Beam 1.0",
    "Beam 1.0 501B A23B"
   ]
  },
  {
   "id": "direct/k2-horizon-375b-a23b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 17.8,
    "date": "2026-12-12",
    "percentile": 34
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 291.125998662079,
    "date": "2026-12-12",
    "percentile": 77
   },
   "names": [
    "K2 Horizon 375B A23B"
   ]
  },
  {
   "id": "direct/jt-4.1-flash-236b-a21b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 19,
    "date": "2026-12-12",
    "percentile": 35
   },
   "names": [
    "JT-4.1 Flash 236B A21B"
   ]
  },
  {
   "id": "minimax/minimax-m3",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 19,
    "date": "2026-12-12",
    "percentile": 35
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 148.87,
    "date": "2026-12-12",
    "percentile": 68
   },
   "speed": {
    "metric": "provider_median",
    "value": 85.25,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 58
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1466.3472724682686,
    "date": "2026-12-12",
    "percentile": 82
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.929292929292929,
     "date": "2026-12-09",
     "percentile": 93
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.389712696941613,
     "date": "2026-12-09",
     "percentile": 75
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.16,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.83,
     "date": "2026-12-09",
     "percentile": 89
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.888888888888889,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0202020202020202,
     "date": "2026-12-09",
     "percentile": 48
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1252.84,
     "date": "2026-12-09",
     "percentile": 57
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8422,
     "date": "2026-12-12",
     "percentile": 41
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.828571428571429,
     "date": "2026-12-09",
     "percentile": 99
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.471064814814815,
     "date": "2026-12-09",
     "percentile": 44
    }
   },
   "names": [
    "MiniMax: MiniMax M3",
    "MiniMax-M3"
   ]
  },
  {
   "id": "qwen/qwen3.8-27b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 20,
    "date": "2026-12-12",
    "percentile": 37
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.34,
    "date": "2026-12-12",
    "percentile": 73
   },
   "speed": {
    "metric": "provider_median",
    "value": 89,
    "date": "2026-12-12",
    "setting": "23 endpoints",
    "percentile": 60
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1480.733967731544,
    "date": "2026-12-12",
    "percentile": 87
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.905050505050505,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 82
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.33920296570899,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 68
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.153,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 42
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.82,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0555555555555556,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 52
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1430.36,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 64
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8434,
     "date": "2026-12-12",
     "percentile": 42
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.466435185185185,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 43
    }
   },
   "providerSpeeds": {
    "cerebras": {
     "metric": "provider_endpoint",
     "value": 595.5,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 100
    },
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 38,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 12
    }
   },
   "names": [
    "Qwen: Qwen3.8 27B",
    "Qwen 3.8 27B",
    "Qwen3.8-27B"
   ]
  },
  {
   "id": "thinkingmachines/inkling-2-mini",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 20.1,
    "date": "2026-12-12",
    "percentile": 38
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.58,
    "date": "2026-12-12",
    "percentile": 74
   },
   "speed": {
    "metric": "provider_median",
    "value": 169,
    "date": "2026-12-12",
    "setting": "9 endpoints",
    "percentile": 89
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1430.8882905212465,
    "date": "2026-12-12",
    "percentile": 68
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.152,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0555555555555556,
     "date": "2026-12-09",
     "percentile": 52
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1318.54,
     "date": "2026-12-09",
     "percentile": 59
    }
   },
   "names": [
    "Thinking Machines: Inkling 2 Mini",
    "Inkling 2 Mini"
   ]
  },
  {
   "id": "direct/nanbeige4.3-33b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 20.4,
    "date": "2026-12-12",
    "percentile": 39
   },
   "names": [
    "Nanbeige4.3-33B"
   ]
  },
  {
   "id": "deepseek/deepseek-v4-pro",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 21,
    "date": "2026-12-12",
    "percentile": 40
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 150.21,
    "date": "2026-12-12",
    "percentile": 71
   },
   "speed": {
    "metric": "provider_median",
    "value": 65,
    "date": "2026-12-12",
    "setting": "10 endpoints",
    "percentile": 39
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1469.1282381290116,
    "date": "2026-12-12",
    "percentile": 84
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8725,
     "date": "2026-12-12",
     "percentile": 71
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4 Pro 0423",
    "DeepSeek-V4-Pro"
   ]
  },
  {
   "id": "direct/quasar-1.2-358b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 23.1,
    "date": "2026-12-12",
    "setting": "Max, Based on GLM-5.3",
    "percentile": 41
   },
   "names": [
    "Quasar 1.2 358B"
   ]
  },
  {
   "id": "deepseek/deepseek-v4-pro-0813",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 23.1,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 41
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 155.86,
    "date": "2026-12-12",
    "percentile": 82
   },
   "speed": {
    "metric": "provider_median",
    "value": 63,
    "date": "2026-12-12",
    "setting": "17 endpoints",
    "percentile": 36
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1466.4535123068854,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 83
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.928282828282828,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.414735866543095,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 80
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.205,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 55
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.803333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 78
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.141414141414141,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 65
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1459.25,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 67
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8697,
     "date": "2026-12-12",
     "percentile": 68
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.517361111111111,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 61
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4 Pro 0813",
    "DeepSeek V4 Pro 0813",
    "DeepSeek-V4-Pro (20260813)"
   ]
  },
  {
   "id": "inclusionai/ling-3.2-air",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 23.4,
    "date": "2026-12-12",
    "percentile": 43
   },
   "speed": {
    "metric": "provider_median",
    "value": 181,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 90
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.106,
     "date": "2026-12-09",
     "percentile": 29
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.267676767676768,
     "date": "2026-12-09",
     "percentile": 74
    }
   },
   "names": [
    "inclusionAI: Ling 3.2 Air",
    "Ling-3.2-air"
   ]
  },
  {
   "id": "openai/gpt-5.6-luna",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24,
    "date": "2026-12-12",
    "percentile": 44
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.8,
    "date": "2026-12-12",
    "percentile": 85
   },
   "speed": {
    "metric": "provider_median",
    "value": 109,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 73
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1467.240268801779,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 83
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.911111111111111,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.394810009267841,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.209,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 57
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.836666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.116161616161616,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 59
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1472.23,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 71
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8604,
     "date": "2026-12-12",
     "percentile": 54
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.53587962962963,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 67
    }
   },
   "names": [
    "OpenAI: GPT-5.6 Luna",
    "GPT-5.6 Luna"
   ]
  },
  {
   "id": "direct/agnes-2.5-pro-theta",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24.1,
    "date": "2026-12-12",
    "percentile": 45
   },
   "names": [
    "Agnes 2.5 Pro Theta"
   ]
  },
  {
   "id": "tencent/hy4-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24.3,
    "date": "2026-12-12",
    "percentile": 46
   },
   "speed": {
    "metric": "provider_median",
    "value": 89,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 60
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.179,
     "date": "2026-12-09",
     "percentile": 49
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.171717171717172,
     "date": "2026-12-09",
     "percentile": 67
    }
   },
   "names": [
    "Tencent: Hy4 flash",
    "Tencent Hy4 Flash"
   ]
  },
  {
   "id": "upstage/solar-mini-4-5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24.5,
    "date": "2026-12-12",
    "percentile": 47
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 259.026611189503,
    "date": "2026-12-09",
    "percentile": 97
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 305.183759302252,
    "date": "2026-12-12",
    "percentile": 81
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.164,
     "date": "2026-12-09",
     "percentile": 44
    }
   },
   "names": [
    "Upstage: Solar Mini 4.5",
    "Solar Mini 4.5"
   ]
  },
  {
   "id": "qwen/qwen4-35b-a3b",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24.7,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 48
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.26,
    "date": "2026-12-12",
    "percentile": 73
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 184.333419751,
    "date": "2026-12-09",
    "setting": "xHigh",
    "percentile": 91
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 305.06373106257,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 80
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.111,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 31
    }
   },
   "names": [
    "Qwen: Qwen4 35B A3B",
    "Qwen4-35B-A3B",
    "Qwen4 35B A3B"
   ]
  },
  {
   "id": "meta/muse-spark-open",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 24.9,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 49
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 155.52,
    "date": "2026-12-12",
    "percentile": 81
   },
   "speed": {
    "metric": "provider_median",
    "value": 169.5,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 89
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.88989898989899,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 74
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.438832252085264,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 86
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.263,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 68
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 68
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0808080808080808,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 57
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1401.12,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 63
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.584490740740741,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 86
    }
   },
   "names": [
    "Meta: Muse Spark Open",
    "Muse Spark Open"
   ]
  },
  {
   "id": "mistralai/mistral-large-4-0",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 26.1,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 50
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.93,
    "date": "2026-12-12",
    "percentile": 80
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 91.0025807027545,
    "date": "2026-12-09",
    "setting": "High",
    "percentile": 63
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1460.1883805094055,
    "date": "2026-12-12",
    "percentile": 81
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 311.16643899559,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 82
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.173,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 46
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.247474747474747,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 71
    }
   },
   "names": [
    "Mistral: Mistral Large 4",
    "Mistral Large 4"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.6-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 26.8,
    "date": "2026-12-12",
    "percentile": 50
   },
   "speed": {
    "metric": "provider_median",
    "value": 50,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 22
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1496.0344118584344,
    "date": "2026-12-12",
    "percentile": 93
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.350787766450417,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.137,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.743333333333333,
     "date": "2026-12-09",
     "percentile": 54
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.227272727272727,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1619.33,
     "date": "2026-12-09",
     "percentile": 81
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.512731481481482,
     "date": "2026-12-09",
     "percentile": 58
    }
   },
   "names": [
    "Xiaomi: MiMo-V2.6-Flash",
    "MiMo-V2.6-Flash"
   ]
  },
  {
   "id": "z-ai/glm-5.3-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 27.7,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 51
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 153.71,
    "date": "2026-12-12",
    "percentile": 78
   },
   "speed": {
    "metric": "provider_median",
    "value": 111.25,
    "date": "2026-12-12",
    "setting": "44 endpoints",
    "percentile": 74
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1509.354202913346,
    "date": "2026-12-12",
    "percentile": 97
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.912121212121212,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 85
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.398517145505097,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.182,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 51
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.8,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.328282828282828,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1651,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8606,
     "date": "2026-12-12",
     "percentile": 55
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.516203703703704,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 60
    }
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 174,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 89
    },
    "cohere": {
     "metric": "provider_endpoint",
     "value": 160,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 86
    },
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 47,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 20
    }
   },
   "names": [
    "Z.ai: GLM 5.3 Flash",
    "GLM-5.3-Flash"
   ]
  },
  {
   "id": "openai/gpt-6-luna",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 27.9,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 53
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.74,
    "date": "2026-12-12",
    "percentile": 84
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 157.836396582271,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 86
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1433.7089185733214,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 69
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 316.114812458766,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 83
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.385078776645042,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.222,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 60
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.126262626262626,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 62
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1445.81,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 66
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.546296296296296,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 71
    }
   },
   "names": [
    "OpenAI: GPT-6 Luna",
    "GPT-6 Luna"
   ]
  },
  {
   "id": "direct/joyai-vl-preview",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 27.9,
    "date": "2026-12-12",
    "percentile": 53
   },
   "names": [
    "JoyAI-VL-Preview"
   ]
  },
  {
   "id": "qwen/qwen3.8-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 28,
    "date": "2026-12-12",
    "percentile": 54
   },
   "speed": {
    "metric": "provider_median",
    "value": 37,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 11
   },
   "names": [
    "Qwen: Qwen3.8 Flash"
   ]
  },
  {
   "id": "direct/qwen3.8-flash-next",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 28.5,
    "date": "2026-12-12",
    "percentile": 55
   },
   "names": [
    "Qwen3.8-Flash-Next"
   ]
  },
  {
   "id": "minimax/minimax-m3.1-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 29.1,
    "date": "2026-12-12",
    "percentile": 56
   },
   "speed": {
    "metric": "provider_median",
    "value": 100.5,
    "date": "2026-12-12",
    "setting": "12 endpoints",
    "percentile": 69
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.479610750695088,
     "date": "2026-12-09",
     "percentile": 93
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.281,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.796666666666667,
     "date": "2026-12-09",
     "percentile": 74
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.257575757575758,
     "date": "2026-12-09",
     "percentile": 72
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1469.5,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.533564814814815,
     "date": "2026-12-09",
     "percentile": 66
    }
   },
   "names": [
    "MiniMax: MiniMax M3.1 Flash",
    "MiniMax-M3.1-Flash"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.6-pro",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 29.9,
    "date": "2026-12-12",
    "percentile": 57
   },
   "speed": {
    "metric": "provider_median",
    "value": 55,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 27
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1534.5608810287642,
    "date": "2026-12-12",
    "percentile": 99
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.493512511584801,
     "date": "2026-12-09",
     "percentile": 94
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.152,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.863333333333333,
     "date": "2026-12-09",
     "percentile": 99
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.348484848484849,
     "date": "2026-12-09",
     "percentile": 80
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1693.6,
     "date": "2026-12-09",
     "percentile": 91
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.608796296296296,
     "date": "2026-12-09",
     "percentile": 95
    }
   },
   "names": [
    "Xiaomi: MiMo-V2.6-Pro",
    "MiMo-V2.6-Pro"
   ]
  },
  {
   "id": "inclusionai/ling-3.1-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 30,
    "date": "2026-12-12",
    "percentile": 58
   },
   "speed": {
    "metric": "provider_median",
    "value": 60,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 33
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.43466172381835,
     "date": "2026-12-09",
     "percentile": 85
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.172,
     "date": "2026-12-09",
     "percentile": 45
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.83,
     "date": "2026-12-09",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.333333333333333,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1661.74,
     "date": "2026-12-09",
     "percentile": 88
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.568287037037037,
     "date": "2026-12-09",
     "percentile": 82
    }
   },
   "names": [
    "inclusionAI: Ling 3.1 Flash"
   ]
  },
  {
   "id": "direct/nex-n3-flash-preview",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 30.3,
    "date": "2026-12-12",
    "setting": "max",
    "percentile": 59
   },
   "names": [
    "Nex N3-Flash-Preview"
   ]
  },
  {
   "id": "thinkingmachines/inkling-2-small",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 30.7,
    "date": "2026-12-12",
    "percentile": 60
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.85,
    "date": "2026-12-12",
    "percentile": 90
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 125.434406403379,
    "date": "2026-12-09",
    "percentile": 79
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1456.1584242319332,
    "date": "2026-12-12",
    "percentile": 79
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 316.881322619235,
    "date": "2026-12-12",
    "percentile": 84
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.44114921223355,
     "date": "2026-12-09",
     "percentile": 87
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.287,
     "date": "2026-12-09",
     "percentile": 71
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "percentile": 92
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.131313131313131,
     "date": "2026-12-09",
     "percentile": 63
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1630.23,
     "date": "2026-12-09",
     "percentile": 84
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.523148148148148,
     "date": "2026-12-09",
     "percentile": 63
    }
   },
   "names": [
    "Thinking Machines: Inkling 2 Small",
    "Inkling 2 Small"
   ]
  },
  {
   "id": "google/gemini-3.8-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 31,
    "date": "2026-12-12",
    "percentile": 62
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.6,
    "date": "2026-12-12",
    "percentile": 89
   },
   "speed": {
    "metric": "provider_median",
    "value": 77.75,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 51
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1509.3863240065934,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 97
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.952525252525253,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 99
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.478220574606117,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 91
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.331,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 76
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.84,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 96
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.196969696969697,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 68
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1446.41,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 67
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.9022,
     "date": "2026-12-12",
     "percentile": 96
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.565972222222222,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 81
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 76.5,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 51
    }
   },
   "names": [
    "Google: Gemini 3.8 Flash",
    "Gemini 3.8 Flash"
   ]
  },
  {
   "id": "x-ai/grok-4.6",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 31,
    "date": "2026-12-12",
    "percentile": 62
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.75,
    "date": "2026-12-12",
    "percentile": 87
   },
   "speed": {
    "metric": "provider_median",
    "value": 129.25,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 80
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1464.0538691384993,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 82
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.94949494949495,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 99
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.440685820203893,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 86
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.215,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 59
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.81,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.212121212121212,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 69
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1661.41,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.894,
     "date": "2026-12-12",
     "percentile": 91
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.564814814814815,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 80
    }
   },
   "names": [
    "SpaceXSI: Grok 4.6",
    "Grok 4.6"
   ]
  },
  {
   "id": "baidu/ernie-5.5-flash-preview",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 31.3,
    "date": "2026-12-12",
    "percentile": 63
   },
   "speed": {
    "metric": "provider_median",
    "value": 160,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 86
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.225,
     "date": "2026-12-09",
     "percentile": 61
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.303030303030303,
     "date": "2026-12-09",
     "percentile": 75
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1691.07,
     "date": "2026-12-09",
     "percentile": 91
    }
   },
   "names": [
    "Baidu: ERNIE-5.5-Flash-Preview",
    "ERNIE 5.5 Flash Preview"
   ]
  },
  {
   "id": "direct/beam-2.0-pre-rl-checkpoint-",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 31.4,
    "date": "2026-12-12",
    "percentile": 64
   },
   "names": [
    "Beam 2.0 (Pre-RL Checkpoint)"
   ]
  },
  {
   "id": "z-ai/glm-5.3",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 32,
    "date": "2026-12-12",
    "percentile": 66
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 157,
    "date": "2026-12-12",
    "percentile": 85
   },
   "speed": {
    "metric": "provider_median",
    "value": 88.5,
    "date": "2026-12-12",
    "setting": "50 endpoints",
    "percentile": 60
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1499.6749676854247,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 94
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.917171717171717,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.422613531047266,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.179,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 49
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.796666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.419191919191919,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 85
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1657.49,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8676999999999999,
     "date": "2026-12-12",
     "percentile": 66
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.590277777777778,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 90
    }
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 138,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 81
    },
    "mistral": {
     "metric": "provider_endpoint",
     "value": 87.5,
     "date": "2026-12-12",
     "setting": "2 endpoints",
     "percentile": 59
    },
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 62,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 35
    },
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 55,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 27
    }
   },
   "names": [
    "Z.ai: GLM 5.3",
    "GLM-5.3"
   ]
  },
  {
   "id": "openai/gpt-5.6-terra",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 32,
    "date": "2026-12-12",
    "percentile": 66
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 160.66,
    "date": "2026-12-12",
    "percentile": 93
   },
   "speed": {
    "metric": "provider_median",
    "value": 98,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 66
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1485.4885065642638,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 89
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.925252525252525,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 90
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.429101019462465,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.288,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 72
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.83,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 89
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.862573099415205,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 66
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.353535353535354,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 81
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1464.34,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 68
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8665999999999999,
     "date": "2026-12-12",
     "percentile": 64
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.712244897959184,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 70
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.549768518518518,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 73
    }
   },
   "names": [
    "OpenAI: GPT-5.6 Terra",
    "GPT-5.6 Terra"
   ]
  },
  {
   "id": "deepseek/deepseek-v4.1-flash-1017",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 32.4,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 67
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.85,
    "date": "2026-12-12",
    "percentile": 90
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 217.109400255117,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 95
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 321.138766698622,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 86
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.433271547729379,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.253,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 67
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.338383838383838,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1745.77,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.559027777777778,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 77
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4.1 Flash 1017",
    "DeepSeek V4.1 Flash 1017"
   ]
  },
  {
   "id": "inclusionai/ling-3.2-flash",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 32.7,
    "date": "2026-12-12",
    "percentile": 68
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 113.493467716827,
    "date": "2026-12-09",
    "percentile": 75
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 320.431328973095,
    "date": "2026-12-12",
    "percentile": 85
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.185,
     "date": "2026-12-09",
     "percentile": 52
    }
   },
   "names": [
    "inclusionAI: Ling 3.2 Flash",
    "Ling 3.2 Flash"
   ]
  },
  {
   "id": "qwen/qwen3.8-max-0902",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 34,
    "date": "2026-12-12",
    "percentile": 69
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 155.93,
    "date": "2026-12-12",
    "percentile": 82
   },
   "speed": {
    "metric": "provider_median",
    "value": 53,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 23
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1502.6923755771313,
    "date": "2026-12-12",
    "percentile": 95
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.928282828282828,
     "date": "2026-12-09",
     "percentile": 92
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.430954587581094,
     "date": "2026-12-09",
     "percentile": 83
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.24,
     "date": "2026-12-09",
     "percentile": 63
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.803333333333333,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.388888888888889,
     "date": "2026-12-09",
     "percentile": 83
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1678.02,
     "date": "2026-12-09",
     "percentile": 89
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8859999999999999,
     "date": "2026-12-12",
     "percentile": 84
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.532407407407407,
     "date": "2026-12-09",
     "percentile": 64
    }
   },
   "names": [
    "Qwen: Qwen3.8 Max (0902)",
    "Qwen3.8 Max (0902)"
   ]
  },
  {
   "id": "tencent/hy4",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 34.6,
    "date": "2026-12-12",
    "percentile": 70
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 96.5945674518697,
    "date": "2026-12-09",
    "percentile": 66
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 326.001561975678,
    "date": "2026-12-12",
    "percentile": 87
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.327,
     "date": "2026-12-09",
     "percentile": 75
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.373737373737374,
     "date": "2026-12-09",
     "percentile": 82
    }
   },
   "names": [
    "Tencent: Hy4",
    "Tencent Hy4"
   ]
  },
  {
   "id": "x-ai/grok-4.7",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 35.4,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 71
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.46,
    "date": "2026-12-12",
    "percentile": 83
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 92.168212862173,
    "date": "2026-12-09",
    "setting": "xHigh",
    "percentile": 63
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1424.2437790554438,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 66
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 320.462870654415,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 85
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.431417979610751,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 84
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.232,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 62
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.766666666666667,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.257575757575758,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 72
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1719.13,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 92
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.574074074074074,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 83
    }
   },
   "names": [
    "SpaceXSI: Grok 4.7",
    "Grok 4.7"
   ]
  },
  {
   "id": "meta/muse-ember",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 36,
    "date": "2026-12-12",
    "percentile": 72
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.27,
    "date": "2026-12-12",
    "percentile": 88
   },
   "speed": {
    "metric": "provider_median",
    "value": 162.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 87
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.251,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 66
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.409090909090909,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    }
   },
   "names": [
    "Meta: Muse Ember",
    "Muse Ember"
   ]
  },
  {
   "id": "anthropic/claude-haiku-5.5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 36.5,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 73
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 160.1,
    "date": "2026-12-12",
    "percentile": 92
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 256.623635083254,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 97
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1452.1580159163889,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 76
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 326.314790782688,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 88
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.443929564411492,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.296,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 73
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.328282828282828,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1629.39,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.549768518518518,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 73
    }
   },
   "names": [
    "Anthropic: Claude Haiku 5.5",
    "Claude Haiku 5.5"
   ]
  },
  {
   "id": "meta/muse-spark-1.3",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 37,
    "date": "2026-12-12",
    "percentile": 74
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.33,
    "date": "2026-12-12",
    "percentile": 89
   },
   "speed": {
    "metric": "provider_median",
    "value": 105.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 71
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1509.6467140137922,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 97
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.941414141414141,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 97
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.487025023169602,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.337,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 77
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.83,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.333333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 78
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1680.99,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 90
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.597222222222222,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 91
    }
   },
   "names": [
    "Meta: Muse Spark 1.3",
    "Muse Spark 1.3"
   ]
  },
  {
   "id": "amazon/ergo-1.0",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 38,
    "date": "2026-12-12",
    "percentile": 75
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.76,
    "date": "2026-12-12",
    "percentile": 88
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 343.322657726357,
    "date": "2026-12-09",
    "percentile": 99
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 326.562641337106,
    "date": "2026-12-12",
    "percentile": 88
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.205,
     "date": "2026-12-09",
     "percentile": 55
    }
   },
   "names": [
    "Amazon Ergo"
   ]
  },
  {
   "id": "stepfun/step-5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 40,
    "date": "2026-12-12",
    "percentile": 76
   },
   "speed": {
    "metric": "provider_median",
    "value": 122.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 79
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.435,
     "date": "2026-12-09",
     "percentile": 82
    }
   },
   "names": [
    "StepFun: Step 5"
   ]
  },
  {
   "id": "stepfun/step-5-preview",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 40.4,
    "date": "2026-12-12",
    "percentile": 77
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1481.2739667355659,
    "date": "2026-12-12",
    "percentile": 87
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.464782205746061,
     "date": "2026-12-09",
     "percentile": 90
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.243,
     "date": "2026-12-09",
     "percentile": 65
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.883333333333333,
     "date": "2026-12-09",
     "percentile": 99
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.333333333333333,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1593.15,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.58912037037037,
     "date": "2026-12-09",
     "percentile": 89
    }
   },
   "names": [
    "StepFun: Step 5 Preview",
    "Step 5",
    "Step 5 Preview"
   ]
  },
  {
   "id": "direct/muse-ember-1.1",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 40.8,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 78
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 160.3,
    "date": "2026-12-12",
    "percentile": 92
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 332.900546594741,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 90
   },
   "names": [
    "Muse Ember 1.1"
   ]
  },
  {
   "id": "z-ai/glm-5.4",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 41.7,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 79
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.77,
    "date": "2026-12-12",
    "percentile": 84
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 98.3440667724605,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 66
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 329.691326622982,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 89
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.369,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 78
    }
   },
   "names": [
    "Z.ai: GLM 5.4",
    "GLM-5.4"
   ]
  },
  {
   "id": "qwen/qwen4-max",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 42.8,
    "date": "2026-12-12",
    "percentile": 80
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 159.81,
    "date": "2026-12-12",
    "percentile": 91
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 90.5713900746414,
    "date": "2026-12-09",
    "percentile": 62
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 334.155777566971,
    "date": "2026-12-12",
    "percentile": 90
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.449,
     "date": "2026-12-09",
     "percentile": 85
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.484848484848485,
     "date": "2026-12-09",
     "percentile": 87
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1809.72,
     "date": "2026-12-09",
     "percentile": 97
    }
   },
   "names": [
    "Qwen: Qwen4 Max",
    "Qwen4-Max",
    "Qwen4 Max"
   ]
  },
  {
   "id": "meta/muse-wonder",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 43.7,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 81
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 161.59,
    "date": "2026-12-12",
    "percentile": 93
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 85.2207978218524,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 58
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1522.4761559521833,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 98
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 335.407254911209,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 91
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.500926784059314,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.39,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 81
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.806666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.52020202020202,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 89
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1770.34,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.603009259259259,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 93
    }
   },
   "names": [
    "Meta: Muse Wonder",
    "Muse Wonder"
   ]
  },
  {
   "id": "openai/gpt-6-sol",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 44,
    "date": "2026-12-12",
    "percentile": 83
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 163.54,
    "date": "2026-12-12",
    "percentile": 95
   },
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1447.6237488714673,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 75
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.479147358665431,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.452,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.836666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.439393939393939,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1517.47,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.576388888888889,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    }
   },
   "names": [
    "OpenAI: GPT-6 Sol",
    "GPT-6 Sol"
   ]
  },
  {
   "id": "anthropic/claude-opus-5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 44,
    "date": "2026-12-12",
    "percentile": 83
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 164.16,
    "date": "2026-12-12",
    "percentile": 95
   },
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 42
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1531.9875258699794,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 99
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.937373737373737,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 96
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.548656163113994,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.448,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.82,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.48989898989899,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 88
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1732.5,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 93
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.9159,
     "date": "2026-12-12",
     "percentile": 99
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.563657407407407,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 78
    }
   },
   "names": [
    "Anthropic: Claude Opus 5",
    "Claude Opus 5"
   ]
  },
  {
   "id": "moonshotai/kimi-k3.1-pro",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 46.6,
    "date": "2026-12-12",
    "percentile": 84
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 160.93,
    "date": "2026-12-12",
    "percentile": 93
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 33.9577044192754,
    "date": "2026-12-09",
    "percentile": 9
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1487.4497417643142,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 90
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 337.432661897283,
    "date": "2026-12-12",
    "percentile": 92
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.524559777571826,
     "date": "2026-12-09",
     "percentile": 96
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.373,
     "date": "2026-12-09",
     "percentile": 80
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.863333333333333,
     "date": "2026-12-09",
     "percentile": 99
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.671717171717172,
     "date": "2026-12-09",
     "percentile": 100
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1858.34,
     "date": "2026-12-09",
     "percentile": 99
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.607638888888889,
     "date": "2026-12-09",
     "percentile": 94
    }
   },
   "names": [
    "MoonshotAI: Kimi K3.1 Pro",
    "Kimi K3.1 Pro"
   ]
  },
  {
   "id": "minimax/minimax-m4",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 46.7,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 85
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 117.327153270835,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 77
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 339.209639804653,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 93
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.437,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    }
   },
   "names": [
    "MiniMax: MiniMax M4",
    "MiniMax-M4"
   ]
  },
  {
   "id": "direct/muse-wonder-full",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 49.9,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 86
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 342.031189763418,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 93
   },
   "names": [
    "Muse Wonder Full"
   ]
  },
  {
   "id": "anthropic/claude-fable-5.1",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 50,
    "date": "2026-12-12",
    "percentile": 87
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 166.37,
    "date": "2026-12-12",
    "percentile": 97
   },
   "speed": {
    "metric": "provider_median",
    "value": 65,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 39
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1528.1445402252104,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 98
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.937373737373737,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.591288229842447,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 99
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.601,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.853333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.55050505050505,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 91
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1768.4,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.9238,
     "date": "2026-12-12",
     "percentile": 100
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.630787037037037,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    }
   },
   "names": [
    "Anthropic: Claude Fable 5.1",
    "Claude Fable 5.1"
   ]
  },
  {
   "id": "google/gemini-4-argon",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 50.5,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 88
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 165.89,
    "date": "2026-12-12",
    "percentile": 96
   },
   "speed": {
    "metric": "provider_median",
    "value": 47.25,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 20
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1540.2173869278588,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 99
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.570898980537535,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 99
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.567,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 89
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.796666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 74
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.570707070707071,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 93
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1636.33,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 85
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.618055555555556,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 97
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 131.5,
     "date": "2026-12-12",
     "setting": "2 endpoints",
     "percentile": 80
    }
   },
   "names": [
    "Google: Gemini 4 Argon",
    "Gemini 4 Argon"
   ]
  },
  {
   "id": "openai/gpt-6.1-terra",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 51.4,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 89
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 166.79,
    "date": "2026-12-12",
    "percentile": 97
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 65.4283204178095,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 39
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1480.7526652111746,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 87
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 346.360370031244,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 94
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.462465245597776,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 89
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.473,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.555555555555556,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 91
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1475.55,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 72
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.550925925925926,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 75
    }
   },
   "names": [
    "OpenAI: GPT-6.1 Terra",
    "GPT-6.1 Terra"
   ]
  },
  {
   "id": "google/gemini-4-hydrogen",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 54.1,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 90
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 166.06,
    "date": "2026-12-12",
    "percentile": 96
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 180.384873881248,
    "date": "2026-12-09",
    "setting": "xHigh",
    "percentile": 90
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1512.3858748208656,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 97
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 347.737276819138,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 95
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.588,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 91
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.535353535353535,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 90
    }
   },
   "names": [
    "Google: Gemini 4 Hydrogen",
    "Gemini 4 Hydrogen"
   ]
  },
  {
   "id": "anthropic/claude-sonnet-5.5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 54.7,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 91
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 165.86,
    "date": "2026-12-12",
    "percentile": 96
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 140.218018629405,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 83
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1499.6072607156095,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 94
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 351.077249387213,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 96
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.549582947173309,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.533,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 88
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 87
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.636363636363636,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1837.82,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.609953703703704,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    }
   },
   "names": [
    "Anthropic: Claude Sonnet 5.5",
    "Claude Sonnet 5.5"
   ]
  },
  {
   "id": "openai/gpt-6.1-sol",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 55,
    "date": "2026-12-12",
    "percentile": 92
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 167.96,
    "date": "2026-12-12",
    "percentile": 98
   },
   "speed": {
    "metric": "provider_median",
    "value": 54.5,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 26
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1490.4424504889987,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 91
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.529193697868397,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.588,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 91
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.84,
     "date": "2026-12-09",
     "setting": "Low",
     "percentile": 96
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.560606060606061,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1611.39,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.55787037037037,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 76
    }
   },
   "names": [
    "OpenAI: GPT-6.1 Sol",
    "GPT-6.1 Sol"
   ]
  },
  {
   "id": "openai/gpt-6-astra",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 57,
    "date": "2026-12-12",
    "percentile": 93
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 168.5,
    "date": "2026-12-12",
    "percentile": 99
   },
   "speed": {
    "metric": "provider_median",
    "value": 54,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 24
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1494.414541433422,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 92
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.962626262626263,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 100
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.546802594995366,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.638,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.806666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.595959595959596,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 94
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1591.6,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 78
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.564814814814815,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    }
   },
   "names": [
    "OpenAI: GPT-6 Astra",
    "GPT-6 Astra"
   ]
  },
  {
   "id": "openai/gpt-6.2-sol",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 57.3,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 94
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 167.58,
    "date": "2026-12-12",
    "percentile": 97
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 63.2353530297156,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 37
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1449.8136812692173,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 76
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 355.218722215274,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 98
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.64,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.601010101010101,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1551.12,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 75
    }
   },
   "names": [
    "OpenAI: GPT-6.2 Sol",
    "GPT-6.2 Sol"
   ]
  },
  {
   "id": "anthropic/claude-opus-5.5",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 59.1,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 95
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 167.89,
    "date": "2026-12-12",
    "percentile": 98
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 117.833548979499,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 77
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1542.788033888039,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 100
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 354.062888406482,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 96
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.613531047265987,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.679,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.846666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.595959595959596,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1866.27,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.668981481481482,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 99
    }
   },
   "names": [
    "Anthropic: Claude Opus 5.5",
    "Claude Opus 5.5"
   ]
  },
  {
   "id": "google/gemini-4-carbon",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 60.1,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 96
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 168.45,
    "date": "2026-12-12",
    "percentile": 99
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 65.7149686352024,
    "date": "2026-12-09",
    "setting": "High",
    "percentile": 40
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1563.4201346923523,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 100
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 354.718713307011,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 97
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.691,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 97
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.651515151515151,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 99
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1732.68,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 94
    }
   },
   "names": [
    "Google: Gemini 4 Carbon",
    "Gemini 4 Carbon"
   ]
  },
  {
   "id": "google/gemini-4-neon",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 61.5,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 97
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 170.75,
    "date": "2026-12-12",
    "percentile": 99
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 93.256331237554,
    "date": "2026-12-09",
    "setting": "xHigh",
    "percentile": 64
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1554.985756286796,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 100
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 360.390686912116,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 99
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.713,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 98
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.636363636363636,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 97
    }
   },
   "names": [
    "Google: Gemini 4 Neon",
    "Gemini 4 Neon"
   ]
  },
  {
   "id": "openai/gpt-6.2-astra",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 62,
    "date": "2026-12-12",
    "percentile": 98
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 170.77,
    "date": "2026-12-12",
    "percentile": 100
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 38.144372053,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 12
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1446.5502999917119,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 74
   },
   "components": {
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.722,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 99
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.641414141414141,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1563.06,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 77
    }
   },
   "names": [
    "OpenAI: GPT-6.2 Astra",
    "GPT-6.2 Astra"
   ]
  },
  {
   "id": "openai/gpt-6.3-astra",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 64,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 99
   },
   "speed": {
    "metric": "provider_median",
    "value": 80,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 53
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 366.47229214221,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 99
   },
   "names": [
    "OpenAI: GPT-6.3 Astra",
    "GPT-6.3 Astra"
   ]
  },
  {
   "id": "anthropic/claude-fable-5.2",
   "quality": {
    "metric": "aa_intelligence_index",
    "value": 64.8,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 100
   },
   "epoch": {
    "metric": "epoch_eci",
    "value": 172.35,
    "date": "2026-12-12",
    "percentile": 100
   },
   "speed": {
    "metric": "aa_output_tokens_per_second",
    "value": 110.352094613847,
    "date": "2026-12-09",
    "setting": "Max",
    "percentile": 74
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1486.1819261184812,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 89
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 367.466580516753,
    "date": "2026-12-12",
    "setting": "Max, Default Fallback",
    "percentile": 100
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.742817423540315,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.802,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 92
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.595959595959596,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 94
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1829.88,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.677083333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    }
   },
   "names": [
    "Anthropic: Claude Fable 5.2",
    "Claude Fable 5.2"
   ]
  },
  {
   "id": "direct/cerebras-gpt-13b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 50.76,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "Cerebras-GPT-13B"
   ]
  },
  {
   "id": "direct/dolly-2.0-12b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 57.1,
    "date": "2026-12-12",
    "percentile": 0
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 776.2295679339709,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "Dolly 2.0-12b",
    "Dolly 2.0 12B"
   ]
  },
  {
   "id": "direct/redpajama-incite-7b-base",
   "epoch": {
    "metric": "epoch_eci",
    "value": 59.19,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "RedPajama-INCITE-7B-Base"
   ]
  },
  {
   "id": "direct/qwen-1-8b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 61.18,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "Qwen-1_8B"
   ]
  },
  {
   "id": "direct/open-llama-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 65.68,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "open_llama_7b"
   ]
  },
  {
   "id": "direct/starcoder-2-3b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 67.77,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "StarCoder 2 3B"
   ]
  },
  {
   "id": "direct/deepseek-coder-6.7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 68.68,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "DeepSeek Coder 6.7B"
   ]
  },
  {
   "id": "direct/qwen2.5-coder-0.5b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 69.31,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "Qwen2.5-Coder-0.5B"
   ]
  },
  {
   "id": "direct/phi-1.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 69.47,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "Phi-1.5"
   ]
  },
  {
   "id": "direct/xgen-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 71.45,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "XGen-7B"
   ]
  },
  {
   "id": "direct/starcoder-2-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 73.53,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "StarCoder 2 7B"
   ]
  },
  {
   "id": "direct/falcon-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 74.34,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Falcon-7B"
   ]
  },
  {
   "id": "direct/mpt-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 74.66,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "MPT-7B"
   ]
  },
  {
   "id": "direct/chatglm2-6b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 74.71,
    "date": "2026-12-12",
    "percentile": 5
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 901.8725816501203,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "chatglm2-6b",
    "ChatGLM2 6B"
   ]
  },
  {
   "id": "direct/codeqwen1.5-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 76.01,
    "date": "2026-12-12",
    "percentile": 5
   },
   "names": [
    "CodeQwen1.5-7B"
   ]
  },
  {
   "id": "direct/gemma-2b-it",
   "epoch": {
    "metric": "epoch_eci",
    "value": 76.73,
    "date": "2026-12-12",
    "percentile": 5
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1009.5629179078662,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Gemma 2B",
    "Gemma 2B IT"
   ]
  },
  {
   "id": "direct/vicuna-13b-v1.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 77.04,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "vicuna-13b-v1.1"
   ]
  },
  {
   "id": "direct/deepseek-coder-33b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 77.27,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "DeepSeek Coder 33B"
   ]
  },
  {
   "id": "direct/llama-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 78.35,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "LLaMA-7B"
   ]
  },
  {
   "id": "direct/llama-2-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 84.07,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "Llama 2-7B"
   ]
  },
  {
   "id": "direct/intellect-1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 84.21,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "INTELLECT-1"
   ]
  },
  {
   "id": "direct/baichuan-2-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 84.42,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "Baichuan 2-7B"
   ]
  },
  {
   "id": "direct/internlm-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 85.47,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "internlm-7b"
   ]
  },
  {
   "id": "direct/llama-13b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 86.06,
    "date": "2026-12-12",
    "percentile": 9
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 682.8812752280667,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "LLaMA-13B",
    "LLaMA 13B"
   ]
  },
  {
   "id": "direct/mpt-30b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 86.06,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "MPT-30B"
   ]
  },
  {
   "id": "direct/qwen2.5-coder-1.5b-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 89.79,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "Qwen2.5-Coder (1.5B)"
   ]
  },
  {
   "id": "direct/qwen-7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 89.89,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Qwen-7B"
   ]
  },
  {
   "id": "direct/falcon-40b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 91.44,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Falcon-40B"
   ]
  },
  {
   "id": "direct/baichuan2-13b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 92.43,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Baichuan2-13B"
   ]
  },
  {
   "id": "direct/palm-2-s",
   "epoch": {
    "metric": "epoch_eci",
    "value": 94.53,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "PaLM 2-S"
   ]
  },
  {
   "id": "direct/llama-2-34b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 94.66,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Llama 2-34B"
   ]
  },
  {
   "id": "direct/yi-6b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 94.83,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Yi 6B"
   ]
  },
  {
   "id": "direct/starcoder-2-15b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 96.69,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "StarCoder 2 15B"
   ]
  },
  {
   "id": "direct/phi-2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 96.82,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "Phi-2"
   ]
  },
  {
   "id": "direct/llama-2-13b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 96.98,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "Llama 2-13B"
   ]
  },
  {
   "id": "direct/llama-33b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 97.03,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "LLaMA-33B"
   ]
  },
  {
   "id": "direct/qwen2.5-coder-3b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 97.29,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "Qwen2.5-Coder-3B"
   ]
  },
  {
   "id": "direct/palm-2-m",
   "epoch": {
    "metric": "epoch_eci",
    "value": 98.68,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "PaLM 2-M"
   ]
  },
  {
   "id": "direct/internlm-20b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 99.45,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "internlm-20b"
   ]
  },
  {
   "id": "direct/falcon-2-11b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 99.75,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "Falcon 2 11B"
   ]
  },
  {
   "id": "direct/nemotron-4-15b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 99.76,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "Nemotron-4 15B"
   ]
  },
  {
   "id": "direct/deepseek-coder-v2-lite-base",
   "epoch": {
    "metric": "epoch_eci",
    "value": 99.93,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "DeepSeek-Coder-V2-Lite-Base"
   ]
  },
  {
   "id": "direct/llama-65b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 102.01,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "LLaMA-65B"
   ]
  },
  {
   "id": "direct/qwen-14b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 102.16,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "Qwen-14B"
   ]
  },
  {
   "id": "direct/yi-9b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 102.62,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "Yi-9B"
   ]
  },
  {
   "id": "direct/mistral-7b-v0.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 103.2,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "Mistral 7B v0.1"
   ]
  },
  {
   "id": "direct/gemma-7b-it",
   "epoch": {
    "metric": "epoch_eci",
    "value": 103.59,
    "date": "2026-12-12",
    "percentile": 17
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1048.0854935967566,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "Gemma 7B",
    "Gemma 7B IT"
   ]
  },
  {
   "id": "direct/llama-2-70b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 106.03,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Llama 2-70B"
   ]
  },
  {
   "id": "direct/gpt-3.5-turbo-jun-2023-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 106.37,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "GPT-3.5 Turbo (Jun 2023)"
   ]
  },
  {
   "id": "direct/falcon-180b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 107.33,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "Falcon-180B"
   ]
  },
  {
   "id": "direct/qwen2.5-coder-7b-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 107.84,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "Qwen2.5-Coder (7B)"
   ]
  },
  {
   "id": "direct/llama-3-8b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 109.29,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "Llama 3-8B"
   ]
  },
  {
   "id": "direct/stable-beluga-2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 109.62,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "Stable Beluga 2"
   ]
  },
  {
   "id": "direct/phi-3-mini-3.8b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 110.79,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "phi-3-mini 3.8B"
   ]
  },
  {
   "id": "meta-llama/llama-3.1-8b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 111.04,
    "date": "2026-12-12",
    "percentile": 20
   },
   "speed": {
    "metric": "provider_median",
    "value": 126.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 80
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1194.7541648169417,
    "date": "2026-12-12",
    "percentile": 23
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.258585858585859,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0529,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.18,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.16374269005848,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.285714285714286,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.116402116402116,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.0433333333333333,
     "date": "2026-12-09",
     "percentile": 6
    }
   },
   "providerSpeeds": {
    "groq": {
     "metric": "provider_endpoint",
     "value": 358,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 99
    }
   },
   "names": [
    "Meta: Llama 3.1 8B Instruct",
    "Llama 3.1-8B",
    "Llama 3.1 8B Instruct"
   ]
  },
  {
   "id": "direct/gemma-2-9b-it",
   "epoch": {
    "metric": "epoch_eci",
    "value": 112.56,
    "date": "2026-12-12",
    "percentile": 20
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1173.4484276911496,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "Gemma 2 9B",
    "Gemma 2 9B IT"
   ]
  },
  {
   "id": "direct/gpt-3.5-turbo-nov-2023-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 112.79,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "GPT-3.5 Turbo (Nov 2023)"
   ]
  },
  {
   "id": "direct/gpt-3.5-turbo-jan-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 113,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "GPT-3.5 Turbo (Jan 2024)"
   ]
  },
  {
   "id": "direct/mixtral-8x7b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 113.31,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "Mixtral 8x7B"
   ]
  },
  {
   "id": "direct/qwen2.5-coder-14b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 113.9,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "Qwen2.5-Coder-14B"
   ]
  },
  {
   "id": "mistralai/mistral-nemo",
   "epoch": {
    "metric": "epoch_eci",
    "value": 114.01,
    "date": "2026-12-12",
    "percentile": 22
   },
   "speed": {
    "metric": "provider_median",
    "value": 37.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 11
   },
   "names": [
    "Mistral: Mistral Nemo",
    "Mistral NeMo"
   ]
  },
  {
   "id": "direct/palm-2-l",
   "epoch": {
    "metric": "epoch_eci",
    "value": 114.13,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "PaLM 2-L"
   ]
  },
  {
   "id": "direct/claude-instant",
   "epoch": {
    "metric": "epoch_eci",
    "value": 114.2,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "Claude Instant"
   ]
  },
  {
   "id": "direct/phi-3-medium-14b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 114.22,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "phi-3-medium 14B"
   ]
  },
  {
   "id": "direct/phi-3-small-7.4b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 116.34,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "phi-3-small 7.4B"
   ]
  },
  {
   "id": "anthropic/claude-2.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 117.32,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "Anthropic: Claude 2",
    "Claude 2"
   ]
  },
  {
   "id": "anthropic/claude-3-haiku",
   "epoch": {
    "metric": "epoch_eci",
    "value": 117.91,
    "date": "2026-12-12",
    "percentile": 24
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1198.9337338193543,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "Anthropic: Claude 3 Haiku",
    "Claude 3 Haiku",
    "Claude 3 Haiku (20240307)"
   ]
  },
  {
   "id": "qwen/qwen-2.5-coder-32b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 118.76,
    "date": "2026-12-12",
    "percentile": 25
   },
   "speed": {
    "metric": "provider_median",
    "value": 44,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 18
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1275.5898132701775,
    "date": "2026-12-12",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.417171717171717,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0351,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.295238095238095,
     "date": "2026-12-09",
     "percentile": 28
    }
   },
   "providerSpeeds": {
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 44,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 18
    }
   },
   "names": [
    "Qwen2.5 Coder 32B Instruct",
    "Qwen2.5-Coder-32B",
    "Qwen2.5-Coder-32B-Instruct"
   ]
  },
  {
   "id": "google/gemma-2-27b-it",
   "epoch": {
    "metric": "epoch_eci",
    "value": 118.81,
    "date": "2026-12-12",
    "percentile": 25
   },
   "speed": {
    "metric": "provider_median",
    "value": 64,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 38
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1210.8743338431348,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "Google: Gemma 2 27B",
    "Gemma 2 27B",
    "Gemma 2 27B IT"
   ]
  },
  {
   "id": "mistralai/mixtral-8x22b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 118.83,
    "date": "2026-12-12",
    "percentile": 25
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.332323232323232,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0401,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.148148148148148,
     "date": "2026-12-09",
     "percentile": 8
    }
   },
   "names": [
    "Mistral: Mixtral 8x22B Instruct",
    "Mixtral 8x22B"
   ]
  },
  {
   "id": "anthropic/claude-3-sonnet",
   "epoch": {
    "metric": "epoch_eci",
    "value": 119.82,
    "date": "2026-12-12",
    "percentile": 26
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1222.6761875380398,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "Anthropic: Claude 3 Sonnet",
    "Claude 3 Sonnet",
    "Claude 3 Sonnet (20240229)"
   ]
  },
  {
   "id": "direct/gpt-4-jun-2023-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 119.91,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "GPT-4 (Jun 2023)"
   ]
  },
  {
   "id": "mistralai/mistral-large",
   "epoch": {
    "metric": "epoch_eci",
    "value": 120.13,
    "date": "2026-12-12",
    "percentile": 26
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1275.3965567018258,
    "date": "2026-12-12",
    "percentile": 34
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.350505050505051,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.035,
     "date": "2026-12-09",
     "percentile": 4
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6970999999999999,
     "date": "2026-12-12",
     "percentile": 5
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.177777777777778,
     "date": "2026-12-09",
     "percentile": 10
    }
   },
   "names": [
    "Mistral Large"
   ]
  },
  {
   "id": "direct/gemini-1.5-flash-may-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 120.75,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Gemini 1.5 Flash (May 2024)"
   ]
  },
  {
   "id": "direct/deepseek-v2-moe-236b-may-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 120.84,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "DeepSeek-V2 (MoE-236B, May 2024)"
   ]
  },
  {
   "id": "direct/llama-3-70b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 121.49,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Llama 3-70B"
   ]
  },
  {
   "id": "direct/gpt-4-mar-2023-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 121.58,
    "date": "2026-12-12",
    "percentile": 28
   },
   "names": [
    "GPT-4 (Mar 2023)"
   ]
  },
  {
   "id": "openai/gpt-4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 121.58,
    "date": "2026-12-12",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1208.6352081482091,
    "date": "2026-12-12",
    "percentile": 25
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 141.536143828867,
    "date": "2026-12-12",
    "percentile": 13
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.349494949494949,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.331972789115646,
     "date": "2026-12-09",
     "percentile": 12
    }
   },
   "names": [
    "OpenAI: GPT-4",
    "GPT-4"
   ]
  },
  {
   "id": "direct/qwen2-72b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 122.49,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "Qwen2-72B"
   ]
  },
  {
   "id": "direct/llama-3.2-90b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 123.01,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "Llama 3.2 90B"
   ]
  },
  {
   "id": "openai/gpt-4o-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 123.95,
    "date": "2026-12-12",
    "percentile": 29
   },
   "speed": {
    "metric": "provider_median",
    "value": 74,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 48
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 155.955921533475,
    "date": "2026-12-12",
    "percentile": 16
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.426262626262626,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.042,
     "date": "2026-12-09",
     "percentile": 13
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6273,
     "date": "2026-12-12",
     "percentile": 0
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.30952380952381,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.233862433862434,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.146666666666667,
     "date": "2026-12-09",
     "percentile": 22
    }
   },
   "names": [
    "OpenAI: GPT-4o-mini",
    "GPT-4o mini"
   ]
  },
  {
   "id": "meta-llama/llama-3.1-70b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 124.78,
    "date": "2026-12-12",
    "percentile": 30
   },
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 42
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1259.6299256887412,
    "date": "2026-12-12",
    "percentile": 31
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.409090909090909,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0447,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.152046783625731,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.34421768707483,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.231746031746032,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.04,
     "date": "2026-12-09",
     "percentile": 4
    }
   },
   "names": [
    "Meta: Llama 3.1 70B Instruct",
    "Llama 3.1-70B",
    "Llama 3.1 70B Instruct"
   ]
  },
  {
   "id": "anthropic/claude-3.5-haiku",
   "epoch": {
    "metric": "epoch_eci",
    "value": 124.8,
    "date": "2026-12-12",
    "percentile": 30
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1286.2682469425374,
    "date": "2026-12-12",
    "percentile": 36
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.408080808080808,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0363,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.273333333333333,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.245614035087719,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 220.67,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.427891156462585,
     "date": "2026-12-09",
     "percentile": 31
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.314285714285714,
     "date": "2026-12-09",
     "percentile": 31
    }
   },
   "names": [
    "Anthropic: Claude 3.5 Haiku",
    "Claude 3.5 Haiku",
    "Claude 3.5 Haiku (20241022)"
   ]
  },
  {
   "id": "direct/gpt-4-turbo-nov-2023-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 124.84,
    "date": "2026-12-12",
    "percentile": 30
   },
   "names": [
    "GPT-4 Turbo (Nov 2023)"
   ]
  },
  {
   "id": "direct/gemini-1.5-pro-may-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 125.47,
    "date": "2026-12-12",
    "percentile": 31
   },
   "names": [
    "Gemini 1.5 Pro (May 2024)"
   ]
  },
  {
   "id": "anthropic/claude-3-opus",
   "epoch": {
    "metric": "epoch_eci",
    "value": 125.69,
    "date": "2026-12-12",
    "percentile": 31
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1264.1413765097839,
    "date": "2026-12-12",
    "percentile": 31
   },
   "names": [
    "Anthropic: Claude 3 Opus",
    "Claude 3 Opus",
    "Claude 3 Opus (20240229)"
   ]
  },
  {
   "id": "direct/gpt-4-turbo-apr-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 125.91,
    "date": "2026-12-12",
    "percentile": 32
   },
   "names": [
    "GPT-4 Turbo (Apr 2024)"
   ]
  },
  {
   "id": "openai/gpt-4-turbo",
   "epoch": {
    "metric": "epoch_eci",
    "value": 125.91,
    "date": "2026-12-12",
    "percentile": 32
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1268.2974283015114,
    "date": "2026-12-12",
    "percentile": 33
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 161.513307811462,
    "date": "2026-12-12",
    "percentile": 21
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0313,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.291005291005291,
     "date": "2026-12-09",
     "percentile": 26
    }
   },
   "names": [
    "OpenAI: GPT-4 Turbo",
    "GPT-4 Turbo"
   ]
  },
  {
   "id": "meta-llama/llama-3.3-70b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 126.21,
    "date": "2026-12-12",
    "percentile": 32
   },
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "7 endpoints",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1268.0783878627556,
    "date": "2026-12-12",
    "percentile": 32
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.497979797979798,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0356,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.156666666666667,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.266081871345029,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.470748299319728,
     "date": "2026-12-09",
     "percentile": 36
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.287830687830688,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.0766666666666667,
     "date": "2026-12-09",
     "percentile": 15
    }
   },
   "providerSpeeds": {
    "groq": {
     "metric": "provider_endpoint",
     "value": 214,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 95
    },
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 56,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 28
    }
   },
   "names": [
    "Meta: Llama 3.3 70B Instruct",
    "Llama 3.3 70B",
    "Llama 3.3 70B Instruct"
   ]
  },
  {
   "id": "mistralai/mistral-large-2407",
   "epoch": {
    "metric": "epoch_eci",
    "value": 126.49,
    "date": "2026-12-12",
    "percentile": 33
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1276.5863499824761,
    "date": "2026-12-12",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.471717171717172,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0295,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.02,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.330409356725146,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.316326530612245,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.266666666666667,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    }
   },
   "names": [
    "Mistral Large 2407",
    "Mistral Large 2 (Jul 2024)",
    "Mistral Large 2 (2407)"
   ]
  },
  {
   "id": "openai/gpt-4.1-nano",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.03,
    "date": "2026-12-12",
    "percentile": 33
   },
   "speed": {
    "metric": "provider_median",
    "value": 61,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 34
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1305.547808558166,
    "date": "2026-12-12",
    "percentile": 40
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.512121212121212,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0375347544022243,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.203333333333333,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.172514619883041,
     "date": "2026-12-09",
     "percentile": 10
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6347999999999999,
     "date": "2026-12-12",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.320408163265306,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.325925925925926,
     "date": "2026-12-09",
     "percentile": 35
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.24,
     "date": "2026-12-09",
     "percentile": 30
    }
   },
   "names": [
    "OpenAI: GPT-4.1 Nano",
    "GPT-4.1 nano",
    "GPT-4.1 nano (2025-04-14)"
   ]
  },
  {
   "id": "direct/gemini-1.5-flash-sep-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.11,
    "date": "2026-12-12",
    "percentile": 33
   },
   "names": [
    "Gemini 1.5 Flash (Sep 2024)"
   ]
  },
  {
   "id": "openai/gpt-4o",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.19,
    "date": "2026-12-12",
    "percentile": 34
   },
   "speed": {
    "metric": "provider_median",
    "value": 77,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 51
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.543434343434343,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0242,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.493333333333333,
     "date": "2026-12-09",
     "percentile": 24
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.251461988304094,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.342857142857143,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.308994708994709,
     "date": "2026-12-09",
     "percentile": 30
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.06,
     "date": "2026-12-09",
     "percentile": 9
    }
   },
   "names": [
    "OpenAI: GPT-4o",
    "GPT-4o (Aug 2024)"
   ]
  },
  {
   "id": "qwen/qwen-2.5-72b-instruct",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.3,
    "date": "2026-12-12",
    "percentile": 34
   },
   "speed": {
    "metric": "provider_median",
    "value": 46,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 19
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1292.3946154348039,
    "date": "2026-12-12",
    "percentile": 38
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.490909090909091,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0356,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.345029239766082,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.368707482993197,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.276190476190476,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.14,
     "date": "2026-12-09",
     "percentile": 20
    }
   },
   "names": [
    "Qwen2.5 72B Instruct",
    "Qwen2.5-72B",
    "Qwen2.5-72B-Instruct"
   ]
  },
  {
   "id": "google/gemma-3-27b-it",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.7,
    "date": "2026-12-12",
    "percentile": 34
   },
   "speed": {
    "metric": "provider_median",
    "value": 39,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 13
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1322.0974624439953,
    "date": "2026-12-12",
    "percentile": 44
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.428282828282828,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.044,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0733333333333333,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.105263157894737,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.318367346938776,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.232638888888889,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.136507936507936,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.206666666666667,
     "date": "2026-12-09",
     "percentile": 28
    }
   },
   "names": [
    "Google: Gemma 3 27B",
    "Gemma 3 27B",
    "Gemma 3 27B IT"
   ]
  },
  {
   "id": "meta-llama/llama-4-scout",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.76,
    "date": "2026-12-12",
    "percentile": 35
   },
   "speed": {
    "metric": "provider_median",
    "value": 94.5,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 65
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1285.6222309543937,
    "date": "2026-12-12",
    "percentile": 36
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.586868686868687,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0378,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.277,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.154970760233918,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6962999999999999,
     "date": "2026-12-12",
     "percentile": 4
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.395238095238095,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.212962962962963,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.299470899470899,
     "date": "2026-12-09",
     "percentile": 29
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.14,
     "date": "2026-12-09",
     "percentile": 20
    }
   },
   "names": [
    "Meta: Llama 4 Scout",
    "Llama 4 Scout",
    "Llama 4 Scout 17B 16E Instruct"
   ]
  },
  {
   "id": "direct/llama-3.1-405b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 127.95,
    "date": "2026-12-12",
    "percentile": 35
   },
   "names": [
    "Llama 3.1-405B"
   ]
  },
  {
   "id": "direct/gpt-4o-may-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 128.12,
    "date": "2026-12-12",
    "percentile": 36
   },
   "names": [
    "GPT-4o (May 2024)"
   ]
  },
  {
   "id": "direct/gpt-4o-nov-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 128.75,
    "date": "2026-12-12",
    "percentile": 36
   },
   "names": [
    "GPT-4o (Nov 2024)"
   ]
  },
  {
   "id": "microsoft/phi-4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 129.3,
    "date": "2026-12-12",
    "percentile": 36
   },
   "speed": {
    "metric": "provider_median",
    "value": 106,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 72
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1231.254550237854,
    "date": "2026-12-12",
    "percentile": 28
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.574747474747475,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0376,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.235374149659864,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.230687830687831,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.18,
     "date": "2026-12-09",
     "percentile": 24
    }
   },
   "names": [
    "Microsoft: Phi 4",
    "Phi-4"
   ]
  },
  {
   "id": "x-ai/grok-2-1212",
   "epoch": {
    "metric": "epoch_eci",
    "value": 129.8,
    "date": "2026-12-12",
    "percentile": 37
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1287.4006224537616,
    "date": "2026-12-12",
    "percentile": 36
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.51010101010101,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0306,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.266666666666667,
     "date": "2026-12-09",
     "percentile": 20
    }
   },
   "names": [
    "xAI: Grok 2",
    "Grok-2 (Dec 2024)",
    "Grok 2 (2024-08-13)"
   ]
  },
  {
   "id": "anthropic/claude-3.5-sonnet",
   "epoch": {
    "metric": "epoch_eci",
    "value": 130,
    "date": "2026-12-12",
    "percentile": 37
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1342.4871693528848,
    "date": "2026-12-12",
    "percentile": 46
   },
   "names": [
    "Anthropic: Claude 3.5 Sonnet",
    "Claude 3.5 Sonnet"
   ]
  },
  {
   "id": "direct/gemini-1.5-pro-sept-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 130.56,
    "date": "2026-12-12",
    "percentile": 37
   },
   "names": [
    "Gemini 1.5 Pro (Sept 2024)"
   ]
  },
  {
   "id": "direct/qwen2.5-max",
   "epoch": {
    "metric": "epoch_eci",
    "value": 131.2,
    "date": "2026-12-12",
    "percentile": 38
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1359.1463700846627,
    "date": "2026-12-12",
    "percentile": 49
   },
   "names": [
    "Qwen2.5-Max"
   ]
  },
  {
   "id": "deepseek/deepseek-chat",
   "epoch": {
    "metric": "epoch_eci",
    "value": 131.66,
    "date": "2026-12-12",
    "percentile": 38
   },
   "speed": {
    "metric": "provider_median",
    "value": 37,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 11
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1324.9356160983423,
    "date": "2026-12-12",
    "percentile": 44
   },
   "names": [
    "DeepSeek: DeepSeek V3",
    "DeepSeek-V3"
   ]
  },
  {
   "id": "meta-llama/llama-4-maverick",
   "epoch": {
    "metric": "epoch_eci",
    "value": 132.28,
    "date": "2026-12-12",
    "percentile": 38
   },
   "speed": {
    "metric": "provider_median",
    "value": 54,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 24
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1301.3690006953059,
    "date": "2026-12-12",
    "percentile": 39
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.670707070707071,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0491195551436515,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.5,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.178362573099415,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7942,
     "date": "2026-12-12",
     "percentile": 21
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.429931972789116,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.31712962962963,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.396825396825397,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.193333333333333,
     "date": "2026-12-09",
     "percentile": 27
    }
   },
   "names": [
    "Meta: Llama 4 Maverick",
    "Llama 4 Maverick",
    "Llama 4 Maverick 17B 128E Instruct"
   ]
  },
  {
   "id": "direct/qwen3-8b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 132.32,
    "date": "2026-12-12",
    "percentile": 39
   },
   "names": [
    "Qwen3-8B"
   ]
  },
  {
   "id": "mistralai/mistral-medium-3",
   "epoch": {
    "metric": "epoch_eci",
    "value": 132.88,
    "date": "2026-12-12",
    "percentile": 39
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1385.6994019210606,
    "date": "2026-12-12",
    "percentile": 56
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.577777777777778,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0405,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.313333333333333,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.242690058479532,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.392517006802721,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.4,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.303333333333333,
     "date": "2026-12-09",
     "percentile": 32
    }
   },
   "names": [
    "Mistral: Mistral Medium 3",
    "Mistral Medium 3",
    "Mistral Medium 3 (2505)"
   ]
  },
  {
   "id": "google/gemini-2.5-flash-lite",
   "epoch": {
    "metric": "epoch_eci",
    "value": 133.06,
    "date": "2026-12-12",
    "percentile": 40
   },
   "speed": {
    "metric": "provider_median",
    "value": 243,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 97
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.625252525252525,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0681186283595922,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.556666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.190058479532164,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 12
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7912,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 18
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.498639455782313,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 39
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.592592592592593,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 58
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.533333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 45
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 243,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 97
    }
   },
   "names": [
    "Google: Gemini 2.5 Flash Lite",
    "Gemini 2.5 Flash-Lite (Jun 2025)"
   ]
  },
  {
   "id": "direct/claude-3.5-sonnet-october-2024-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 133.22,
    "date": "2026-12-12",
    "percentile": 40
   },
   "names": [
    "Claude 3.5 Sonnet (October 2024)"
   ]
  },
  {
   "id": "direct/o1-preview",
   "epoch": {
    "metric": "epoch_eci",
    "value": 133.51,
    "date": "2026-12-12",
    "percentile": 40
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1366.5855490352842,
    "date": "2026-12-12",
    "percentile": 50
   },
   "names": [
    "o1-preview"
   ]
  },
  {
   "id": "direct/gemini-2.0-flash-thinking-jan-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 133.8,
    "date": "2026-12-12",
    "percentile": 41
   },
   "names": [
    "Gemini 2.0 Flash Thinking (Jan 2025)"
   ]
  },
  {
   "id": "google/gemini-2.0-flash-001",
   "epoch": {
    "metric": "epoch_eci",
    "value": 134.07,
    "date": "2026-12-12",
    "percentile": 41
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1350.3412755428246,
    "date": "2026-12-12",
    "percentile": 47
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7737999999999999,
     "date": "2026-12-12",
     "percentile": 15
    }
   },
   "names": [
    "Google: Gemini 2.0 Flash",
    "Gemini 2.0 Flash (Feb 2025)",
    "Gemini 2.0 Flash (001)"
   ]
  },
  {
   "id": "qwen/qwen3-30b-a3b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 134.36,
    "date": "2026-12-12",
    "percentile": 41
   },
   "speed": {
    "metric": "provider_median",
    "value": 220,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 95
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1336.9966253624193,
    "date": "2026-12-12",
    "percentile": 45
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.616161616161616,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 24
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0616,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 22
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.260233918128655,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 18
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.414965986394558,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.505820105820106,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 52
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.723333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 54
    }
   },
   "names": [
    "Qwen: Qwen3 30B A3B",
    "Qwen3-30B-A3B"
   ]
  },
  {
   "id": "openai/gpt-4.1-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 134.39,
    "date": "2026-12-12",
    "percentile": 42
   },
   "speed": {
    "metric": "provider_median",
    "value": 62.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 35
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1367.3121682641997,
    "date": "2026-12-12",
    "percentile": 51
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.663636363636364,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0502,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.44,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.529239766081871,
     "date": "2026-12-09",
     "percentile": 41
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 280.2,
     "date": "2026-12-09",
     "percentile": 7
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7722,
     "date": "2026-12-12",
     "percentile": 14
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.382993197278912,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.482539682539683,
     "date": "2026-12-09",
     "percentile": 51
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.463333333333333,
     "date": "2026-12-09",
     "percentile": 43
    }
   },
   "names": [
    "OpenAI: GPT-4.1 Mini",
    "GPT-4.1 mini",
    "GPT-4.1 mini (2025-04-14)"
   ]
  },
  {
   "id": "qwen/qwen3-30b-a3b-instruct-2507",
   "epoch": {
    "metric": "epoch_eci",
    "value": 134.95,
    "date": "2026-12-12",
    "percentile": 42
   },
   "speed": {
    "metric": "provider_median",
    "value": 31,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 7
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1416.3598220729282,
    "date": "2026-12-12",
    "percentile": 64
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.707070707070707,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 31
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.102873030583874,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 32
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.613333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 32
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.280701754385965,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 20
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 77.79,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 2
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.506802721088435,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.329861111111111,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 11
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.706878306878307,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 69
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.663333333333333,
     "date": "2026-12-09",
     "percentile": 53
    }
   },
   "names": [
    "Qwen: Qwen3 30B A3B Instruct 2507",
    "Qwen3-30B-A3B-Instruct (Jul 2025)",
    "Qwen3-30B-A3B-Instruct (2507)"
   ]
  },
  {
   "id": "openai/gpt-oss-20b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 135.06,
    "date": "2026-12-12",
    "percentile": 42
   },
   "speed": {
    "metric": "provider_median",
    "value": 141,
    "date": "2026-12-12",
    "setting": "11 endpoints",
    "percentile": 83
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1306.424002922943,
    "date": "2026-12-12",
    "percentile": 40
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.687878787878788,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 30
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.10982391102873,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 33
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.048,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 10
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.346666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 15
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.60233918128655,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 45
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 349.95,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 9
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7164,
     "date": "2026-12-12",
     "percentile": 6
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.651020408163265,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 54
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.388888888888889,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 22
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.776719576719577,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 74
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.893333333333333,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 78
    }
   },
   "providerSpeeds": {
    "groq": {
     "metric": "provider_endpoint",
     "value": 486,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 100
    }
   },
   "names": [
    "OpenAI: gpt-oss-20b",
    "gpt-oss-20b"
   ]
  },
  {
   "id": "openai/o1-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 135.31,
    "date": "2026-12-12",
    "percentile": 43
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1362.2600038257901,
    "date": "2026-12-12",
    "percentile": 50
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.603030303030303,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0357,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.575661375661376,
     "date": "2026-12-09",
     "percentile": 56
    }
   },
   "names": [
    "OpenAI: o1-mini",
    "o1-mini"
   ]
  },
  {
   "id": "deepseek/deepseek-chat-v3-0324",
   "epoch": {
    "metric": "epoch_eci",
    "value": 135.32,
    "date": "2026-12-12",
    "percentile": 43
   },
   "speed": {
    "metric": "provider_median",
    "value": 36,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 10
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1367.8207002199727,
    "date": "2026-12-12",
    "percentile": 52
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.654545454545455,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0474,
     "date": "2026-12-09",
     "percentile": 18
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.406666666666667,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.470760233918129,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 79.51,
     "date": "2026-12-09",
     "percentile": 2
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7947,
     "date": "2026-12-12",
     "percentile": 22
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.410204081632653,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.390046296296296,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.405291005291005,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.41,
     "date": "2026-12-09",
     "percentile": 42
    }
   },
   "names": [
    "DeepSeek: DeepSeek V3 0324",
    "DeepSeek-V3 (Mar 2025)",
    "DeepSeek-V3 (0324)"
   ]
  },
  {
   "id": "direct/gemini-2.0-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 135.47,
    "date": "2026-12-12",
    "percentile": 44
   },
   "names": [
    "Gemini 2.0 Pro"
   ]
  },
  {
   "id": "openai/gpt-4.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 136.18,
    "date": "2026-12-12",
    "percentile": 44
   },
   "speed": {
    "metric": "provider_median",
    "value": 81,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 54
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1390.7060686657176,
    "date": "2026-12-12",
    "percentile": 57
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.665656565656566,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0418,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.683333333333333,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.470760233918129,
     "date": "2026-12-09",
     "percentile": 39
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.805,
     "date": "2026-12-12",
     "percentile": 27
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.429931972789116,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.457142857142857,
     "date": "2026-12-09",
     "percentile": 48
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.346666666666667,
     "date": "2026-12-09",
     "percentile": 36
    }
   },
   "names": [
    "OpenAI: GPT-4.1",
    "GPT-4.1",
    "GPT-4.1 (2025-04-14)"
   ]
  },
  {
   "id": "qwen/qwen3-14b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 136.22,
    "date": "2026-12-12",
    "percentile": 44
   },
   "speed": {
    "metric": "provider_median",
    "value": 42,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 16
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.604040404040404,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 23
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0453,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 16
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.345029239766082,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 28
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.405442176870748,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 27
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.306712962962963,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 7
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.522751322751323,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 53
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.58,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 51
    }
   },
   "names": [
    "Qwen: Qwen3 14B",
    "Qwen3-14B"
   ]
  },
  {
   "id": "direct/gpt-4.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 136.45,
    "date": "2026-12-12",
    "percentile": 45
   },
   "names": [
    "GPT-4.5"
   ]
  },
  {
   "id": "direct/qwq-32b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 136.58,
    "date": "2026-12-12",
    "percentile": 45
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1332.7859314998948,
    "date": "2026-12-12",
    "percentile": 45
   },
   "names": [
    "QwQ-32B"
   ]
  },
  {
   "id": "qwen/qwen3-32b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 136.96,
    "date": "2026-12-12",
    "percentile": 45
   },
   "speed": {
    "metric": "provider_median",
    "value": 32,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 8
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1357.5100544651666,
    "date": "2026-12-12",
    "percentile": 48
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.667676767676768,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 28
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0741,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 26
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.298245614035088,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 22
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 43.57,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.363265306122449,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 18
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.359953703703704,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 13
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.546031746031746,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 54
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.73,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 56
    }
   },
   "names": [
    "Qwen: Qwen3 32B",
    "Qwen3-32B"
   ]
  },
  {
   "id": "x-ai/grok-3",
   "epoch": {
    "metric": "epoch_eci",
    "value": 137.62,
    "date": "2026-12-12",
    "percentile": 46
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.692929292929293,
     "date": "2026-12-09",
     "percentile": 31
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0412,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.58,
     "date": "2026-12-09",
     "percentile": 30
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.488304093567252,
     "date": "2026-12-09",
     "percentile": 40
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7995,
     "date": "2026-12-12",
     "percentile": 24
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.469387755102041,
     "date": "2026-12-09",
     "percentile": 35
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.425396825396825,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.58,
     "date": "2026-12-09",
     "percentile": 51
    }
   },
   "names": [
    "xAI: Grok 3",
    "Grok 3"
   ]
  },
  {
   "id": "qwen/qwen3-235b-a22b-2507",
   "epoch": {
    "metric": "epoch_eci",
    "value": 138.02,
    "date": "2026-12-12",
    "percentile": 46
   },
   "speed": {
    "metric": "provider_median",
    "value": 30.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 7
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1444.9343881898583,
    "date": "2026-12-12",
    "percentile": 73
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.78989898989899,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.158943466172382,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.72,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.532163742690059,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 42
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 323.51,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 8
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.512244897959184,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.414351851851852,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 30
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.788359788359788,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 78
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.91,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 84
    }
   },
   "names": [
    "Qwen: Qwen3 235B A22B Instruct 2507",
    "Qwen3-235B-A22B-Instruct (Jul 2025)",
    "Qwen3-235B-A22B-Instruct (2507)"
   ]
  },
  {
   "id": "direct/qwen3-235b-a22b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 138.42,
    "date": "2026-12-12",
    "percentile": 47
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1397.8285983411724,
    "date": "2026-12-12",
    "setting": "Non-Thinking",
    "percentile": 59
   },
   "names": [
    "Qwen3-235B-A22B"
   ]
  },
  {
   "id": "direct/qwen3-30b-a3b-thinking-jul-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 138.48,
    "date": "2026-12-12",
    "percentile": 47
   },
   "names": [
    "Qwen3-30B-A3B-Thinking (Jul 2025)"
   ]
  },
  {
   "id": "deepseek/deepseek-r1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 138.61,
    "date": "2026-12-12",
    "percentile": 47
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1371.3186818245943,
    "date": "2026-12-12",
    "percentile": 53
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8318000000000001,
     "date": "2026-12-12",
     "percentile": 37
    }
   },
   "names": [
    "DeepSeek: R1",
    "DeepSeek-R1"
   ]
  },
  {
   "id": "openai/gpt-5-nano",
   "epoch": {
    "metric": "epoch_eci",
    "value": 139.26,
    "date": "2026-12-12",
    "percentile": 48
   },
   "speed": {
    "metric": "provider_median",
    "value": 82,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 55
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1351.274903820787,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 47
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.675757575757576,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 29
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0949953660797034,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 29
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.45,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 21
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.365497076023392,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 30
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7606999999999999,
     "date": "2026-12-12",
     "percentile": 12
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.675510204081633,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 59
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.789417989417989,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 79
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.836666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 68
    }
   },
   "names": [
    "OpenAI: GPT-5 Nano",
    "GPT-5 nano"
   ]
  },
  {
   "id": "qwen/qwen3.5-9b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 139.58,
    "date": "2026-12-12",
    "percentile": 48
   },
   "speed": {
    "metric": "provider_median",
    "value": 90,
    "date": "2026-12-12",
    "setting": "9 endpoints",
    "percentile": 61
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.806060606060606,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.149212233549583,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.048,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 10
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.7,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.868421052631579,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 68
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 429.29,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 12
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.66734693877551,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 56
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.295138888888889,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 5
    }
   },
   "names": [
    "Qwen: Qwen3.5-9B",
    "Qwen3.5-9B"
   ]
  },
  {
   "id": "direct/grok-3-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 139.97,
    "date": "2026-12-12",
    "percentile": 48
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1379.189582327231,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 55
   },
   "names": [
    "Grok-3 mini",
    "Grok 3 Mini"
   ]
  },
  {
   "id": "direct/gemini-2.5-pro-may-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.56,
    "date": "2026-12-12",
    "percentile": 49
   },
   "names": [
    "Gemini 2.5 Pro (May 2025)"
   ]
  },
  {
   "id": "deepseek/deepseek-r1-0528",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.74,
    "date": "2026-12-12",
    "percentile": 50
   },
   "speed": {
    "metric": "provider_median",
    "value": 42,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 16
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1426.867238037956,
    "date": "2026-12-12",
    "percentile": 67
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.813131313131313,
     "date": "2026-12-09",
     "percentile": 51
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.158480074142725,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.556666666666667,
     "date": "2026-12-09",
     "percentile": 29
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.365497076023392,
     "date": "2026-12-09",
     "percentile": 30
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.395918367346939,
     "date": "2026-12-09",
     "percentile": 24
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.77037037037037,
     "date": "2026-12-09",
     "percentile": 73
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.76,
     "date": "2026-12-09",
     "percentile": 61
    }
   },
   "names": [
    "DeepSeek: R1 0528",
    "DeepSeek-R1 (May 2025)",
    "DeepSeek-R1 (0528)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-apr-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.76,
    "date": "2026-12-12",
    "percentile": 50
   },
   "names": [
    "Gemini 2.5 Flash (Apr 2025)"
   ]
  },
  {
   "id": "openai/o3-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.77,
    "date": "2026-12-12",
    "percentile": 51
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1378.0962609629446,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 54
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.772727272727273,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 42
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.1204,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 36
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.43,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 19
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.312865497076023,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 23
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 240.26,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 5
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7868999999999999,
     "date": "2026-12-12",
     "percentile": 16
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.671428571428571,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 57
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.428240740740741,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 33
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.734391534391534,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 70
    }
   },
   "names": [
    "OpenAI: o3 Mini",
    "o3-mini"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-jun-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.8,
    "date": "2026-12-12",
    "percentile": 51
   },
   "names": [
    "Gemini 2.5 Flash (Jun 2025)"
   ]
  },
  {
   "id": "deepseek/deepseek-chat-v3.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 140.87,
    "date": "2026-12-12",
    "percentile": 51
   },
   "speed": {
    "metric": "provider_median",
    "value": 27,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 5
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1417.1320754305664,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 64
   },
   "names": [
    "DeepSeek: DeepSeek V3.1",
    "DeepSeek-V3.1"
   ]
  },
  {
   "id": "anthropic/claude-3.7-sonnet",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.02,
    "date": "2026-12-12",
    "percentile": 52
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1360.5436969466093,
    "date": "2026-12-12",
    "setting": "Thinking 32K",
    "percentile": 49
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.771717171717172,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0967,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 30
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.516666666666667,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 25
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.546783625730994,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 44
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8273,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 34
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.482993197278912,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.473015873015873,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.563333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    }
   },
   "names": [
    "Anthropic: Claude 3.7 Sonnet",
    "Claude 3.7 Sonnet",
    "Claude 3.7 Sonnet (20250219)"
   ]
  },
  {
   "id": "moonshotai/kimi-k2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.21,
    "date": "2026-12-12",
    "percentile": 52
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1376.7802143961783,
    "date": "2026-12-12",
    "percentile": 54
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.765656565656566,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0741427247451344,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.53,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.611111111111111,
     "date": "2026-12-09",
     "percentile": 46
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7939,
     "date": "2026-12-12",
     "percentile": 20
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.414965986394558,
     "date": "2026-12-09",
     "percentile": 29
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.555555555555556,
     "date": "2026-12-09",
     "percentile": 55
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.57,
     "date": "2026-12-09",
     "percentile": 47
    }
   },
   "names": [
    "MoonshotAI: Kimi K2 0711",
    "Kimi K2 (Jul 2025)",
    "Kimi K2 Preview (0711)"
   ]
  },
  {
   "id": "openai/o1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.23,
    "date": "2026-12-12",
    "percentile": 52
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1366.8454565031564,
    "date": "2026-12-12",
    "percentile": 51
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.747474747474747,
     "date": "2026-12-09",
     "percentile": 36
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0701,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.65,
     "date": "2026-12-09",
     "percentile": 36
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.625730994152047,
     "date": "2026-12-09",
     "percentile": 47
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8349,
     "date": "2026-12-12",
     "percentile": 38
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.703401360544218,
     "date": "2026-12-09",
     "percentile": 68
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.679365079365079,
     "date": "2026-12-09",
     "percentile": 63
    }
   },
   "names": [
    "OpenAI: o1",
    "o1",
    "o1 (2024-12-17)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-may-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.55,
    "date": "2026-12-12",
    "percentile": 53
   },
   "names": [
    "Gemini 2.5 Flash (May 2025)"
   ]
  },
  {
   "id": "anthropic/claude-sonnet-4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.82,
    "date": "2026-12-12",
    "percentile": 53
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1414.6025964451621,
    "date": "2026-12-12",
    "setting": "Thinking 32K",
    "percentile": 64
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8386,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 39
    }
   },
   "names": [
    "Anthropic: Claude Sonnet 4",
    "Claude Sonnet 4",
    "Claude Sonnet 4 (20250514)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-sep-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.9,
    "date": "2026-12-12",
    "percentile": 54
   },
   "names": [
    "Gemini 2.5 Flash (Sep 2025)"
   ]
  },
  {
   "id": "google/gemini-2.5-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 141.9,
    "date": "2026-12-12",
    "percentile": 54
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1423.3828261023023,
    "date": "2026-12-12",
    "percentile": 65
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 215.095173004957,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 46
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.78989898989899,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.121408711770158,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 36
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.653333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.315789473684211,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.502721088435374,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.695238095238095,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 66
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.733333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 58
    }
   },
   "names": [
    "Google: Gemini 2.5 Flash",
    "Gemini 2.5 Flash Preview",
    "Gemini 2.5 Flash"
   ]
  },
  {
   "id": "direct/qwen3-max",
   "epoch": {
    "metric": "epoch_eci",
    "value": 142.46,
    "date": "2026-12-12",
    "percentile": 55
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1438.7850470096864,
    "date": "2026-12-12",
    "percentile": 71
   },
   "names": [
    "Qwen3-Max",
    "Qwen3-Max (2025-09-23)"
   ]
  },
  {
   "id": "anthropic/claude-opus-4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 142.76,
    "date": "2026-12-12",
    "percentile": 55
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1442.2808078431797,
    "date": "2026-12-12",
    "setting": "Thinking 16K",
    "percentile": 73
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8617,
     "date": "2026-12-12",
     "setting": "No thinking",
     "percentile": 56
    }
   },
   "names": [
    "Anthropic: Claude Opus 4",
    "Claude Opus 4",
    "Claude Opus 4 (20250514)"
   ]
  },
  {
   "id": "qwen/qwen3-235b-a22b-thinking-2507",
   "epoch": {
    "metric": "epoch_eci",
    "value": 143.32,
    "date": "2026-12-12",
    "percentile": 56
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1424.7763368378899,
    "date": "2026-12-12",
    "percentile": 66
   },
   "names": [
    "Qwen: Qwen3 235B A22B Thinking 2507",
    "Qwen3-235B-A22B-Thinking (Jul 2025)",
    "Qwen3-235B-A22B-Thinking (2507)"
   ]
  },
  {
   "id": "z-ai/glm-4.7",
   "epoch": {
    "metric": "epoch_eci",
    "value": 143.38,
    "date": "2026-12-12",
    "percentile": 56
   },
   "speed": {
    "metric": "provider_median",
    "value": 42,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 16
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1454.0350089041888,
    "date": "2026-12-12",
    "percentile": 78
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.858585858585858,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 65
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.27386468952734,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 57
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.71,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 45
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.95906432748538,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 92
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1024.64,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8273999999999999,
     "date": "2026-12-12",
     "percentile": 35
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.67891156462585,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 61
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.894179894179894,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 99
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.95,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 96
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 70,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 43
    }
   },
   "names": [
    "Z.ai: GLM 4.7",
    "GLM-4.7"
   ]
  },
  {
   "id": "qwen/qwen3.6-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 143.9,
    "date": "2026-12-12",
    "percentile": 56
   },
   "speed": {
    "metric": "provider_median",
    "value": 73,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 47
   },
   "names": [
    "Qwen: Qwen3.6 Flash",
    "Qwen 3.6 Flash"
   ]
  },
  {
   "id": "qwen/qwen3.5-flash-02-23",
   "epoch": {
    "metric": "epoch_eci",
    "value": 143.97,
    "date": "2026-12-12",
    "percentile": 57
   },
   "speed": {
    "metric": "provider_median",
    "value": 71,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 45
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1411.9517742998685,
    "date": "2026-12-12",
    "percentile": 62
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8406,
     "date": "2026-12-12",
     "percentile": 40
    }
   },
   "names": [
    "Qwen: Qwen3.5-Flash",
    "Qwen 3.5 Flash (hosted 35B-A3B)",
    "Qwen3.5-Flash"
   ]
  },
  {
   "id": "qwen/qwen3.5-35b-a3b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.02,
    "date": "2026-12-12",
    "percentile": 57
   },
   "speed": {
    "metric": "provider_median",
    "value": 148,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 84
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1409.82731986828,
    "date": "2026-12-12",
    "percentile": 62
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.845454545454545,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 60
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.210379981464319,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.72,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.891812865497076,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 71
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 619.04,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 21
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.725170068027211,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 75
    }
   },
   "names": [
    "Qwen: Qwen3.5-35B-A3B",
    "Qwen3.5-35B-A3B"
   ]
  },
  {
   "id": "direct/gemini-2.5-pro-mar-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.03,
    "date": "2026-12-12",
    "percentile": 58
   },
   "names": [
    "Gemini 2.5 Pro (Mar 2025)"
   ]
  },
  {
   "id": "qwen/qwen3.6-35b-a3b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.21,
    "date": "2026-12-12",
    "percentile": 58
   },
   "speed": {
    "metric": "provider_median",
    "value": 61.75,
    "date": "2026-12-12",
    "setting": "10 endpoints",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.841414141414142,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 58
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.222428174235403,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 50
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.069,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 18
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.716666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.953216374269006,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 88
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 901.86,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 33
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.643537414965986,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 54
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.365740740740741,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    }
   },
   "names": [
    "Qwen: Qwen3.6 35B A3B",
    "Qwen 3.6 35B-A3B"
   ]
  },
  {
   "id": "direct/grok-4-fast",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.27,
    "date": "2026-12-12",
    "percentile": 58
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1429.3541227125704,
    "date": "2026-12-12",
    "setting": "Non-Reasoning",
    "percentile": 67
   },
   "names": [
    "Grok 4 Fast"
   ]
  },
  {
   "id": "deepseek/deepseek-v3.2-exp",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.4,
    "date": "2026-12-12",
    "percentile": 59
   },
   "speed": {
    "metric": "provider_median",
    "value": 20,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 3
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1438.738828759563,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 71
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.796969696969697,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.148748841519926,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 39
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.723333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.339181286549708,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 27
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.541496598639456,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.789417989417989,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 79
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.876666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 74
    }
   },
   "names": [
    "DeepSeek: DeepSeek V3.2 Exp",
    "DeepSeek-V3.2-Exp"
   ]
  },
  {
   "id": "google/gemini-3.1-flash-lite",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.59,
    "date": "2026-12-12",
    "percentile": 59
   },
   "speed": {
    "metric": "provider_median",
    "value": 140,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 82
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.822222222222222,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.17191844300278,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.09,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.743333333333333,
     "date": "2026-12-09",
     "percentile": 54
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.312865497076023,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 440.72,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.772108843537415,
     "date": "2026-12-09",
     "percentile": 93
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.434027777777778,
     "date": "2026-12-09",
     "percentile": 35
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 158,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 86
    }
   },
   "names": [
    "Google: Gemini 3.1 Flash Lite",
    "Gemini 3.1 Flash-Lite"
   ]
  },
  {
   "id": "anthropic/claude-opus-4.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.66,
    "date": "2026-12-12",
    "percentile": 59
   },
   "speed": {
    "metric": "provider_median",
    "value": 14,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 2
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1478.9506566952448,
    "date": "2026-12-12",
    "setting": "Thinking 16K",
    "percentile": 86
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8792,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 79
    }
   },
   "names": [
    "Anthropic: Claude Opus 4.1",
    "Claude Opus 4.1",
    "Claude Opus 4.1 (20250805)"
   ]
  },
  {
   "id": "direct/gemini-2.5-pro-jun-2025-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.93,
    "date": "2026-12-12",
    "percentile": 60
   },
   "names": [
    "Gemini 2.5 Pro (Jun 2025)"
   ]
  },
  {
   "id": "google/gemini-2.5-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 144.93,
    "date": "2026-12-12",
    "percentile": 60
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1451.7614033383236,
    "date": "2026-12-12",
    "percentile": 76
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.844444444444444,
     "date": "2026-12-09",
     "percentile": 59
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.225208526413346,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.69,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.54093567251462,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 465.76,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.487074829931973,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.462962962962963,
     "date": "2026-12-09",
     "percentile": 42
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.801058201058201,
     "date": "2026-12-09",
     "percentile": 82
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.876666666666667,
     "date": "2026-12-09",
     "percentile": 74
    }
   },
   "names": [
    "Google: Gemini 2.5 Pro",
    "Gemini 2.5 Pro"
   ]
  },
  {
   "id": "openai/o4-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 145.3,
    "date": "2026-12-12",
    "percentile": 60
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1368.0374738839698,
    "date": "2026-12-12",
    "percentile": 52
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.783838383838384,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 45
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.165430954587581,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 42
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.61,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 32
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.555555555555556,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 45
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8056,
     "date": "2026-12-12",
     "percentile": 28
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.687074829931973,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 63
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.859259259259259,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 92
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.906666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 82
    }
   },
   "names": [
    "OpenAI: o4 Mini",
    "o4-mini",
    "o4-mini (2025-04-16)"
   ]
  },
  {
   "id": "moonshotai/kimi-k2-thinking",
   "epoch": {
    "metric": "epoch_eci",
    "value": 145.52,
    "date": "2026-12-12",
    "percentile": 62
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.838383838383838,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.238183503243744,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.72,
     "date": "2026-12-09",
     "percentile": 48
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.929824561403509,
     "date": "2026-12-09",
     "percentile": 79
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8107,
     "date": "2026-12-12",
     "percentile": 29
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.680952380952381,
     "date": "2026-12-09",
     "percentile": 62
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.852910052910053,
     "date": "2026-12-09",
     "percentile": 91
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.946666666666667,
     "date": "2026-12-09",
     "percentile": 95
    }
   },
   "names": [
    "MoonshotAI: Kimi K2 Thinking",
    "Kimi K2 Thinking"
   ]
  },
  {
   "id": "direct/doubao-seed-1.8",
   "epoch": {
    "metric": "epoch_eci",
    "value": 145.62,
    "date": "2026-12-12",
    "percentile": 62
   },
   "names": [
    "Doubao Seed 1.8"
   ]
  },
  {
   "id": "openai/gpt-5-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.12,
    "date": "2026-12-12",
    "percentile": 62
   },
   "speed": {
    "metric": "provider_median",
    "value": 104,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 70
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1406.2033540861871,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 61
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.828282828282828,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 54
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.214550509731233,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 49
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.723333333333333,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 49
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.710526315789474,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 52
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 775.96,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 26
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8223,
     "date": "2026-12-12",
     "percentile": 33
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.754421768707483,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 84
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.390046296296296,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 23
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.838095238095238,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 88
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.906666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 82
    }
   },
   "names": [
    "OpenAI: GPT-5 Mini",
    "GPT-5 mini"
   ]
  },
  {
   "id": "deepseek/deepseek-v3.2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.24,
    "date": "2026-12-12",
    "percentile": 63
   },
   "speed": {
    "metric": "provider_median",
    "value": 31.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 7
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.6389542771135,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 78
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.84040404040404,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 57
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.245597775718258,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 55
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.733333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 52
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.906432748538012,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 75
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 701.42,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 23
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8492000000000001,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 45
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.606802721088435,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.862433862433862,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 93
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.92,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 89
    }
   },
   "names": [
    "DeepSeek: DeepSeek V3.2",
    "DeepSeek-V3.2"
   ]
  },
  {
   "id": "z-ai/glm-5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.49,
    "date": "2026-12-12",
    "percentile": 63
   },
   "speed": {
    "metric": "provider_median",
    "value": 58,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 31
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1461.8506844103483,
    "date": "2026-12-12",
    "percentile": 81
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.82020202020202,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 52
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.292863762743281,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 62
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.756666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 57
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.982456140350877,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 95
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8603000000000001,
     "date": "2026-12-12",
     "percentile": 53
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.72312925170068,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 74
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 58,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 31
    }
   },
   "names": [
    "Z.ai: GLM 5",
    "GLM-5"
   ]
  },
  {
   "id": "openai/gpt-5.4-nano",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.5,
    "date": "2026-12-12",
    "percentile": 63
   },
   "speed": {
    "metric": "provider_median",
    "value": 70,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 43
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1404.0575312270284,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 60
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.817171717171717,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 52
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.282669138090825,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.766666666666667,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.760233918128655,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 53
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 957.13,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 36
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7717,
     "date": "2026-12-12",
     "percentile": 13
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.759183673469388,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 89
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.472222222222222,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 45
    }
   },
   "names": [
    "OpenAI: GPT-5.4 Nano",
    "GPT-5.4 Nano",
    "GPT-5.4 nano"
   ]
  },
  {
   "id": "qwen/qwen3.6-27b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.83,
    "date": "2026-12-12",
    "percentile": 64
   },
   "speed": {
    "metric": "provider_median",
    "value": 65,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 39
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.842424242424242,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 58
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.230769230769231,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 51
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.773333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 62
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.941520467836257,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 995.63,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.675510204081633,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 59
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.428240740740741,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 33
    }
   },
   "names": [
    "Qwen: Qwen3.6 27B",
    "Qwen3.6 27B"
   ]
  },
  {
   "id": "deepseek/deepseek-v4-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.88,
    "date": "2026-12-12",
    "percentile": 64
   },
   "speed": {
    "metric": "provider_median",
    "value": 98.5,
    "date": "2026-12-12",
    "setting": "10 endpoints",
    "percentile": 67
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1456.264037878154,
    "date": "2026-12-12",
    "percentile": 79
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 92,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 63
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4 Flash 0423",
    "DeepSeek-V4-Flash"
   ]
  },
  {
   "id": "direct/grok-4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 146.89,
    "date": "2026-12-12",
    "percentile": 64
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1408.44650424066,
    "date": "2026-12-12",
    "percentile": 61
   },
   "names": [
    "Grok 4",
    "Grok 4 (0709)"
   ]
  },
  {
   "id": "openai/o3",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.03,
    "date": "2026-12-12",
    "percentile": 65
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1407.2278942536643,
    "date": "2026-12-12",
    "percentile": 61
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.827272727272727,
     "date": "2026-12-09",
     "percentile": 54
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.2005,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.746666666666667,
     "date": "2026-12-09",
     "percentile": 56
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.807017543859649,
     "date": "2026-12-09",
     "percentile": 57
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8559,
     "date": "2026-12-12",
     "percentile": 47
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.714285714285714,
     "date": "2026-12-09",
     "percentile": 71
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.808465608465608,
     "date": "2026-12-09",
     "percentile": 83
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.883333333333333,
     "date": "2026-12-09",
     "percentile": 76
    }
   },
   "names": [
    "OpenAI: o3",
    "o3",
    "o3 (2025-04-16)"
   ]
  },
  {
   "id": "direct/qwen-3.5-plus-hosted-397b-a17b-",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.32,
    "date": "2026-12-12",
    "percentile": 65
   },
   "names": [
    "Qwen 3.5 Plus (hosted 397B-A17B)"
   ]
  },
  {
   "id": "qwen/qwen3.5-plus-20260420",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.32,
    "date": "2026-12-12",
    "percentile": 65
   },
   "speed": {
    "metric": "provider_median",
    "value": 48,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 21
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8718,
     "date": "2026-12-12",
     "percentile": 70
    }
   },
   "names": [
    "Qwen: Qwen3.5 Plus 2026-04-20"
   ]
  },
  {
   "id": "openai/o3-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.41,
    "date": "2026-12-12",
    "percentile": 66
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.845454545454545,
     "date": "2026-12-09",
     "percentile": 60
    }
   },
   "names": [
    "OpenAI: o3 Pro",
    "o3-pro"
   ]
  },
  {
   "id": "anthropic/claude-sonnet-4.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.52,
    "date": "2026-12-12",
    "percentile": 67
   },
   "speed": {
    "metric": "provider_median",
    "value": 50,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 22
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1488.0100446659592,
    "date": "2026-12-12",
    "setting": "High, 32K",
    "percentile": 91
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8736,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 74
    }
   },
   "names": [
    "Anthropic: Claude Sonnet 4.5",
    "Claude Sonnet 4.5",
    "Claude Sonnet 4.5 (20250929)"
   ]
  },
  {
   "id": "qwen/qwen3.5-397b-a17b",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.93,
    "date": "2026-12-12",
    "percentile": 67
   },
   "speed": {
    "metric": "provider_median",
    "value": 66,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 41
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1463.5687976303104,
    "date": "2026-12-12",
    "percentile": 81
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.892929292929293,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 75
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.289620018535681,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 61
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.124,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 35
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.773333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 62
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.956140350877193,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 803.5,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.787755102040816,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 96
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.447916666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 39
    }
   },
   "names": [
    "Qwen: Qwen3.5 397B A17B",
    "Qwen3.5 397B-A17B",
    "Qwen3.5-397B-A17B"
   ]
  },
  {
   "id": "qwen/qwen3.7-plus",
   "epoch": {
    "metric": "epoch_eci",
    "value": 147.99,
    "date": "2026-12-12",
    "percentile": 67
   },
   "speed": {
    "metric": "provider_median",
    "value": 46,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 19
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1472.4996004079924,
    "date": "2026-12-12",
    "percentile": 85
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.9,
     "date": "2026-12-09",
     "percentile": 80
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.356348470806302,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.139,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.73,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.929824561403509,
     "date": "2026-12-09",
     "percentile": 79
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 777.47,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.779591836734694,
     "date": "2026-12-09",
     "percentile": 94
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.460648148148148,
     "date": "2026-12-09",
     "percentile": 41
    }
   },
   "names": [
    "Qwen: Qwen3.7 Plus",
    "Qwen3.7-Plus"
   ]
  },
  {
   "id": "moonshotai/kimi-k2.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 148.79,
    "date": "2026-12-12",
    "percentile": 68
   },
   "speed": {
    "metric": "provider_median",
    "value": 54,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 24
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1484.1755914853918,
    "date": "2026-12-12",
    "setting": "Instant",
    "percentile": 89
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.878787878787879,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 73
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.307228915662651,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 65
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.78,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 65
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.95906432748538,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 92
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 849.23,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 31
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8591,
     "date": "2026-12-12",
     "percentile": 52
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.702040816326531,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 67
    }
   },
   "names": [
    "MoonshotAI: Kimi K2.5",
    "Kimi K2.5"
   ]
  },
  {
   "id": "qwen/qwen3.6-plus",
   "epoch": {
    "metric": "epoch_eci",
    "value": 148.93,
    "date": "2026-12-12",
    "percentile": 69
   },
   "speed": {
    "metric": "provider_median",
    "value": 49,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 21
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1467.4068406140161,
    "date": "2026-12-12",
    "percentile": 83
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.881818181818182,
     "date": "2026-12-09",
     "percentile": 73
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.278498609823911,
     "date": "2026-12-09",
     "percentile": 59
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "percentile": 68
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.976608187134503,
     "date": "2026-12-09",
     "percentile": 94
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 999.68,
     "date": "2026-12-09",
     "percentile": 39
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8767,
     "date": "2026-12-12",
     "percentile": 78
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.751700680272109,
     "date": "2026-12-09",
     "percentile": 82
    }
   },
   "names": [
    "Qwen: Qwen3.6 Plus",
    "Qwen 3.6 Plus",
    "Qwen3.6-Plus"
   ]
  },
  {
   "id": "openai/gpt-5.4-mini",
   "epoch": {
    "metric": "epoch_eci",
    "value": 149.47,
    "date": "2026-12-12",
    "percentile": 69
   },
   "speed": {
    "metric": "provider_median",
    "value": 98.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 67
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1438.3664364556064,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 71
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.874747474747475,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 72
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.281278962001854,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 59
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.77,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0202020202020202,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 48
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1024.11,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 42
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8454999999999999,
     "date": "2026-12-12",
     "percentile": 43
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.73265306122449,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 79
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.520833333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 63
    }
   },
   "names": [
    "OpenAI: GPT-5.4 Mini",
    "GPT-5.4 Mini",
    "GPT-5.4 mini"
   ]
  },
  {
   "id": "direct/qwen3.6-max-preview",
   "epoch": {
    "metric": "epoch_eci",
    "value": 149.78,
    "date": "2026-12-12",
    "percentile": 70
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1470.0847376731297,
    "date": "2026-12-12",
    "percentile": 85
   },
   "names": [
    "Qwen 3.6 Max (Preview)",
    "Qwen3.6-Max-Preview"
   ]
  },
  {
   "id": "openai/gpt-5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 150,
    "date": "2026-12-12",
    "percentile": 70
   },
   "speed": {
    "metric": "provider_median",
    "value": 84,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 56
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1436.3201578606183,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 70
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.853535353535353,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 62
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.28498609823911,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 61
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.782,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 66
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.847953216374269,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 62
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 929.02,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 34
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8654000000000001,
     "date": "2026-12-12",
     "percentile": 63
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.730612244897959,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 78
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.845502645502646,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 89
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.943333333333333,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 93
    }
   },
   "names": [
    "OpenAI: GPT-5",
    "GPT-5"
   ]
  },
  {
   "id": "direct/grok-4.3-beta",
   "epoch": {
    "metric": "epoch_eci",
    "value": 150.01,
    "date": "2026-12-12",
    "percentile": 70
   },
   "names": [
    "Grok 4.3 Beta"
   ]
  },
  {
   "id": "z-ai/glm-5.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 150.68,
    "date": "2026-12-12",
    "percentile": 71
   },
   "speed": {
    "metric": "provider_median",
    "value": 63.75,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 37
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1485.1667577427013,
    "date": "2026-12-12",
    "percentile": 89
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.867676767676768,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 69
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.300741427247451,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 63
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.736666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 53
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.976608187134503,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 94
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0202020202020202,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1127.8,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8690000000000001,
     "date": "2026-12-12",
     "percentile": 67
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.762585034013605,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 90
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.447916666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 39
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 63,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 36
    }
   },
   "names": [
    "Z.ai: GLM 5.1",
    "GLM-5.1"
   ]
  },
  {
   "id": "openai/gpt-5.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 150.92,
    "date": "2026-12-12",
    "percentile": 72
   },
   "speed": {
    "metric": "provider_median",
    "value": 116,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 76
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.2475207914174,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 77
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.872727272727273,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 70
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.28498609823911,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 61
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.8,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 76
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.818713450292398,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 58
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 836.88,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 30
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8637999999999999,
     "date": "2026-12-12",
     "percentile": 62
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.728571428571429,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 77
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.867724867724868,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 94
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.94,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 92
    }
   },
   "names": [
    "OpenAI: GPT-5.1",
    "GPT-5.1"
   ]
  },
  {
   "id": "moonshotai/kimi-k2.7-code",
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.22,
    "date": "2026-12-12",
    "percentile": 73
   },
   "speed": {
    "metric": "provider_median",
    "value": 74.75,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 48
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.895959595959596,
     "date": "2026-12-09",
     "percentile": 77
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.35032437442076,
     "date": "2026-12-09",
     "percentile": 69
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.148,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.793333333333333,
     "date": "2026-12-09",
     "percentile": 72
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.900584795321637,
     "date": "2026-12-09",
     "percentile": 73
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1049.2,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.631292517006803,
     "date": "2026-12-09",
     "percentile": 52
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.478009259259259,
     "date": "2026-12-09",
     "percentile": 47
    }
   },
   "names": [
    "MoonshotAI: Kimi K2.7 Code",
    "Kimi K2.7 Code"
   ]
  },
  {
   "id": "openai/gpt-5-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.4,
    "date": "2026-12-12",
    "percentile": 74
   },
   "names": [
    "OpenAI: GPT-5 Pro",
    "GPT-5 Pro"
   ]
  },
  {
   "id": "anthropic/claude-opus-4.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.74,
    "date": "2026-12-12",
    "percentile": 74
   },
   "speed": {
    "metric": "provider_median",
    "value": 39.25,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 13
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1503.2187020341294,
    "date": "2026-12-12",
    "setting": "High, 32K",
    "percentile": 96
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.865656565656566,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 67
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.301204819277108,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 64
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.773333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 62
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.894736842105263,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8726,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 72
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.579591836734694,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.870899470899471,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 96
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.913333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 86
    }
   },
   "names": [
    "Anthropic: Claude Opus 4.5",
    "Claude Opus 4.5",
    "Claude Opus 4.5 (20251101)"
   ]
  },
  {
   "id": "moonshotai/kimi-k2.6",
   "epoch": {
    "metric": "epoch_eci",
    "value": 151.83,
    "date": "2026-12-12",
    "percentile": 75
   },
   "speed": {
    "metric": "provider_median",
    "value": 33,
    "date": "2026-12-12",
    "setting": "9 endpoints",
    "percentile": 9
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1488.7694439501565,
    "date": "2026-12-12",
    "percentile": 91
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.911111111111111,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 84
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.374884151992586,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 73
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.81,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 81
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.95906432748538,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 92
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1049.98,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 44
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8756999999999999,
     "date": "2026-12-12",
     "percentile": 77
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.759863945578231,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 90
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.515046296296296,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 59
    }
   },
   "names": [
    "MoonshotAI: Kimi K2.6",
    "Kimi K2.6"
   ]
  },
  {
   "id": "x-ai/grok-4.20",
   "epoch": {
    "metric": "epoch_eci",
    "value": 152.21,
    "date": "2026-12-12",
    "percentile": 75
   },
   "speed": {
    "metric": "provider_median",
    "value": 106,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 72
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.911111111111111,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 84
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.345227062094532,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 69
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.69,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 40
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.929824561403509,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 79
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8625,
     "date": "2026-12-12",
     "setting": "Reasoning",
     "percentile": 60
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.812244897959184,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 98
    }
   },
   "names": [
    "SpaceXSI: Grok 4.20",
    "Grok 4.20"
   ]
  },
  {
   "id": "google/gemini-3-flash-preview",
   "epoch": {
    "metric": "epoch_eci",
    "value": 152.3,
    "date": "2026-12-12",
    "percentile": 75
   },
   "speed": {
    "metric": "provider_median",
    "value": 102,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 70
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1459.9355393339179,
    "date": "2026-12-12",
    "percentile": 80
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.897979797979798,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 78
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.365616311399444,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.78,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 65
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.804093567251462,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 56
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8859,
     "date": "2026-12-12",
     "percentile": 83
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.779591836734694,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 94
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.907936507936508,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 100
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.97,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 99
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 107,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 72
    }
   },
   "names": [
    "Google: Gemini 3 Flash Preview",
    "Gemini 3 Flash"
   ]
  },
  {
   "id": "anthropic/claude-sonnet-4.6",
   "epoch": {
    "metric": "epoch_eci",
    "value": 152.77,
    "date": "2026-12-12",
    "percentile": 76
   },
   "speed": {
    "metric": "provider_median",
    "value": 46.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 20
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1503.6195007009173,
    "date": "2026-12-12",
    "percentile": 96
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.874747474747475,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 72
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.33595922150139,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 67
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.8,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.795321637426901,
     "date": "2026-12-09",
     "setting": "Non-reasoning, High",
     "percentile": 55
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0303030303030303,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 50
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1243.44,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 56
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8734000000000001,
     "date": "2026-12-12",
     "percentile": 73
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.565986394557823,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 45
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.501157407407407,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 54
    }
   },
   "names": [
    "Anthropic: Claude Sonnet 4.6",
    "Claude Sonnet 4.6"
   ]
  },
  {
   "id": "direct/mistral-large-4-preview",
   "epoch": {
    "metric": "epoch_eci",
    "value": 152.98,
    "date": "2026-12-12",
    "percentile": 76
   },
   "names": [
    "Mistral Large 4 Preview"
   ]
  },
  {
   "id": "direct/gemini-3-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 152.99,
    "date": "2026-12-12",
    "percentile": 77
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1481.3181407991485,
    "date": "2026-12-12",
    "percentile": 87
   },
   "names": [
    "Gemini 3 Pro"
   ]
  },
  {
   "id": "direct/muse-spark",
   "epoch": {
    "metric": "epoch_eci",
    "value": 153.08,
    "date": "2026-12-12",
    "percentile": 77
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1481.4980409095801,
    "date": "2026-12-12",
    "percentile": 88
   },
   "names": [
    "Muse Spark"
   ]
  },
  {
   "id": "z-ai/glm-5.2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 153.1,
    "date": "2026-12-12",
    "percentile": 77
   },
   "speed": {
    "metric": "provider_median",
    "value": 111,
    "date": "2026-12-12",
    "setting": "24 endpoints",
    "percentile": 74
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1487.919090808473,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 90
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.894949494949495,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.411492122335496,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 79
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.177,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 47
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 68
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.991228070175439,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 100
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1382.81,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 61
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8671,
     "date": "2026-12-12",
     "percentile": 65
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.733333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.511574074074074,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 57
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 58,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 31
    }
   },
   "names": [
    "Z.ai: GLM 5.2",
    "GLM-5.2"
   ]
  },
  {
   "id": "deepseek/deepseek-v4-flash-0731",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.33,
    "date": "2026-12-12",
    "percentile": 78
   },
   "speed": {
    "metric": "provider_median",
    "value": 140,
    "date": "2026-12-12",
    "setting": "21 endpoints",
    "percentile": 82
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.908080808080808,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.385542168674699,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.796666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.121212121212121,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 60
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1440.09,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 65
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8621,
     "date": "2026-12-12",
     "percentile": 57
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.503472222222222,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 56
    }
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 206,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 94
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4 Flash 0731",
    "DeepSeek V4 Flash 0731"
   ]
  },
  {
   "id": "qwen/qwen3.7-max",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.44,
    "date": "2026-12-12",
    "percentile": 78
   },
   "speed": {
    "metric": "provider_median",
    "value": 71,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 45
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1497.3989011629762,
    "date": "2026-12-12",
    "percentile": 93
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.923232323232323,
     "date": "2026-12-09",
     "percentile": 90
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.405004633920297,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.79,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.947368421052632,
     "date": "2026-12-09",
     "percentile": 86
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0151515151515152,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1137.42,
     "date": "2026-12-09",
     "percentile": 52
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8931,
     "date": "2026-12-12",
     "percentile": 90
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.805442176870748,
     "date": "2026-12-09",
     "percentile": 97
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.49537037037037,
     "date": "2026-12-09",
     "percentile": 51
    }
   },
   "names": [
    "Qwen: Qwen3.7 Max",
    "Qwen3.7-Max",
    "Qwen3.7-Max-Preview"
   ]
  },
  {
   "id": "openai/gpt-5.2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.49,
    "date": "2026-12-12",
    "percentile": 79
   },
   "speed": {
    "metric": "provider_median",
    "value": 75,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 49
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1441.7204097953922,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 72
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.903030303030303,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.376737720111214,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 73
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 87
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.847953216374269,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 62
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8623000000000001,
     "date": "2026-12-12",
     "percentile": 58
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.754421768707483,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 84
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.888888888888889,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 98
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.99,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 100
    }
   },
   "names": [
    "OpenAI: GPT-5.2",
    "GPT-5.2"
   ]
  },
  {
   "id": "meta/muse-spark-1.1",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.78,
    "date": "2026-12-12",
    "percentile": 79
   },
   "speed": {
    "metric": "provider_median",
    "value": 236,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 96
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1498.170726064282,
    "date": "2026-12-12",
    "percentile": 94
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.897979797979798,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 78
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.462001853568119,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 89
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.776666666666667,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 63
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0606060606060606,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 54
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1218.68,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 55
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8873000000000001,
     "date": "2026-12-12",
     "percentile": 85
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.587962962962963,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    }
   },
   "names": [
    "Meta: Muse Spark 1.1",
    "Muse Spark 1.1"
   ]
  },
  {
   "id": "meta/muse-spark-1.2",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.87,
    "date": "2026-12-12",
    "percentile": 79
   },
   "speed": {
    "metric": "provider_median",
    "value": 82,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 55
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1504.4065786557208,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 96
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.904040404040404,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.454587581093605,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.79,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 70
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0707070707070707,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 56
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1480.74,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 73
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8828,
     "date": "2026-12-12",
     "percentile": 82
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.574074074074074,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 83
    }
   },
   "names": [
    "Meta: Muse Spark 1.2",
    "Muse Spark 1.2"
   ]
  },
  {
   "id": "x-ai/grok-4.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 154.91,
    "date": "2026-12-12",
    "percentile": 80
   },
   "speed": {
    "metric": "provider_median",
    "value": 75.25,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 49
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1474.1987917469528,
    "date": "2026-12-12",
    "percentile": 86
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.931313131313131,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 93
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.42678405931418,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 82
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.793333333333333,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 72
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.106060606060606,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 57
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1391.1,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 62
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8922,
     "date": "2026-12-12",
     "percentile": 88
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.549768518518518,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 73
    }
   },
   "names": [
    "SpaceXSI: Grok 4.5",
    "Grok 4.5"
   ]
  },
  {
   "id": "google/gemini-3.6-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 155.12,
    "date": "2026-12-12",
    "percentile": 81
   },
   "speed": {
    "metric": "provider_median",
    "value": 102.25,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 70
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1491.230664143817,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 92
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.928282828282828,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 92
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.408248378127896,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 78
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.8,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 76
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0707070707070707,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 56
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1295.3,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 58
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8928,
     "date": "2026-12-12",
     "percentile": 89
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.533564814814815,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 66
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 108,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 72
    }
   },
   "names": [
    "Google: Gemini 3.6 Flash",
    "Gemini 3.6 Flash"
   ]
  },
  {
   "id": "google/gemini-3.5-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 155.28,
    "date": "2026-12-12",
    "percentile": 81
   },
   "speed": {
    "metric": "provider_median",
    "value": 131.5,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 80
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1493.0390115010584,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 92
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.922222222222222,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 89
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.42678405931418,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 82
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.743333333333333,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 54
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.956140350877193,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0656565656565657,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 54
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1214.1,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 54
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8952,
     "date": "2026-12-12",
     "percentile": 92
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.763265306122449,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 91
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.539351851851852,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 68
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 132.75,
     "date": "2026-12-12",
     "setting": "2 endpoints",
     "percentile": 81
    }
   },
   "names": [
    "Google: Gemini 3.5 Flash",
    "Gemini 3.5 Flash"
   ]
  },
  {
   "id": "google/gemini-3.1-pro-preview",
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.07,
    "date": "2026-12-12",
    "percentile": 82
   },
   "speed": {
    "metric": "provider_median",
    "value": 66,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 41
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1482.6185699632958,
    "date": "2026-12-12",
    "percentile": 88
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.941414141414141,
     "date": "2026-12-09",
     "percentile": 97
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.470342910101946,
     "date": "2026-12-09",
     "percentile": 91
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.314,
     "date": "2026-12-09",
     "percentile": 74
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.82,
     "date": "2026-12-09",
     "percentile": 83
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.956140350877193,
     "date": "2026-12-09",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0404040404040404,
     "date": "2026-12-09",
     "percentile": 51
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 801.54,
     "date": "2026-12-09",
     "percentile": 28
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.9098999999999999,
     "date": "2026-12-12",
     "percentile": 97
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.771428571428571,
     "date": "2026-12-09",
     "percentile": 92
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.586805555555556,
     "date": "2026-12-09",
     "percentile": 87
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 90.5,
     "date": "2026-12-12",
     "setting": "2 endpoints",
     "percentile": 62
    }
   },
   "names": [
    "Google: Gemini 3.1 Pro Preview",
    "Gemini 3.1 Pro",
    "Gemini 3.1 Pro Preview"
   ]
  },
  {
   "id": "anthropic/claude-opus-4.6",
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.16,
    "date": "2026-12-12",
    "percentile": 83
   },
   "speed": {
    "metric": "provider_median",
    "value": 38,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 12
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1533.9568466076219,
    "date": "2026-12-12",
    "percentile": 99
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.895959595959596,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 77
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.399443929564411,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 77
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.78,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 65
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.921052631578947,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8911,
     "date": "2026-12-12",
     "setting": "Thinking",
     "percentile": 87
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.531292517006803,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 42
    }
   },
   "names": [
    "Anthropic: Claude Opus 4.6",
    "Claude Opus 4.6"
   ]
  },
  {
   "id": "anthropic/claude-sonnet-5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.74,
    "date": "2026-12-12",
    "percentile": 84
   },
   "speed": {
    "metric": "provider_median",
    "value": 79,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 52
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1482.88813208906,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 88
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.911111111111111,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 84
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.412882298424467,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 79
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.82,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.141414141414141,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 65
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1473.49,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 71
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8755,
     "date": "2026-12-12",
     "percentile": 76
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.542824074074074,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 70
    }
   },
   "names": [
    "Anthropic: Claude Sonnet 5",
    "Claude Sonnet 5"
   ]
  },
  {
   "id": "deepseek/deepseek-v4.1-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 156.84,
    "date": "2026-12-12",
    "percentile": 85
   },
   "speed": {
    "metric": "provider_median",
    "value": 170.5,
    "date": "2026-12-12",
    "setting": "36 endpoints",
    "percentile": 89
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1503.201346423357,
    "date": "2026-12-12",
    "setting": "Max",
    "percentile": 95
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.392493049119555,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 75
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.191,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 53
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.84,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.267676767676768,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 74
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1600,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 79
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.518518518518518,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 62
    }
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 186,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 91
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4.1 Flash",
    "DeepSeek V4.1 Flash",
    "DeepSeek-V4.1-Flash-20260910"
   ]
  },
  {
   "id": "anthropic/claude-opus-4.7",
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.31,
    "date": "2026-12-12",
    "percentile": 86
   },
   "speed": {
    "metric": "provider_median",
    "value": 54.5,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 26
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1519.031996900124,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 98
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.914141414141414,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.423076923076923,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 80
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.786666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 69
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.885964912280702,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 70
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1364.17,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 60
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8987,
     "date": "2026-12-12",
     "percentile": 94
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.586394557823129,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 47
    }
   },
   "names": [
    "Anthropic: Claude Opus 4.7",
    "Claude Opus 4.7"
   ]
  },
  {
   "id": "openai/gpt-5.2-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.34,
    "date": "2026-12-12",
    "percentile": 86
   },
   "speed": {
    "metric": "provider_median",
    "value": 15.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 2
   },
   "names": [
    "OpenAI: GPT-5.2 Pro",
    "GPT-5.2 Pro"
   ]
  },
  {
   "id": "direct/qwen3.8-max",
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.43,
    "date": "2026-12-12",
    "percentile": 86
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1502.6923755771313,
    "date": "2026-12-12",
    "percentile": 95
   },
   "names": [
    "Qwen 3.8 Max",
    "Qwen3.8-Max"
   ]
  },
  {
   "id": "openai/gpt-5.4",
   "epoch": {
    "metric": "epoch_eci",
    "value": 157.75,
    "date": "2026-12-12",
    "percentile": 87
   },
   "speed": {
    "metric": "provider_median",
    "value": 85,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 57
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1496.529934071903,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 93
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.92020202020202,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.437442075996293,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 85
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.82,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 83
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.871345029239766,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 69
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1258.35,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 57
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8748,
     "date": "2026-12-12",
     "setting": "xHigh",
     "percentile": 75
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.739455782312925,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    }
   },
   "names": [
    "OpenAI: GPT-5.4",
    "GPT-5.4"
   ]
  },
  {
   "id": "google/gemini-3.7-flash",
   "epoch": {
    "metric": "epoch_eci",
    "value": 158.15,
    "date": "2026-12-12",
    "percentile": 88
   },
   "speed": {
    "metric": "provider_median",
    "value": 73,
    "date": "2026-12-12",
    "setting": "6 endpoints",
    "percentile": 47
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1500.7995534623512,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 95
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.945454545454545,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 98
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.478683966635774,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 92
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.83,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 89
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.136363636363636,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 64
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1407.91,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 64
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.9012,
     "date": "2026-12-12",
     "percentile": 95
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.59837962962963,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 92
    }
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 77,
     "date": "2026-12-12",
     "setting": "3 endpoints",
     "percentile": 51
    }
   },
   "names": [
    "Google: Gemini 3.7 Flash",
    "Gemini 3.7 Flash"
   ]
  },
  {
   "id": "anthropic/claude-opus-4.8",
   "epoch": {
    "metric": "epoch_eci",
    "value": 159.67,
    "date": "2026-12-12",
    "percentile": 90
   },
   "speed": {
    "metric": "provider_median",
    "value": 64,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 38
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1490.860116741734,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 91
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.92020202020202,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 88
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.486561631139944,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 93
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.776666666666667,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 63
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.944444444444445,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.217171717171717,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 69
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1465.18,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 69
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8957999999999999,
     "date": "2026-12-12",
     "percentile": 93
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.622448979591837,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 51
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.543981481481482,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 70
    }
   },
   "names": [
    "Anthropic: Claude Opus 4.8",
    "Claude Opus 4.8"
   ]
  },
  {
   "id": "openai/gpt-5.5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 159.97,
    "date": "2026-12-12",
    "percentile": 91
   },
   "speed": {
    "metric": "provider_median",
    "value": 54.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 26
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1493.5165547976062,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 92
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.935353535353535,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 95
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.457831325301205,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.843333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 97
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.93859649122807,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.146464646464646,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 66
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1360.11,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 60
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8814,
     "date": "2026-12-12",
     "percentile": 81
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.758503401360544,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 88
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.561342592592593,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 77
    }
   },
   "names": [
    "OpenAI: GPT-5.5",
    "GPT-5.5"
   ]
  },
  {
   "id": "openai/gpt-5.4-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 160.17,
    "date": "2026-12-12",
    "percentile": 92
   },
   "speed": {
    "metric": "provider_median",
    "value": 11,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 1
   },
   "names": [
    "OpenAI: GPT-5.4 Pro",
    "GPT-5.4 Pro"
   ]
  },
  {
   "id": "openai/gpt-5.5-pro",
   "epoch": {
    "metric": "epoch_eci",
    "value": 162.65,
    "date": "2026-12-12",
    "percentile": 94
   },
   "speed": {
    "metric": "provider_median",
    "value": 12.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 1
   },
   "names": [
    "OpenAI: GPT-5.5 Pro",
    "GPT-5.5 Pro"
   ]
  },
  {
   "id": "openai/gpt-5.6-sol",
   "epoch": {
    "metric": "epoch_eci",
    "value": 162.72,
    "date": "2026-12-12",
    "percentile": 94
   },
   "speed": {
    "metric": "provider_median",
    "value": 76,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 50
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1494.9693292051195,
    "date": "2026-12-12",
    "setting": "xHigh",
    "percentile": 93
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.941414141414141,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.494902687673772,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 95
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.84,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.850877192982456,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 64
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.398989898989899,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1622.9,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 83
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8909999999999999,
     "date": "2026-12-12",
     "percentile": 86
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.726530612244898,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.577546296296296,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 85
    }
   },
   "names": [
    "OpenAI: GPT-5.6 Sol",
    "GPT-5.6 Sol"
   ]
  },
  {
   "id": "anthropic/claude-fable-5",
   "epoch": {
    "metric": "epoch_eci",
    "value": 163.76,
    "date": "2026-12-12",
    "percentile": 95
   },
   "speed": {
    "metric": "provider_median",
    "value": 57,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 30
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1518.6496431747732,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 98
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.926262626262626,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 91
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.554680259499537,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 98
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.823333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 85
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.985380116959064,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 97
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.424242424242424,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1621.63,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 82
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.915,
     "date": "2026-12-12",
     "percentile": 98
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.63469387755102,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 53
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.609953703703704,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 96
    }
   },
   "names": [
    "Anthropic: Claude Fable 5",
    "Claude Fable 5"
   ]
  },
  {
   "id": "perplexity/sonar-reasoning-pro",
   "speed": {
    "metric": "provider_median",
    "value": 9,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 0
   },
   "names": [
    "Perplexity: Sonar Reasoning Pro"
   ]
  },
  {
   "id": "google/lyria-3-pro-preview",
   "speed": {
    "metric": "provider_median",
    "value": 11,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 1
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 11,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 1
    }
   },
   "names": [
    "Google: Lyria 3 Pro Preview"
   ]
  },
  {
   "id": "google/lyria-3-clip-preview",
   "speed": {
    "metric": "provider_median",
    "value": 12,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 1
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 12,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 1
    }
   },
   "names": [
    "Google: Lyria 3 Clip Preview"
   ]
  },
  {
   "id": "sakana/fugu-max",
   "speed": {
    "metric": "provider_median",
    "value": 16,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 2
   },
   "names": [
    "Sakana: Fugu Max"
   ]
  },
  {
   "id": "aion-labs/aion-rp-llama-3.1-8b",
   "speed": {
    "metric": "provider_median",
    "value": 21,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 3
   },
   "names": [
    "AionLabs: Aion-RP 1.0 (8B)"
   ]
  },
  {
   "id": "deepseek/deepseek-v3.1-terminus",
   "speed": {
    "metric": "provider_median",
    "value": 21,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 3
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1425.9368407220202,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 66
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 247.799957262174,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 57
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.791919191919192,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 47
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.163577386468953,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.693333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 42
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.371345029239766,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 31
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 720.49,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 24
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.570068027210884,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 46
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.37962962962963,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 18
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.797883597883598,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 81
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.896666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 80
    }
   },
   "names": [
    "DeepSeek: DeepSeek V3.1 Terminus",
    "DeepSeek V3.1 Terminus",
    "DeepSeek-V3.1-Terminus"
   ]
  },
  {
   "id": "sakana/fugu-ultra-v2",
   "speed": {
    "metric": "provider_median",
    "value": 23,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 4
   },
   "names": [
    "Sakana: Fugu Ultra v2"
   ]
  },
  {
   "id": "qwen/qwen2.5-vl-72b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 26,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 4
   },
   "names": [
    "Qwen: Qwen2.5 VL 72B Instruct"
   ]
  },
  {
   "id": "bytedance-seed/seed-2.0-lite",
   "speed": {
    "metric": "provider_median",
    "value": 27,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 5
   },
   "names": [
    "ByteDance Seed: Seed-2.0-Lite"
   ]
  },
  {
   "id": "openai/gpt-6.2-astra-pro",
   "speed": {
    "metric": "provider_median",
    "value": 27,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 5
   },
   "names": [
    "OpenAI: GPT-6.2 Astra Pro"
   ]
  },
  {
   "id": "qwen/qwen3-vl-235b-a22b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 28.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 5
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1438.817981587272,
    "date": "2026-12-12",
    "percentile": 72
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 208.542665317859,
    "date": "2026-12-12",
    "percentile": 43
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.771717171717172,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 41
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.119091751621872,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 35
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.636666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.54093567251462,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.564625850340136,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 44
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.645502645502645,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 62
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.883333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 76
    }
   },
   "names": [
    "Qwen: Qwen3 VL 235B A22B Instruct",
    "Qwen3 VL 235B A22B Instruct",
    "Qwen3-VL-235B-A22B-Instruct"
   ]
  },
  {
   "id": "prism-ml/ternary-bonsai-2-27b",
   "speed": {
    "metric": "provider_median",
    "value": 29,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 6
   },
   "names": [
    "PrismML: Ternary Bonsai 2 27B"
   ]
  },
  {
   "id": "openai/gpt-6.1-terra-pro",
   "speed": {
    "metric": "provider_median",
    "value": 30,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 6
   },
   "names": [
    "OpenAI: GPT-6.1 Terra Pro"
   ]
  },
  {
   "id": "openai/gpt-6-sol-pro",
   "speed": {
    "metric": "provider_median",
    "value": 31.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 7
   },
   "names": [
    "OpenAI: GPT-6 Sol Pro"
   ]
  },
  {
   "id": "cohere/command-r-plus-08-2024",
   "speed": {
    "metric": "provider_median",
    "value": 32.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 8
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1187.0331927313105,
    "date": "2026-12-12",
    "percentile": 22
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 32.5,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 8
    }
   },
   "names": [
    "Cohere: Command R+ (08-2024)",
    "Command R+ (08-2024)"
   ]
  },
  {
   "id": "tngtech/deepseek-r1t2-chimera",
   "speed": {
    "metric": "provider_median",
    "value": 33,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 9
   },
   "names": [
    "TNG: DeepSeek R1T2 Chimera"
   ]
  },
  {
   "id": "openai/gpt-5.2-codex",
   "speed": {
    "metric": "provider_median",
    "value": 34,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 10
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 289.329521956092,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 76
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.898989898989899,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 79
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.357275254865616,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 71
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.823333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 85
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.921052631578947,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 76
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.776190476190476,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 93
    }
   },
   "names": [
    "OpenAI: GPT-5.2-Codex",
    "GPT-5.2 Codex"
   ]
  },
  {
   "id": "openai/gpt-6.1-sol-pro",
   "speed": {
    "metric": "provider_median",
    "value": 37,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 11
   },
   "names": [
    "OpenAI: GPT-6.1 Sol Pro"
   ]
  },
  {
   "id": "openai/gpt-5.6-terra-pro",
   "speed": {
    "metric": "provider_median",
    "value": 38.25,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 12
   },
   "names": [
    "OpenAI: GPT-5.6 Terra Pro"
   ]
  },
  {
   "id": "perplexity/sonar-pro-search",
   "speed": {
    "metric": "provider_median",
    "value": 39,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 13
   },
   "names": [
    "Perplexity: Sonar Pro Search"
   ]
  },
  {
   "id": "morph/morph-v3-large",
   "speed": {
    "metric": "provider_median",
    "value": 40,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 14
   },
   "names": [
    "Morph: Morph V3 Large"
   ]
  },
  {
   "id": "nousresearch/hermes-4-405b",
   "speed": {
    "metric": "provider_median",
    "value": 40,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 14
   },
   "names": [
    "Nous: Hermes 4 405B"
   ]
  },
  {
   "id": "qwen/qwen3-vl-30b-a3b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 40,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 14
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 196.476250064755,
    "date": "2026-12-12",
    "percentile": 38
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.72020202020202,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 32
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0894346617238184,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 28
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.198830409356725,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 14
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.451020408163265,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.697354497354497,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 67
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.823333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 65
    }
   },
   "names": [
    "Qwen: Qwen3 VL 30B A3B Instruct",
    "Qwen3 VL 30B A3B Instruct"
   ]
  },
  {
   "id": "z-ai/glm-5v-turbo",
   "speed": {
    "metric": "provider_median",
    "value": 40,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 14
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 264.167857910095,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 63
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.809090909090909,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 50
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.171455050973123,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.703333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 44
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.985380116959064,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 97
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.610884353741497,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 50
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 40,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 14
    }
   },
   "names": [
    "Z.ai: GLM 5V Turbo",
    "GLM 5V Turbo"
   ]
  },
  {
   "id": "qwen/qwen3.8-omni-flash",
   "speed": {
    "metric": "provider_median",
    "value": 41,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 15
   },
   "names": [
    "Qwen: Qwen3.8 Omni Flash"
   ]
  },
  {
   "id": "cohere/command-r-08-2024",
   "speed": {
    "metric": "provider_median",
    "value": 42,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 16
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1169.3854377242883,
    "date": "2026-12-12",
    "percentile": 20
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 42,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 16
    }
   },
   "names": [
    "Cohere: Command R (08-2024)",
    "Command R (08-2024)"
   ]
  },
  {
   "id": "qwen/qwen3.5-27b",
   "speed": {
    "metric": "provider_median",
    "value": 42,
    "date": "2026-12-12",
    "setting": "5 endpoints",
    "percentile": 16
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1426.7743980070754,
    "date": "2026-12-12",
    "percentile": 67
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 266.829193063415,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 67
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.857575757575758,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 64
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.239110287303058,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 54
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.776666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 63
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.93859649122807,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 81
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.75578231292517,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 85
    }
   },
   "names": [
    "Qwen: Qwen3.5-27B",
    "Qwen3.5 27B",
    "Qwen3.5-27B"
   ]
  },
  {
   "id": "aion-labs/aion-3.0",
   "speed": {
    "metric": "provider_median",
    "value": 43,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 17
   },
   "names": [
    "AionLabs: Aion-3.0"
   ]
  },
  {
   "id": "bytedance-seed/seed-2-1-turbo",
   "speed": {
    "metric": "provider_median",
    "value": 44,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 18
   },
   "names": [
    "ByteDance Seed: Seed 2.1 Turbo"
   ]
  },
  {
   "id": "google/gemma-3-12b-it",
   "speed": {
    "metric": "provider_median",
    "value": 45,
    "date": "2026-12-12",
    "setting": "4 endpoints",
    "percentile": 18
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1281.0554544842337,
    "date": "2026-12-12",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.349494949494949,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0421,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0833333333333333,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.108187134502924,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.36734693877551,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.164351851851852,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.136507936507936,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.183333333333333,
     "date": "2026-12-09",
     "percentile": 26
    }
   },
   "names": [
    "Google: Gemma 3 12B",
    "Gemma 3 12B IT"
   ]
  },
  {
   "id": "openai/gpt-5.1-codex",
   "speed": {
    "metric": "provider_median",
    "value": 45,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 18
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 269.843403700979,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 68
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.85959595959596,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 66
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.257182576459685,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 56
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.693333333333333,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 42
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.830409356725146,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 59
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.7,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 66
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.848677248677249,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 90
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.956666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 97
    }
   },
   "names": [
    "OpenAI: GPT-5.1-Codex",
    "GPT-5.1 Codex"
   ]
  },
  {
   "id": "cohere/command-r7b-12-2024",
   "speed": {
    "metric": "provider_median",
    "value": 48,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 21
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 48,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 21
    }
   },
   "names": [
    "Cohere: Command R7B (12-2024)"
   ]
  },
  {
   "id": "perplexity/sonar-deep-research",
   "speed": {
    "metric": "provider_median",
    "value": 48,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 21
   },
   "names": [
    "Perplexity: Sonar Deep Research"
   ]
  },
  {
   "id": "baidu/ernie-light-dt-1.0-intl",
   "speed": {
    "metric": "provider_median",
    "value": 50,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 22
   },
   "names": [
    "Baidu: ERNIE-Light-DT-1.0"
   ]
  },
  {
   "id": "minimax/minimax-m2.5",
   "speed": {
    "metric": "provider_median",
    "value": 51,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 23
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1380.576250779632,
    "date": "2026-12-12",
    "percentile": 55
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 265.416289168571,
    "date": "2026-12-12",
    "percentile": 65
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.848484848484848,
     "date": "2026-12-09",
     "percentile": 61
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.205282669138091,
     "date": "2026-12-09",
     "percentile": 47
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.733333333333333,
     "date": "2026-12-09",
     "percentile": 52
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.953216374269006,
     "date": "2026-12-09",
     "percentile": 88
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8009000000000001,
     "date": "2026-12-12",
     "percentile": 25
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.716326530612245,
     "date": "2026-12-09",
     "percentile": 72
    }
   },
   "names": [
    "MiniMax: MiniMax M2.5",
    "MiniMax-M2.5"
   ]
  },
  {
   "id": "qwen/qwen3.5-plus-02-15",
   "speed": {
    "metric": "provider_median",
    "value": 52,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 23
   },
   "names": [
    "Qwen: Qwen3.5 Plus 2026-02-15"
   ]
  },
  {
   "id": "aion-labs/aion-3.5",
   "speed": {
    "metric": "provider_median",
    "value": 53,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 23
   },
   "names": [
    "AionLabs: Aion 3.5"
   ]
  },
  {
   "id": "aion-labs/aion-3.0-mini",
   "speed": {
    "metric": "provider_median",
    "value": 54,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 24
   },
   "names": [
    "AionLabs: Aion-3.0-Mini"
   ]
  },
  {
   "id": "aion-labs/aion-2.0",
   "speed": {
    "metric": "provider_median",
    "value": 55,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 27
   },
   "names": [
    "AionLabs: Aion-2.0"
   ]
  },
  {
   "id": "mistralai/mistral-small-3.2-24b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1362.6881946283647,
    "date": "2026-12-12",
    "percentile": 50
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 170.797609021329,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Mistral: Mistral Small 3.2 24B",
    "Mistral Small 3.2",
    "Mistral Small 3.2 (2506)"
   ]
  },
  {
   "id": "openai/gpt-4o-mini-2024-07-18",
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1289.6021117390474,
    "date": "2026-12-12",
    "percentile": 37
   },
   "names": [
    "OpenAI: GPT-4o-mini (2024-07-18)",
    "GPT-4o mini (2024-07-18)"
   ]
  },
  {
   "id": "relace/relace-search",
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 28
   },
   "names": [
    "Relace: Relace Search"
   ]
  },
  {
   "id": "z-ai/glm-4.6v",
   "speed": {
    "metric": "provider_median",
    "value": 56,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 28
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1390.72526070833,
    "date": "2026-12-12",
    "percentile": 57
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 198.540407924039,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 40
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.719191919191919,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 32
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0963855421686747,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.486666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 23
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.315789473684211,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.300680272108844,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 7
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.410582010582011,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 45
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.853333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 70
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 56,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 28
    }
   },
   "names": [
    "Z.ai: GLM 4.6V",
    "GLM-4.6V"
   ]
  },
  {
   "id": "google/gemma-3-4b-it",
   "speed": {
    "metric": "provider_median",
    "value": 56.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 29
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1230.127263573019,
    "date": "2026-12-12",
    "percentile": 28
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.290909090909091,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0529,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0666666666666667,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.0497076023391813,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.282993197278912,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.112169312169312,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.126666666666667,
     "date": "2026-12-09",
     "percentile": 16
    }
   },
   "names": [
    "Google: Gemma 3 4B",
    "Gemma 3 4B IT"
   ]
  },
  {
   "id": "aion-labs/aion-3.5-mini",
   "speed": {
    "metric": "provider_median",
    "value": 57,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 30
   },
   "names": [
    "AionLabs: Aion 3.5 Mini"
   ]
  },
  {
   "id": "mistralai/pixtral-large-2502",
   "speed": {
    "metric": "provider_median",
    "value": 57,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 30
   },
   "names": [
    "Mistral: Pixtral Large 2502"
   ]
  },
  {
   "id": "openai/gpt-audio",
   "speed": {
    "metric": "provider_median",
    "value": 57,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 30
   },
   "names": [
    "OpenAI: GPT Audio"
   ]
  },
  {
   "id": "mistralai/mistral-small-3.1-24b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 58,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 31
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1308.9046640056376,
    "date": "2026-12-12",
    "percentile": 41
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 159.187615200439,
    "date": "2026-12-12",
    "percentile": 18
   },
   "providerSpeeds": {
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 58,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 31
    }
   },
   "names": [
    "Mistral: Mistral Small 3.1 24B",
    "Mistral Small 3.1",
    "Mistral Small 3.1 24B Instruct (2503)"
   ]
  },
  {
   "id": "qwen/qwen3-coder-30b-a3b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 58,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 31
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 179.462654039397,
    "date": "2026-12-12",
    "percentile": 32
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.516161616161616,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0384615384615385,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.326666666666667,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.345029239766082,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.326530612244898,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.403174603174603,
     "date": "2026-12-09",
     "percentile": 42
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.29,
     "date": "2026-12-09",
     "percentile": 31
    }
   },
   "names": [
    "Qwen: Qwen3 Coder 30B A3B Instruct",
    "Qwen3 Coder 30B A3B Instruct"
   ]
  },
  {
   "id": "z-ai/glm-4.5v",
   "speed": {
    "metric": "provider_median",
    "value": 58,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 31
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1347.4609681334955,
    "date": "2026-12-12",
    "percentile": 47
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 195.010111274172,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.683838383838384,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 30
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0630213160333642,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 23
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.225146198830409,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 15
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.342176870748299,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 13
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.604232804232804,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 60
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.73,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 56
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 58,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 31
    }
   },
   "names": [
    "Z.ai: GLM 4.5V",
    "GLM-4.5V"
   ]
  },
  {
   "id": "tencent/hy-mt2-7b",
   "speed": {
    "metric": "provider_median",
    "value": 59,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 32
   },
   "names": [
    "Tencent: Hy-MT2-7B"
   ]
  },
  {
   "id": "fireworks/ember-1",
   "speed": {
    "metric": "provider_median",
    "value": 59.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 33
   },
   "names": [
    "Fireworks: Ember-1"
   ]
  },
  {
   "id": "cohere/command-a",
   "speed": {
    "metric": "provider_median",
    "value": 60,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 33
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1329.9368961448856,
    "date": "2026-12-12",
    "percentile": 45
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 159.263188205897,
    "date": "2026-12-12",
    "percentile": 19
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.760606060606061,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.119555143651529,
     "date": "2026-12-09",
     "percentile": 35
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.051,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.526666666666667,
     "date": "2026-12-09",
     "percentile": 27
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.807017543859649,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 524.57,
     "date": "2026-12-09",
     "percentile": 18
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6917,
     "date": "2026-12-12",
     "percentile": 3
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.739455782312925,
     "date": "2026-12-09",
     "percentile": 81
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.385416666666667,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.286772486772487,
     "date": "2026-12-09",
     "percentile": 24
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.13,
     "date": "2026-12-09",
     "percentile": 18
    }
   },
   "providerSpeeds": {
    "cohere": {
     "metric": "provider_endpoint",
     "value": 60,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 33
    }
   },
   "names": [
    "Cohere: Command A",
    "Command A",
    "Command A (03-2025)"
   ]
  },
  {
   "id": "scaledown/summarize",
   "speed": {
    "metric": "provider_median",
    "value": 60,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 33
   },
   "names": [
    "ScaleDown: Summarize"
   ]
  },
  {
   "id": "bytedance-seed/seed-2.0-mini",
   "speed": {
    "metric": "provider_median",
    "value": 61,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 34
   },
   "names": [
    "ByteDance Seed: Seed-2.0-Mini"
   ]
  },
  {
   "id": "writer/palmyra-x5",
   "speed": {
    "metric": "provider_median",
    "value": 61.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 35
   },
   "names": [
    "Writer: Palmyra X5"
   ]
  },
  {
   "id": "stepfun/step-3.7-flash",
   "speed": {
    "metric": "provider_median",
    "value": 63,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 36
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 263.595502905323,
    "date": "2026-12-12",
    "percentile": 63
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.809090909090909,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.214087117701576,
     "date": "2026-12-09",
     "percentile": 48
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.736666666666667,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.985380116959064,
     "date": "2026-12-09",
     "percentile": 97
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 866.63,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.672789115646258,
     "date": "2026-12-09",
     "percentile": 58
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.438657407407407,
     "date": "2026-12-09",
     "percentile": 36
    }
   },
   "names": [
    "StepFun: Step 3.7 Flash",
    "Step 3.7 Flash"
   ]
  },
  {
   "id": "z-ai/glm-4.6",
   "speed": {
    "metric": "provider_median",
    "value": 63,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 36
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1448.8595139074207,
    "date": "2026-12-12",
    "percentile": 75
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 242.642260800278,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 57
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.77979797979798,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 43
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.144578313253012,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 39
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.54,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.769005847953216,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 54
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 766.98,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8220000000000001,
     "date": "2026-12-12",
     "percentile": 32
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.434013605442177,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 33
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.695238095238095,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 66
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.86,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 68,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 42
    }
   },
   "names": [
    "Z.ai: GLM 4.6",
    "GLM-4.6"
   ]
  },
  {
   "id": "z-ai/glm-4.5",
   "speed": {
    "metric": "provider_median",
    "value": 65,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 39
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1434.391992272988,
    "date": "2026-12-12",
    "percentile": 70
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 227.630937106142,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 52
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.781818181818182,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 45
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.129749768303985,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.526666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 27
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.429824561403509,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 36
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8122,
     "date": "2026-12-12",
     "percentile": 30
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.440816326530612,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.737566137566138,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 71
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.736666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 59
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 65,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 39
    }
   },
   "names": [
    "Z.ai: GLM 4.5",
    "GLM-4.5"
   ]
  },
  {
   "id": "z-ai/glm-5-turbo",
   "speed": {
    "metric": "provider_median",
    "value": 65.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 40
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 276.549382587376,
    "date": "2026-12-12",
    "percentile": 71
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.847474747474747,
     "date": "2026-12-09",
     "percentile": 61
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.277571825764597,
     "date": "2026-12-09",
     "percentile": 58
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.716666666666667,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.985380116959064,
     "date": "2026-12-09",
     "percentile": 97
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.731972789115646,
     "date": "2026-12-09",
     "percentile": 78
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 65.5,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 40
    }
   },
   "names": [
    "Z.ai: GLM 5 Turbo",
    "GLM-5-Turbo"
   ]
  },
  {
   "id": "motif-technologies/motif-3",
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 42
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 291.19675217065,
    "date": "2026-12-12",
    "percentile": 78
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.868686868686869,
     "date": "2026-12-09",
     "percentile": 69
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.403614457831325,
     "date": "2026-12-09",
     "percentile": 77
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.76,
     "date": "2026-12-09",
     "percentile": 58
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1129.65,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.422453703703704,
     "date": "2026-12-09",
     "percentile": 31
    }
   },
   "names": [
    "Motif Technologies: Motif 3",
    "Motif 3"
   ]
  },
  {
   "id": "qwen/qwen3.7-flash",
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 42
   },
   "names": [
    "Qwen: Qwen3.7 Flash"
   ]
  },
  {
   "id": "ricursiveai/ripple-65b-preview",
   "speed": {
    "metric": "provider_median",
    "value": 68,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 42
   },
   "names": [
    "Ricursive: Ripple 65B Preview"
   ]
  },
  {
   "id": "qwen/qwen3.8-max-prime",
   "speed": {
    "metric": "provider_median",
    "value": 70,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 43
   },
   "names": [
    "Qwen: Qwen3.8 Max Prime"
   ]
  },
  {
   "id": "sakana/fugu-ultra",
   "speed": {
    "metric": "provider_median",
    "value": 70.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 44
   },
   "names": [
    "Sakana: Fugu Ultra"
   ]
  },
  {
   "id": "prism-ml/ternary-bonsai-2-9b",
   "speed": {
    "metric": "provider_median",
    "value": 71,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 45
   },
   "names": [
    "PrismML: Ternary Bonsai 2 9B"
   ]
  },
  {
   "id": "mistralai/voxtral-small-24b-2507",
   "speed": {
    "metric": "provider_median",
    "value": 71.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 45
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 71.5,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 45
    }
   },
   "names": [
    "Mistral: Voxtral Small 24B 2507"
   ]
  },
  {
   "id": "thedrummer/skyfall-36b-v2",
   "speed": {
    "metric": "provider_median",
    "value": 71.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 45
   },
   "names": [
    "TheDrummer: Skyfall 36B V2"
   ]
  },
  {
   "id": "z-ai/glm-4.5-air",
   "speed": {
    "metric": "provider_median",
    "value": 72.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 46
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1397.47073191452,
    "date": "2026-12-12",
    "percentile": 59
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 215.220865790573,
    "date": "2026-12-12",
    "percentile": 47
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.733333333333333,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0704355885078777,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.466666666666667,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.464912280701754,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.375510204081633,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.683597883597884,
     "date": "2026-12-09",
     "percentile": 64
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.806666666666667,
     "date": "2026-12-09",
     "percentile": 64
    }
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 88,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 59
    }
   },
   "names": [
    "Z.ai: GLM 4.5 Air",
    "GLM-4.5-Air"
   ]
  },
  {
   "id": "x-ai/grok-4.3",
   "speed": {
    "metric": "provider_median",
    "value": 73.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 47
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1413.944396059652,
    "date": "2026-12-12",
    "percentile": 63
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 276.885282496099,
    "date": "2026-12-12",
    "setting": "Medium",
    "percentile": 71
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.901010101010101,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 80
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.372103799814643,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 72
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.75,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 56
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.976608187134503,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 94
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 951.5,
     "date": "2026-12-09",
     "setting": "Non-reasoning",
     "percentile": 35
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8584,
     "date": "2026-12-12",
     "percentile": 50
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "Medium",
     "percentile": 100
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.482638888888889,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 50
    }
   },
   "names": [
    "SpaceXSI: Grok 4.3",
    "Grok 4.3"
   ]
  },
  {
   "id": "qwen/qwen3-coder-next",
   "speed": {
    "metric": "provider_median",
    "value": 75,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 49
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 227.330270828563,
    "date": "2026-12-12",
    "percentile": 51
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.737373737373737,
     "date": "2026-12-09",
     "percentile": 34
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.101482854494903,
     "date": "2026-12-09",
     "percentile": 31
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.043,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.47,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.795321637426901,
     "date": "2026-12-09",
     "percentile": 55
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 524.09,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.352380952380952,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.362268518518519,
     "date": "2026-12-09",
     "percentile": 14
    }
   },
   "names": [
    "Qwen: Qwen3 Coder Next",
    "Qwen3 Coder Next"
   ]
  },
  {
   "id": "openai/gpt-5.6-luna-pro",
   "speed": {
    "metric": "provider_median",
    "value": 75.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 50
   },
   "names": [
    "OpenAI: GPT-5.6 Luna Pro"
   ]
  },
  {
   "id": "cognitivecomputations/dolphin-mistral-24b-venice-edition",
   "speed": {
    "metric": "provider_median",
    "value": 76,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 50
   },
   "names": [
    "Venice: Uncensored"
   ]
  },
  {
   "id": "qwen/qwen3-coder-flash",
   "speed": {
    "metric": "provider_median",
    "value": 77,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 51
   },
   "names": [
    "Qwen: Qwen3 Coder Flash"
   ]
  },
  {
   "id": "mistralai/mistral-large-2512",
   "speed": {
    "metric": "provider_median",
    "value": 80,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 53
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1449.0680452083773,
    "date": "2026-12-12",
    "percentile": 75
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 197.191775083912,
    "date": "2026-12-12",
    "percentile": 38
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7981999999999999,
     "date": "2026-12-12",
     "percentile": 23
    }
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 68,
     "date": "2026-12-12",
     "setting": "2 endpoints",
     "percentile": 42
    }
   },
   "names": [
    "Mistral: Mistral Large 3 2512",
    "Mistral Large 3"
   ]
  },
  {
   "id": "openai/gpt-6.2-sol-pro",
   "speed": {
    "metric": "provider_median",
    "value": 80,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 53
   },
   "names": [
    "OpenAI: GPT-6.2 Sol Pro"
   ]
  },
  {
   "id": "z-ai/glm-5.3-prime",
   "speed": {
    "metric": "provider_median",
    "value": 81,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 54
   },
   "names": [
    "Z.ai: GLM 5.3 Prime"
   ]
  },
  {
   "id": "openai/gpt-6-astra-pro",
   "speed": {
    "metric": "provider_median",
    "value": 81.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 54
   },
   "names": [
    "OpenAI: GPT-6 Astra Pro"
   ]
  },
  {
   "id": "mistralai/ministral-14b-2512",
   "speed": {
    "metric": "provider_median",
    "value": 83,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 55
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 177.884955715408,
    "date": "2026-12-12",
    "percentile": 31
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 83,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 55
    }
   },
   "names": [
    "Mistral: Ministral 3 14B 2512",
    "Ministral 3 14B"
   ]
  },
  {
   "id": "deepseek/deepseek-v4-flash-vision-exp",
   "speed": {
    "metric": "provider_median",
    "value": 83.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 55
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.913131313131313,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 86
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.344763670064875,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 68
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.211,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 58
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.813333333333333,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 81
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.121212121212121,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 60
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1557.64,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 76
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.496527777777778,
     "date": "2026-12-09",
     "setting": "Max",
     "percentile": 53
    }
   },
   "names": [
    "DeepSeek: DeepSeek V4 Flash Vision Exp"
   ]
  },
  {
   "id": "inclusionai/ling-3.0-flash-vl",
   "speed": {
    "metric": "provider_median",
    "value": 84,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 56
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 278.567828485149,
    "date": "2026-12-12",
    "percentile": 74
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.861616161616162,
     "date": "2026-12-09",
     "percentile": 66
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.219647822057461,
     "date": "2026-12-09",
     "percentile": 49
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.076,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "percentile": 68
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1169.58,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.44212962962963,
     "date": "2026-12-09",
     "percentile": 37
    }
   },
   "names": [
    "inclusionAI: Ling 3.0 Flash VL",
    "Ling-3.0-flash-VL"
   ]
  },
  {
   "id": "openai/gpt-4o-2024-08-06",
   "speed": {
    "metric": "provider_median",
    "value": 84,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 56
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1283.4715326399312,
    "date": "2026-12-12",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.521212121212121,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0233,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.41,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.289473684210526,
     "date": "2026-12-09",
     "percentile": 20
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7413,
     "date": "2026-12-12",
     "percentile": 8
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.359863945578231,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.317460317460317,
     "date": "2026-12-09",
     "percentile": 33
    }
   },
   "names": [
    "OpenAI: GPT-4o (2024-08-06)",
    "GPT-4o (2024-08-06)"
   ]
  },
  {
   "id": "mistralai/mistral-small-24b-instruct-2501",
   "speed": {
    "metric": "provider_median",
    "value": 85,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 57
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1245.668364648057,
    "date": "2026-12-12",
    "percentile": 29
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 148.95970470131,
    "date": "2026-12-12",
    "percentile": 13
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.461616161616162,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0376,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.195906432748538,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.263945578231293,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.251851851851852,
     "date": "2026-12-09",
     "percentile": 18
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.0433333333333333,
     "date": "2026-12-09",
     "percentile": 6
    }
   },
   "names": [
    "Mistral: Mistral Small 3",
    "Mistral Small 3",
    "Mistral Small 24B Instruct (2501)"
   ]
  },
  {
   "id": "z-ai/glm-4.7-flash",
   "speed": {
    "metric": "provider_median",
    "value": 85,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 57
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1382.0041465983882,
    "date": "2026-12-12",
    "percentile": 56
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 227.571041927644,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 51
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.580808080808081,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 21
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0759962928637627,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 27
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.416666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 18
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.988304093567251,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 99
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.608163265306122,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    }
   },
   "providerSpeeds": {
    "cloudflare": {
     "metric": "provider_endpoint",
     "value": 85,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 57
    }
   },
   "names": [
    "Z.ai: GLM 4.7 Flash",
    "GLM-4.7-Flash"
   ]
  },
  {
   "id": "amazon/nova-2-lite-v1",
   "speed": {
    "metric": "provider_median",
    "value": 87,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 59
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1385.8961411367043,
    "date": "2026-12-12",
    "percentile": 56
   },
   "names": [
    "Amazon: Nova 2 Lite",
    "Amazon Nova 2 Lite"
   ]
  },
  {
   "id": "openai/gpt-5.1-codex-mini",
   "speed": {
    "metric": "provider_median",
    "value": 88,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 59
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 254.050032104042,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 60
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.813131313131313,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 51
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.184893419833179,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 44
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.666666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 38
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.628654970760234,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 48
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.67891156462585,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 61
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.835978835978836,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 87
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.916666666666667,
     "date": "2026-12-09",
     "setting": "High",
     "percentile": 88
    }
   },
   "names": [
    "OpenAI: GPT-5.1-Codex-Mini",
    "GPT-5.1 Codex mini"
   ]
  },
  {
   "id": "google/gemini-3.1-pro-preview-customtools",
   "speed": {
    "metric": "provider_median",
    "value": 89,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 60
   },
   "providerSpeeds": {
    "google": {
     "metric": "provider_endpoint",
     "value": 89,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 60
    }
   },
   "names": [
    "Google: Gemini 3.1 Pro Preview Custom Tools"
   ]
  },
  {
   "id": "z-ai/glm-5.3-flashx-legal",
   "speed": {
    "metric": "provider_median",
    "value": 90,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 61
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 90,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 61
    }
   },
   "names": [
    "Z.ai: GLM 5.3 FlashX Legal"
   ]
  },
  {
   "id": "openai/gpt-6-luna-pro",
   "speed": {
    "metric": "provider_median",
    "value": 91,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 63
   },
   "names": [
    "OpenAI: GPT-6 Luna Pro"
   ]
  },
  {
   "id": "qwen/qwen-plus",
   "speed": {
    "metric": "provider_median",
    "value": 91,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 63
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1328.0147497258479,
    "date": "2026-12-12",
    "percentile": 45
   },
   "names": [
    "Qwen: Qwen-Plus",
    "Qwen-Plus (0125)"
   ]
  },
  {
   "id": "openai/gpt-5.3-codex",
   "speed": {
    "metric": "provider_median",
    "value": 92.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 64
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 300.759568111686,
    "date": "2026-12-12",
    "setting": "Xhigh",
    "percentile": 79
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.915151515151515,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 87
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.424930491195551,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 81
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 92
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.859649122807018,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 65
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.753741496598639,
     "date": "2026-12-09",
     "setting": "xHigh",
     "percentile": 83
    }
   },
   "names": [
    "OpenAI: GPT-5.3-Codex",
    "GPT-5.3 Codex"
   ]
  },
  {
   "id": "perplexity/sonar-pro",
   "speed": {
    "metric": "provider_median",
    "value": 94,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 64
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 168.682484703973,
    "date": "2026-12-12",
    "percentile": 25
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.577777777777778,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0655,
     "date": "2026-12-09",
     "percentile": 24
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.275132275132275,
     "date": "2026-12-09",
     "percentile": 21
    }
   },
   "names": [
    "Perplexity: Sonar Pro",
    "Sonar Pro"
   ]
  },
  {
   "id": "inclusionai/ling-3.0-flash",
   "speed": {
    "metric": "provider_median",
    "value": 95.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 65
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 265.835592189618,
    "date": "2026-12-12",
    "percentile": 65
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.854545454545454,
     "date": "2026-12-09",
     "percentile": 63
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.236793327154773,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.072,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.73,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 958.85,
     "date": "2026-12-09",
     "percentile": 36
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8201,
     "date": "2026-12-12",
     "percentile": 31
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.420138888888889,
     "date": "2026-12-09",
     "percentile": 30
    }
   },
   "names": [
    "inclusionAI: Ling 3.0 Flash",
    "Ling 3.0 Flash"
   ]
  },
  {
   "id": "ibm-granite/granite-4.2-8b",
   "speed": {
    "metric": "provider_median",
    "value": 96,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 65
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1375.0043261938192,
    "date": "2026-12-12",
    "percentile": 53
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 214.838158164319,
    "date": "2026-12-12",
    "percentile": 46
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.631313131313131,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0968489341983318,
     "date": "2026-12-09",
     "percentile": 30
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.04,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.45,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 501.47,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.314814814814815,
     "date": "2026-12-09",
     "percentile": 8
    }
   },
   "names": [
    "IBM: Granite 4.2 8B",
    "Granite 4.2 8B"
   ]
  },
  {
   "id": "qwen/qwen3.8-2.4t-a95b",
   "speed": {
    "metric": "provider_median",
    "value": 98.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 67
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 315.55956683322,
    "date": "2026-12-12",
    "percentile": 82
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.935353535353535,
     "date": "2026-12-09",
     "percentile": 95
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.424467099165894,
     "date": "2026-12-09",
     "percentile": 81
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.201,
     "date": "2026-12-09",
     "percentile": 54
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.803333333333333,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.111111111111111,
     "date": "2026-12-09",
     "percentile": 58
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1615.01,
     "date": "2026-12-09",
     "percentile": 81
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.540509259259259,
     "date": "2026-12-09",
     "percentile": 69
    }
   },
   "names": [
    "Qwen: Qwen3.8 2.4T A95B",
    "Qwen3.8 2.4T A95B"
   ]
  },
  {
   "id": "tencent/hy-mt2-30b-a3b",
   "speed": {
    "metric": "provider_median",
    "value": 99,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 68
   },
   "names": [
    "Tencent: Hy-MT2-30B-A3B"
   ]
  },
  {
   "id": "z-ai/glm-5.3-flashx",
   "speed": {
    "metric": "provider_median",
    "value": 99,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 68
   },
   "providerSpeeds": {
    "zhipu": {
     "metric": "provider_endpoint",
     "value": 99,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 68
    }
   },
   "names": [
    "Z.ai: GLM 5.3 FlashX"
   ]
  },
  {
   "id": "qwen/qwen3-vl-8b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 101,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 69
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 171.733822547743,
    "date": "2026-12-12",
    "percentile": 28
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.578787878787879,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 21
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0384615384615385,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 9
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.333333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 14
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.292397660818713,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.398639455782313,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 25
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.353439153439153,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.306666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    }
   },
   "names": [
    "Qwen: Qwen3 VL 8B Instruct",
    "Qwen3 VL 8B Instruct"
   ]
  },
  {
   "id": "amazon/nova-pro-v1",
   "speed": {
    "metric": "provider_median",
    "value": 105,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 71
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1269.849067814436,
    "date": "2026-12-12",
    "percentile": 34
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.498989898989899,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0319,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.21,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.140350877192982,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.380952380952381,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.232804232804233,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.07,
     "date": "2026-12-09",
     "percentile": 13
    }
   },
   "names": [
    "Amazon: Nova Pro 1.0",
    "Amazon Nova Pro 1.0"
   ]
  },
  {
   "id": "openai/gpt-5.1-codex-max",
   "speed": {
    "metric": "provider_median",
    "value": 106,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 72
   },
   "names": [
    "OpenAI: GPT-5.1-Codex-Max"
   ]
  },
  {
   "id": "nvidia/nemotron-3-super-120b-a12b",
   "speed": {
    "metric": "provider_median",
    "value": 106.5,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 72
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1404.0963379040063,
    "date": "2026-12-12",
    "percentile": 60
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 233.081364495698,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 54
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.8,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 49
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.207599629286376,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 47
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.049,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 12
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.656666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.678362573099415,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 50
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 500.2,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 15
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.714965986394558,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.362268518518519,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 14
    }
   },
   "names": [
    "NVIDIA: Nemotron 3 Super",
    "Nemotron 3 Super 120B A12B",
    "NVIDIA-Nemotron-3-Super-120B-A12B"
   ]
  },
  {
   "id": "openai/gpt-chat-latest",
   "speed": {
    "metric": "provider_median",
    "value": 109,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 73
   },
   "names": [
    "OpenAI: GPT Chat Latest"
   ]
  },
  {
   "id": "amazon/nova-lite-v1",
   "speed": {
    "metric": "provider_median",
    "value": 109.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 73
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1238.7626618847007,
    "date": "2026-12-12",
    "percentile": 29
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.433333333333333,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0429,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.19,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.175438596491228,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.341496598639456,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.167195767195767,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.07,
     "date": "2026-12-09",
     "percentile": 13
    }
   },
   "names": [
    "Amazon: Nova Lite 1.0",
    "Amazon Nova Lite 1.0"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.6-pro-ultraspeed",
   "speed": {
    "metric": "provider_median",
    "value": 113.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 75
   },
   "names": [
    "Xiaomi: MiMo-V2.6-Pro-UltraSpeed"
   ]
  },
  {
   "id": "openai/gpt-5.6-sol-pro",
   "speed": {
    "metric": "provider_median",
    "value": 114.25,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 76
   },
   "names": [
    "OpenAI: GPT-5.6 Sol Pro"
   ]
  },
  {
   "id": "mistralai/codestral-2508",
   "speed": {
    "metric": "provider_median",
    "value": 116,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 76
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 116,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 76
    }
   },
   "names": [
    "Mistral: Codestral 2508"
   ]
  },
  {
   "id": "mistralai/ministral-8b-2512",
   "speed": {
    "metric": "provider_median",
    "value": 117,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 77
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 168.664145103187,
    "date": "2026-12-12",
    "percentile": 24
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 117,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 77
    }
   },
   "names": [
    "Mistral: Ministral 3 8B 2512",
    "Ministral 3 8B"
   ]
  },
  {
   "id": "perplexity/sonar",
   "speed": {
    "metric": "provider_median",
    "value": 118,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 78
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 173.00860658923,
    "date": "2026-12-12",
    "percentile": 30
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.470707070707071,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0488,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.295238095238095,
     "date": "2026-12-09",
     "percentile": 28
    }
   },
   "names": [
    "Perplexity: Sonar",
    "Sonar"
   ]
  },
  {
   "id": "tencent/hy-mt2-1.8b",
   "speed": {
    "metric": "provider_median",
    "value": 119.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 78
   },
   "names": [
    "Tencent: Hy-MT2-1.8B"
   ]
  },
  {
   "id": "qwen/qwen3.5-122b-a10b",
   "speed": {
    "metric": "provider_median",
    "value": 122,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 78
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1435.6887598551568,
    "date": "2026-12-12",
    "percentile": 70
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 261.359218829887,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 61
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.856565656565657,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 64
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.252085264133457,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 55
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.073,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 22
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.763333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 59
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.935672514619883,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 80
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 824.11,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 29
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.757142857142857,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 87
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.396990740740741,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 24
    }
   },
   "names": [
    "Qwen: Qwen3.5-122B-A10B",
    "Qwen3.5 122B A10B",
    "Qwen3.5-122B-A10B"
   ]
  },
  {
   "id": "qwen/qwen3-coder",
   "speed": {
    "metric": "provider_median",
    "value": 125,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 79
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1412.6039213744994,
    "date": "2026-12-12",
    "percentile": 63
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 198.11340595017,
    "date": "2026-12-12",
    "percentile": 39
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.618181818181818,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0454124189063948,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.456666666666667,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.435672514619883,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.404761904761905,
     "date": "2026-12-09",
     "percentile": 26
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.585185185185185,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.393333333333333,
     "date": "2026-12-09",
     "percentile": 41
    }
   },
   "names": [
    "Qwen: Qwen3 Coder 480B A35B",
    "Qwen3 Coder 480B A35B Instruct",
    "Qwen3-Coder-480B-A35B-Instruct"
   ]
  },
  {
   "id": "rekaai/reka-flash-3",
   "speed": {
    "metric": "provider_median",
    "value": 133,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 81
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 182.57126294805,
    "date": "2026-12-12",
    "percentile": 32
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.529292929292929,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0444,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.304081632653061,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.434920634920635,
     "date": "2026-12-09",
     "percentile": 47
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.336666666666667,
     "date": "2026-12-09",
     "percentile": 35
    }
   },
   "names": [
    "Reka Flash 3"
   ]
  },
  {
   "id": "openai/gpt-audio-mini",
   "speed": {
    "metric": "provider_median",
    "value": 145,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 83
   },
   "names": [
    "OpenAI: GPT Audio Mini"
   ]
  },
  {
   "id": "radixark/daisyrose-27b",
   "speed": {
    "metric": "provider_median",
    "value": 148,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 84
   },
   "names": [
    "RadixArk: DaisyRose 27B"
   ]
  },
  {
   "id": "sao10k/l3-lunaris-8b",
   "speed": {
    "metric": "provider_median",
    "value": 152,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 85
   },
   "names": [
    "Sao10K: Llama 3 8B Lunaris"
   ]
  },
  {
   "id": "openai/gpt-4o-2024-11-20",
   "speed": {
    "metric": "provider_median",
    "value": 152.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 85
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7256,
     "date": "2026-12-12",
     "percentile": 7
    }
   },
   "names": [
    "OpenAI: GPT-4o (2024-11-20)"
   ]
  },
  {
   "id": "upstage/solar-mini4",
   "speed": {
    "metric": "provider_median",
    "value": 163,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 87
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 276.175681305055,
    "date": "2026-12-12",
    "percentile": 70
   },
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.257645968489342,
     "date": "2026-12-09",
     "percentile": 56
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.833333333333333,
     "date": "2026-12-09",
     "percentile": 92
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.0101010101010101,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1094.99,
     "date": "2026-12-09",
     "percentile": 47
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.475694444444444,
     "date": "2026-12-09",
     "percentile": 46
    }
   },
   "names": [
    "Upstage: Solar Mini 4",
    "Solar Mini 4"
   ]
  },
  {
   "id": "upstage/solar-pro-4-contributor",
   "speed": {
    "metric": "provider_median",
    "value": 163,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 87
   },
   "names": [
    "Upstage: Solar Pro 4 Contributor"
   ]
  },
  {
   "id": "mistralai/ministral-3b-2512",
   "speed": {
    "metric": "provider_median",
    "value": 164,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 88
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 151.636654391445,
    "date": "2026-12-12",
    "percentile": 15
   },
   "providerSpeeds": {
    "mistral": {
     "metric": "provider_endpoint",
     "value": 164,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 88
    }
   },
   "names": [
    "Mistral: Ministral 3 3B 2512",
    "Ministral 3 3B"
   ]
  },
  {
   "id": "scaledown/extract",
   "speed": {
    "metric": "provider_median",
    "value": 166.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 88
   },
   "names": [
    "ScaleDown: Extract"
   ]
  },
  {
   "id": "inclusionai/lingsante-3.1-air-vl",
   "speed": {
    "metric": "provider_median",
    "value": 176,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 90
   },
   "names": [
    "inclusionAI: LingSante 3.1 Air VL"
   ]
  },
  {
   "id": "qwen/qwen3-next-80b-a3b-instruct",
   "speed": {
    "metric": "provider_median",
    "value": 182,
    "date": "2026-12-12",
    "setting": "3 endpoints",
    "percentile": 91
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1440.619086544543,
    "date": "2026-12-12",
    "percentile": 72
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 211.483609187757,
    "date": "2026-12-12",
    "percentile": 44
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.758585858585858,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 38
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.125579240037071,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.636666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.415204678362573,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 35
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 138.3,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 3
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.606802721088435,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 48
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.784126984126984,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 76
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.843333333333333,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 69
    }
   },
   "names": [
    "Qwen: Qwen3 Next 80B A3B Instruct",
    "Qwen3 Next 80B A3B Instruct",
    "Qwen3-Next-80B-A3B-Instruct"
   ]
  },
  {
   "id": "inference-net/schematron-v2-turbo",
   "speed": {
    "metric": "provider_median",
    "value": 192.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 92
   },
   "names": [
    "Inference.net: Schematron V2 Turbo"
   ]
  },
  {
   "id": "rekaai/reka-edge",
   "speed": {
    "metric": "provider_median",
    "value": 193,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 92
   },
   "names": [
    "Reka Edge"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.6-flash-mopd",
   "speed": {
    "metric": "provider_median",
    "value": 199,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 93
   },
   "names": [
    "Xiaomi: MiMo-V2.6-Flash-MOPD"
   ]
  },
  {
   "id": "elorian/glimpse",
   "speed": {
    "metric": "provider_median",
    "value": 209,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 94
   },
   "names": [
    "Elorian: Glimpse"
   ]
  },
  {
   "id": "particle-ai/particle-1",
   "speed": {
    "metric": "provider_median",
    "value": 209,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 94
   },
   "names": [
    "Particle AI: Particle-1"
   ]
  },
  {
   "id": "inference-net/schematron-v2-small",
   "speed": {
    "metric": "provider_median",
    "value": 209.75,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 95
   },
   "names": [
    "Inference.net: Schematron V2 Small"
   ]
  },
  {
   "id": "minimax/minimax-m2.7",
   "speed": {
    "metric": "provider_median",
    "value": 226,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 96
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.5623317545203,
    "date": "2026-12-12",
    "percentile": 78
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 271.521704647244,
    "date": "2026-12-12",
    "percentile": 68
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.873737373737374,
     "date": "2026-12-09",
     "percentile": 71
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.29610750695088,
     "date": "2026-12-09",
     "percentile": 62
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "percentile": 68
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.847953216374269,
     "date": "2026-12-09",
     "percentile": 62
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1018.56,
     "date": "2026-12-09",
     "percentile": 40
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8043,
     "date": "2026-12-12",
     "percentile": 26
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.757142857142857,
     "date": "2026-12-09",
     "percentile": 87
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.501157407407407,
     "date": "2026-12-09",
     "percentile": 54
    }
   },
   "providerSpeeds": {
    "groq": {
     "metric": "provider_endpoint",
     "value": 226,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 96
    }
   },
   "names": [
    "MiniMax: MiniMax M2.7",
    "MiniMax-M2.7"
   ]
  },
  {
   "id": "amazon/nova-micro-v1",
   "speed": {
    "metric": "provider_median",
    "value": 237,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 96
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1217.6801674485446,
    "date": "2026-12-12",
    "percentile": 26
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.357575757575758,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.046339202965709,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.13,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.140350877192982,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.293877551020408,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.13968253968254,
     "date": "2026-12-09",
     "percentile": 7
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.06,
     "date": "2026-12-09",
     "percentile": 9
    }
   },
   "names": [
    "Amazon: Nova Micro 1.0",
    "Amazon Nova Micro 1.0"
   ]
  },
  {
   "id": "nvidia/nemotron-3-nano-30b-a3b",
   "speed": {
    "metric": "provider_median",
    "value": 262,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 98
   },
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1378.688617367242,
    "date": "2026-12-12",
    "setting": "BF16",
    "percentile": 54
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 214.542458416959,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 45
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.756565656565657,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 37
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.113994439295644,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 34
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.035,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 0
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.38,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 16
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.409356725146199,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 33
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 265.04,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 5
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.710884353741497,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 69
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.305555555555556,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 6
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.740740740740741,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 72
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.91,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 84
    }
   },
   "names": [
    "NVIDIA: Nemotron 3 Nano 30B A3B",
    "NVIDIA Nemotron 3 Nano 30B A3B",
    "NVIDIA-Nemotron-3-Nano-30B-A3B"
   ]
  },
  {
   "id": "perceptron/perceptron-mk1.5",
   "speed": {
    "metric": "provider_median",
    "value": 264.5,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 98
   },
   "names": [
    "Perceptron: Perceptron Mk1.5"
   ]
  },
  {
   "id": "openai/gpt-oss-safeguard-20b",
   "speed": {
    "metric": "provider_median",
    "value": 339.5,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 99
   },
   "providerSpeeds": {
    "groq": {
     "metric": "provider_endpoint",
     "value": 452,
     "date": "2026-12-12",
     "setting": "1 endpoint",
     "percentile": 99
    }
   },
   "names": [
    "OpenAI: gpt-oss-safeguard-20b"
   ]
  },
  {
   "id": "morph/morph-v3-fast",
   "speed": {
    "metric": "provider_median",
    "value": 453,
    "date": "2026-12-12",
    "setting": "1 endpoints",
    "percentile": 100
   },
   "names": [
    "Morph: Morph V3 Fast"
   ]
  },
  {
   "id": "x-ai/grok-4.20-multi-agent",
   "speed": {
    "metric": "provider_median",
    "value": 495,
    "date": "2026-12-12",
    "setting": "2 endpoints",
    "percentile": 100
   },
   "names": [
    "SpaceXSI: Grok 4.20 Multi-Agent"
   ]
  },
  {
   "id": "direct/fastchat-t5-3b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 763.8454131170174,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "FastChat-T5 3B"
   ]
  },
  {
   "id": "direct/alpaca-13b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 798.7512831499573,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "Alpaca 13B"
   ]
  },
  {
   "id": "direct/stablelm-tuned-alpha-7b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 885.9696091533854,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "StableLM Tuned Alpha 7B"
   ]
  },
  {
   "id": "direct/openassistant-pythia-12b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 900.2676245212917,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "OpenAssistant Pythia 12B"
   ]
  },
  {
   "id": "direct/mpt-7b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 913.0836794433908,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "MPT 7B Chat"
   ]
  },
  {
   "id": "direct/chatglm-6b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 919.3260466456707,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "ChatGLM 6B"
   ]
  },
  {
   "id": "direct/rwkv-4-raven-14b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 927.8019834157969,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "RWKV-4 Raven 14B"
   ]
  },
  {
   "id": "direct/koala-13b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 944.854806550718,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "Koala 13B"
   ]
  },
  {
   "id": "direct/chatglm3-6b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 964.1317820794636,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "ChatGLM3 6B"
   ]
  },
  {
   "id": "direct/palm-2",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 994.4007073650462,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "PaLM 2"
   ]
  },
  {
   "id": "direct/guanaco-33b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 995.4790112207268,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "Guanaco 33B"
   ]
  },
  {
   "id": "direct/qwen1.5-4b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 998.7642387624978,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "Qwen1.5-4B-Chat"
   ]
  },
  {
   "id": "direct/stripedhyena-nous-7b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1001.0085791764177,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "StripedHyena Nous 7B"
   ]
  },
  {
   "id": "direct/llama-2-7b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1001.8734096028029,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Llama 2 7B Chat"
   ]
  },
  {
   "id": "direct/vicuna-7b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1009.9760210814973,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Vicuna 7B"
   ]
  },
  {
   "id": "direct/olmo-7b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1015.6231417105407,
    "date": "2026-12-12",
    "percentile": 5
   },
   "names": [
    "OLMo 7B Instruct"
   ]
  },
  {
   "id": "direct/mistral-7b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1018.3879523699175,
    "date": "2026-12-12",
    "percentile": 5
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 95.1571118972612,
    "date": "2026-12-12",
    "percentile": 1
   },
   "names": [
    "Mistral 7B Instruct"
   ]
  },
  {
   "id": "direct/llama-2-70b-steerlm-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1024.716837385987,
    "date": "2026-12-12",
    "percentile": 5
   },
   "names": [
    "Llama 2 70B SteerLM Chat"
   ]
  },
  {
   "id": "direct/gemma-1.1-2b-it",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1034.0924055831806,
    "date": "2026-12-12",
    "percentile": 5
   },
   "names": [
    "Gemma 1.1 2B IT"
   ]
  },
  {
   "id": "direct/wizardlm-13b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1034.8288256578746,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "WizardLM 13B"
   ]
  },
  {
   "id": "direct/mpt-30b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1039.248377947347,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "MPT 30B Chat"
   ]
  },
  {
   "id": "direct/phi-3-mini-128k-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1039.3892764495738,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "Phi-3 Mini 128K Instruct"
   ]
  },
  {
   "id": "direct/vicuna-13b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1040.6066447296694,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "Vicuna 13B"
   ]
  },
  {
   "id": "direct/zephyr-7b-beta",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1044.5526730158772,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "Zephyr 7B Beta"
   ]
  },
  {
   "id": "direct/code-llama-34b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1045.7535135235707,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "Code Llama 34B Instruct"
   ]
  },
  {
   "id": "direct/smollm2-1.7b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1047.7919053331236,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "SmolLM2 1.7B Instruct"
   ]
  },
  {
   "id": "direct/zephyr-7b-alpha",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1052.7010710806626,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "Zephyr 7B Alpha"
   ]
  },
  {
   "id": "direct/llama-2-13b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1062.2750209190767,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "Llama 2 13B Chat"
   ]
  },
  {
   "id": "direct/openhermes-2.5-mistral-7b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1064.3085816491737,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "OpenHermes 2.5 Mistral 7B"
   ]
  },
  {
   "id": "direct/solar-10.7b-instruct-v1.0",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1066.7384838975545,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "SOLAR 10.7B Instruct v1.0"
   ]
  },
  {
   "id": "meta-llama/llama-3.2-1b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1070.4631006142347,
    "date": "2026-12-12",
    "percentile": 9
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 94.1617780337827,
    "date": "2026-12-12",
    "percentile": 1
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.195959595959596,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0546,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0666666666666667,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.227891156462585,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.019047619047619,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    }
   },
   "names": [
    "Meta: Llama 3.2 1B Instruct",
    "Llama 3.2 Instruct 1B",
    "Llama 3.2 1B Instruct"
   ]
  },
  {
   "id": "direct/qwen-14b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1071.484834527455,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "Qwen-14B-Chat"
   ]
  },
  {
   "id": "direct/openchat-3.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1074.1623560143469,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "OpenChat 3.5"
   ]
  },
  {
   "id": "direct/vicuna-33b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1078.195852150038,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "Vicuna 33B"
   ]
  },
  {
   "id": "direct/llama-2-70b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1078.7319475214451,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Llama 2 70B Chat"
   ]
  },
  {
   "id": "direct/nous-hermes-2-mixtral-8x7b-dpo",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1079.6529660900326,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Nous Hermes 2 Mixtral 8x7B DPO"
   ]
  },
  {
   "id": "direct/wizardlm-70b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1081.104253162814,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "WizardLM 70B"
   ]
  },
  {
   "id": "direct/mistral-7b-instruct-v0.2",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1081.663381628339,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Mistral 7B Instruct v0.2"
   ]
  },
  {
   "id": "direct/gemma-1.1-7b-it",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1083.709137088041,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Gemma 1.1 7B IT"
   ]
  },
  {
   "id": "direct/snowflake-arctic-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1089.364054143963,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Snowflake Arctic Instruct"
   ]
  },
  {
   "id": "direct/granite-3.0-2b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1090.300576808789,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Granite 3.0 2B Instruct"
   ]
  },
  {
   "id": "direct/phi-3-mini-4k-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1092.5652553048071,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Phi-3 Mini 4K Instruct"
   ]
  },
  {
   "id": "direct/phi-3-mini-4k-instruct-june-2024-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1093.0357834955723,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "Phi-3 Mini 4K Instruct (June 2024)"
   ]
  },
  {
   "id": "direct/deepseek-llm-67b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1095.5203523640153,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "DeepSeek LLM 67B Chat"
   ]
  },
  {
   "id": "direct/starling-lm-7b-alpha",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1097.4582669979172,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "Starling LM 7B Alpha"
   ]
  },
  {
   "id": "meta-llama/llama-3.2-3b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1097.6644398225349,
    "date": "2026-12-12",
    "percentile": 12
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 121.621331053486,
    "date": "2026-12-12",
    "percentile": 5
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.254545454545455,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0535,
     "date": "2026-12-09",
     "percentile": 21
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0433333333333333,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.210526315789474,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.261904761904762,
     "date": "2026-12-09",
     "percentile": 2
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.0825396825396825,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.0333333333333333,
     "date": "2026-12-09",
     "percentile": 3
    }
   },
   "names": [
    "Meta: Llama 3.2 3B Instruct",
    "Llama 3.2 Instruct 3B",
    "Llama 3.2 3B Instruct"
   ]
  },
  {
   "id": "direct/phi-3-small-8k-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1101.365408308159,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "Phi-3 Small 8K Instruct"
   ]
  },
  {
   "id": "direct/gemini-pro-dev-api-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1103.9389614688212,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "Gemini Pro (Dev API)"
   ]
  },
  {
   "id": "direct/qwen1.5-7b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1107.2517351045003,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "Qwen1.5-7B-Chat"
   ]
  },
  {
   "id": "direct/gemini-pro",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1107.8456125267992,
    "date": "2026-12-12",
    "percentile": 13
   },
   "names": [
    "Gemini Pro"
   ]
  },
  {
   "id": "direct/yi-34b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1111.7123673319004,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "Yi 34B Chat"
   ]
  },
  {
   "id": "direct/gemma-2-2b-it",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1112.220700015477,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "Gemma 2 2B IT"
   ]
  },
  {
   "id": "direct/granite-3.0-8b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1112.4494016954736,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "Granite 3.0 8B Instruct"
   ]
  },
  {
   "id": "direct/openchat-3.5-0106-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1112.857700844351,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "OpenChat 3.5 (0106)"
   ]
  },
  {
   "id": "direct/gpt-3.5-turbo-1106-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1115.7423680953527,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "GPT-3.5 Turbo (1106)"
   ]
  },
  {
   "id": "direct/tulu-2-dpo-70b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1116.1285006911894,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "Tulu 2 DPO 70B"
   ]
  },
  {
   "id": "direct/mixtral-8x7b-instruct-v0.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1126.331089146565,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "Mixtral 8x7B Instruct v0.1"
   ]
  },
  {
   "id": "direct/command-r",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1127.6326956886319,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "Command R"
   ]
  },
  {
   "id": "direct/zephyr-orpo-141b-a35b-v0.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1129.168785535595,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "Zephyr ORPO 141B A35B v0.1"
   ]
  },
  {
   "id": "direct/phi-3-medium-4k-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1130.07730054385,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "Phi-3 Medium 4K Instruct"
   ]
  },
  {
   "id": "direct/dbrx-instruct-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1131.7060432887913,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "DBRX Instruct Preview"
   ]
  },
  {
   "id": "direct/gpt-3.5-turbo-0125-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1136.3743943437821,
    "date": "2026-12-12",
    "percentile": 16
   },
   "names": [
    "GPT-3.5 Turbo (0125)"
   ]
  },
  {
   "id": "direct/qwen1.5-14b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1137.7060198728043,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Qwen1.5-14B-Chat"
   ]
  },
  {
   "id": "direct/starling-lm-7b-beta",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1142.614438090012,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Starling LM 7B Beta"
   ]
  },
  {
   "id": "direct/granite-3.1-2b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1149.2198932956892,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Granite 3.1 2B Instruct"
   ]
  },
  {
   "id": "direct/llama-3-8b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1151.5510552892756,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Llama 3 8B Instruct"
   ]
  },
  {
   "id": "direct/reka-flash-21b-20240226-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1153.610634077195,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "Reka Flash 21B (20240226)"
   ]
  },
  {
   "id": "direct/qwen1.5-32b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1154.592439984385,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "Qwen1.5-32B-Chat"
   ]
  },
  {
   "id": "direct/qwq-32b-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1155.177885760372,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "QwQ-32B-Preview"
   ]
  },
  {
   "id": "direct/internlm2.5-20b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1158.9658108315643,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "InternLM2.5 20B Chat"
   ]
  },
  {
   "id": "direct/aya-expanse-8b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1160.467181215571,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "Aya Expanse 8B"
   ]
  },
  {
   "id": "direct/mistral-medium",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1162.0064441744275,
    "date": "2026-12-12",
    "percentile": 19
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 123.729334843618,
    "date": "2026-12-12",
    "percentile": 7
   },
   "names": [
    "Mistral Medium"
   ]
  },
  {
   "id": "direct/reka-flash-21b-online-20240226-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1164.451793121545,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "Reka Flash 21B (Online, 20240226)"
   ]
  },
  {
   "id": "direct/qwen1.5-72b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1165.3823116706874,
    "date": "2026-12-12",
    "percentile": 19
   },
   "names": [
    "Qwen1.5-72B-Chat"
   ]
  },
  {
   "id": "direct/mixtral-8x22b-instruct-v0.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1165.5533357542527,
    "date": "2026-12-12",
    "percentile": 20
   },
   "names": [
    "Mixtral 8x22B Instruct v0.1"
   ]
  },
  {
   "id": "direct/yi-1.5-34b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1169.2302024292119,
    "date": "2026-12-12",
    "percentile": 20
   },
   "names": [
    "Yi 1.5 34B Chat"
   ]
  },
  {
   "id": "direct/command-r-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1171.7595418792482,
    "date": "2026-12-12",
    "percentile": 20
   },
   "names": [
    "Command R+"
   ]
  },
  {
   "id": "direct/jamba-1.5-mini",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1178.2384724267442,
    "date": "2026-12-12",
    "percentile": 21
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 116.275983512421,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Jamba 1.5 Mini"
   ]
  },
  {
   "id": "direct/mistral-large-2402-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1182.8907166011631,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "Mistral Large (2402)"
   ]
  },
  {
   "id": "direct/llama-3.1-tulu-3-8b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1183.3820074384225,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "Llama 3.1 Tulu 3 8B"
   ]
  },
  {
   "id": "direct/qwen1.5-110b-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1183.8624355093511,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "Qwen1.5-110B-Chat"
   ]
  },
  {
   "id": "direct/granite-3.1-8b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1186.2849652976229,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "Granite 3.1 8B Instruct"
   ]
  },
  {
   "id": "direct/gpt-4-0613-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1187.3466778210266,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "GPT-4 (0613)"
   ]
  },
  {
   "id": "direct/reka-flash-20240904-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1189.923791372857,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "Reka Flash (20240904)"
   ]
  },
  {
   "id": "direct/gemma-2-9b-it-simpo",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1190.8377569014158,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "Gemma 2 9B IT SimPO"
   ]
  },
  {
   "id": "direct/qwen2-72b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1195.7777018899883,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "Qwen2-72B-Instruct"
   ]
  },
  {
   "id": "direct/aya-expanse-32b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1196.5259557872644,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "Aya Expanse 32B"
   ]
  },
  {
   "id": "direct/ministral-8b-2410-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1201.8523162635859,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "Ministral 8B (2410)"
   ]
  },
  {
   "id": "direct/llama-3-70b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1206.076538863824,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "Llama 3 70B Instruct"
   ]
  },
  {
   "id": "direct/gpt-4-0314-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1208.6352081482091,
    "date": "2026-12-12",
    "percentile": 25
   },
   "names": [
    "GPT-4 (0314)"
   ]
  },
  {
   "id": "direct/nemotron-4-340b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1209.201952456787,
    "date": "2026-12-12",
    "percentile": 25
   },
   "names": [
    "Nemotron-4 340B Instruct"
   ]
  },
  {
   "id": "direct/olmo-2-32b-instruct-0325-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1210.0190071100956,
    "date": "2026-12-12",
    "percentile": 25
   },
   "names": [
    "OLMo 2 32B Instruct (0325)"
   ]
  },
  {
   "id": "direct/gemini-1.5-flash-8b-001-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1217.5856545074637,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "Gemini 1.5 Flash-8B (001)"
   ]
  },
  {
   "id": "direct/llama-3.1-nemotron-51b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1222.9036228423724,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Llama 3.1 Nemotron 51B Instruct"
   ]
  },
  {
   "id": "direct/jamba-1.5-large",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1227.4719987342835,
    "date": "2026-12-12",
    "percentile": 27
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 127.532358160833,
    "date": "2026-12-12",
    "percentile": 9
   },
   "names": [
    "Jamba 1.5 Large"
   ]
  },
  {
   "id": "direct/glm-4-0520-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1227.5793794451356,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "GLM-4 (0520)"
   ]
  },
  {
   "id": "direct/reka-core-20240904-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1229.9795786666064,
    "date": "2026-12-12",
    "percentile": 27
   },
   "names": [
    "Reka Core (20240904)"
   ]
  },
  {
   "id": "direct/hunyuan-standard-256k",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1230.6871368918619,
    "date": "2026-12-12",
    "percentile": 28
   },
   "names": [
    "Hunyuan Standard 256K"
   ]
  },
  {
   "id": "direct/llama-3.1-tulu-3-70b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1235.3561992546176,
    "date": "2026-12-12",
    "percentile": 28
   },
   "names": [
    "Llama 3.1 Tulu 3 70B"
   ]
  },
  {
   "id": "direct/gemini-1.5-flash-001-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1235.6102199128616,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "Gemini 1.5 Flash (001)"
   ]
  },
  {
   "id": "direct/granite-4.0-h-small",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1249.0347793875555,
    "date": "2026-12-12",
    "percentile": 29
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 153.177859405355,
    "date": "2026-12-12",
    "percentile": 15
   },
   "names": [
    "Granite 4.0 H Small",
    "Granite-4.0-H-Small"
   ]
  },
  {
   "id": "direct/gpt-4-turbo-preview-0125-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1249.1153897073505,
    "date": "2026-12-12",
    "percentile": 30
   },
   "names": [
    "GPT-4 Turbo Preview (0125)"
   ]
  },
  {
   "id": "direct/deepseek-coder-v2",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1250.9223055156237,
    "date": "2026-12-12",
    "percentile": 30
   },
   "names": [
    "DeepSeek-Coder-V2"
   ]
  },
  {
   "id": "direct/gpt-4-turbo-preview-1106-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1253.9586268712426,
    "date": "2026-12-12",
    "percentile": 30
   },
   "names": [
    "GPT-4 Turbo Preview (1106)"
   ]
  },
  {
   "id": "direct/gemini-advanced-0514-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1254.746358612016,
    "date": "2026-12-12",
    "percentile": 30
   },
   "names": [
    "Gemini Advanced (0514)"
   ]
  },
  {
   "id": "direct/gemini-1.5-flash-002-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1261.4744549754128,
    "date": "2026-12-12",
    "percentile": 31
   },
   "names": [
    "Gemini 1.5 Flash (002)"
   ]
  },
  {
   "id": "google/gemini-flash-1.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1261.4744549754128,
    "date": "2026-12-12",
    "percentile": 31
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 130.4343304427,
    "date": "2026-12-12",
    "percentile": 10
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.6561,
     "date": "2026-12-12",
     "percentile": 2
    }
   },
   "names": [
    "Google: Gemini 1.5 Flash",
    "Gemini 1.5 Flash-8B"
   ]
  },
  {
   "id": "direct/gemini-1.5-pro-001-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1266.250018050977,
    "date": "2026-12-12",
    "percentile": 32
   },
   "names": [
    "Gemini 1.5 Pro (001)"
   ]
  },
  {
   "id": "direct/athene-70b-0725-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1266.909505151323,
    "date": "2026-12-12",
    "percentile": 32
   },
   "names": [
    "Athene 70B (0725)"
   ]
  },
  {
   "id": "direct/gpt-4-turbo-2024-04-09-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1268.2974283015114,
    "date": "2026-12-12",
    "percentile": 33
   },
   "names": [
    "GPT-4 Turbo (2024-04-09)"
   ]
  },
  {
   "id": "direct/gemma-3n-e4b-it",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1268.334642483017,
    "date": "2026-12-12",
    "percentile": 33
   },
   "names": [
    "Gemma 3n E4B IT"
   ]
  },
  {
   "id": "direct/grok-2-mini-2024-08-13-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1268.5211148900278,
    "date": "2026-12-12",
    "percentile": 33
   },
   "names": [
    "Grok 2 mini (2024-08-13)"
   ]
  },
  {
   "id": "direct/hunyuan-standard-2025-02-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1269.6608337246976,
    "date": "2026-12-12",
    "percentile": 33
   },
   "names": [
    "Hunyuan Standard (2025-02-10)"
   ]
  },
  {
   "id": "direct/llama-3.1-nemotron-70b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1271.7388161834358,
    "date": "2026-12-12",
    "percentile": 34
   },
   "names": [
    "Llama 3.1 Nemotron 70B Instruct"
   ]
  },
  {
   "id": "direct/mistral-large-2411-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1275.3965567018258,
    "date": "2026-12-12",
    "percentile": 34
   },
   "names": [
    "Mistral Large (2411)"
   ]
  },
  {
   "id": "direct/glm-4-plus-0111-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1286.6028680364677,
    "date": "2026-12-12",
    "percentile": 36
   },
   "names": [
    "GLM-4-Plus (0111)"
   ]
  },
  {
   "id": "direct/qwen-max-0919-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1288.0317096876147,
    "date": "2026-12-12",
    "percentile": 37
   },
   "names": [
    "Qwen-Max (0919)"
   ]
  },
  {
   "id": "direct/olmo-3.1-32b-think",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1290.1987900695742,
    "date": "2026-12-12",
    "percentile": 37
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 203.654264538485,
    "date": "2026-12-12",
    "percentile": 41
   },
   "names": [
    "Olmo 3.1 32B Think"
   ]
  },
  {
   "id": "direct/glm-4-plus",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1290.4093298535386,
    "date": "2026-12-12",
    "percentile": 37
   },
   "names": [
    "GLM-4-Plus"
   ]
  },
  {
   "id": "direct/llama-3.1-405b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1291.2652688632786,
    "date": "2026-12-12",
    "setting": "BF16",
    "percentile": 38
   },
   "names": [
    "Llama 3.1 405B Instruct"
   ]
  },
  {
   "id": "direct/gemini-1.5-pro-002-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1294.2864422084338,
    "date": "2026-12-12",
    "percentile": 38
   },
   "names": [
    "Gemini 1.5 Pro (002)"
   ]
  },
  {
   "id": "google/gemini-pro-1.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1294.2864422084338,
    "date": "2026-12-12",
    "percentile": 38
   },
   "components": {
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7529,
     "date": "2026-12-12",
     "percentile": 10
    }
   },
   "names": [
    "Google: Gemini 1.5 Pro"
   ]
  },
  {
   "id": "direct/llama-3.3-nemotron-super-49b-v1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1295.5742160728582,
    "date": "2026-12-12",
    "percentile": 39
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 189.250101421282,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 33
   },
   "names": [
    "Llama 3.3 Nemotron Super 49B v1"
   ]
  },
  {
   "id": "openai/gpt-4o-2024-05-13",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1297.094809305865,
    "date": "2026-12-12",
    "percentile": 39
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.526262626262626,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0176,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.334391534391534,
     "date": "2026-12-09",
     "percentile": 36
    }
   },
   "names": [
    "OpenAI: GPT-4o (2024-05-13)",
    "GPT-4o (2024-05-13)"
   ]
  },
  {
   "id": "direct/deepseek-v2.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1301.2797226276316,
    "date": "2026-12-12",
    "percentile": 39
   },
   "names": [
    "DeepSeek-V2.5"
   ]
  },
  {
   "id": "direct/claude-3.5-sonnet-20240620-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1306.4656459273888,
    "date": "2026-12-12",
    "percentile": 40
   },
   "names": [
    "Claude 3.5 Sonnet (20240620)"
   ]
  },
  {
   "id": "direct/hunyuan-large-2025-02-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1306.6812966825419,
    "date": "2026-12-12",
    "percentile": 40
   },
   "names": [
    "Hunyuan Large (2025-02-10)"
   ]
  },
  {
   "id": "direct/hunyuan-large-vision",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1308.246617697226,
    "date": "2026-12-12",
    "percentile": 41
   },
   "names": [
    "Hunyuan Large Vision"
   ]
  },
  {
   "id": "direct/deepseek-v2.5-1210-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1309.3672305812067,
    "date": "2026-12-12",
    "percentile": 41
   },
   "names": [
    "DeepSeek-V2.5 (1210)"
   ]
  },
  {
   "id": "direct/llama-3.1-nemotron-ultra-253b-v1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1311.6911481148734,
    "date": "2026-12-12",
    "percentile": 41
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 205.123942079499,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 42
   },
   "names": [
    "Llama 3.1 Nemotron Ultra 253B v1"
   ]
  },
  {
   "id": "direct/athene-v2-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1312.1119026259641,
    "date": "2026-12-12",
    "percentile": 42
   },
   "names": [
    "Athene V2 Chat"
   ]
  },
  {
   "id": "direct/yi-lightning",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1312.319781551526,
    "date": "2026-12-12",
    "percentile": 42
   },
   "names": [
    "Yi Lightning"
   ]
  },
  {
   "id": "direct/granite-4.1-8b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1313.0766582653048,
    "date": "2026-12-12",
    "percentile": 42
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 162.983846455846,
    "date": "2026-12-12",
    "percentile": 21
   },
   "names": [
    "Granite 4.1 8B"
   ]
  },
  {
   "id": "direct/qwen2.5-plus-1127-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1314.1787833914216,
    "date": "2026-12-12",
    "percentile": 42
   },
   "names": [
    "Qwen2.5-Plus (1127)"
   ]
  },
  {
   "id": "direct/step-2-16k-exp-202412-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1316.156432216883,
    "date": "2026-12-12",
    "percentile": 43
   },
   "names": [
    "Step-2 16K Exp (202412)"
   ]
  },
  {
   "id": "direct/olmo-3-32b-think",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1317.789396134641,
    "date": "2026-12-12",
    "percentile": 43
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 198.724818804961,
    "date": "2026-12-12",
    "percentile": 40
   },
   "names": [
    "Olmo 3 32B Think"
   ]
  },
  {
   "id": "direct/magistral-medium-2506-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1319.2378227613021,
    "date": "2026-12-12",
    "percentile": 43
   },
   "names": [
    "Magistral Medium (2506)"
   ]
  },
  {
   "id": "direct/hunyuan-turbo-0110-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1319.3437947965544,
    "date": "2026-12-12",
    "percentile": 43
   },
   "names": [
    "Hunyuan Turbo (0110)"
   ]
  },
  {
   "id": "direct/gemini-2.0-flash-lite-preview-02-05-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1321.895227009148,
    "date": "2026-12-12",
    "percentile": 44
   },
   "names": [
    "Gemini 2.0 Flash-Lite Preview (02-05)"
   ]
  },
  {
   "id": "direct/mercury",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1322.4643326365408,
    "date": "2026-12-12",
    "percentile": 44
   },
   "names": [
    "Mercury"
   ]
  },
  {
   "id": "direct/step-1o-turbo-202506-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1339.2923414785075,
    "date": "2026-12-12",
    "percentile": 46
   },
   "names": [
    "Step-1o Turbo (202506)"
   ]
  },
  {
   "id": "direct/claude-3.5-sonnet-20241022-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1342.4871693528848,
    "date": "2026-12-12",
    "percentile": 46
   },
   "names": [
    "Claude 3.5 Sonnet (20241022)"
   ]
  },
  {
   "id": "direct/hunyuan-turbos-20250226-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1342.520876845072,
    "date": "2026-12-12",
    "percentile": 46
   },
   "names": [
    "Hunyuan TurboS (20250226)"
   ]
  },
  {
   "id": "direct/olmo-3.1-32b-instruct",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1346.9539431703274,
    "date": "2026-12-12",
    "percentile": 47
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 161.088357131817,
    "date": "2026-12-12",
    "percentile": 20
   },
   "names": [
    "Olmo 3.1 32B Instruct"
   ]
  },
  {
   "id": "direct/llama-3.3-nemotron-super-49b-v1.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1356.000959442124,
    "date": "2026-12-12",
    "percentile": 48
   },
   "names": [
    "Llama 3.3 Nemotron Super 49B v1.5"
   ]
  },
  {
   "id": "arcee-ai/trinity-large-thinking",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1356.932772707308,
    "date": "2026-12-12",
    "percentile": 48
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 229.557642318878,
    "date": "2026-12-12",
    "percentile": 54
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.751515151515151,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.158480074142725,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.06,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.38,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.900584795321637,
     "date": "2026-12-09",
     "percentile": 73
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 346.42,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.562585034013605,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.40625,
     "date": "2026-12-09",
     "percentile": 28
    }
   },
   "names": [
    "Arcee AI: Trinity Large Thinking",
    "Trinity Large Thinking"
   ]
  },
  {
   "id": "minimax/minimax-m1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1358.7574532735025,
    "date": "2026-12-12",
    "percentile": 48
   },
   "names": [
    "MiniMax: MiniMax M1",
    "MiniMax-M1"
   ]
  },
  {
   "id": "direct/granite-4.2-3b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1359.517254901374,
    "date": "2026-12-12",
    "percentile": 49
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 196.321709043609,
    "date": "2026-12-12",
    "percentile": 37
   },
   "names": [
    "Granite 4.2 3B"
   ]
  },
  {
   "id": "direct/hunyuan-turbos-20250416-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1361.427384056519,
    "date": "2026-12-12",
    "percentile": 49
   },
   "names": [
    "Hunyuan TurboS (20250416)"
   ]
  },
  {
   "id": "direct/ring-flash-2.0",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1366.1496908944298,
    "date": "2026-12-12",
    "percentile": 50
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 209.760487415116,
    "date": "2026-12-12",
    "percentile": 43
   },
   "names": [
    "Ring-flash-2.0"
   ]
  },
  {
   "id": "direct/step-3",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1366.665172428624,
    "date": "2026-12-12",
    "percentile": 51
   },
   "names": [
    "Step-3"
   ]
  },
  {
   "id": "direct/grok-3-mini-beta",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1366.723733420356,
    "date": "2026-12-12",
    "percentile": 51
   },
   "names": [
    "Grok 3 Mini Beta"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-10-09-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1369.8367240655407,
    "date": "2026-12-12",
    "percentile": 52
   },
   "names": [
    "amazon-nova-experimental-chat (10-09)"
   ]
  },
  {
   "id": "minimax/minimax-m2",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1371.3031619331587,
    "date": "2026-12-12",
    "percentile": 52
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 248.04253760435,
    "date": "2026-12-12",
    "percentile": 58
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.776767676767677,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.136700648748842,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.643333333333333,
     "date": "2026-12-09",
     "percentile": 34
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.868421052631579,
     "date": "2026-12-09",
     "percentile": 68
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.72312925170068,
     "date": "2026-12-09",
     "percentile": 74
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.826455026455027,
     "date": "2026-12-09",
     "percentile": 85
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.783333333333333,
     "date": "2026-12-09",
     "percentile": 62
    }
   },
   "names": [
    "MiniMax: MiniMax M2",
    "MiniMax-M2"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-lite-preview-09-2025-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1371.7375212038373,
    "date": "2026-12-12",
    "setting": "Non-Thinking",
    "percentile": 53
   },
   "names": [
    "Gemini 2.5 Flash-Lite Preview (09-2025)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-lite-preview-06-17-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1372.874836309382,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 53
   },
   "names": [
    "Gemini 2.5 Flash-Lite Preview (06-17)"
   ]
  },
  {
   "id": "direct/intellect-3",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1375.8619778974503,
    "date": "2026-12-12",
    "percentile": 54
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 221.204835748524,
    "date": "2026-12-12",
    "setting": "Based on GLM-4.5-Air",
    "percentile": 50
   },
   "names": [
    "INTELLECT-3"
   ]
  },
  {
   "id": "direct/trinity-large-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1381.662820015381,
    "date": "2026-12-12",
    "percentile": 56
   },
   "names": [
    "Trinity Large Preview"
   ]
  },
  {
   "id": "direct/ling-flash-2.0",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1387.882300321091,
    "date": "2026-12-12",
    "percentile": 57
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 195.511012202573,
    "date": "2026-12-12",
    "percentile": 36
   },
   "names": [
    "Ling-flash-2.0"
   ]
  },
  {
   "id": "direct/hunyuan-t1-20250711-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1389.5820106328017,
    "date": "2026-12-12",
    "percentile": 57
   },
   "names": [
    "Hunyuan T1 (20250711)"
   ]
  },
  {
   "id": "inception/mercury-2",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1391.6153670608571,
    "date": "2026-12-12",
    "percentile": 58
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 236.051875232135,
    "date": "2026-12-12",
    "percentile": 56
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.76969696969697,
     "date": "2026-12-09",
     "percentile": 40
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.171455050973123,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.436666666666667,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.707602339181287,
     "date": "2026-12-09",
     "percentile": 51
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 504.44,
     "date": "2026-12-09",
     "percentile": 16
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.697959183673469,
     "date": "2026-12-09",
     "percentile": 65
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.377314814814815,
     "date": "2026-12-09",
     "percentile": 17
    }
   },
   "names": [
    "Inception: Mercury 2",
    "Mercury 2"
   ]
  },
  {
   "id": "qwen/qwen3-next-80b-a3b-thinking",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1391.6472148774674,
    "date": "2026-12-12",
    "percentile": 58
   },
   "names": [
    "Qwen: Qwen3 Next 80B A3B Thinking",
    "Qwen3-Next-80B-A3B-Thinking"
   ]
  },
  {
   "id": "direct/granite-4.2-30b",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1393.3034639256634,
    "date": "2026-12-12",
    "percentile": 58
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 228.130426559751,
    "date": "2026-12-12",
    "percentile": 53
   },
   "names": [
    "Granite 4.2 30B"
   ]
  },
  {
   "id": "direct/gpt-4.5-preview-2025-02-27-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1396.465265095466,
    "date": "2026-12-12",
    "percentile": 58
   },
   "names": [
    "GPT-4.5 Preview (2025-02-27)"
   ]
  },
  {
   "id": "direct/gpt-5-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1398.3876964878543,
    "date": "2026-12-12",
    "percentile": 59
   },
   "names": [
    "GPT-5 Chat"
   ]
  },
  {
   "id": "moonshotai/kimi-k2-0905",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1399.350532237888,
    "date": "2026-12-12",
    "percentile": 59
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 220.974092432003,
    "date": "2026-12-12",
    "percentile": 49
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.766666666666667,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0639481000926784,
     "date": "2026-12-09",
     "percentile": 24
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.53,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.733918128654971,
     "date": "2026-12-09",
     "percentile": 52
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.417006802721088,
     "date": "2026-12-09",
     "percentile": 30
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.60952380952381,
     "date": "2026-12-09",
     "percentile": 61
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.573333333333333,
     "date": "2026-12-09",
     "percentile": 49
    }
   },
   "names": [
    "MoonshotAI: Kimi K2 0905",
    "Kimi K2 0905",
    "Kimi K2 Preview (0905)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-preview-09-2025-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1400.5995719699554,
    "date": "2026-12-12",
    "percentile": 60
   },
   "names": [
    "Gemini 2.5 Flash Preview (09-2025)"
   ]
  },
  {
   "id": "direct/gpt-5.3-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1406.9502503548326,
    "date": "2026-12-12",
    "percentile": 61
   },
   "names": [
    "GPT-5.3 Chat"
   ]
  },
  {
   "id": "direct/ernie-5.0-preview-1022-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1411.3378198875603,
    "date": "2026-12-12",
    "percentile": 62
   },
   "names": [
    "ERNIE-5.0-Preview (1022)"
   ]
  },
  {
   "id": "direct/grok-4.1-fast",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1411.8241003121102,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 62
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 255.095114015812,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 60
   },
   "names": [
    "Grok 4.1 Fast"
   ]
  },
  {
   "id": "direct/chatgpt-4o-latest-20250326-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1413.01097317409,
    "date": "2026-12-12",
    "percentile": 63
   },
   "names": [
    "ChatGPT-4o Latest (20250326)"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-10-20-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1413.601349148074,
    "date": "2026-12-12",
    "percentile": 63
   },
   "names": [
    "amazon-nova-experimental-chat (10-20)"
   ]
  },
  {
   "id": "direct/hunyuan-vision-1.5-thinking",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1420.7503025205529,
    "date": "2026-12-12",
    "percentile": 65
   },
   "names": [
    "Hunyuan Vision 1.5 Thinking"
   ]
  },
  {
   "id": "minimax/minimax-m2.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1421.2280506376928,
    "date": "2026-12-12",
    "percentile": 65
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 253.764170656981,
    "date": "2026-12-12",
    "percentile": 59
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.83030303030303,
     "date": "2026-12-09",
     "percentile": 55
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.231696014828545,
     "date": "2026-12-09",
     "percentile": 52
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.676666666666667,
     "date": "2026-12-09",
     "percentile": 39
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.853801169590643,
     "date": "2026-12-09",
     "percentile": 64
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8704999999999999,
     "date": "2026-12-12",
     "percentile": 69
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.698639455782313,
     "date": "2026-12-09",
     "percentile": 66
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.80952380952381,
     "date": "2026-12-09",
     "percentile": 84
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.826666666666667,
     "date": "2026-12-09",
     "percentile": 66
    }
   },
   "names": [
    "MiniMax: MiniMax M2.1",
    "MiniMax-M2.1",
    "MiniMax-M2.1 Preview"
   ]
  },
  {
   "id": "tencent/hy3-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1422.197536693524,
    "date": "2026-12-12",
    "percentile": 65
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 266.771592788098,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 66
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.866666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 68
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.277571825764597,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 58
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.646666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 35
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.926900584795322,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 77
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.631292517006803,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 52
    }
   },
   "names": [
    "Tencent: Hy3 preview",
    "Hy3-preview",
    "Hy3 preview"
   ]
  },
  {
   "id": "direct/qwen3-vl-235b-a22b-thinking",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1425.6185423701204,
    "date": "2026-12-12",
    "percentile": 66
   },
   "names": [
    "Qwen3-VL-235B-A22B-Thinking"
   ]
  },
  {
   "id": "direct/ernie-5.0-preview-1203-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1426.3124987302083,
    "date": "2026-12-12",
    "percentile": 67
   },
   "names": [
    "ERNIE-5.0-Preview (1203)"
   ]
  },
  {
   "id": "direct/grok-3-preview-02-24-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1432.231066268147,
    "date": "2026-12-12",
    "percentile": 68
   },
   "names": [
    "Grok 3 Preview (02-24)"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-12-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1432.271256260883,
    "date": "2026-12-12",
    "percentile": 68
   },
   "names": [
    "amazon-nova-experimental-chat (12-10)"
   ]
  },
  {
   "id": "direct/gpt-5.5-instant",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1433.0984776966784,
    "date": "2026-12-12",
    "percentile": 69
   },
   "names": [
    "GPT-5.5 Instant"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-11-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1433.184103382758,
    "date": "2026-12-12",
    "percentile": 69
   },
   "names": [
    "amazon-nova-experimental-chat (11-10)"
   ]
  },
  {
   "id": "mistralai/mistral-medium-3.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1433.5846698942012,
    "date": "2026-12-12",
    "percentile": 69
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 194.200304256244,
    "date": "2026-12-12",
    "percentile": 35
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.587878787878788,
     "date": "2026-12-09",
     "percentile": 22
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0468025949953661,
     "date": "2026-12-09",
     "percentile": 18
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.426666666666667,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.406432748538012,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 395.38,
     "date": "2026-12-09",
     "percentile": 11
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.7529,
     "date": "2026-12-12",
     "percentile": 10
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.397959183673469,
     "date": "2026-12-09",
     "percentile": 25
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.324074074074074,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.406349206349206,
     "date": "2026-12-09",
     "percentile": 44
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.383333333333333,
     "date": "2026-12-09",
     "percentile": 39
    }
   },
   "names": [
    "Mistral: Mistral Medium 3.1",
    "Mistral Medium 3.1",
    "Mistral Medium 3.1 (2508)"
   ]
  },
  {
   "id": "stepfun/step-3.5-flash",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1435.1599323077955,
    "date": "2026-12-12",
    "percentile": 70
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.831313131313131,
     "date": "2026-12-09",
     "percentile": 55
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.244670991658943,
     "date": "2026-12-09",
     "percentile": 54
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.63,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.944444444444444,
     "date": "2026-12-09",
     "percentile": 85
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.66530612244898,
     "date": "2026-12-09",
     "percentile": 55
    }
   },
   "names": [
    "StepFun: Step 3.5 Flash",
    "Step-3.5-Flash"
   ]
  },
  {
   "id": "direct/deepseek-v4-flash-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1440.3649561600466,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 72
   },
   "names": [
    "DeepSeek-V4-Flash Preview"
   ]
  },
  {
   "id": "direct/mimo-v2-flash",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1442.9424578558185,
    "date": "2026-12-12",
    "setting": "Non-Thinking",
    "percentile": 73
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 264.322953353285,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 64
   },
   "names": [
    "MiMo-V2-Flash"
   ]
  },
  {
   "id": "direct/grok-4.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1445.1413279307742,
    "date": "2026-12-12",
    "setting": "Thinking",
    "percentile": 73
   },
   "names": [
    "Grok 4.1"
   ]
  },
  {
   "id": "direct/grok-4.20-beta-1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1446.621081795421,
    "date": "2026-12-12",
    "percentile": 74
   },
   "names": [
    "Grok 4.20 Beta 1"
   ]
  },
  {
   "id": "openai/gpt-5.2-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1446.6652534145949,
    "date": "2026-12-12",
    "percentile": 74
   },
   "names": [
    "OpenAI: GPT-5.2 Chat",
    "GPT-5.2 Chat (20260210)"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-26-01-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1446.8814297243919,
    "date": "2026-12-12",
    "percentile": 75
   },
   "names": [
    "amazon-nova-experimental-chat (26-01-10)"
   ]
  },
  {
   "id": "direct/deepseek-v4-pro-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1452.93817147709,
    "date": "2026-12-12",
    "setting": "High",
    "percentile": 77
   },
   "names": [
    "DeepSeek-V4-Pro Preview"
   ]
  },
  {
   "id": "direct/kimi-k2-thinking-turbo",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1453.5077152972672,
    "date": "2026-12-12",
    "percentile": 77
   },
   "names": [
    "Kimi K2 Thinking Turbo"
   ]
  },
  {
   "id": "direct/ernie-5.0-0110-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1454.5501236410942,
    "date": "2026-12-12",
    "percentile": 79
   },
   "names": [
    "ERNIE 5.0 (0110)"
   ]
  },
  {
   "id": "direct/qwen3-max-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1455.992414604101,
    "date": "2026-12-12",
    "percentile": 79
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 219.990377454294,
    "date": "2026-12-12",
    "percentile": 49
   },
   "names": [
    "Qwen3 Max (Preview)",
    "Qwen3-Max-Preview"
   ]
  },
  {
   "id": "direct/grok-4.20-multi-agent-beta-0309-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1457.8123286583902,
    "date": "2026-12-12",
    "percentile": 80
   },
   "names": [
    "Grok 4.20 Multi-Agent Beta (0309)"
   ]
  },
  {
   "id": "direct/grok-4.20-beta-0309-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1458.8749529243523,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 80
   },
   "names": [
    "Grok 4.20 Beta (0309)"
   ]
  },
  {
   "id": "direct/mimo-v2-omni",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1465.467756226308,
    "date": "2026-12-12",
    "percentile": 82
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 263.491112788713,
    "date": "2026-12-12",
    "percentile": 62
   },
   "names": [
    "MiMo-V2-Omni"
   ]
  },
  {
   "id": "direct/longcat-flash-chat",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1466.399775122893,
    "date": "2026-12-12",
    "percentile": 82
   },
   "names": [
    "LongCat-Flash-Chat"
   ]
  },
  {
   "id": "tencent/hy3",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1468.2619069842524,
    "date": "2026-12-12",
    "percentile": 84
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 283.674714101599,
    "date": "2026-12-12",
    "percentile": 76
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.896969696969697,
     "date": "2026-12-09",
     "percentile": 78
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.334569045412419,
     "date": "2026-12-09",
     "percentile": 66
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.116,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.79,
     "date": "2026-12-09",
     "percentile": 70
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0.00505050505050505,
     "date": "2026-12-09",
     "percentile": 37
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1071.6,
     "date": "2026-12-09",
     "percentile": 45
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.486111111111111,
     "date": "2026-12-09",
     "percentile": 50
    }
   },
   "names": [
    "Tencent: Hy3",
    "Hy3"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.5",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1469.1266663786373,
    "date": "2026-12-12",
    "percentile": 84
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 274.165910891195,
    "date": "2026-12-12",
    "percentile": 69
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.84949494949495,
     "date": "2026-12-09",
     "percentile": 62
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.272011121408712,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.73,
     "date": "2026-12-09",
     "percentile": 50
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.906432748538012,
     "date": "2026-12-09",
     "percentile": 75
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1007.31,
     "date": "2026-12-09",
     "percentile": 40
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8293,
     "date": "2026-12-12",
     "percentile": 36
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.671428571428571,
     "date": "2026-12-09",
     "percentile": 57
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.438657407407407,
     "date": "2026-12-09",
     "percentile": 36
    }
   },
   "names": [
    "Xiaomi: MiMo-V2.5",
    "MiMo-V2.5"
   ]
  },
  {
   "id": "direct/longcat-flash-chat-exp-2602-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1470.4251223809488,
    "date": "2026-12-12",
    "percentile": 85
   },
   "names": [
    "LongCat-Flash-Chat Exp (2602)"
   ]
  },
  {
   "id": "direct/dola-seed-2.0-pro",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1471.950460769777,
    "date": "2026-12-12",
    "percentile": 85
   },
   "names": [
    "Dola Seed 2.0 Pro"
   ]
  },
  {
   "id": "direct/mimo-v2-pro",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1475.987187331513,
    "date": "2026-12-12",
    "percentile": 86
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 278.321815913037,
    "date": "2026-12-12",
    "percentile": 73
   },
   "names": [
    "MiMo-V2-Pro"
   ]
  },
  {
   "id": "direct/amazon-nova-experimental-chat-26-02-10-",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1483.6445489903572,
    "date": "2026-12-12",
    "percentile": 88
   },
   "names": [
    "amazon-nova-experimental-chat (26-02-10)"
   ]
  },
  {
   "id": "direct/qwen3.5-max-preview",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1486.9230252180694,
    "date": "2026-12-12",
    "percentile": 90
   },
   "names": [
    "Qwen3.5-Max-Preview"
   ]
  },
  {
   "id": "direct/ernie-5.1",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1487.7391703810013,
    "date": "2026-12-12",
    "percentile": 90
   },
   "names": [
    "ERNIE 5.1"
   ]
  },
  {
   "id": "xiaomi/mimo-v2.5-pro",
   "coding": {
    "metric": "arena_text_coding_elo",
    "value": 1500.515494160587,
    "date": "2026-12-12",
    "percentile": 94
   },
   "progress": {
    "metric": "aa_progress_index",
    "value": 280.503428639666,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 74
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.865656565656566,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 67
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.356811862835959,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 71
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.796666666666667,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 74
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.941520467836257,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 83
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1131.52,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 50
    },
    "mmlu_pro_accuracy": {
     "metric": "mmlu_pro_accuracy",
     "value": 0.8459,
     "date": "2026-12-12",
     "percentile": 44
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.798639455782313,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 96
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.505787037037037,
     "date": "2026-12-09",
     "setting": "Reasoning",
     "percentile": 57
    }
   },
   "names": [
    "Xiaomi: MiMo-V2.5-Pro",
    "MiMo-V2.5-Pro"
   ]
  },
  {
   "id": "direct/gemma-3-270m",
   "progress": {
    "metric": "aa_progress_index",
    "value": 68.3481346178955,
    "date": "2026-12-12",
    "percentile": 0
   },
   "names": [
    "Gemma 3 270M"
   ]
  },
  {
   "id": "direct/command-r-mar-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 102.149154198669,
    "date": "2026-12-12",
    "percentile": 2
   },
   "names": [
    "Command-R (Mar '24)"
   ]
  },
  {
   "id": "direct/openchat-3.5-1210-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 114.91274762017,
    "date": "2026-12-12",
    "percentile": 3
   },
   "names": [
    "OpenChat 3.5 (1210)"
   ]
  },
  {
   "id": "direct/command-r-apr-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 119.888940948818,
    "date": "2026-12-12",
    "percentile": 4
   },
   "names": [
    "Command-R+ (Apr '24)"
   ]
  },
  {
   "id": "direct/llama-3-instruct-8b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 123.704877163545,
    "date": "2026-12-12",
    "percentile": 6
   },
   "names": [
    "Llama 3 Instruct 8B"
   ]
  },
  {
   "id": "openai/gpt-3.5-turbo",
   "progress": {
    "metric": "aa_progress_index",
    "value": 126.637287746238,
    "date": "2026-12-12",
    "percentile": 7
   },
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.296969696969697,
     "date": "2026-12-09",
     "percentile": 2
    }
   },
   "names": [
    "OpenAI: GPT-3.5 Turbo",
    "GPT-3.5 Turbo"
   ]
  },
  {
   "id": "direct/olmo-2-32b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 127.426725293616,
    "date": "2026-12-12",
    "percentile": 8
   },
   "names": [
    "OLMo 2 32B"
   ]
  },
  {
   "id": "direct/mistral-large-feb-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 133.743145401759,
    "date": "2026-12-12",
    "percentile": 10
   },
   "names": [
    "Mistral Large (Feb '24)"
   ]
  },
  {
   "id": "direct/gemma-3n-e4b-instruct",
   "progress": {
    "metric": "aa_progress_index",
    "value": 137.039129739681,
    "date": "2026-12-12",
    "percentile": 11
   },
   "names": [
    "Gemma 3n E4B Instruct"
   ]
  },
  {
   "id": "direct/llama-3-instruct-70b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 137.887712548717,
    "date": "2026-12-12",
    "percentile": 12
   },
   "names": [
    "Llama 3 Instruct 70B"
   ]
  },
  {
   "id": "direct/qwen2-instruct-72b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 149.539777952965,
    "date": "2026-12-12",
    "percentile": 14
   },
   "names": [
    "Qwen2 Instruct 72B"
   ]
  },
  {
   "id": "direct/pixtral-large",
   "progress": {
    "metric": "aa_progress_index",
    "value": 156.430298389621,
    "date": "2026-12-12",
    "percentile": 17
   },
   "names": [
    "Pixtral Large"
   ]
  },
  {
   "id": "direct/llama-3.1-nemotron-instruct-70b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 157.272054901083,
    "date": "2026-12-12",
    "percentile": 18
   },
   "names": [
    "Llama 3.1 Nemotron Instruct 70B"
   ]
  },
  {
   "id": "direct/llama-3.1-tulu3-405b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 163.389083197709,
    "date": "2026-12-12",
    "percentile": 22
   },
   "names": [
    "Llama 3.1 Tulu3 405B"
   ]
  },
  {
   "id": "direct/llama-3.1-instruct-405b",
   "progress": {
    "metric": "aa_progress_index",
    "value": 163.998938491372,
    "date": "2026-12-12",
    "percentile": 23
   },
   "names": [
    "Llama 3.1 Instruct 405B"
   ]
  },
  {
   "id": "direct/gpt-4o-may-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 164.968937517427,
    "date": "2026-12-12",
    "percentile": 24
   },
   "names": [
    "GPT-4o (May '24)"
   ]
  },
  {
   "id": "google/gemini-2.0-flash-lite-001",
   "progress": {
    "metric": "aa_progress_index",
    "value": 169.440867021998,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "Google: Gemini 2.0 Flash-Lite",
    "Gemini 2.0 Flash-Lite (Preview)"
   ]
  },
  {
   "id": "direct/claude-3.5-sonnet-oct-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 170.090699363671,
    "date": "2026-12-12",
    "percentile": 26
   },
   "names": [
    "Claude 3.5 Sonnet (Oct '24)"
   ]
  },
  {
   "id": "direct/gpt-4o-aug-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 171.756508552758,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "GPT-4o (Aug '24)"
   ]
  },
  {
   "id": "direct/gemini-1.5-pro-sep-24-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 172.594786978086,
    "date": "2026-12-12",
    "percentile": 29
   },
   "names": [
    "Gemini 1.5 Pro (Sep '24)"
   ]
  },
  {
   "id": "direct/magistral-medium-1",
   "progress": {
    "metric": "aa_progress_index",
    "value": 193.88083665142,
    "date": "2026-12-12",
    "percentile": 34
   },
   "names": [
    "Magistral Medium 1"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-lite-preview-sep-25-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 217.641797077268,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 48
   },
   "names": [
    "Gemini 2.5 Flash-Lite Preview (Sep '25)"
   ]
  },
  {
   "id": "direct/gemini-2.5-flash-preview-sep-25-",
   "progress": {
    "metric": "aa_progress_index",
    "value": 235.40335860478,
    "date": "2026-12-12",
    "setting": "Reasoning",
    "percentile": 55
   },
   "names": [
    "Gemini 2.5 Flash Preview (Sep '25)"
   ]
  },
  {
   "id": "ibm-granite/granite-4.0-h-micro",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.336363636363636,
     "date": "2026-12-09",
     "percentile": 3
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0500463392029657,
     "date": "2026-12-09",
     "percentile": 20
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.07,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.125730994152047,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.247619047619048,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.17989417989418,
     "date": "2026-12-09",
     "percentile": 11
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.06,
     "date": "2026-12-09",
     "percentile": 9
    }
   },
   "names": [
    "IBM: Granite 4.0 Micro"
   ]
  },
  {
   "id": "nousresearch/hermes-3-llama-3.1-70b",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.401010101010101,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0399,
     "date": "2026-12-09",
     "percentile": 10
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.188359788359788,
     "date": "2026-12-09",
     "percentile": 12
    }
   },
   "names": [
    "Nous: Hermes 3 70B Instruct"
   ]
  },
  {
   "id": "hf:moonshotai/Kimi-Linear-48B-A3B-Instruct",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.412121212121212,
     "date": "2026-12-09",
     "percentile": 8
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0245597775718258,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.28,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 1
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.280952380952381,
     "date": "2026-12-09",
     "percentile": 4
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.377777777777778,
     "date": "2026-12-09",
     "percentile": 38
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.363333333333333,
     "date": "2026-12-09",
     "percentile": 38
    }
   },
   "names": [
    "Kimi-Linear-48B-A3B-Instruct"
   ]
  },
  {
   "id": "mistralai/mistral-saba",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.424242424242424,
     "date": "2026-12-09",
     "percentile": 9
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.043,
     "date": "2026-12-09",
     "percentile": 14
    }
   },
   "names": [
    "Mistral: Saba"
   ]
  },
  {
   "id": "liquid/lfm-2.5-2.6b",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.557575757575758,
     "date": "2026-12-09",
     "percentile": 18
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.06209453197405,
     "date": "2026-12-09",
     "percentile": 23
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.0566666666666667,
     "date": "2026-12-09",
     "percentile": 5
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 2.2,
     "date": "2026-12-09",
     "percentile": 0
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.143518518518519,
     "date": "2026-12-09",
     "percentile": 0
    }
   },
   "names": [
    "LiquidAI: LFM2.5-2.6B"
   ]
  },
  {
   "id": "amazon/nova-premier-v1",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.568686868686869,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0417052826691381,
     "date": "2026-12-09",
     "percentile": 12
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.343333333333333,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.383040935672515,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.361904761904762,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.317460317460317,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_aime_2025": {
     "metric": "aa_aime_2025",
     "value": 0.173333333333333,
     "date": "2026-12-09",
     "percentile": 23
    }
   },
   "names": [
    "Amazon: Nova Premier 1.0"
   ]
  },
  {
   "id": "upstage/solar-pro-3",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.724242424242424,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.102873030583874,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.323333333333333,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_tau2": {
     "metric": "aa_tau2",
     "value": 0.862573099415205,
     "date": "2026-12-09",
     "percentile": 66
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 274.77,
     "date": "2026-12-09",
     "percentile": 6
    },
    "aa_ifbench": {
     "metric": "aa_ifbench",
     "value": 0.712018140589569,
     "date": "2026-12-09",
     "percentile": 69
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.25462962962963,
     "date": "2026-12-09",
     "percentile": 4
    }
   },
   "names": [
    "Upstage: Solar Pro 3"
   ]
  },
  {
   "id": "inclusionai/ling-3.0-tiny",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.734343434343434,
     "date": "2026-12-09",
     "percentile": 34
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.0931417979610751,
     "date": "2026-12-09",
     "percentile": 28
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.603333333333333,
     "date": "2026-12-09",
     "percentile": 31
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 570.87,
     "date": "2026-12-09",
     "percentile": 19
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.241898148148148,
     "date": "2026-12-09",
     "percentile": 3
    }
   },
   "names": [
    "inclusionAI: Ling 3.0 Tiny"
   ]
  },
  {
   "id": "meituan/longcat-2.0",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.77979797979798,
     "date": "2026-12-09",
     "percentile": 43
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.336886005560704,
     "date": "2026-12-09",
     "percentile": 67
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.115,
     "date": "2026-12-09",
     "percentile": 32
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.65,
     "date": "2026-12-09",
     "percentile": 36
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 879.07,
     "date": "2026-12-09",
     "percentile": 33
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.363425925925926,
     "date": "2026-12-09",
     "percentile": 16
    }
   },
   "names": [
    "Meituan: LongCat 2.0"
   ]
  },
  {
   "id": "google/gemini-2.5-pro-preview",
   "components": {
    "aa_gpqa": {
     "metric": "aa_gpqa",
     "value": 0.836363636363636,
     "date": "2026-12-09",
     "percentile": 56
    },
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.1993,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_livecodebench": {
     "metric": "aa_livecodebench",
     "value": 0.777777777777778,
     "date": "2026-12-09",
     "percentile": 75
    }
   },
   "names": [
    "Google: Gemini 2.5 Pro Preview 06-05"
   ]
  },
  {
   "id": "inception/mercury-2.5",
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.117701575532901,
     "date": "2026-12-09",
     "percentile": 34
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.051,
     "date": "2026-12-09",
     "percentile": 13
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.716666666666667,
     "date": "2026-12-09",
     "percentile": 46
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 484.67,
     "date": "2026-12-09",
     "percentile": 14
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.385416666666667,
     "date": "2026-12-09",
     "percentile": 20
    }
   },
   "names": [
    "Inception: Mercury 2.5"
   ]
  },
  {
   "id": "inclusionai/ling-3.0-flash-fin",
   "components": {
    "aa_hle": {
     "metric": "aa_hle",
     "value": 0.22613531047266,
     "date": "2026-12-09",
     "percentile": 51
    },
    "aa_hle_diamond": {
     "metric": "aa_hle_diamond",
     "value": 0.054,
     "date": "2026-12-09",
     "percentile": 15
    },
    "aa_long_context_reasoning": {
     "metric": "aa_long_context_reasoning",
     "value": 0.736666666666667,
     "date": "2026-12-09",
     "percentile": 53
    },
    "aa_terminal_bench_4": {
     "metric": "aa_terminal_bench_4",
     "value": 0,
     "date": "2026-12-09",
     "percentile": 17
    },
    "aa_gdpval": {
     "metric": "aa_gdpval",
     "value": 1109.93,
     "date": "2026-12-09",
     "percentile": 48
    },
    "aa_scicode": {
     "metric": "aa_scicode",
     "value": 0.423611111111111,
     "date": "2026-12-09",
     "percentile": 32
    }
   },
   "names": [
    "inclusionAI: Ling 3.0 Flash Fin"
   ]
  }
 ]
};
