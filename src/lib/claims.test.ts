import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = join(import.meta.dirname, '..', '..');
const claimsMd = readFileSync(join(root, 'claims.md'), 'utf8');
const documented = new Set([...claimsMd.matchAll(/^\| (C\d+) \|/gm)].map((m) => m[1]));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return sourceFiles(p);
    return /\.(ts|tsx)$/.test(e.name) && !e.name.endsWith('.test.ts') ? [p] : [];
  });
}

const used = new Set(
  sourceFiles(join(root, 'src')).flatMap((f) =>
    [...readFileSync(f, 'utf8').matchAll(/(?:claim: |data-claim=)['"](C\d+)['"]/g)].map((m) => m[1]),
  ),
);

describe('claims.md', () => {
  it('täcker varje påstående-id som används i koden', () => {
    const missing = [...used].filter((id) => !documented.has(id));
    expect(missing).toEqual([]);
  });

  it('har inga id:n som inte längre används', () => {
    const unused = [...documented].filter((id) => !used.has(id));
    expect(unused).toEqual([]);
  });

  it('inget påstående har status "Ta bort"', () => {
    expect(claimsMd).not.toMatch(/\| Ta bort \|$/m);
  });
});
