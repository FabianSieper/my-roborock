import { expect, test } from '@playwright/test';

const healthUrl = '**/api/health';

// B02.2 Erfolg-Fall: echtes /api/health (200 {"status":"ok"}) -> sichtbarer "Dienst ok".
test('gesunde Antwort zeigt Dienst-ok-Zustand', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Dienst ok', { exact: true })).toBeVisible();
});

// Vertragsregel: alles außer 200 + status "ok" landet im Fehlerpfad.
test('Route-Abort zeigt Fehlerbanner mit Retry', async ({ page }) => {
  await page.route(healthUrl, (route) => route.abort());
  await page.goto('/');
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Erneut versuchen' })).toBeVisible();
});

test('HTTP 500 landet im Fehlerpfad', async ({ page }) => {
  await page.route(healthUrl, (route) => route.fulfill({ status: 500, body: 'boom' }));
  await page.goto('/');
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();
});

test('fremder Body landet im Fehlerpfad', async ({ page }) => {
  await page.route(healthUrl, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: '{"status":"nein"}',
    }),
  );
  await page.goto('/');
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();
});

// Retry ist manuell (kein Auto-Retry): der Button löst einen neuen Abruf aus.
test('Retry löst neuen Abruf aus', async ({ page }) => {
  await page.route(healthUrl, (route) => route.abort());
  await page.goto('/');
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();
  await page.unroute(healthUrl);
  await page.getByRole('button', { name: 'Erneut versuchen' }).click();
  await expect(page.getByText('Dienst ok', { exact: true })).toBeVisible();
});