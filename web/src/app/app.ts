import { Component, inject, signal } from '@angular/core';

import { HealthService } from './health.service';

/** App-Shell (B02): Titelzeile + Dienst-Zustand. Navigation folgt in B02.3.
 *  Zustand: null = erster Abruf läuft (noch nichts zeigen), 'ok'/'error' = Vertrag. */
@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly health = inject(HealthService);

  protected readonly serviceState = signal<'ok' | 'error' | null>(null);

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
}