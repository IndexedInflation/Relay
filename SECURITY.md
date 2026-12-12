# Privacy and security

Relay is an early beta for single-user local use. Use the latest revision. It has not had an independent security audit.

## What stays on your computer

Browser installs store local state in `server/data/` by default. The macOS app uses `~/Library/Application Support/Relay/`. Your login, encrypted provider keys, usage, local configuration, logs, caches and backups can contain sensitive information. Protect the whole folder. A local encryption key may sit next to the database. Someone who can read both could recover credentials. Keep backups encrypted, outside the repository, and never share the local API key.

## What leaves your computer

Catalog checks contact external sites even before you connect a provider. Sites can see your network address. Connected providers can receive requests to validate keys, discover models or check usage. Prompts, attachments, code and conversation history can go to any provider you enable for a request, including fallback providers. Check their retention and billing policies. Disable providers you do not trust.

Keep the server on loopback. Avoid shared machines, public tunnels and untrusted plugins. Do not enable network access unless you understand the risks. Use fresh provider keys with the smallest available permissions and spending limits.

## Reporting a vulnerability

Use **Security → Report a vulnerability** on this repository. Never post credentials, private code or exploit details in an issue. If the private form is unavailable, open an issue asking for a private reporting channel without including sensitive details. If a key leaks, revoke it at the provider immediately and replace it in Relay.
