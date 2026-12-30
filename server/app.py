"""HTTP-API-Schicht von Roborock Local.

/api/health ist der reine Dienst-Check (AGENTS: „Healthcheck prüft den Dienst.
Zeige Geräteverbindung separat"): kein Gerät, kein Netz, keine Cloud.
Gerätekommunikation und Fachlogik bleiben leer bis C01 — dann entsteht derselbe
kleine Vertrag für Simulator und reales Gerät hinter dieser Schicht.

Die gebaute Angular-App wird same-origin unter / ausgeliefert (B02): Catch-All
nach den /api-Routen, nur bei existierendem Dist, SPA-Fallback auf index.html.
"""

from pathlib import Path
from typing import Literal

from fastapi import FastAPI
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

#: Repo-Root/web/dist/browser — deterministisch durch angular.json `outputPath: "dist"`.
DIST_DIR = Path(__file__).resolve().parent.parent / "web" / "dist" / "browser"


class Health(BaseModel):
    """Health-Vertrag: genau ein Schlüssel „status", Wert fest „ok".

    Literal erzwingt den Wert; die Schlüsselmenge hält Akzeptanzfall 2
    (kein device/mode-Feld im Health-Check) auch zur Laufzeit ein.
    """

    status: Literal["ok"] = "ok"


app = FastAPI(title="Roborock Local")


@app.get("/api/health", response_model=Health)
def health() -> Health:
    return Health()


def mount_frontend(app: FastAPI, dist_dir: Path) -> None:
    """Liefert die gebaute Angular-App unter / aus — nur wenn der Dist existiert.

    Bewusst testbar getrennt (Planreview-B02 F1): ein frischer Klon ohne
    `npm run build` bleibt importierbar, statt beim Mount zu kippen.
    Aufruf NACH den /api-Routen: die Catch-All würde sonst /api/health verschlucken.
    """
    if not dist_dir.is_dir():
        return

    dist_root = dist_dir.resolve()
    index_html = dist_root / "index.html"

    @app.get("/{spa_path:path}", include_in_schema=False)
    def spa_or_asset(spa_path: str):
        # Unbekannte /api-Pfade sind API-Fragen, keine SPA-Routen: ehrliches 404
        # statt index.html (Abschlussreview B02, Reviewer 2 F5).
        if spa_path == "api" or spa_path.startswith("api/"):
            return JSONResponse({"detail": "Not Found"}, status_code=404)
        # Dist kann nach dem Mount fehlen (z. B. rm -rf im laufenden Betrieb,
        # beobachtet im uvicorn-Log): ehrliches 404 statt Crash auf index.html.
        if not index_html.is_file():
            return JSONResponse({"detail": "Not Found"}, status_code=404)
        candidate = (dist_root / spa_path).resolve()
        if spa_path and candidate.is_file() and candidate.is_relative_to(dist_root):
            return FileResponse(candidate)
        return FileResponse(index_html)  # SPA-Fallback für Deep Links


mount_frontend(app, DIST_DIR)