import { describe, expect, it } from 'vitest';
import { questions } from '../content/maturity';
import { isComplete, levelFor, MAX_SCORE, recommendations, totalScore, type Answers } from './scoring';

const all = (v: 0 | 1 | 2): Answers => Object.fromEntries(questions.map((q) => [q.id, v]));

describe('AI-mognad', () => {
  it('summerar poäng och maxpoängen är 12', () => {
    expect(MAX_SCORE).toBe(12);
    expect(totalScore(all(2))).toBe(12);
    expect(totalScore(all(1))).toBe(6);
    expect(totalScore({})).toBe(0);
  });

  it('vet när alla frågor är besvarade', () => {
    expect(isComplete({})).toBe(false);
    expect(isComplete(all(0))).toBe(true);
  });

  it('väljer nivå efter gränserna 0–4, 5–8 och 9–12', () => {
    expect(levelFor(0).min).toBe(0);
    expect(levelFor(4).min).toBe(0);
    expect(levelFor(5).min).toBe(5);
    expect(levelFor(8).min).toBe(5);
    expect(levelFor(9).min).toBe(9);
    expect(levelFor(12).min).toBe(9);
  });

  it('ger alltid tre steg, svagast först och i metodens ordning vid lika poäng', () => {
    const answers: Answers = { ...all(2), validering: 0, kontext: 1, malbild: 1 };
    const recs = recommendations(answers);
    expect(recs).toHaveLength(3);
    expect(recs[0]).toBe(questions.find((q) => q.id === 'validering')!.firstStep);
    expect(recs[1]).toBe(questions.find((q) => q.id === 'malbild')!.firstStep);
    expect(recs[2]).toBe(questions.find((q) => q.id === 'kontext')!.firstStep);
  });

  it('fyller på med nästa nivå när allt redan är på plats', () => {
    expect(recommendations(all(2))).toHaveLength(3);
    expect(recommendations({ ...all(2), inforande: 1 })[0]).toBe(questions.find((q) => q.id === 'inforande')!.firstStep);
  });

  it('är deterministisk', () => {
    const a: Answers = { malbild: 0, avgransning: 1 };
    expect(recommendations(a)).toEqual(recommendations(a));
  });
});
