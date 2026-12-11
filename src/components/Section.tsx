import type { ReactNode } from 'react';

interface Props {
  id: string;
  title: string;
  lede?: string;
  children: ReactNode;
}

export function Section({ id, title, lede, children }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} className="section" aria-labelledby={headingId}>
      <div className="wrap">
        <div className="section__head">
          <h2 id={headingId}>{title}</h2>
          {lede && <p className="section__lede">{lede}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
