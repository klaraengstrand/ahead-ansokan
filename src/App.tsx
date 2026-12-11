import { Header } from './components/Header';
import { Section } from './components/Section';
import { Hero } from './modules/Hero';

const pending = <p className="pending">Byggs i fas 2.</p>;

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Hoppa till innehållet</a>
      <Header />
      <main id="main">
        <Hero />
        <Section id="krav" title="Krav och bevis" lede="Varje krav i annonsen, med bevis eller en ärlig plan.">{pending}</Section>
        <Section id="kalkyl" title="Vad en GPT kan spara">{pending}</Section>
        <Section id="mognad" title="Hur redo är byrån för AI?">{pending}</Section>
        <Section id="90-dagar" title="Mina första 90 dagar">{pending}</Section>
        <Section id="bygget" title="Så byggdes den här sidan">{pending}</Section>
        <Section id="kontakt" title="Kontakt">{pending}</Section>
      </main>
    </>
  );
}
