# Relay user guide

Relay starts with no providers. Browsing the catalog never connects an account.

## Connect an app

1. Open **Providers**. Sort by monthly budget, intelligence, speed, daily requests or model count. Select a provider to see its models. The bookmark saves it for later. Select the clock symbol or provider name for details about limits. Intelligence bars show the model’s standing on the selected test. Speed bars compare tokens per second against the fastest result in the list.
2. Choose **Sign up**, then **Add key**. For services that need no account, select **Set up**. Check your provider’s free plan before connecting.
3. Open **Connect an app** in the sidebar. Copy the address, local key and model name into your app. Your requests go to enabled providers. If a request fails, another provider can receive the same request.

## Finding your way around

Press **⌘/** to hide or show the sidebar on a Mac and **⌘K** to search. Select **Providers** to compare free plans, **Accounts & keys** to manage access, **Usage** for totals and **Request history** to see which model answered. Open a request to see its attempts and timing. Technical messages are in **Advanced → Diagnostic logs**.

A request limit controls how often a provider accepts work. A token limit counts pieces of text. Compute credits measure a separate allowance that depends on which model runs. No published cap means there is no confirmed monthly number. The provider can still limit requests.

## Comparing providers before signup

Providers opens in Recommended order. Try services with coding tools and no signup first, then accounts with coding tools, then chat without confirmed tools. Each provider gets one pick. Relay compares the model’s average percentile across available Artificial Analysis, Epoch and Arena Coding results (60 points), estimated free allowance for that same model (30) and ease of signup (10). Arena Coding measures user preference for coding answers. Results come from LLMBenchmark.ai. Different tests cover different models, so this is a guide. Raw scores stay separate. Usage points are a preference estimate, never an account balance. Providers without a comparable score appear in a separate section ordered by tools, estimated usage and signup effort. Publisher results on specific tasks are labeled separately. Connected providers stay unranked. These choices do not change routing.

Providers shows chat services that have models in this catalog. Search across services or choose **All services** to include other integrations. Select **Score + limit** to rank providers with both a measured score and a numeric allowance for that model or its account. Choose **Artificial Analysis** or **Epoch** here without changing automatic routing. The number of models scored shows how much of a provider’s lineup the comparison covers. Unscored models might be stronger. Sorting by monthly tokens or requests normally uses the largest provider figure, which can come from a different model. The Score + limit filter keeps those comparisons tied to the scored model.

## Combined limits

The monthly estimate counts the largest listed allowance once per provider. Daily limits use 30 days. Providers with no token figure stay out of the estimate. The usage total still includes them. Personal limits you set in Relay appear separately under the provider. The provider’s balance can differ if you share an allowance, use other apps or have a different plan.

## Usage

The overview covers requests through this installation. One prompt can generate several attempts. Provider details use the same monthly estimate as Combined limits. Each model shows its own recorded usage. Provider balances are shown when reported. Shared allowances, limits and reset schedules vary. The provider’s own dashboard is the authority on actual charges and remaining credit.

## Compare models

Open **Models** to see all models. Choose **Available to me** to narrow the list. Select up to three rows for a side-by-side view. Pick Intelligence, Speed or Balanced to sort. Use the button above the list to apply your choice to automatic requests. A model can appear once per provider.

The Models page uses Epoch Capabilities Index by default. Switch to Artificial Analysis on Models to use its Intelligence Index instead. The selection applies to combined limits and automatic scoring. If a model has no result on the chosen index, the other index's result is shown instead, labelled with its own test, and rankings use percentiles so the two compare fairly. For models the Artificial Analysis leaderboard leaves out, Relay looks up each model's own Artificial Analysis page once a day. Retired models there keep only AA's Progress Index, which is shown as a last fallback and ranked against current models on the same pages. Arena Coding never stands in for intelligence. Models with no result on either index stay blank on the index, but the compare view also shows single-test scores (GPQA Diamond, HLE, MMLU-Pro, IFBench, SciCode, LiveCodeBench, AIME 2025, Terminal-Bench, GDPval and similar) under their own names when a model has one. A single-test score is one test only: it never fills the AA or Epoch index and never changes ranking or automatic choice. Percentages are shown as percentages; GDPval is shown as its plain number. Select models to compare both indices side by side. Speed uses Artificial Analysis output tokens per second, then results for the same provider and model. If both are missing, Relay uses the model’s median across providers or OpenRouter data. Balanced averages both relative standings when available. Estimates and missing measurements are labelled. Actual speed depends on your provider and load.

Data comes from [LLMBenchmark.ai](https://llmbenchmark.ai/api) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), plus each benchmark's own published list so new models show up straight away: [Epoch AI ECI](https://epoch.ai/data/eci_scores.csv) (CC BY 4.0), the [Artificial Analysis leaderboard](https://artificialanalysis.ai/leaderboards/models) and [LMArena's leaderboard dataset](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset) (CC BY 4.0). The benchmark's own figure wins when both have one. Relay matches each provider's model ID and display name to the benchmark name, ignoring labels like "free", "(Max)", vendor prefixes and serving precision. "Contributor" tiers count as the same model, and a dated release (for example "Claude Opus 4.5 (20251101)") counts as the plain name only when no benchmark lists two releases of it. A short list of vendor release codes (such as mistral-large-2512 = Mistral Large 3) lives in relay-scores.ts. If a benchmark list fails to load, Relay keeps its last results and retries within the hour. Model updates shows any benchmark result whose name matches a listed model without linking to it, so new naming gaps are visible; pairs already checked by hand are in relay-reviewed.ts. It never guesses between versions: "-latest" aliases, different release dates or sizes, and names that could mean two models stay blank. Relay selects observations and computes medians and percentiles locally. It checks for data daily and keeps the last usable results offline. No prompt or API key is sent to any benchmark service.

## Keeping lists current

Relay checks the standard FreeLLMAPI catalog twice daily as a backup. This feed can lag behind provider announcements.

If a provider's list suddenly loses more than half of the models Relay added, Relay treats the list as broken, keeps those models and shows a warning on Model updates.

While running, Relay checks for new models about once an hour. It uses public model lists, provider documentation and models.dev where available. Connected accounts can expose additional models through that provider’s own API. Availability varies. Check Model updates to see which sources responded.

Each provider marks free models differently, so Relay has one rule per provider. Examples: a `:free` or `-free` ending, a free tier label, an explicit zero price, 0 credits, or a plan where every model is free, such as NVIDIA, Groq, Mistral and Cohere trial keys. Credit-based services such as ElectronHub add a new model only when it costs no more than the median model already in the catalog. Models a rule proves free are added and used automatically. Tool support counts as no unless the provider or models.dev confirms it. If a provider drops a model Relay added, Relay pauses it and resumes it if it returns. Empty or unreadable lists change nothing.

Some providers don't say which models are free, including Google, Router9, Inferbase, CLōD and JamAI. Their new models wait for review. A paid OVH key also sends new OVH models to review. ACLIDE is closed to new signups, so Relay only checks its list.

Provider model lists don't include free limits. Relay fills them for models it adds: from Groq's rate-limit page for Groq, otherwise from the limit most of that provider's catalog models share. Each model shows where its limit came from.

## Model updates page

Open **Model updates** in the sidebar. It shows when Relay last checked, when it checks next and when the FreeLLMAPI backup last synced. **New models** lists every model Relay found, with its intelligence score, free usage, when the model was released (from models.dev) and when Relay first saw it. Sort by Smart + usage, Smartest, Most free usage, Newest in Relay, Newest model release or provider. **Update history** lists each check and what it added, paused or brought back. **Providers** shows how each provider is checked and its free rule.

## Ended free tiers

The catalog may contain expired offers or trials. Relay flags known changes and can pause models it added. Provider terms can change before the next update. Confirm the current plan with the provider before use.

## Free tokens a month

Model updates shows how many free tokens a month Relay's models add up to, split into four kinds so nothing is mixed:

- **Published:** a token figure from the provider, its limits page or FreeLLMAPI's list, including daily token caps × 30.
- **Calculated:** a published free credit divided by the model's published price. For example, ElectronHub's $0.25 a week ÷ each model's price. Prices are read from the provider's own list; tokens are priced at 3 input to 1 output.
- **Estimated:** a published daily or monthly request limit × 2,000 to 6,667 tokens a request, always shown as a range. 2,000 is a short chat turn; 6,667 is a coding-agent step.
- **No figure:** only a speed limit (per minute or per hour) or nothing published. Speed limits aren't allowances, so they add nothing.

Models from providers whose free tier ended aren't counted. Totals are shown every model counted (FreeLLMAPI's way, where a shared allowance repeats per model) and each provider counted once, which is closer to what one person can use. FreeLLMAPI's 10.1B headline also includes its own estimates and isn't broken down publicly, so it's shown for reference, not as a like-for-like score.

## Free usage

The Models page and Model updates show free usage for each model on its provider. The bars and label come from the estimated number of coding prompts a day: Plenty is 30 or more, Good 10 or more, Some 3 or more and Little fewer than 3. Relay assumes a coding agent sends about 15 requests and roughly 100,000 tokens per prompt, and counts minute or hour limits over an 8-hour day. The tightest limit wins. Slow means 1–2 requests a minute and never rates above Some. Below the label is the exact published limit for that model on that provider, or the provider's own words when it publishes no number. Sort by **Usage** or **Smart + usage** on the Models page to see which smart models also last. These are estimates, not your account balance.

If a chat model is still missing, open its provider and choose **Add by model ID**. These checks don't import the paid feed's hand-checked compatibility fixes.

## Maintenance

Keep the local data folder private. It contains the SQLite database, session data and the encryption key. Use the built-in backup tools before changing installations. The default local address is http://127.0.0.1:3001 and Connect an app shows the actual port. Leave LAN access off for local use.

This independent early beta is based on tashfeenahmed/freellmapi at 66b88c08f3864e366b7b2f675d14c51fb64798d5. The upstream app updater is disabled to prevent replacing Relay. Merge upstream updates and rebuild manually. The MIT license is included.

## Build on Apple silicon

Use Node 24. Run these in the source folder. Build only when the installed app is closed. The output is in desktop/dist-electron/mac-arm64.

```sh
npm ci
npm run build
cd desktop
npm ci
npm run build:all
npm run stage:client
CSC_IDENTITY_AUTO_DISCOVERY=false node_modules/.bin/electron-builder --mac dir --arm64 --publish never --config.electronDist=node_modules/electron/dist
codesign --force --deep --sign - dist-electron/mac-arm64/Relay.app
codesign --verify --deep --strict dist-electron/mac-arm64/Relay.app
```
