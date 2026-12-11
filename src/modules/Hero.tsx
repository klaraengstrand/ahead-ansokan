import { cvHref, hero, person } from '../content/site';

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grain" aria-hidden="true" />
      <div className="wrap hero__inner">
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
    </section>
  );
}
