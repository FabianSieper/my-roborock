import { expect, test } from '@playwright/test';

// B02.2 Erfolg-Fall: echtes /api/health (200 {"status":"ok"}) -> sichtbarer "Dienst ok".
// Rot bis die Health-Anzeige implementiert ist.
test('gesunde Antwort zeigt Dienst-ok-Zustand', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Dienst ok')).toBeVisible();
});