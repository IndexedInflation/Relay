# Relay

**Early beta · v0.1.0-beta.1 · Under active development**

Relay puts several AI providers behind one local address. Compare free allowances and model scores, connect only the services you choose, then use them from a compatible coding app. If a provider hits a limit, Relay can try another enabled provider.

This is an independent community project based on [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi). The first release is **source code**. There is no official signed installer yet. Expect rough edges, especially as providers change their plans.

[Getting started](#getting-started) · [User guide](RELAY.md) · [Privacy](SECURITY.md) · [First pull request](CONTRIBUTING.md) · [Changes](CHANGELOG.md)

## Getting started

The easiest way to try Relay is in a browser on your own computer. Use [Node.js 24](https://nodejs.org/) with npm 11. On Windows, use a terminal that supports Node. You can also use **Code → Download ZIP**, unzip it and open a terminal in the folder containing `package.json`. Skip the first two commands if you used the ZIP.

```sh
git clone https://github.com/IndexedInflation/Relay.git
cd Relay
npm ci
npm run build
npm start
```

1. Open **[127.0.0.1:3001](http://127.0.0.1:3001)**. Create a local login. Keep the terminal running.
2. Open **Providers**. Compare recommendations, the model you would get and the usage limits. No provider is connected on a fresh install.
3. Choose **Set up** for an option without signup or **Add key** for a provider you already use. Check the provider's current terms first.
4. Open **Connect an app**. Copy the local address, Relay key and model name into your compatible app. Test with a short, non-sensitive prompt.
5. Check **Request history** to see which model answered. **Usage** shows activity through Relay. **Combined limits** shows estimated capacity.

Press **Ctrl+C** to stop. Run `npm start` in the same folder to return. No provider account is needed to browse.

### What “free” means

Relay is free software. Providers set their own terms. Some require signup or offer limited credits. A missing monthly limit does not guarantee unlimited usage. Check billing before connecting an account with a payment method. Counts can include the same model at several providers.

**Model updates** checks provider lists when available and uses the FreeLLMAPI catalog as a fallback. Some listings need your review. Estimates and scores are guidance. A model may be missing, unavailable in your region or have different limits on your account.

### Privacy before you connect

- The dashboard listens on your own computer by default. Leave network sharing off.
- Relay contacts external sources to refresh catalogs and benchmarks. Prompts and relevant conversation history go to the providers you enable. Automatic fallback may send the same conversation to more than one provider.
- Keep provider keys, local login details, logs, backups and the entire data folder private. Avoid sending secrets or confidential code. [Read the privacy guide](SECURITY.md).

### Other ways to run Relay

- **macOS on Apple silicon** — [build the desktop app locally](RELAY.md#build-on-apple-silicon). The desktop and browser versions have separate local data. Close one before starting the other.
- **Docker** — [experimental setup](docker/README.md). Windows and Linux desktop packaging are experimental too.

### Troubleshooting

| Problem | Try this |
| --- | --- |
| Install fails | Check `node -v` and `npm -v`. Use Node 24 and npm 11, then run `npm ci` again. Some systems need native build tools for SQLite. |
| Address already in use | Close another copy or create a file named `.env` beside `package.json` with `PORT=3010`. Restart and open http://127.0.0.1:3010. |
| No models ready | Connect a provider and check its quota, then refresh **Model updates**. |
| Updating a Git clone | Stop Relay, back up your data privately, then run `git pull --ff-only`, `npm ci`, `npm run build` and `npm start`. |

## Contributing

[Make your first pull request](CONTRIBUTING.md) or [report a bug](https://github.com/IndexedInflation/Relay/issues/new/choose). Use made-up examples. Report security problems privately.

## Credits and license

[MIT](LICENSE). Based on [FreeLLMAPI at 66b88c0](https://github.com/tashfeenahmed/freellmapi/tree/66b88c08f3864e366b7b2f675d14c51fb64798d5) by Tashfeen Ahmed and contributors. Some package names and advanced screens retain upstream terminology. Relay changes the interface, signup recommendations, model discovery, benchmark matching and local defaults.

The bundled score snapshot contains selected, reformatted observations from [LLMBenchmark.ai](https://llmbenchmark.ai/api) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the [guide](RELAY.md) for scoring and source details. Third-party services, models and data remain subject to their own terms.
