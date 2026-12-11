import { useId, useState } from 'react';
import { COST_PER_PROJECT_SEK, formatSek, grossSavings, MAX_PROJECTS, MIN_PROJECTS } from '../lib/roi';

const excluded = [
  'Tiden det tog att bygga och testa GPT:n.',
  'Underhåll när projekt, husmodeller eller riktlinjer ändras.',
  'Den interna tid det tar att granska och godkänna varje text.',
  'Kostnaden för AI-verktyget.',
];

export function Roi() {
  const [projects, setProjects] = useState(10);
  const id = useId();
  const result = grossSavings(projects);

  return (
    <div className="roi">
      <div className="roi__case">
        <p data-claim="C9">
          För OBOS tog jag fram en custom GPT som skriver texter för nya projekt. Tidigare köptes texterna från en
          byrå för 10 000 kr per projekt. Nu skrivs de internt.
        </p>
        <p className="roi__source" data-claim="C29">
          Beloppet är min egen uppgift. På min hemsida står att besparingen är över 10 000 kr per projekt och
          hundratusentals kronor per år. Kalkylen använder 10 000 kr, alltså det lägre beloppet.
        </p>
      </div>

      <div className="roi__tool">
        <label htmlFor={id} className="roi__label">
          Antal projekt per år: <strong>{projects}</strong>
        </label>
        <input
          id={id}
          type="range"
          min={MIN_PROJECTS}
          max={MAX_PROJECTS}
          step={1}
          value={projects}
          onChange={(e) => setProjects(Number(e.target.value))}
          aria-valuetext={`${projects} projekt per år`}
        />
        <p className="roi__formula">
          <span>{projects} projekt</span> × <span>{formatSek(COST_PER_PROJECT_SEK)}</span> ={' '}
          <output htmlFor={id} aria-live="polite">{formatSek(result)}</output>
          <span className="roi__per">per år i byråkostnad som inte längre betalas</span>
        </p>
      </div>

      <div className="roi__excluded">
        <h3>Det här räknar kalkylen inte med</h3>
        <ul>
          {excluded.map((e) => <li key={e}>{e}</li>)}
        </ul>
        <p>
          Siffran är alltså en övre gräns för vad som sparas i kronor, inte en vinst. Jag vill hellre visa formeln än
          en stor siffra.
        </p>
      </div>
    </div>
  );
}
