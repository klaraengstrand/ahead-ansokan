import type { Requirement, Status } from './types';

export const statusLabels: Record<Status, string> = {
  visat: 'Visat i CV eller på sajten',
  sidan: 'Visas av den här sidan',
  lucka: 'Lucka, så här tar jag mig dit',
};

export const statusShort: Record<Status, string> = {
  visat: 'Visat',
  sidan: 'Visas här',
  lucka: 'Lucka',
};

export const requirements: Requirement[] = [
  {
    id: 'byraerfarenhet',
    title: 'Cirka 3–8 års erfarenhet från byrå eller konsult och AI/tech',
    kind: 'krav',
    status: 'visat',
    evidence: [
      { text: 'Egen konsult i digital marknadsföring och AI, Engstrand Agency, sedan april 2020.', claim: 'C3' },
      { text: 'Projektledare på INKT 2023, digital marknadsföring för kulturella organisationer i Sverige och Nederländerna.', claim: 'C4' },
      { text: '7+ år i digital marknadsföring.', claim: 'C5', selfReported: true },
    ],
    note: 'Åren är byråår. AI och teknik är en del av dem, inte hela.',
  },
  {
    id: 'ai-landskapet',
    title: 'God förståelse för AI-landskapet',
    kind: 'krav',
    status: 'visat',
    evidence: [
      { text: 'Jag erbjuder praktiska workshops och kurser i generativ AI, anpassade efter roller och mognadsnivå.', claim: 'C6' },
      { text: 'Jag har skrivit AI-First Marketing Playbook, en guide med en readiness-scorecard för företag.', claim: 'C7' },
    ],
    note: 'Min bild av landskapet kommer från marknadsföring och kundarbete. Den tekniska sidan, som modeller och API:er, kan jag mindre om.',
  },
  {
    id: 'testa-implementera',
    title: 'Erfarenhet av att testa, utvärdera och implementera AI i praktiken',
    kind: 'krav',
    status: 'visat',
    evidence: [
      { text: 'Custom GPT:er byggda för SmålandsVillan, Myresjöhus och OBOS.', claim: 'C8' },
      { text: 'För OBOS tog jag fram en GPT som skriver texter för nya projekt. Tidigare köptes texterna från en byrå för 10 000 kr per projekt.', claim: 'C9' },
      { text: '22 custom GPT:er byggda.', claim: 'C10', selfReported: true },
      { text: 'Jag arbetar i sex steg: målbild, avgränsning, kontext, konfiguration, validering och införande.', claim: 'C11' },
    ],
  },
  {
    id: 'bygga-med-ai',
    title: 'Erfarenhet av att bygga med AI-modeller, agenter, LLM-API:er eller automatiserade flöden',
    kind: 'krav',
    status: 'lucka',
    evidence: [
      { text: 'Mina AI-lösningar hittills är custom GPT:er, byggda i ChatGPT.', claim: 'C12' },
    ],
    note: 'Jag har inte byggt egna flöden mot ett LLM-API, agenter eller automationer i verktyg som Make eller n8n.',
    plan: [
      'Bygga ett litet flöde som anropar ett LLM-API för ett riktigt byråbehov, med en fast uppsättning testfall innan det används.',
      'Lära mig ett automationsverktyg, till exempel n8n eller Make, på ett konkret moment som i dag görs för hand.',
      'Använda samma sex steg som för GPT:erna, så att gränser och validering finns med från början.',
    ],
  },
  {
    id: 'ai-assisterad-utveckling',
    title: 'Erfarenhet av AI-assisterad utveckling, till exempel Claude Code',
    kind: 'krav',
    status: 'sidan',
    evidence: [
      { text: 'Den här sidan är byggd med Claude Code. Jag bestämde innehåll, gränser och design och granskade resultatet. Koden skrev AI.', claim: 'C13' },
      {
        text: 'Ett tidigare exempel byggt med Claude: en strategi för LinkedIn för konsulter.',
        claim: 'C14',
        href: 'https://claude.ai/artifact/Y1tA8Jtd49iTgzweJ3tT7w',
        hrefLabel: 'Öppna LinkedIn-strategin',
      },
    ],
    note: 'Hur bygget gick till, och vad AI respektive jag gjorde, står under Så byggdes sidan.',
  },
  {
    id: 'teknisk-forstaelse',
    title: 'Teknisk förståelse för frontend, backend, databaser, API:er och integrationer',
    kind: 'krav',
    status: 'lucka',
    evidence: [],
    note: 'Frontend förstår jag på den nivå som syns på den här sidan. Backend, databaser och integrationer har jag inte arbetat med.',
    plan: [
      'Lära mig genom att bygga små interna verktyg med Claude Code och be koncern-IT eller en kollega granska innan något går live.',
      'Förstå varje del jag lämnar ifrån mig så att jag kan förklara den, även om AI skrev koden.',
      'Vara öppen med att jag i början behöver stöd för backend och integrationer.',
    ],
  },
  {
    id: 'stackar',
    title: 'Moderna stackar: React, TypeScript/JavaScript, Node.js, PostgreSQL eller motsvarande',
    kind: 'krav',
    status: 'sidan',
    evidence: [
      { text: 'Sidan är skriven i React och TypeScript, byggd med Vite och testad med Vitest och Playwright.', claim: 'C15' },
    ],
    note: 'Jag kan läsa och granska koden här, inte skriva den från grunden. Node.js och PostgreSQL har jag inte använt.',
  },
  {
    id: 'drift-sakerhet',
    title: 'Förståelse för deployment, hosting och säkerhet',
    kind: 'krav',
    status: 'sidan',
    evidence: [
      { text: 'Sidan är statisk, ligger på Cloudflare Pages och har säkerhetsheaders, noindex och inga spårare.', claim: 'C16' },
      { text: 'Jag valde bort live-anrop till AI, inloggning och databas för att hålla nere kostnad, risk och missbruk.', claim: 'C17' },
    ],
  },
  {
    id: 'inloggning-dataskydd',
    title: 'Autentisering, dataskydd och arkitektur',
    kind: 'krav',
    status: 'lucka',
    evidence: [
      { text: 'I GPT-projekten har vi alltid haft en dialog med teamen om vilken information som får delas och inte.', claim: 'C18' },
    ],
    note: 'Jag har inte byggt inloggning eller arkitektur för system med persondata, och jag har ingen formell GDPR-utbildning.',
    plan: [
      'Inget som hanterar inloggning eller persondata går live utan granskning tillsammans med koncern-IT.',
      'Använda etablerade tjänster för inloggning i stället för att bygga egna.',
      'Gå en grundkurs i GDPR och skriva en kort checklista för vilken data som får användas i AI-verktyg.',
    ],
  },
  {
    id: 'granska',
    title: 'Kunna granska, kvalitetssäkra och förbättra det man bygger',
    kind: 'krav',
    status: 'visat',
    evidence: [
      { text: 'Jag testar en GPT i flera varianter innan den går live.', claim: 'C19' },
      { text: 'I ett test pratade en GPT om en husmodell som inte längre fanns. Orsaken var gammal information på kundens hemsida, som vi sedan tog bort.', claim: 'C20' },
      { text: 'Här på sidan har varje påstående en källa i claims.md, och logiken har tester.', claim: 'C21' },
    ],
  },
  {
    id: 'svenska-engelska',
    title: 'God svenska och engelska',
    kind: 'krav',
    status: 'visat',
    evidence: [
      { text: 'Kandidatexamen i medie- och kommunikationsvetenskap, Jönköping University.', claim: 'C22' },
      { text: 'På INKT arbetade jag på engelska med organisationer i Nederländerna.', claim: 'C23' },
    ],
  },
  {
    id: 'forklara',
    title: 'Förklara komplexa saker enkelt för kollegor med olika bakgrund',
    kind: 'önskvärt',
    status: 'visat',
    evidence: [
      { text: 'Utbildning i att använda custom GPT:er är en av mina tjänster, liksom workshops anpassade efter roller och mognadsnivå.', claim: 'C24' },
      { text: 'I min Playbook förklaras varje fackord i en ruta, Begrepp som kan vara otydliga.', claim: 'C25' },
    ],
  },
  {
    id: 'struktur',
    title: 'Skapa struktur som håller över tid',
    kind: 'önskvärt',
    status: 'visat',
    evidence: [
      { text: 'Min metod slutar inte vid lansering. Sista steget är införande, alltså utrullning och användning över tid.', claim: 'C26' },
    ],
  },
  {
    id: 'nyfikenhet',
    title: 'Nyfikenhet, lösningsorientering och självständighet',
    kind: 'önskvärt',
    status: 'visat',
    evidence: [
      { text: 'Med hjälp av AI har jag byggt en campervan helt själv, från isolering till elsystem.', claim: 'C27' },
      { text: 'Jag är van att snabbt sätta mig in i nya verksamheter.', claim: 'C28' },
    ],
  },
];
