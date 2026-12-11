import { openQuestions, phases } from '../content/plan';

export function NinetyDays() {
  return (
    <div className="ninety">
      <p className="ninety__intro">
        Det här är mitt förslag. Jag vet inte hur byråerna arbetar i dag, och därför börjar planen med att lyssna.
      </p>
      <ol className="timeline">
        {phases.map((p) => (
          <li key={p.title} className="timeline__phase">
            <p className="timeline__days">{p.days}</p>
            <h3>{p.title}</h3>
            <ul>
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </li>
        ))}
      </ol>
      <div className="ninety__questions">
        <h3>Frågor jag skulle ställa först</h3>
        <ul>
          {openQuestions.map((q) => <li key={q}>{q}</li>)}
        </ul>
      </div>
    </div>
  );
}
