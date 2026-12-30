import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import { HealthResponse, isHealthy } from './health';

/** HTTP-Client für den Dienst-Check. Wirft außerhalb des 200+`ok`-Vertrags,
 *  damit die Ansicht nur zwischen Erfolg und Fehlerpfad unterscheidet. */
@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);

  check(): Observable<HealthResponse> {
    return this.http.get<unknown>('/api/health').pipe(
      map((body: unknown): HealthResponse => {
        if (!isHealthy(body)) {
          throw new Error('Unerwartete Health-Antwort');
        }
        return body;
      }),
    );
  }
}
