import { defineConfig } from '@playwright/test';

// Zwei Viewport-Projekte wie im B02-Plan: schmaler Touch (Smartphone) und Desktop.
// webServer startet das echte uvicorn aus dem Repo-Root (same-origin wie Produktion).
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    // B05 Fall 1 (LAN-Check): einmaliger Abnahmelauf gegen die echte LAN-IP via
    // E2E_BASE_URL-Override. Default und CI bleiben 127.0.0.1; unset, leer und
    // Whitespace-only fallen alle auf den Default zurück (Trim, R1-N1). `task test`
    // setzt E2E_BASE_URL= explizit leer (R2-F2): die dauerhafte Suite bleibt
    // deterministisch, auch wenn die Shell-Variable versehentlich exportiert ist.
    baseURL: process.env.E2E_BASE_URL?.trim() || 'http://127.0.0.1:8000',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'touch-390',
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
    {
      name: 'desktop-1280',
      use: {
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: {
    command: 'cd .. && uv run uvicorn server.app:app --port 8000',
    url: 'http://127.0.0.1:8000/api/health',
    // Determinismus (Abschlussreview B02, Reviewer 2 F3): vor `npx playwright test`
    // `npm run build` ausführen; ein vorhandener uvicorn wird sonst wiederverwendet
    // — bei altem/fehlendem Dist dann alter Stand bzw. 404 auf /.
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
