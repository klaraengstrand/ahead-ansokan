import { expect, test } from '@playwright/test';

test('krav kan filtreras, fällas ut och länkas direkt', async ({ page }) => {
  await page.goto('/');
  const rows = page.locator('.req__row');
  const all = await rows.count();
  await page.locator('.req__filters').getByRole('button', { name: /^Lucka/ }).click();
  const gaps = await rows.count();
  expect(gaps).toBeGreaterThan(0);
  expect(gaps).toBeLessThan(all);
  await expect(page.locator('.req__row--visat')).toHaveCount(0);

  const first = rows.first().getByRole('button');
  await first.click();
  await expect(first).toHaveAttribute('aria-expanded', 'true');
  await expect(rows.first().getByText('Så tar jag mig dit')).toBeVisible();

  await page.goto('/#krav/granska');
  await expect(page.locator('#rad-granska button')).toHaveAttribute('aria-expanded', 'true');
});

test('ROI-reglaget räknar projekt × 10 000 kr', async ({ page }) => {
  await page.goto('/#kalkyl');
  const slider = page.getByLabel(/Antal projekt per år/);
  await slider.fill('25');
  await expect(page.locator('.roi output')).toHaveText(/250\s000 kr/);
});

test('mognadstestet ger nivå och tre steg', async ({ page }, info) => {
  await page.goto('/#mognad');
  const groups = page.locator('.maturity fieldset');
  const n = await groups.count();
  for (let i = 0; i < n; i++) {
    await groups.nth(i).getByRole('radio', { name: i % 2 ? 'Ja' : 'Delvis', exact: true }).check();
  }
  await expect(page.locator('.maturity__score')).toHaveText('9 av 12 poäng');
  await expect(page.locator('.maturity__result ol li')).toHaveCount(3);
  await page.locator('#mognad').screenshot({ path: `screenshots/${info.project.name}-mognad.png` });
});

test('tangentbord: skip-länk och fokus syns', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Hoppa till innehållet' })).toBeFocused();
});
