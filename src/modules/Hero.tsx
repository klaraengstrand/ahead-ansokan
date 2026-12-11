import { StatusMark } from '../components/StatusMark';
import { requirements, statusShort } from '../content/requirements';
import { cvHref, hero, person } from '../content/site';
import { countByStatus, hashFor, statusOrder } from '../lib/requirements';

const keyLabel = { visat: 'visade i CV eller på sajten', sidan: 'visas av den här sidan', lucka: 'luckor, med plan' } as const;

export function Hero() {
  const counts = countByStatus(requirements);
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grain" aria-hidden="true" />
      <div className="wrap hero__inner">
        <div className="hero__main">
          <p className="hero__context">{hero.context}</p>
          <h1 id="hero-title" className="hero__name">{person.name}</h1>
          <p className="hero__intro">
            {hero.intro.text} {hero.why.text}
          </p>
          <div className="hero__actions">
            <a className="button button--primary" href="#krav">Se krav och bevis</a>
            <a className="button button--quiet" href={cvHref} download>
              Ladda ner CV (PDF)
            </a>
          </div>
          <p className="hero__note">{hero.note}</p>
        </div>

        <aside className="hero__ledger" aria-labelledby="ledger-title">
          <h2 id="ledger-title" className="hero__ledger-title">
            {counts.alla} krav och önskemål i annonsen, en markering per rad
          </h2>
          <ol className="ledger">
            {requirements.map((r) => (
              <li key={r.id}>
                <a href={hashFor(r.id)} title={r.title}>
                  <StatusMark status={r.status} size={22} />
                  <span className="visually-hidden">{r.title}: {statusShort[r.status]}</span>
                </a>
              </li>
            ))}
          </ol>
          <ul className="ledger__key">
            {statusOrder.map((s) => (
              <li key={s}>
                <StatusMark status={s} /> {counts[s]} {keyLabel[s]}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
