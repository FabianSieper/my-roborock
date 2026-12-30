import { expect, test } from '@playwright/test';

// B02.3: Shell-Navigation (Smartphone Bottom-Tabs / Desktop-Seitenleiste) + Tastatur §2b.
// Setzt den freigegebenen Entwurf Rev 3 um (Navigation §2, Tastatur §2b).

test('Navigation zeigt drei Einträge; Start ist aktiv', async ({ page }) => {
  await page.goto('/');
  for (const label of ['Start', 'Karte', 'Einstellungen']) {
    await expect(page.getByRole('button', { name: label, exact: true })).toBeVisible();
  }
  await expect(page.locator('#tab-start')).toHaveAttribute('aria-current', 'page');
});

test('Klick wechselt Ansicht und aktiven Tab', async ({ page }) => {
  await page.goto('/');
  await page.locator('#tab-karte').click();
  await expect(page.locator('#tab-karte')).toHaveAttribute('aria-current', 'page');
  await expect(page.locator('#tab-start')).not.toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Karte folgt mit C03.')).toBeVisible();
});

test('Tastatur: Tab erreicht Navigation der Reihenfolge nach, Enter aktiviert (§2b)', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.locator('#tab-start')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#tab-karte')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#tab-einstellungen')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#tab-einstellungen')).toHaveAttribute('aria-current', 'page');
  await expect(page.getByText('Einstellungen folgen ab D01.')).toBeVisible();
});

test('focus-visible-Ring 2px Akzentfarbe auf Tabs (§2b)', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const outline = await page.locator('#tab-start').evaluate((el) => {
    const style = getComputedStyle(el);
    return { width: style.outlineWidth, style: style.outlineStyle, color: style.outlineColor };
  });
  expect(outline.width).toBe('2px');
  expect(outline.style).toBe('solid');
  expect(outline.color).toBe('rgb(37, 99, 235)');
});