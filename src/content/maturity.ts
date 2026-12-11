/**
 * AI-mognad för en byrå. Upplägget (0–2 poäng per fråga, tre nivåer) kommer från
 * scorecarden i AI-First Marketing Playbook. Frågorna följer Klaras sex steg för
 * custom GPT:er. Frågor och råd är Klaras förslag, inte ett validerat test.
 */
export interface MaturityQuestion {
  id: string;
  step: string;
  question: string;
  /** Rekommenderat första steg om svaret är Nej eller Delvis. */
  firstStep: string;
}

export const answerOptions = [
  { value: 0, label: 'Nej' },
  { value: 1, label: 'Delvis' },
  { value: 2, label: 'Ja' },
] as const;

export const questions: MaturityQuestion[] = [
  {
    id: 'malbild',
    step: 'Målbild',
    question: 'Vi vet vilka två eller tre arbetsmoment AI ska hjälpa oss med först.',
    firstStep: 'Välj två eller tre återkommande moment som tar tid, och bestäm hur ni ser att det blivit bättre.',
  },
  {
    id: 'avgransning',
    step: 'Avgränsning',
    question: 'Vi har skrivit ner vad AI får och inte får användas till, även vilken kunddata som får delas.',
    firstStep: 'Skriv en sida om vad AI får användas till, vilken data som får delas och vem som ansvarar för resultatet.',
  },
  {
    id: 'kontext',
    step: 'Kontext',
    question: 'Varumärkesmaterial, riktlinjer och mallar finns samlade och uppdaterade på ett ställe.',
    firstStep: 'Samla och rensa materialet AI ska bygga på. Gammal information blir gamla svar.',
  },
  {
    id: 'konfiguration',
    step: 'Konfiguration',
    question: 'Vi har minst en delad AI-assistent eller ett verktyg som fler än en person använder.',
    firstStep: 'Bygg en gemensam assistent för ett av de valda momenten i stället för att alla promptar var för sig.',
  },
  {
    id: 'validering',
    step: 'Validering',
    question: 'Vi testar nya AI-lösningar på riktiga exempel innan de används skarpt.',
    firstStep: 'Ta fem gamla uppdrag med känt facit och testa lösningen på dem innan den används på riktigt.',
  },
  {
    id: 'inforande',
    step: 'Införande',
    question: 'Varje AI-verktyg har en ägare som följer upp att det används och fungerar.',
    firstStep: 'Ge varje verktyg en ägare och en enkel uppföljning efter en månad: används det, och stämmer svaren?',
  },
];

export const levels = [
  { min: 0, max: 4, title: 'Börja med mål och gränser', text: 'Bestäm vad AI ska hjälpa till med och vad det inte får göra, innan ni väljer verktyg.' },
  { min: 5, max: 8, title: 'Pilotera och testa ordentligt', text: 'Grunden finns. Nästa steg är några få piloter med tydliga tester och någon som äger dem.' },
  { min: 9, max: 12, title: 'Standardisera och dela', text: 'Det som fungerar kan bli gemensamt: dokumentation, ett delat bibliotek och kunskapsdelning mellan byråerna.' },
] as const;

/** Om allt redan är på plats. */
export const nextLevelSteps = [
  'Dela det som fungerar mellan byråerna, med ett gemensamt bibliotek av assistenter och instruktioner.',
  'Mät tid och kvalitet före och efter, så att nästa investering bygger på data.',
  'Testa nya verktyg mot samma checklista innan de sprids.',
];

export const toolChecklist = [
  'Vilket problem löser verktyget, för vem, och hur gör vi i dag?',
  'Vilken data behöver det, och får den delas? Var lagras den, och vad säger avtalet?',
  'Testa på riktiga, gamla uppdrag där vi redan vet vad som är ett bra resultat.',
  'Testa kanterna: gammal information, felaktiga fakta och frågor utanför området.',
  'Jämför tid och kvalitet med hur vi gör i dag.',
  'Bestäm vem som äger verktyget, vad det kostar per månad och hur vi slutar använda det om det inte fungerar.',
];
