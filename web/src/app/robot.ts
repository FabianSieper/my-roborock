/** Spiegelt den C01-Vertrag von GET /api/status (server/robot.py).
 *
 *  Zwei getrennte Prüfungen (C01.2 §2a, Re-Check N2/N3):
 *  - Modus-Signal: erstes Body mit `mode`-Feld im Schema (200 und 503 tragen es);
 *  - Karten-Validität: `robot.state` im Vokabular + `battery_percent` Ganzzahl.
 *  Ein fremder `robot`-Teil bei vorhandenem `mode` → Fehlerpfad, aber Badge bleibt.
 */

export type RobotState = 'idle' | 'cleaning' | 'returning_home' | 'charging';
export type RobotMode = 'simulator' | 'device';

export interface RobotStatus {
  readonly state: RobotState;
  readonly battery_percent: number;
}

export interface RobotStatusResponse {
  readonly mode: RobotMode;
  readonly robot: RobotStatus;
}

/** Ergebnis eines Polls: 'online' nur bei 200 + gültigem Body; alles andere ist
 *  'offline' und trägt das Modus-Signal des Bodies mit (auch bei 503). Ein Abort
 *  oder ein Body ohne `mode`-Feld liefert mode null (kein Signal). */
export type RobotPollResult =
  | { readonly outcome: 'online'; readonly mode: RobotMode; readonly status: RobotStatus }
  | { readonly outcome: 'offline'; readonly mode: RobotMode | null };

/** Zustands-Vokabular des Vertrags (Spiegel von server/robot.py). */
const STATE_VOCABULARY: readonly string[] = ['idle', 'cleaning', 'returning_home', 'charging'];

/** Modus aus einem Body lesen — nur wenn das `mode`-Feld im Schema steht.
 *  Abort oder Body ohne `mode`-Feld liefern null (kein Signal). */
export function readMode(value: unknown): RobotMode | null {
  if (typeof value === 'object' && value !== null) {
    const mode = (value as { mode?: unknown }).mode;
    if (mode === 'simulator' || mode === 'device') {
      return mode;
    }
  }
  return null;
}

/** 200-Body mit gültigem robot-Teil: state im Vokabular + Ganzzahl-Batterie
 *  im Bereich 0–100 (Spiegel der Tiefe des Vertrags in server/robot.py;
 *  Bereich steht dort seit Abschlussreview C01 R2-F4 als Field-Beschränkung). */
export function isRobotStatusResponse(value: unknown): value is RobotStatusResponse {
  if (readMode(value) === null) {
    return false;
  }
  const robot = (value as { robot?: unknown }).robot;
  if (typeof robot !== 'object' || robot === null) {
    return false;
  }
  const { state, battery_percent } = robot as { state?: unknown; battery_percent?: unknown };
  return (
    typeof state === 'string' &&
    STATE_VOCABULARY.includes(state) &&
    typeof battery_percent === 'number' &&
    Number.isInteger(battery_percent) &&
    battery_percent >= 0 &&
    battery_percent <= 100
  );
}
