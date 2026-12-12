import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import "./relay.css";
const groups = [
  [
    "Connections",
    [
      "Accounts & keys",
      "Connect accounts, set limits and make backups.",
      "/keys",
    ],
    ["Connect an app", "Find your local address and key.", "/connect"],
    ["Coding assistants", "Set up OpenCode and other coding tools.", "/agents"],
  ],
  [
    "Automatic selection",
    [
      "Models and routing",
      "Choose which models can answer and in what order.",
      "/models/chat",
    ],
    [
      "Combine answers",
      "Ask several models and merge the results.",
      "/models/fusion",
    ],
    [
      "Decisions",
      "Classify a request before choosing a model.",
      "/models/decision",
    ],
  ],
  [
    "Media and search",
    ["Images", "Create images from prompts.", "/models/image"],
    ["Video", "Generate video clips.", "/models/video"],
    [
      "Speech and audio",
      "Read text aloud or turn speech into text.",
      "/models/audio",
    ],
    [
      "Web search",
      "Choose where to look for current information.",
      "/models/search",
    ],
    ["Embeddings", "Find text with similar meaning.", "/models/embeddings"],
  ],
  [
    "Activity",
    ["Usage", "Explore requests and token counts over time.", "/analytics"],
    [
      "Remaining limits",
      "See the latest balances reported by providers.",
      "/keys?tab=quotaSignals",
    ],
    [
      "Diagnostic logs",
      "Check Relay’s technical messages and errors.",
      "/logs",
    ],
  ],
] as const;
export default function Tools() {
  return (
    <div className="relay">
      <h1>Advanced</h1>
      <div className="r-tools-grid">
        {groups.map(([label, ...entries]) => (
          <section key={label}>
            <h2>{label}</h2>
            {entries.map(([title, desc, url]) => (
              <Link key={url} className="r-item" to={url}>
                <div>
                  <b>{title}</b>
                  <small>{desc}</small>
                </div>
                <ChevronRight />
              </Link>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
