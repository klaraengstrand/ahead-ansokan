import { nav, person } from '../content/site';

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="site-header__name" href="#top">{person.name}</a>
        <nav aria-label="Sektioner">
          <ul className="site-header__nav">
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
