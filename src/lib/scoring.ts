import { levels, nextLevelSteps, questions, type MaturityQuestion } from '../content/maturity';

export type Answers = Partial<Record<string, 0 | 1 | 2>>;

export const MAX_SCORE = questions.length * 2;

export function isComplete(answers: Answers, qs: MaturityQuestion[] = questions): boolean {
  return qs.every((q) => answers[q.id] !== undefined);
}

export function totalScore(answers: Answers, qs: MaturityQuestion[] = questions): number {
  return qs.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
}

export function levelFor(score: number) {
  return levels.find((l) => score >= l.min && score <= l.max) ?? levels[0];
}

/**
 * Tre rekommenderade första steg. Lägst poäng först; vid lika poäng vinner det
 * tidigare steget i metoden, eftersom stegen bygger på varandra.
 */
export function recommendations(answers: Answers, qs: MaturityQuestion[] = questions): string[] {
  const weak = qs
    .map((q, index) => ({ q, index, score: answers[q.id] ?? 0 }))
    .filter((x) => x.score < 2)
    .sort((a, b) => a.score - b.score || a.index - b.index)
    .slice(0, 3)
    .map((x) => x.q.firstStep);
  return [...weak, ...nextLevelSteps].slice(0, 3);
}
