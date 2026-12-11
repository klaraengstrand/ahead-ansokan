import { describe, expect, it } from 'vitest';
import { requirements } from '../content/requirements';
import { countByStatus, filterRequirements, hashFor, rowIdFromHash } from './requirements';

describe('Krav och bevis', () => {
  it('filtrerar på status och "alla" ger allt', () => {
    expect(filterRequirements(requirements, 'alla')).toHaveLength(requirements.length);
    const gaps = filterRequirements(requirements, 'lucka');
    expect(gaps.length).toBeGreaterThan(0);
    expect(gaps.every((r) => r.status === 'lucka')).toBe(true);
  });

  it('räknar varje status och summan blir alla', () => {
    const c = countByStatus(requirements);
    expect(c.visat + c.sidan + c.lucka).toBe(c.alla);
  });

  it('läser direktlänkar och ignorerar okända id:n', () => {
    const id = requirements[3].id;
    expect(rowIdFromHash(hashFor(id), requirements)).toBe(id);
    expect(rowIdFromHash('#krav/finns-inte', requirements)).toBeNull();
    expect(rowIdFromHash('#kalkyl', requirements)).toBeNull();
  });

  it('har unika id:n och varje lucka har en plan', () => {
    const ids = requirements.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of requirements.filter((x) => x.status === 'lucka')) {
      expect(r.plan?.length ?? 0).toBeGreaterThan(0);
    }
  });
});
