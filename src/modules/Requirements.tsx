import { useEffect, useMemo, useState } from 'react';
import { StatusMark } from '../components/StatusMark';
import { requirements, statusLabels, statusShort } from '../content/requirements';
import type { Requirement } from '../content/types';
import { countByStatus, filterRequirements, hashFor, rowIdFromHash, statusOrder, type Filter } from '../lib/requirements';

const filters: Filter[] = ['alla', ...statusOrder];

export function Requirements() {
  const [filter, setFilter] = useState<Filter>('alla');
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const counts = useMemo(() => countByStatus(requirements), []);
  const rows = filterRequirements(requirements, filter);

  // Direktlänkar: #krav/<id> öppnar raden och scrollar dit.
  useEffect(() => {
    const sync = () => {
      const id = rowIdFromHash(window.location.hash, requirements);
      if (!id) return;
      setFilter('alla');
      setOpen((prev) => new Set(prev).add(id));
      requestAnimationFrame(() => document.getElementById(`rad-${id}`)?.scrollIntoView({ block: 'start' }));
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="req">
      <div className="req__filters" role="group" aria-label="Filtrera på status">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            className="chip"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f !== 'alla' && <StatusMark status={f} />}
            {f === 'alla' ? 'Alla' : statusShort[f]}
            <span className="chip__count">{counts[f]}</span>
          </button>
        ))}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Visar {rows.length} av {requirements.length} krav.
      </p>

      <ul className="req__list">
        {rows.map((r) => (
          <Row key={r.id} req={r} isOpen={open.has(r.id)} onToggle={() => toggle(r.id)} />
        ))}
      </ul>

      <dl className="req__legend">
        {statusOrder.map((s) => (
          <div key={s}>
            <dt><StatusMark status={s} /> {statusShort[s]}</dt>
            <dd>{statusLabels[s]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Row({ req, isOpen, onToggle }: { req: Requirement; isOpen: boolean; onToggle: () => void }) {
  const panelId = `panel-${req.id}`;
  return (
    <li id={`rad-${req.id}`} className={`req__row req__row--${req.status}`}>
      <h3 className="req__title">
        <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={onToggle}>
          <span className="req__status">
            <StatusMark status={req.status} />
            <span>{statusShort[req.status]}</span>
          </span>
          <span className="req__text">
            {req.title}
            {req.kind === 'önskvärt' && <span className="req__kind">Önskvärt</span>}
          </span>
          <span className="req__chevron" aria-hidden="true" />
        </button>
      </h3>
      <div id={panelId} className="req__panel" hidden={!isOpen}>
        {req.evidence.length > 0 && (
          <ul className="req__evidence">
            {req.evidence.map((e) => (
              <li key={e.claim} data-claim={e.claim}>
                {e.text}
                {e.selfReported && <span className="tag">Egen uppgift från min hemsida</span>}
                {e.href && (
                  <>
                    {' '}
                    <a href={e.href} target="_blank" rel="noopener noreferrer">
                      {e.hrefLabel}
                      <span className="visually-hidden"> (öppnas i ny flik)</span>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
        {req.note && <p className="req__note">{req.note}</p>}
        {req.plan && (
          <div className="req__plan">
            <h4>Så tar jag mig dit</h4>
            <ol>
              {req.plan.map((p) => <li key={p}>{p}</li>)}
            </ol>
          </div>
        )}
        <p className="req__link">
          <a href={hashFor(req.id)}>Direktlänk till det här kravet</a>
        </p>
      </div>
    </li>
  );
}
