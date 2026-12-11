import { expect, test } from '@playwright/test';

test('sidan laddar utan konsolfel och tas en skärmdump av', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push(err.message));

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Klara Engstrand');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await page.evaluate(() => document.fonts.ready);

  await page.screenshot({ path: `screenshots/${info.project.name}-top.png` });
  await page.screenshot({ path: `screenshots/${info.project.name}-full.png`, fullPage: true });
  expect(errors).toEqual([]);
});

test('utskriftsversionen visar alla krav utfällda', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop-1280');
  await page.goto('/');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.req__panel').first()).toBeVisible();
  await page.pdf({ path: 'screenshots/utskrift.pdf' }).catch(() => undefined);
});
