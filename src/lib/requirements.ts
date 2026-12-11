import type { Requirement, Status } from '../content/types';

export type Filter = Status | 'alla';

export const statusOrder: Status[] = ['visat', 'sidan', 'lucka'];

export function filterRequirements(rows: Requirement[], filter: Filter): Requirement[] {
  return filter === 'alla' ? rows : rows.filter((r) => r.status === filter);
}

export function countByStatus(rows: Requirement[]): Record<Filter, number> {
  const counts: Record<Filter, number> = { alla: rows.length, visat: 0, sidan: 0, lucka: 0 };
  for (const r of rows) counts[r.status] += 1;
  return counts;
}

/** Direktlänkar till en rad har formen #krav/<id>. */
export const HASH_PREFIX = 'krav/';

export function hashFor(id: string): string {
  return `#${HASH_PREFIX}${id}`;
}

export function rowIdFromHash(hash: string, rows: Requirement[]): string | null {
  const raw = decodeURIComponent(hash.replace(/^#/, ''));
  if (!raw.startsWith(HASH_PREFIX)) return null;
  const id = raw.slice(HASH_PREFIX.length);
  return rows.some((r) => r.id === id) ? id : null;
}
