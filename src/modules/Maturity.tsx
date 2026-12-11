import { useState } from 'react';
import { answerOptions, questions, toolChecklist } from '../content/maturity';
import { isComplete, levelFor, MAX_SCORE, recommendations, totalScore, type Answers } from '../lib/scoring';

export function Maturity() {
  const [answers, setAnswers] = useState<Answers>({});
  const done = isComplete(answers);
  const score = totalScore(answers);
  const level = levelFor(score);
  const answered = Object.keys(answers).length;

  return (
    <div className="maturity">
      <p className="maturity__intro">
        Sex påståenden, ett för varje steg i min metod för custom GPT:er. Svara Nej, Delvis eller Ja. Poängen räknas
        på samma sätt som scorecarden i min AI-First Marketing Playbook: 0, 1 eller 2 per svar. Inget skickas
        någonstans och ingen AI är inblandad, allt räknas i webbläsaren.
      </p>

      <ol className="maturity__questions">
        {questions.map((q) => (
          <li key={q.id}>
            <fieldset>
              <legend>
                <span className="maturity__step">{q.step}</span>
                {q.question}
              </legend>
              <div className="segmented">
                {answerOptions.map((o) => (
                  <label key={o.value}>
                    <input
                      type="radio"
                      name={`mognad-${q.id}`}
                      value={o.value}
                      checked={answers[q.id] === o.value}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: o.value }))}
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="maturity__result" aria-live="polite">
        {done ? (
          <>
            <p className="maturity__score">
              {score} av {MAX_SCORE} poäng
            </p>
            <h3>{level.title}</h3>
            <p>{level.text}</p>
            <h4>Tre första steg</h4>
            <ol>
              {recommendations(answers).map((r) => <li key={r}>{r}</li>)}
            </ol>
            <button type="button" className="button button--quiet" onClick={() => setAnswers({})}>
              Börja om
            </button>
          </>
        ) : (
          <p className="maturity__waiting">
            {answered} av {questions.length} besvarade. Resultatet visas när alla är besvarade.
          </p>
        )}
      </div>

      <p className="maturity__caveat">
        Frågorna och råden är mitt förslag, inte ett vetenskapligt test. De är tänkta som ett första samtal.
      </p>

      <div className="checklist">
        <h3>Så testar jag ett nytt AI-verktyg mot en byrås behov</h3>
        <ol>
          {toolChecklist.map((c) => <li key={c}>{c}</li>)}
        </ol>
      </div>
    </div>
  );
}
