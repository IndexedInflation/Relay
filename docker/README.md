# Docker (experimental)

Use a private computer. Generate a key with `openssl rand -hex 32` and keep it in a local, untracked .env file as `ENCRYPTION_KEY=...`. Back it up securely. Replacing the key can make saved provider credentials unreadable.

Run `docker compose up --build` from the root. Open http://127.0.0.1:3001. Stop with `docker compose down`. Keep the relay-data volume. This builds Relay locally and binds only to this machine. No Docker socket or automatic image updates are required.
