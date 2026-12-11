import type { Sourced } from './types';

export const person = {
  name: 'Klara Engstrand',
  role: 'Growth Marketing & AI Consultant, Engstrand Agency',
};

export const hero = {
  context: 'Ansökan till rollen AI & Tech Lead på Ahead Group',
  intro: {
    text: 'Jag gör AI och marknadsföring begripligt, användbart och lönsamt i vardagen.',
    claim: 'C1',
  } satisfies Sourced,
  why: {
    text: 'Nu vill jag göra det på heltid, tillsammans med Ahead Groups byråer.',
    claim: 'C2',
  } satisfies Sourced,
  note: 'Den här sidan kompletterar mitt CV och personliga brev. Varje påstående har en källa, och det jag inte kan än står öppet under Krav och bevis.',
};

export const nav = [
  { id: 'krav', label: 'Krav och bevis' },
  { id: 'kalkyl', label: 'Kalkyl' },
  { id: 'mognad', label: 'AI-mognad' },
  { id: '90-dagar', label: '90 dagar' },
  { id: 'bygget', label: 'Så byggdes sidan' },
  { id: 'kontakt', label: 'Kontakt' },
] as const;

export const cvHref = '/klara-engstrand-cv.pdf';

export const contact = {
  email: 'klara.engstrand@gmail.com',
  phone: '+46 72 500 19 21',
  phoneHref: 'tel:+46725001921',
  site: 'https://www.engstrandagency.com',
  linkedin: null as string | null,
};
