import { Component, inject, signal } from '@angular/core';

import { HealthService } from './health.service';

export type ViewId = 'start' | 'karte' | 'einstellungen';

/** App-Shell (B02.3): Navigation + Dienst-Zustand + drei Ansichten.
 *  Ansicht = Signal (kein Router): Smartphone Bottom-Tabs, Desktop-Seitenleiste (§2).
 *  Inhalte sind ehrliche Platzhalter — keine erfundenen Geräteinhalte bis C01/D01. */
@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly health = inject(HealthService);

  /** null = erster Abruf läuft (noch nichts zeigen); 'ok'/'error' = Health-Vertrag. */
  protected readonly serviceState = signal<'ok' | 'error' | null>(null);
  protected readonly activeView = signal<ViewId>('start');

  constructor() {
    this.refresh();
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