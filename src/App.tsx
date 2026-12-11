import { Header } from './components/Header';
import { Section } from './components/Section';
import { Contact } from './modules/Contact';
import { Hero } from './modules/Hero';
import { Maturity } from './modules/Maturity';
import { NinetyDays } from './modules/NinetyDays';
import { Requirements } from './modules/Requirements';
import { Roi } from './modules/Roi';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Hoppa till innehållet</a>
      <Header />
      <main id="main">
        <Hero />
        <Section
          id="krav"
          title="Krav och bevis"
          lede="Varje krav i annonsen, med bevis där det finns och en plan där det inte gör det. Öppna en rad för detaljer."
        >
          <Requirements />
        </Section>
        <Section id="kalkyl" title="Vad en GPT kan spara" lede="Ett riktigt case i kronor, med formeln synlig.">
          <Roi />
        </Section>
        <Section id="mognad" title="Hur redo är byrån för AI?" lede="Ett kort självtest och de tre första stegen.">
          <Maturity />
        </Section>
        <Section id="90-dagar" title="Mina första 90 dagar" lede="Lyssna, pilotera, standardisera.">
          <NinetyDays />
        </Section>
        <Section id="bygget" title="Så byggdes den här sidan">
          <p className="pending">Skrivs sist, utifrån hur bygget faktiskt gick till.</p>
        </Section>
        <Section id="kontakt" title="Kontakt">
          <Contact />
        </Section>
      </main>
      <footer className="site-footer">
        <div className="wrap">
          <p>Sidan har inga kakor och inga spårare.</p>
        </div>
      </footer>
    </>
  );
}
