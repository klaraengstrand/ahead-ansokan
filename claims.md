# claims.md – varje påstående på sidan och dess källa

Regel: inget faktapåstående visas på sidan utan en rad här. Id:t (C1, C2 …) står i koden bredvid texten (`src/content/`), och ett test kontrollerar att varje id i koden finns i den här tabellen.

Källor:
- **CV** – Klara Engstrand Resume - CV - 2026 - SWE.pdf
- **Hemsida** – engstrandagency.com. Siffror därifrån är självrapporterade och märks så på sidan.
- **Playbook** – Engstrand Agency AI-First Marketing Playbook 2026 (PDF)
- **Annons** – annonsen för AI & Tech Lead, Ahead Group (sammanfattad i briefen)
- **Klara-svar** – Klaras svar i intervjun innan bygget (11 dec 2026)

Status: `OK` = källa finns och formuleringen stämmer. `Granska` = Klara behöver läsa formuleringen. `Ta bort` = får inte visas.

| Id | Påstående (som det visas) | Källa | Status |
|----|---------------------------|-------|--------|
| C1 | Jag gör AI och marknadsföring begripligt, användbart och lönsamt i vardagen. | Hemsida (uttalat mål) | OK |
| C2 | Nu vill jag göra det på heltid, tillsammans med Ahead Groups byråer. | Klara-svar 6 (varför rollen) | Granska |
| C3 | Egen konsult i digital marknadsföring och AI, Engstrand Agency, sedan april 2020. | CV | OK |
| C4 | Projektledare på INKT 2023, digital marknadsföring för kulturella organisationer i Sverige och Nederländerna. | CV | OK |
| C5 | 7+ år i digital marknadsföring. (märkt "Egen uppgift") | Hemsida, självrapporterat | OK |
| C6 | Jag erbjuder praktiska workshops och kurser i generativ AI, anpassade efter roller och mognadsnivå. | Hemsida | OK |
| C7 | Jag har skrivit AI-First Marketing Playbook, en guide med en readiness-scorecard för företag. | Playbook | OK |
| C8 | Custom GPT:er byggda för SmålandsVillan, Myresjöhus och OBOS. | Klara-svar 2, namn godkända i svar 5 | OK |
| C9 | För OBOS tog jag fram en GPT som skriver texter för nya projekt. Tidigare köptes texterna från en byrå för 10 000 kr per projekt. (Kalkylen: "Nu skrivs de internt.") | Klara-svar 2 och följdfråga 1–2, Hemsida (case) | OK |
| C10 | 22 custom GPT:er byggda. (märkt "Egen uppgift") | Hemsida, självrapporterat | OK |
| C11 | Sex steg: målbild, avgränsning, kontext, konfiguration, validering och införande. | Hemsida | OK |
| C12 | Mina AI-lösningar hittills är custom GPT:er, byggda i ChatGPT. | Klara-svar 1–2, Hemsida | Granska |
| C13 | Sidan är byggd med Claude Code. Jag bestämde innehåll, gränser och design och granskade resultatet. Koden skrev AI. | Bygget (modul F) | Granska |
| C14 | Ett tidigare exempel byggt med Claude: en strategi för LinkedIn för konsulter (länk). | Klara-svar 5 | OK |
| C15 | Sidan är skriven i React och TypeScript, byggd med Vite och testad med Vitest och Playwright. | Repot | OK |
| C16 | Sidan är statisk, ligger på Cloudflare Pages och har säkerhetsheaders, noindex och inga spårare. | Repot, `public/_headers`, verifierat live med securityheaders.com (A+) 11 dec 2026 | OK |
| C17 | Jag valde bort live-anrop till AI, inloggning och databas för att hålla nere kostnad, risk och missbruk. | Briefen (Klaras beslut) | OK |
| C18 | I GPT-projekten har vi alltid haft en dialog med teamen om vilken information som får delas och inte. | Klara-svar 4 | OK |
| C19 | Jag testar en GPT i flera varianter innan den går live. | Klara-svar 3 | OK |
| C20 | En GPT pratade om en husmodell som inte längre fanns; orsaken var gammal information på kundens hemsida, som togs bort. | Klara-svar 3 | OK |
| C21 | Varje påstående har en källa i claims.md, och logiken har tester. | Repot | OK |
| C22 | Kandidatexamen i medie- och kommunikationsvetenskap, Jönköping University. | CV | OK |
| C23 | På INKT arbetade jag på engelska med organisationer i Nederländerna. | Klara-svar följdfråga 3 | OK |
| C24 | Utbildning i att använda custom GPT:er är en av mina tjänster, liksom workshops. | Hemsida | OK |
| C25 | I min Playbook förklaras fackord i rutan "Begrepp som kan vara otydliga". | Playbook | OK |
| C26 | Sista steget i metoden är införande: utrullning och användning över tid. | Hemsida | OK |
| C27 | Med hjälp av AI har jag byggt en campervan helt själv, från isolering till elsystem. | Klara-svar 1, godkänd i följdfråga 5 | OK |
| C28 | Jag är van att snabbt sätta mig in i nya verksamheter. | CV | OK |
| C29 | Hemsidan anger besparingen till över 10 000 kr per projekt och hundratusentals kronor per år; kalkylen använder 10 000 kr. | Hemsida (case) | OK |
| C30 | Rollen hittades via ett LinkedIn-inlägg som började med citatet; jag kände mig träffad. | Klara-svar 6 | OK |

## Innehåll som inte är faktapåståenden

- **AI-mognad (modul D):** upplägget 0–2 poäng och tre nivåer kommer från Playbookens scorecard. Frågor, nivåtexter och råd är Claudes förslag utifrån Klaras sex steg, och märks på sidan som förslag. Klara granskar.
- **Checklista för att testa AI-verktyg:** förslag, bygger på Klara-svar 3 (testa i varianter, gammal data).
- **90 dagar (modul E):** förslag och frågor. Inga påståenden om hur Ahead Group arbetar.
- **Planer under luckor:** förslag, inte erfarenhet.

## Medvetet utelämnat

- "0 missnöjda kunder" (Hemsida): utelämnat, eftersom det inte går att belägga och tonen ska vara självsäker men inte självgod.
- 500+ kampanjer och 40M+ SEK annonsbudget (Hemsida): handlar om performance marketing, inte om kraven i den här rollen. Kan läggas till som "Egen uppgift" om Klara vill.
- Alva Labs-rapporten: används inte, enligt Klara.
- LinkedIn-länk: väntar på URL från Klara.
