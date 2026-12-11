import { describe, expect, it } from 'vitest';
import { clampProjects, formatSek, grossSavings } from './roi';

describe('ROI-kalkyl', () => {
  it('är projekt per år gånger 10 000 kr', () => {
    expect(grossSavings(1)).toBe(10_000);
    expect(grossSavings(12)).toBe(120_000);
  });

  it('håller sig inom reglagets gränser', () => {
    expect(clampProjects(0)).toBe(1);
    expect(clampProjects(500)).toBe(50);
    expect(clampProjects(Number.NaN)).toBe(1);
    expect(clampProjects(7.6)).toBe(8);
  });

  it('formaterar kronor på svenska', () => {
    expect(formatSek(120_000).replace(/\s/g, ' ')).toBe('120 000 kr');
  });
});
