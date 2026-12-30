import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

// C01.2 Akzeptanzfall 2 (Entwurf Rev 3 §4): Statuskarte, Simulator-Badge und
// Roboter-Banner. Beide Viewports (touch-390 + desktop-1280) laufen automatisch.
// Mocks spiegeln den Backend-Vertrag: 200 {mode, robot:{state, battery_percent}},
// 503 {mode, error} — der Modus steht in jedem Body (auch im Fehlerfall).

const statusUrl = '**/api/status';
const healthUrl = '**/api/health';

interface MockedBody {
  status?: number;
  body: unknown;
}

/** Mockt /api/status mit einer Sequenz; die letzte Eingabe wiederholt sich bei
 *  weiteren Polls. Gibt einen Aufrufzähler zurück (Tests 6/7 brauchen die Zahl). */
async function mockStatusSequence(page: Page, entries: MockedBody[]): Promise<() => number> {
  let call = 0;
  await page.route(statusUrl, (route) => {
    call += 1;
    const entry = entries[Math.min(call - 1, entries.length - 1)];
    return route.fulfill({
      status: entry.status ?? 200,
      contentType: 'application/json',
      body: JSON.stringify(entry.body),
    });
  });
  return () => call;
}

const CLEANING = { mode: 'simulator', robot: { state: 'cleaning', battery_percent: 99 } };
const UNREACHABLE = { mode: 'simulator', error: 'robot_unreachable' };

/** Liest die Stand-Zeile der Karte und gibt nur den Zeitstempel HH:MM:SS zurück. */
async function readStand(page: Page): Promise<string> {
  const raw = (await page.locator('.status-card__stand').textContent()) ?? '';
  const match = raw.match(/Stand: (\d{2}:\d{2}:\d{2})/);
  expect(match, `Stand-Zeile ohne Zeitstempel: "${raw}"`).not.toBeNull();
  return match![1];
}

/** Containment-Assert (Entwurf §4 Test 1, R1-N3): Badge-Bounding-Box liegt im
 *  .title-bar (Smartphone, X-Ordnung rechts vom <h1>) bzw. im .nav (Desktop,
 *  Y-Ordnung unter .nav-title). */
async function expectBadgePlacement(page: Page): Promise<void> {
  const badge = page.locator('.sim-badge:visible');
  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  const badgeBox = await badge.boundingBox();
  expect(badgeBox).not.toBeNull();
  if (viewport!.width >= 768) {
    const navBox = await page.locator('.nav').boundingBox();
    const titleBox = await page.locator('.nav-title').boundingBox();
    expect(navBox).not.toBeNull();
    expect(titleBox).not.toBeNull();
    // Unter dem App-Titel, innerhalb der Seitenleiste.
    expect(badgeBox!.y).toBeGreaterThan(titleBox!.y + titleBox!.height - 1);
    expect(badgeBox!.y).toBeGreaterThanOrEqual(navBox!.y);
    expect(badgeBox!.y + badgeBox!.height).toBeLessThanOrEqual(navBox!.y + navBox!.height + 1);
  } else {
    const titleBarBox = await page.locator('.title-bar').boundingBox();
    const h1Box = await page.locator('.title-bar h1').boundingBox();
    expect(titleBarBox).not.toBeNull();
    expect(h1Box).not.toBeNull();
    // Rechts vom Titel, innerhalb der Titelzeile.
    expect(badgeBox!.x).toBeGreaterThan(h1Box!.x + h1Box!.width);
    expect(badgeBox!.x).toBeGreaterThanOrEqual(titleBarBox!.x);
    expect(badgeBox!.x + badgeBox!.width).toBeLessThanOrEqual(
      titleBarBox!.x + titleBarBox!.width + 1,
    );
  }
}

// Test 1 — Badge: nur bei mode:"simulator", richtige Stelle; device/kein
// Response = kein Badge; P5 (erster Response 503) = Badge ja, Banner ohne Zeit.
test('Badge erscheint nur bei Simulator, an der richtigen Stelle; P5-Verhalten (§2a)', async ({
  page,
}) => {
  // Fall A — Simulator: Badge sichtbar an der richtigen Stelle.
  await mockStatusSequence(page, [{ body: CLEANING }]);
  await page.goto('/');
  const badge = page.locator('.sim-badge:visible');
  await expect(badge).toHaveText('Simulator');
  await expectBadgePlacement(page);

  // Fall B — Device: kein Badge (Vorbereitung C02; heute via Mock erreichbar).
  await page.unroute(statusUrl);
  await mockStatusSequence(page, [
    { body: { mode: 'device', robot: { state: 'cleaning', battery_percent: 99 } } },
  ]);
  await page.goto('/');
  await expect(page.locator('.sim-badge')).toHaveCount(0);

  // Fall C — P5: erster Response = 503 mit mode → Badge erscheint, Banner ohne
  // Zeitzusatz, Karte im Ladeplatzhalter (R2-N2).
  await page.unroute(statusUrl);
  await mockStatusSequence(page, [{ status: 503, body: UNREACHABLE }]);
  await page.goto('/');
  await expect(badge).toBeVisible();
  await expect(page.locator('.robot-banner')).toHaveText('Keine Verbindung zum Roboter');
  await expect(page.locator('.robot-banner')).not.toHaveText(/\d{2}:\d{2}:\d{2}/);
  await expect(page.getByText('Status wird geladen …', { exact: true })).toBeVisible();
});

// Test 2 — Karte: Werte kommen aus dem Body (deutsches Label, Batterie, Stand).
test('Karte zeigt Zustand-Label, Batterie und Stand aus dem Body (§2b)', async ({ page }) => {
  await mockStatusSequence(page, [
    { body: { mode: 'simulator', robot: { state: 'cleaning', battery_percent: 42 } } },
  ]);
  await page.goto('/');
  await expect(page.getByText('Reinigt', { exact: true })).toBeVisible();
  await expect(page.getByText('Batterie 42 %', { exact: true })).toBeVisible();
  await expect(page.locator('.status-card__stand')).toHaveText(/Stand: \d{2}:\d{2}:\d{2}/);
});

// Test 3 — 503-Pfad: Banner mit letztem bekanntem Stand, ausgegraute Karte,
// Badge bleibt, kein Retry-Button; Erholung setzt Stand und Farbe zurück.
test('503-Pfad: Banner mit letztem Stand, ausgegraute Karte, Badge bleibt; Erholung frisiert neu (§2b/§2c)', async ({
  page,
}) => {
  await mockStatusSequence(page, [
    { body: CLEANING }, // Poll 1: Erfolg — Stand S1 bekannt.
    { status: 503, body: UNREACHABLE }, // Poll 2: Verlust.
    { body: CLEANING }, // Poll 3: Erholung.
  ]);
  await page.goto('/');

  await expect(page.locator('.status-card')).toBeVisible();
  const stand1 = await readStand(page);

  await expect(page.locator('.robot-banner')).toBeVisible({ timeout: 8_000 });
  await expect(page.locator('.robot-banner')).toHaveText(
    `Keine Verbindung zum Roboter — letzter bekannter Stand: ${stand1}`,
  );
  await expect(page.locator('.status-card')).toHaveClass(/status-card--offline/);
  await expect(page.locator('.status-dot')).toHaveCSS('background-color', 'rgb(154, 164, 178)');
  await expect(page.locator('.robot-banner button')).toHaveCount(0);
  await expect(page.locator('.sim-badge:visible')).toBeVisible();

  await expect(page.locator('.robot-banner')).toHaveCount(0, { timeout: 8_000 });
  await expect(page.locator('.status-card')).not.toHaveClass(/status-card--offline/);
  await expect(page.locator('.status-dot')).toHaveCSS('background-color', 'rgb(59, 130, 246)');
  const stand2 = await readStand(page);
  expect(stand2).not.toEqual(stand1);
});

// Test 4 — Banner-Koexistenz: Roboter-Banner oben, Health-Banner darunter,
// Gap ≥ 8px; im Roboter-Banner kein Button, im Health-Banner der Retry.
test('Banner gestapelt: Roboter oben, Health darunter, je eigener Text/Button (§2c)', async ({
  page,
}) => {
  await page.route(healthUrl, (route) => route.fulfill({ status: 500, body: 'boom' }));
  await mockStatusSequence(page, [{ body: CLEANING }, { status: 503, body: UNREACHABLE }]);
  await page.goto('/');

  await expect(page.locator('.status-card')).toBeVisible();
  await expect(page.locator('.robot-banner')).toBeVisible({ timeout: 8_000 });
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toBeVisible();

  const robotBox = await page.locator('.robot-banner').boundingBox();
  const healthBox = await page.locator('.banner-error').boundingBox();
  expect(robotBox).not.toBeNull();
  expect(healthBox).not.toBeNull();
  expect(robotBox!.y).toBeLessThan(healthBox!.y);
  expect(healthBox!.y - (robotBox!.y + robotBox!.height)).toBeGreaterThanOrEqual(8);
  await expect(page.locator('.robot-banner button')).toHaveCount(0);
  await expect(
    page.locator('.banner-error').getByRole('button', { name: 'Erneut versuchen' }),
  ).toBeVisible();

  // §7.1 Worst Case: beide Banner + Karte passen ohne Scrollen in den Viewport.
  // Regressionssicherung für den Dichte-Versprechen von D00 (Abschlussreview
  // R1-F1/R2-F1): wächst z. B. die Bottom-Leiste über die 64px-Luft, überdeckt
  // sie Inhalte, ohne dass ein Test rot wird.
  const overflow = await page.evaluate(() => ({
    scroll: document.documentElement.scrollHeight,
    client: document.documentElement.clientHeight,
  }));
  expect(overflow.scroll, 'Seite scrollt im Worst Case').toBe(overflow.client);
  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  if (viewport!.width < 768) {
    // Mobil: Karte und Bottom-Leiste vollständig im Viewport (390×844).
    for (const selector of ['.status-card', '.nav']) {
      const box = await page.locator(selector).boundingBox();
      expect(box, `${selector} ohne Box`).not.toBeNull();
      expect(box!.y + box!.height).toBeLessThanOrEqual(viewport!.height + 1);
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport!.width + 1);
    }
  }
});

// Test 5 — Modus-Signal persistiert: 503 räumt das Badge nie ab (kein Fallback).
test('Modus-Signal persistiert durch 503 — Badge bleibt, Modus wechselt nie (§2a)', async ({
  page,
}) => {
  await mockStatusSequence(page, [{ body: CLEANING }, { status: 503, body: UNREACHABLE }]);
  await page.goto('/');
  await expect(page.locator('.sim-badge:visible')).toBeVisible();
  await expect(page.locator('.robot-banner')).toBeVisible({ timeout: 8_000 });
  await expect(page.locator('.sim-badge:visible')).toHaveText('Simulator');
});

// Test 6 — Banner-Persistenz: ein Element über mehrere Fehler-Polls hinweg,
// kein Re-Erzeugen pro Poll (data-mark überlebt, R2-N4).
test('Banner persistiert: genau ein Element, data-mark überlebt weitere 503-Polls (§2c)', async ({
  page,
}) => {
  const calls = await mockStatusSequence(page, [
    { body: CLEANING },
    { status: 503, body: UNREACHABLE },
  ]);
  await page.goto('/');
  const banner = page.locator('.robot-banner');
  await expect(banner).toBeVisible({ timeout: 8_000 });
  await banner.evaluate((el) => {
    el.dataset.mark = '1';
  });
  // Zwei weitere 503-Polls (~10 s) — danach muss dasselbe Element noch da sein.
  await expect.poll(calls, { timeout: 20_000 }).toBeGreaterThanOrEqual(4);
  await expect(page.locator('.robot-banner')).toHaveCount(1);
  await expect(page.locator('.robot-banner')).toHaveAttribute('data-mark', '1');
});

// Test 7 — Polling läuft im Fehlerfall weiter (belegt den „kein Retry-Button").
test('Polling läuft im Fehlerfall weiter — Aufrufe nach dem ersten 503 (§2c)', async ({ page }) => {
  const calls = await mockStatusSequence(page, [{ status: 503, body: UNREACHABLE }]);
  await page.goto('/');
  await expect(page.locator('.robot-banner')).toBeVisible();
  await expect.poll(calls, { timeout: 12_000 }).toBeGreaterThanOrEqual(3);
  await expect(page.locator('.robot-banner button')).toHaveCount(0);
});

// Test 8 — Ladezustand: vor dem ersten gültigen Response Platzhalter, kein
// Badge, keine erfundenen Werte (Wording-Sync R2-N5: Abort beendet den
// Platzhalter nicht — das deckt Test 10).
test('Ladezustand: Platzhalter, kein Badge, keine erfundenen Werte vor erstem gültigen Response (§2b)', async ({
  page,
}) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let calls = 0;
  await page.route(statusUrl, async (route) => {
    calls += 1;
    if (calls === 1) {
      await gate;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(CLEANING),
    });
  });
  await page.goto('/');

  await expect(page.getByText('Status wird geladen …', { exact: true })).toBeVisible();
  await expect(page.locator('.sim-badge')).toHaveCount(0);
  await expect(page.getByText(/Batterie \d+ %/)).toHaveCount(0);
  await expect(page.getByText(/Stand: \d{2}:\d{2}:\d{2}/)).toHaveCount(0);

  release();
  await expect(page.locator('.status-card')).toBeVisible();
});

// Test 9 — Deterministischer Sprung (P2): zweiter Poll zeigt geänderten Zustand,
// Batterie und einen geänderten Stand-Zeitstempel (R2-N6).
test('Zwei aufeinanderfolgende Polls springen deterministisch: Zustand, Batterie, Stand (§4 P2)', async ({
  page,
}) => {
  await mockStatusSequence(page, [
    { body: { mode: 'simulator', robot: { state: 'cleaning', battery_percent: 99 } } },
    { body: { mode: 'simulator', robot: { state: 'returning_home', battery_percent: 98 } } },
  ]);
  await page.goto('/');
  await expect(page.getByText('Reinigt', { exact: true })).toBeVisible();
  const stand1 = await readStand(page);
  await expect(page.getByText('Rückkehr zur Basis', { exact: true })).toBeVisible({
    timeout: 8_000,
  });
  const stand2 = await readStand(page);
  expect(stand2).not.toEqual(stand1);
  await expect(page.getByText('Batterie 98 %', { exact: true })).toBeVisible();
});

// Test 10 — Abort als erster Response: Banner ohne Badge, Karte im Platzhalter;
// zweiter Fall: 200 mit fremdem robot-Teil → Badge bleibt; dritter Fall:
// Batterie außerhalb 0–100 → Wert abgelehnt, Badge bleibt (Modus-Signal hängt
// am mode-Feld, Karten-Validität getrennt — §2a, R2-N3; R1-F2).
test('Abort ohne Badge; fremder robot-Teil mit Badge — Modus-Signal und Karten-Validität getrennt (§2a/§2c)', async ({
  page,
}) => {
  // Fall A — Abort: kein Body → kein mode-Signal → kein Badge, Banner ohne Zeit.
  await page.route(statusUrl, (route) => route.abort());
  await page.goto('/');
  await expect(page.locator('.robot-banner')).toBeVisible();
  await expect(page.locator('.robot-banner')).toHaveText('Keine Verbindung zum Roboter');
  await expect(page.locator('.sim-badge')).toHaveCount(0);
  await expect(page.getByText('Status wird geladen …', { exact: true })).toBeVisible();

  // Fall B — 200 mit fremdem robot-Teil: mode-Signal ja, Karte ungültig.
  await page.unroute(statusUrl);
  await page.route(statusUrl, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ mode: 'simulator', robot: { state: 'fremd', battery_percent: 50 } }),
    }),
  );
  await page.goto('/');
  await expect(page.locator('.robot-banner')).toBeVisible();
  await expect(page.locator('.sim-badge:visible')).toBeVisible();

  // Fall C — Batterie außerhalb 0–100 (Abschlussreview C01 R1-F2): Wert wird
  // abgelehnt (Platzhalter statt Karte), Modus-Signal bleibt → Badge.
  await page.unroute(statusUrl);
  await page.route(statusUrl, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ mode: 'simulator', robot: { state: 'idle', battery_percent: 150 } }),
    }),
  );
  await page.goto('/');
  await expect(page.locator('.robot-banner')).toBeVisible();
  await expect(page.locator('.sim-badge:visible')).toBeVisible();
  await expect(page.getByText('Status wird geladen …', { exact: true })).toBeVisible();
});

// Test 11 — Verzögertes Health (P6): Roboter-Banner sichtbar, bevor der
// Health-Zustand da ist; das Gate endet im FEHLERZUSTAND (R2-N1) → P6-Y-Ordnung
// („Roboter-Banner oben, Health-Banner darunter") wird an den Fehler-Bannern
// geprüft. Steuerbares Gate statt Delay: deterministisch, prüft Anfangs- und
// Endzustand von P6.
test('Verzögertes Health endet im Fehlerzustand: Roboter-Banner oben, Fehler-Banner darunter (P6, steuerbares Gate)', async ({
  page,
}) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  let healthCalls = 0;
  await page.route(healthUrl, async (route) => {
    healthCalls += 1;
    if (healthCalls === 1) {
      await gate;
    }
    await route.fulfill({ status: 500, body: 'boom' });
  });
  await page.route(statusUrl, (route) =>
    route.fulfill({
      status: 503,
      contentType: 'application/json',
      body: JSON.stringify(UNREACHABLE),
    }),
  );
  await page.goto('/');

  // Während das Gate offen ist: kein Health-Zustand → kein Label, kein Banner.
  await expect(page.locator('.robot-banner')).toBeVisible();
  await expect(page.getByText('Dienst ok', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Dienst gestört', { exact: true })).toHaveCount(0);
  await expect(page.getByText('Dienst nicht erreichbar', { exact: true })).toHaveCount(0);

  release();
  await expect(page.locator('.banner-error')).toBeVisible();
  // P6-Y-Ordnung: Roboter-Banner oben, Health-Fehlerbanner darunter.
  const robotBox = await page.locator('.robot-banner').boundingBox();
  const errorBox = await page.locator('.banner-error').boundingBox();
  expect(robotBox).not.toBeNull();
  expect(errorBox).not.toBeNull();
  expect(robotBox!.y).toBeLessThan(errorBox!.y);
});

// Test 12 — Alle vier deutschen Zustandslabels gepinnt (Abschlussreview C01
// R1-F3): idle → cleaning → returning_home → charging, je ein Poll (5 s).
// Bisher waren „Bereit" und „Lädt" ungepinnt; Tests 2/9 pinnten nur zwei.
test('Vier Zustands-Labels: Bereit, Reinigt, Rückkehr zur Basis, Lädt (§2b)', async ({ page }) => {
  await mockStatusSequence(page, [
    { body: { mode: 'simulator', robot: { state: 'idle', battery_percent: 100 } } },
    { body: { mode: 'simulator', robot: { state: 'cleaning', battery_percent: 99 } } },
    { body: { mode: 'simulator', robot: { state: 'returning_home', battery_percent: 98 } } },
    { body: { mode: 'simulator', robot: { state: 'charging', battery_percent: 100 } } },
  ]);
  await page.goto('/');

  await expect(page.getByText('Bereit', { exact: true })).toBeVisible();
  await expect(page.getByText('Batterie 100 %', { exact: true })).toBeVisible();
  await expect(page.getByText('Reinigt', { exact: true })).toBeVisible({ timeout: 8_000 });
  await expect(page.getByText('Rückkehr zur Basis', { exact: true })).toBeVisible({
    timeout: 8_000,
  });
  await expect(page.getByText('Lädt', { exact: true })).toBeVisible({ timeout: 8_000 });
  await expect(page.getByText('Batterie 100 %', { exact: true })).toBeVisible();
});

// Test 13 — Karten-Persistenz (R2-F3, D00 §6.3d): die Kerndaten-Karte ist
// Shell-Inhalt. Zu „Karte" und „Einstellungen" wechseln → View-Inhalt wechselt,
// Karte mit Zustand-Label, Batterie und Stand bleibt sichtbar.
test('Kerndaten-Karte bleibt auf allen Tabs sichtbar (R2-F3, D00 §6.3d)', async ({ page }) => {
  await mockStatusSequence(page, [
    { body: { mode: 'simulator', robot: { state: 'cleaning', battery_percent: 42 } } },
  ]);
  await page.goto('/');
  await expect(page.getByText('Reinigt', { exact: true })).toBeVisible();

  const switches = [
    { id: 'tab-karte', placeholder: 'Karte folgt mit C03.' },
    { id: 'tab-einstellungen', placeholder: 'Einstellungen folgen ab D01.' },
  ] as const;
  for (const { id, placeholder } of switches) {
    await page.locator(`#${id}`).click();
    // View-Inhalt hat gewechselt …
    await expect(page.getByText(placeholder, { exact: true })).toBeVisible();
    // … die Kerndaten-Karte ist geblieben.
    await expect(page.locator('.status-card')).toBeVisible();
    await expect(page.getByText('Reinigt', { exact: true })).toBeVisible();
    await expect(page.getByText('Batterie 42 %', { exact: true })).toBeVisible();
    await expect(page.locator('.status-card__stand')).toBeVisible();
  }
});

// Test 14 — Poll-Ordnung (Abschlussreview R2-F2): ein Tick während eines
// laufenden Abrufs wird übersprungen, damit ein spät eingehender alter Poll
// einen neueren Zustand nie überschreibt. Beleg: erster Response hängt über
// ein Intervall (5 s) hinaus — der Tick in dieser Zeit darf den Aufrufzähler
// nicht erhöhen; nach Freigabe läuft das Polling fort.
test('Poll-Ordnung: laufender Abruf blockiert den nächsten Tick (R2-F2)', async ({ page }) => {
  let releaseFirst!: () => void;
  const gate = new Promise<void>((resolve) => {
    releaseFirst = resolve;
  });
  let calls = 0;
  await page.route(statusUrl, async (route) => {
    calls += 1;
    if (calls === 1) {
      await gate; // erster Abruf hängt über ein Interval hinaus
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(CLEANING),
    });
  });
  await page.goto('/');

  // Tick bei ~5 s fällt in den laufenden ersten Abruf → muss übersprungen sein.
  await page.waitForTimeout(6_000);
  expect(calls, 'Tick während laufendem Abruf übersprungen').toBe(1);

  releaseFirst();
  await expect.poll(() => calls, { timeout: 8_000 }).toBeGreaterThanOrEqual(2);
});
