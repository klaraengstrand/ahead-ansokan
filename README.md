# Klara Engstrand – ansökan till AI & Tech Lead, Ahead Group

En liten statisk webbplats som kompletterar mitt CV och personliga brev. Den visar hur jag tänker, förklarar och kvalitetssäkrar AI-arbete: kraven i annonsen mot bevis och ärliga luckor, en kalkyl för ett riktigt GPT-case, ett självtest för AI-mognad och ett förslag på mina första 90 dagar.

Live: https://ahead-ansokan.pages.dev (noindex, sidan ska inte synas i sökmotorer)

## Kör lokalt

Kräver Node 22 (se `.node-version`).

```bash
npm ci            # installerar exakt enligt package-lock.json
npm run dev       # utvecklingsserver
npm test          # Vitest: kalkyl, poängsättning, filter och täckningen av claims.md
npm run e2e       # Playwright: interaktioner och skärmdumpar vid 390 och 1280 px
npm run build     # typkontroll och produktionsbygge till dist/
npm run lint      # oxlint
```

Om Playwright inte hittar en webbläsare: `npx playwright install chromium`, eller peka på en befintlig med `PW_CHROMIUM_PATH=/sökväg/till/chrome`.

## Struktur

```
src/content/      All text. Varje faktapåstående har ett id (C1, C2 …) som finns i claims.md
src/modules/      En komponent per modul: Hero, Requirements, Roi, Maturity, NinetyDays, Contact
src/lib/          Ren logik med tester: requirements.ts, roi.ts, scoring.ts, claims.test.ts
src/styles/       tokens.css (färg, typ, mått), base, layout, modules och print
public/_headers   Säkerhetsheaders och cache för Cloudflare Pages
public/robots.txt Disallow allt
claims.md         Varje påstående på sidan, dess källa och status
tests/e2e/        Playwright-tester
screenshots/      Senaste skärmdumparna från Playwright
```

## Beslut

- **Ingen backend, inga live-anrop till AI, ingen inloggning, ingen databas, inga kakor eller spårare.** Det håller nere kostnad, säkerhetsrisk och risken för missbruk. Allt som räknas, som mognadstestet, räknas i webbläsaren.
- **Ärlighet före intryck.** Inget visas utan källa i `claims.md`, och ett test fallerar om ett id i koden saknas där. Siffror från engstrandagency.com märks som egen uppgift. Luckor mot annonsen visas öppet, med en plan.
- **Statusen visas med form och text, inte bara färg** (fylld, ring med prick, streckad ring), så att den går att läsa för alla.
- **Typsnitten ligger i repot** (Poppins och Source Serif 4, SIL Open Font License), så att sidan inte gör anrop till Google.
- **Färgerna kommer från engstrandagency.com och min Playbook** (mörkt, sand, koppar). Koppar är uppljusad för att klara WCAG AA.
- **Vite + React + TypeScript och vanlig CSS med variabler.** Inget Tailwind, för att hålla nere antalet beroenden.
- **SEO-poängen i Lighthouse är medvetet låg** eftersom sidan har `noindex`. Det är den enda SEO-punkten som inte är uppfylld.

## Driftsättning

Cloudflare Pages, kopplat till det här repot. Varje push till `main` bygger och publicerar automatiskt.

- Build command: `npm run build`
- Output directory: `dist`
- Node-version: från `.node-version`

Headers i `public/_headers` gäller bara på Cloudflare, inte i `npm run preview`. De verifierades live med securityheaders.com (betyg A+).

## Kvalitet

Senaste resultat finns i `docs/qa.md`.
