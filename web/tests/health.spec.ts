import { expect, test } from '@playwright/test';

const healthUrl = '**/api/health';

// B02.2/D00 Erfolg-Fall: echtes /api/health (200 {"status":"ok"}) -> Header-Punkt
// grün + sichtbares Label „Dienst ok" in der role="status"-Live-Region (D00 §2).
// Der Erfolgs-Banner „Dienst ok" ist durch den Header-Punkt ersetzt.
test('gesunde Antwort zeigt Header-Punkt grün + Label „Dienst ok"', async ({ page }) => {
  await page.goto('/');
  const state = page.locator('.service-state:visible');
  await expect(state).toBeVisible();
  await expect(state).toHaveAttribute('role', 'status');
  await expect(state.locator('.service-label')).toHaveText('Dienst ok');
  await expect(state.locator('.service-dot')).toHaveCSS('background-color', 'rgb(52, 211, 153)');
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
// D00 §6.3(c): die Fehlerphase trägt den roten Punkt + Label „Dienst gestört";
// nach Retry grün + „Dienst ok" (rot/grün ist nie das einzige Signal).
test('Retry löst neuen Abruf aus; Punkt rot „Dienst gestört" → grün „Dienst ok"', async ({
  page,
}) => {
  await page.route(healthUrl, (route) => route.abort());
  await page.goto('/');
  const state = page.locator('.service-state:visible');
  await expect(state.locator('.service-label')).toHaveText('Dienst gestört');
  await expect(state.locator('.service-dot')).toHaveCSS('background-color', 'rgb(248, 113, 113)');
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();
  await page.unroute(healthUrl);
  await page.getByRole('button', { name: 'Erneut versuchen' }).click();
  await expect(state.locator('.service-label')).toHaveText('Dienst ok');
  await expect(state.locator('.service-dot')).toHaveCSS('background-color', 'rgb(52, 211, 153)');
});

// D00 §2 (Test-Inventar a): vor dem ersten Health-Response weder Punkt noch
// Label — kein Grün/Rot erfinden (konsistent zum Badge-Prinzip).
test('Kein Service-Punkt vor erstem Health-Response (D00 §2)', async ({ page }) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(healthUrl, async (route) => {
    await gate;
    await route.fulfill({ status: 200, contentType: 'application/json', body: '{"status":"ok"}' });
  });
  await page.goto('/');

  await expect(page.locator('.service-state')).toHaveCount(0);
  release();
  const state = page.locator('.service-state:visible');
  await expect(state).toHaveCount(1);
  await expect(state.locator('.service-label')).toHaveText('Dienst ok');
});
