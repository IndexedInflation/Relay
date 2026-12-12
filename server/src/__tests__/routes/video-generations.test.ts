import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Express } from 'express';
import { createApp } from '../../app.js';
import { initDb, getDb, getUnifiedApiKey } from '../../db/index.js';
import { encrypt } from '../../lib/crypto.js';

const realFetch = globalThis.fetch;

async function post(app: Express, body: unknown, authenticated = true) {
  const server = app.listen(0, '127.0.0.1');
  if (!server.listening) await new Promise<void>(resolve => server.once('listening', resolve));
  const address = server.address() as { port: number };
  const response = await realFetch(`http://127.0.0.1:${address.port}/v1/videos/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(authenticated ? { Authorization: `Bearer ${getUnifiedApiKey()}` } : {}),
    },
    body: JSON.stringify(body),
  });
  const bytes = Buffer.from(await response.arrayBuffer());
  server.close();
  return { response, bytes };
}

describe('POST /v1/videos/generations', () => {
  let app: Express;

  beforeEach(() => {
    process.env.ENCRYPTION_KEY = '0'.repeat(64);
    initDb(':memory:');
    app = createApp();
    const { encrypted, iv, authTag } = encrypt('sk_video_test');
    getDb().prepare(`
      INSERT INTO api_keys (platform, label, encrypted_key, iv, auth_tag, status, enabled)
      VALUES ('novai', 'video test', ?, ?, ?, 'healthy', 1)
    `).run(encrypted, iv, authTag);
    getDb().prepare(`
      INSERT INTO media_models
        (platform, model_id, display_name, modality, priority, enabled, quota_label)
      VALUES ('novai', 'cogvideox-flash', 'CogVideoX Flash', 'video', 0, 1, 'Free video route')
    `).run();
  });

  afterEach(() => {
    globalThis.fetch = realFetch;
    vi.restoreAllMocks();
  });

  it('requires the unified API key', async () => {
    const { response } = await post(app, { prompt: 'a sunrise' }, false);
    expect(response.status).toBe(401);
  });

  it('validates provider-independent request options before routing', async () => {
    const { response, bytes } = await post(app, {
      prompt: 'a sunrise',
      duration: 121,
    });
    expect(response.status).toBe(400);
    expect(JSON.parse(bytes.toString()).error.type).toBe('invalid_request_error');
  });
});
