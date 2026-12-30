"""HTTP-API-Schicht von Roborock Local.

/api/health ist der reine Dienst-Check (AGENTS: „Healthcheck prüft den Dienst.
Zeige Geräteverbindung separat"): kein Gerät, kein Netz, keine Cloud.
Gerätekommunikation und Fachlogik bleiben leer bis C01 — dann entsteht derselbe
kleine Vertrag für Simulator und reales Gerät hinter dieser Schicht.
"""

from typing import Literal

from fastapi import FastAPI
from pydantic import BaseModel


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