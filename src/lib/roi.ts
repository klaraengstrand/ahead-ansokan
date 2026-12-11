/** Kalkylen bakom ROI-reglaget. Medvetet enkel, och formeln visas på sidan. */
export const COST_PER_PROJECT_SEK = 10_000;
export const MIN_PROJECTS = 1;
export const MAX_PROJECTS = 50;

export function clampProjects(n: number): number {
  if (!Number.isFinite(n)) return MIN_PROJECTS;
  return Math.min(MAX_PROJECTS, Math.max(MIN_PROJECTS, Math.round(n)));
}

/** Byråkostnad som inte längre betalas: projekt per år × kostnad per projekt. */
export function grossSavings(projectsPerYear: number, costPerProject = COST_PER_PROJECT_SEK): number {
  return clampProjects(projectsPerYear) * costPerProject;
}

const sek = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 0 });

export function formatSek(value: number): string {
  return `${sek.format(value)} kr`;
}
