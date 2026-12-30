import { Component, inject, signal } from '@angular/core';

import { HealthService } from './health.service';
import { RobotMode, RobotState, RobotStatus } from './robot';
import { RobotService } from './robot.service';

export type ViewId = 'start' | 'karte' | 'einstellungen';

/** Deutsche Zustandslabels (C01.2 §1, final für C01). */
const STATE_LABELS: Record<RobotState, string> = {
  idle: 'Bereit',
  cleaning: 'Reinigt',
  returning_home: 'Rückkehr zur Basis',
  charging: 'Lädt',
};

/** Punktfarben je Zustand (C01.2 §2b, D00 §1/§6.2 — Dark-Palette): idle
 *  Grauton (--text-2), Arbeit Akzentblau (--accent), Laden Erfolg-Grün
 *  (--ok). Offline wiederverwendet idle-Grau — keine neue Farbe. */
const STATE_DOT_COLORS: Record<RobotState, string> = {
  idle: '#9aa4b2',
  cleaning: '#3b82f6',
  returning_home: '#3b82f6',
  charging: '#34d399',
};

/** Punktfarben des Header-Punkts (D00 §2): ok = --ok, Fehler = --danger. */
const SERVICE_DOT_COLORS = {
  ok: '#34d399',
  error: '#f87171',
} as const;

/** Visible Labels des Header-Punkts (D00 §2): Rot/Grün ist nie das einzige
 *  Signal; der Label-Text ist der accessible Name der Live-Region. */
const SERVICE_LABELS = {
  ok: 'Dienst ok',
  error: 'Dienst gestört',
} as const;

/** App-Shell (B02.3 + C01.2): Navigation + Dienst-Zustand + Roboter-Status.
 *  Ansicht = Signal (kein Router): Smartphone Bottom-Tabs, Desktop-Seitenleiste.
 *  Der Roboter-Status wird alle 5 s gepollt (P1/P2); im Fehlerfall läuft das
 *  Polling weiter — deshalb hat der Roboter-Banner keinen Retry-Button. */
@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly health = inject(HealthService);
  private readonly robot = inject(RobotService);

  /** null = erster Abruf läuft (noch nichts zeigen); 'ok'/'error' = Health-Vertrag. */
  protected readonly serviceState = signal<'ok' | 'error' | null>(null);
  protected readonly activeView = signal<ViewId>('start');

  /** Persistiertes Modus-Signal (C01.2 §2a): aus dem ersten Body mit `mode`-Feld
   *  (200 und 503), bei 503 nicht geräumt — Fehler ändern den Modus nie.
   *  null = Modus noch nicht bestätigt (kein Badge). */
  protected readonly robotMode = signal<RobotMode | null>(null);
  /** Letzte bekannte Karte; null = noch keine gültige Karte („Status wird geladen …"). */
  protected readonly robotStatus = signal<RobotStatus | null>(null);
  /** Client-Uhrzeit der letzten erfolgreichen Abfrage; fixiert bei 503,
   *  springt bei Erholung auf den neuen Erfolg. */
  protected readonly robotStand = signal<Date | null>(null);
  /** true = Fehlerpfad (503/Abort/fremder Body): Karte ausgegraut, Banner oben. */
  protected readonly robotOffline = signal<boolean>(false);

  constructor() {
    this.refresh();
    this.pollRobot();
    // Polling alle 5 s; läuft im Fehlerfall weiter (P3: Banner bleibt bis 200).
    setInterval(() => this.pollRobot(), 5_000);
  }

  /** true, solange ein /api/status-Abruf läuft (R2-F2): ein Tick übersprungen,
   *  damit ein spät eingehender alter Poll einen neueren Zustand nie überschreibt. */
  private robotPollRunning = false;

  private pollRobot(): void {
    if (this.robotPollRunning) {
      return;
    }
    this.robotPollRunning = true;
    this.robot.poll().subscribe({
      next: (result) => {
        // Modus-Signal: nur setzen, nie ändern — Fehler räumen es nie ab.
        if (result.mode !== null && this.robotMode() === null) {
          this.robotMode.set(result.mode);
        }
        if (result.outcome === 'online') {
          this.robotStatus.set(result.status);
          this.robotStand.set(new Date());
          this.robotOffline.set(false);
        } else {
          this.robotOffline.set(true);
        }
      },
      complete: () => {
        this.robotPollRunning = false;
      },
    });
  }

  /** Deutsches Label des Zustands; nur gültige Zustände erreichen die Karte. */
  protected stateLabel(state: RobotState): string {
    return STATE_LABELS[state];
  }

  /** Punktfarbe: offline idle-Grau, sonst die Zustandsfarbe. */
  protected dotColor(): string {
    return this.robotOffline() ? '#9aa4b2' : STATE_DOT_COLORS[this.robotStatus()!.state];
  }

  /** Punktfarbe des Header-Punkts (D00 §2): ok grün, Fehler rot. null fällt
   *  nicht still auf Rot zurück (R2-F3): der Template-Guard
   *  (@if serviceState() !== null) schließt null aus; ein künftiger Guard-
   *  Verlust wirft hier laut statt „Dienst gestört" zu erfinden. */
  protected serviceDotColor(): string {
    const state = this.serviceState();
    if (state === 'ok') {
      return SERVICE_DOT_COLORS.ok;
    }
    if (state === 'error') {
      return SERVICE_DOT_COLORS.error;
    }
    throw new Error('serviceDotColor nur hinter Guard (@if serviceState() !== null) gerufen');
  }

  /** Visible Label des Header-Punkts (D00 §2) — zugleich accessible Name.
   *  Null-Falle wie serviceDotColor (R2-F3). */
  protected serviceLabel(): string {
    const state = this.serviceState();
    if (state === 'ok') {
      return SERVICE_LABELS.ok;
    }
    if (state === 'error') {
      return SERVICE_LABELS.error;
    }
    throw new Error('serviceLabel nur hinter Guard (@if serviceState() !== null) gerufen');
  }

  /** Banner-Satz: ohne bekannten Stand nennt er keinen Zeitstempel (P5 —
   *  ehrlich statt „00:00:00" erfinden). */
  protected robotBannerText(): string {
    const stand = this.robotStand();
    return stand === null
      ? 'Keine Verbindung zum Roboter'
      : `Keine Verbindung zum Roboter — letzter bekannter Stand: ${this.formatTime(stand)}`;
  }

  /** Absoluter Zeitstempel HH:MM:SS der letzten erfolgreichen Abfrage. */
  protected formatTime(date: Date): string {
    return date.toLocaleTimeString('de-DE', { hour12: false });
  }

  /** Abruf beim Laden und manuell über „Erneut versuchen" (kein Auto-Retry). */
  protected refresh(): void {
    this.health.check().subscribe({
      next: () => this.serviceState.set('ok'),
      error: () => this.serviceState.set('error'),
    });
  }

  protected selectView(view: ViewId): void {
    this.activeView.set(view);
  }
}
