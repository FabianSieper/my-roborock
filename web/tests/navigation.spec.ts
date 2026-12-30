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

test('Tastatur: Tab erreicht Navigation der Reihenfolge nach, Enter aktiviert (§2b)', async ({
  page,
}) => {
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

test('Layout-Form je Viewport: Smartphone Bottom-Leiste, Desktop Seitenleiste (§2)', async ({
  page,
}) => {
  // Abschlussreview B02 (Reviewer 1 F1): die Layout-Form selbst muss dauerhaft
  // geprüft werden — sonst darf z. B. der Media-Block fehlen, ohne dass ein Test rot wird.
  await page.goto('/');
  const nav = page.locator('.nav');
  const isDesktop = (page.viewportSize()?.width ?? 0) >= 768;
  if (isDesktop) {
    await expect(nav).toHaveCSS('position', 'static');
    await expect(page.locator('.app')).toHaveCSS('display', 'grid');
    await expect(page.locator('.app')).toHaveCSS('grid-template-columns', /^220px/);

    // D00 §3/§7.2 + Abschlussreview R1-F1: aktives Eintrag-Paar (Fläche
    // --surface-2 / Text --accent-text), Kartengrenze max. 640px und der
    // Dienst-Punkt innerhalb des Viewports. Die letzte Assert ist zugleich
    // Regressionstest für den border-box-Fix (5d1f3f2): ohne ihn rutscht der
    // Footer mit margin-top:auto um 16px unter den Break.
    const active = page.locator('.nav-item[aria-current="page"]');
    await expect(active).toHaveCSS('color', 'rgb(96, 165, 250)');
    await expect(active).toHaveCSS('background-color', 'rgb(31, 36, 48)');
    const cardBox = await page.locator('.status-card').boundingBox();
    expect(cardBox, 'status-card ohne Box').not.toBeNull();
    expect(cardBox!.width).toBeLessThanOrEqual(641);
    const serviceBox = await page.locator('.service-state--desktop:visible').boundingBox();
    expect(serviceBox, 'service-state--desktop ohne Box').not.toBeNull();
    const viewport = page.viewportSize();
    expect(viewport).not.toBeNull();
    expect(serviceBox!.y + serviceBox!.height).toBeLessThanOrEqual(viewport!.height + 1);
  } else {
    await expect(nav).toHaveCSS('position', 'fixed');
    await expect(nav).toHaveCSS('bottom', '0px');
  }
});

test('Start-Anzeige ehrlich: echter Gerätezustand aus dem Backend, Badge bei Simulator (C01.2)', async ({
  page,
}) => {
  // C01.2 ersetzt den Platzhalter: die Start-Ansicht zeigt echte Werte aus
  // /api/status (oder den Roboter-Banner bei Verbindungsverlust — beides ehrlich,
  // kein erfundener Zustand). Der Badge-Slot ist jetzt belegt: echtes Backend =
  // Simulator, also Badge sichtbar (200 und 503 tragen das mode-Feld).
  await page.goto('/');
  await expect(page.getByText('Roboter-Anzeige folgt mit C01.')).toHaveCount(0);
  await expect(page.locator('.status-card').or(page.locator('.robot-banner'))).toBeVisible();
  await expect(page.locator('.sim-badge:visible')).toBeVisible();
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
  // D00 §1/§6.2: Fokus-Ring in --accent #3b82f6 (Dark-Palette).
  expect(outline.color).toBe('rgb(59, 130, 246)');
});
