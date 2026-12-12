import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';

// Keep the beta version and its clean-install lockfile synchronized.
const here = dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(readFileSync(resolve(here, '../../package.json'), 'utf8')) as {
  name: string;
  version: string;
};
const lock = JSON.parse(readFileSync(resolve(here, '../../package-lock.json'), 'utf8')) as {
  name: string;
  version: string;
  packages: Record<string, { version?: string }>;
};

describe('desktop package version', () => {
  it('accepts stable or numbered beta versions', () => {
    expect(pkg.version).toMatch(/^\d+\.\d+\.\d+(?:-beta\.\d+)?$/);
  });

  it('is stamped into the lockfile root', () => {
    expect(lock.name).toBe(pkg.name);
    expect(lock.version).toBe(pkg.version);
    expect(lock.packages['']?.version).toBe(pkg.version);
  });
});
