import { defineConfig } from '@playwright/test';

// Zwei Viewport-Projekte wie im B02-Plan: schmaler Touch (Smartphone) und Desktop.
// webServer startet das echte uvicorn aus dem Repo-Root (same-origin wie Produktion).
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:8000',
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
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});