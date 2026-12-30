"""HTTP-API-Schicht von Roborock Local.

/api/health ist der reine Dienst-Check (AGENTS: „Healthcheck prüft den Dienst.
Zeige Geräteverbindung separat"): kein Gerät, kein Netz, keine Cloud.

/api/status ist der Gerätevertrag (C01): `RobotProvider` aus server/robot —
Simulator heute, reales Gerät ab C02 hinter demselben Protocol. Der Modus-
Marker steht in jedem Body (auch im 503), damit das Frontend die Kennzeichnung
auch im Fehlerfall persistieren kann.

Die gebaute Angular-App wird same-origin unter / ausgeliefert (B02): Catch-All
nach den /api-Routen, nur bei existierendem Dist, SPA-Fallback auf index.html.
"""

import os
from pathlib import Path
from typing import Literal

from fastapi import Depends, FastAPI
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel

from server.robot import (
    RobotMode,
    RobotProvider,
    RobotStatus,
    RobotUnreachableError,
    SimulatedRobot,
)

#: Repo-Root/web/dist/browser — deterministisch durch angular.json `outputPath: "dist"`.
DIST_DIR = Path(__file__).resolve().parent.parent / "web" / "dist" / "browser"


class Health(BaseModel):
    """Health-Vertrag: genau ein Schlüssel „status", Wert fest „ok".

    Literal erzwingt den Wert; die Schlüsselmenge hält Akzeptanzfall 2
    (kein device/mode-Feld im Health-Check) auch zur Laufzeit ein.
    """

    status: Literal["ok"] = "ok"


class RobotStatusResponse(BaseModel):
    """200-Form von /api/status: Modus-Marker + Roboter-Schnappschuss (C01).

    `mode` ist heute immer "simulator"; "device" folgt mit C02. Der Marker
    steht bewusst im Body, damit das Frontend das Badge auch bei 503 behalten
    kann (Akzeptanzfall 3: kein Fallback).
    """

    mode: RobotMode
    robot: RobotStatus


class RobotErrorResponse(BaseModel):
    """503-Form von /api/status: Modus-Marker bleibt stehen, ehrlicher Fehler."""

    mode: RobotMode
    error: Literal["robot_unreachable"]


def resolve_mode() -> RobotMode:
    """Liest ROBOROCK_MODE; kippt beim Start auf unbekannte Werte (fail fast).

    Gültigmenge heute ist {simulator}: „device" ist bekannt-but-unimplementiert
    und verweist auf C02, statt stillschweigend zu fallBacken (Planreview
    C01 R2-F3). Kein stiller Default bei fremden Werten — Ehrlichkeit vor
    Bequemlichkeit.
    """
    raw = os.environ.get("ROBOROCK_MODE", "simulator")
    if raw == "simulator":
        return "simulator"
    if raw == "device":
        raise RuntimeError(
            "ROBOROCK_MODE=device ist bekannt, folgt aber mit C02 (reales Gerät)."
        )
    raise RuntimeError(
        f"Unbekannter ROBOROCK_MODE {raw!r} — gültig: simulator, device."
    )


def build_provider(mode: RobotMode) -> RobotProvider:
    """Baut den Provider für `mode`; Abbruchintervall kommt aus der Env."""
    if mode == "simulator":
        return SimulatedRobot(
            interrupt_every=int(
                os.environ.get("ROBOROCK_SIMULATOR_INTERRUPT_EVERY", "5")
            )
        )
    # C02-Verweis auch hier (Abschlussreview C01 R2-F4): resolve_mode wirft
    # heute zuerst, aber die Meldung am Ort soll für sich stimmen.
    raise RuntimeError(
        f"Kein Provider für Modus {mode!r} — folgt mit C02 (reales Gerät)."
    )


def get_provider() -> RobotProvider:
    """Dependency-Zugang: Tests override'n mit einer frischen Instanz pro Test."""
    return provider


#: Modul-leveler Provider — invalid mode kippt beim Import (Start) durch.
provider: RobotProvider = build_provider(resolve_mode())


app = FastAPI(title="Roborock Local")


@app.get("/api/health", response_model=Health)
def health() -> Health:
    return Health()


@app.get("/api/status", response_model=RobotStatusResponse)
def robot_status(
    provider: RobotProvider = Depends(get_provider),
) -> RobotStatusResponse | JSONResponse:
    """Roboter-Zustand (C01).

    200: `{mode, robot:{state, battery_percent}}`. 503: `{mode, error}` bei
    Verbindungsverlust — der Modus bleibt erhalten (kein Fallback). Frontend-
    Regel spiegelt B02: alles außer 200 + gültigem Body landet im Fehlerpfad.
    """
    try:
        status = provider.status()
    except RobotUnreachableError:
        return JSONResponse(
            RobotErrorResponse(
                mode=provider.mode, error="robot_unreachable"
            ).model_dump(),
            status_code=503,
        )
    return RobotStatusResponse(mode=provider.mode, robot=status)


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

    # response_model=None: die Route liefert bewusst FileResponse/JSONResponse
    # direkt (SPA-Fallback + Assets); kein Pydantic-Modell aus der Annotation.
    @app.get("/{spa_path:path}", include_in_schema=False, response_model=None)
    def spa_or_asset(spa_path: str) -> FileResponse | JSONResponse:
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
