/** Spiegelt den B01-Vertrag von GET /api/health: genau ein Feld, Wert "ok". */
export interface HealthResponse {
  readonly status: 'ok';
}

/** Laufzeit-Prüfung gegen den Vertrag — fremde Bodies landen so in den Fehlerpfad. */
export function isHealthy(value: unknown): value is HealthResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { status?: unknown }).status === 'ok'
  );
}