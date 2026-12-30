import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';

import { RobotPollResult, isRobotStatusResponse, readMode } from './robot';

/** HTTP-Client für /api/status (C01). Ein Abruf = ein Ergebnis: 'online' bei
 *  200 + gültigem Body, sonst 'offline' — 503, Route-Abort und fremder Body
 *  landen bewusst im Fehlerpfad (spiegelt B02). Der Modus kommt aus dem ersten
 *  Body mit `mode`-Feld und wird bei 503 nicht geräumt (kein Fallback). */
@Injectable({ providedIn: 'root' })
export class RobotService {
  private readonly http = inject(HttpClient);

  poll(): Observable<RobotPollResult> {
    return this.http.get<unknown>('/api/status').pipe(
      map((body: unknown): RobotPollResult => {
        if (isRobotStatusResponse(body)) {
          return { outcome: 'online', mode: body.mode, status: body.robot };
        }
        return { outcome: 'offline', mode: readMode(body) };
      }),
      // Abort/Fehlversand ist im Fehlerpfad ein normaler Zustand, keine Exception.
      // Der 503-Body steckt in HttpErrorResponse.error und trägt das mode-Feld —
      // erst hier landet der Modus-Signal-Ansatz (§2a) auch bei Fehlern in die Karte.
      catchError((err: unknown) => {
        const body = err instanceof HttpErrorResponse ? err.error : undefined;
        return of<RobotPollResult>({ outcome: 'offline', mode: readMode(body) });
      }),
    );
  }
}
