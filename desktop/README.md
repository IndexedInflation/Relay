# Relay desktop • early beta

Start with the [Apple silicon build instructions](../RELAY.md#build-on-apple-silicon). Use Node 24 and install dependencies separately in the root and desktop folders. The first public version is distributed as source only.

The desktop app runs a local server, stores data in the current user's application data folder and opens the dashboard in its own window. Keep network sharing off. Updates are manual. Do not install an upstream FreeLLMAPI release over Relay.

To change the app, run `npm run desktop:dev` from the root after installing dependencies. This uses your normal desktop profile. Back it up privately first. The reference release workflow in the test fixtures is inactive and exists only for packaging tests.
