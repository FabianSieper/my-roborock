"""Geräte-Vertrag (C01): `RobotProvider` + `SimulatedRobot`.

Kleine Kapsel, hinter der Simulator (heute) und reales Gerät (ab C02) gleich
sitzen (AGENTS: „Kapsle Simulator und reales Gerät hinter demselben kleinen
Vertrag. Simulator explizit kennzeichnen, nie automatisch bei Verbindungs-
fehlern aktivieren.").

Eine Datei statt eines Pakets: für `status()` allein rechtfertigt das noch
keinen Aufsplitter (Planreview C01 R1-F3). Befehle kommen mit D01/F-ID, die
Karte mit C03 als eigener `MapProvider` (docs/architektur.md) — hier bleibt
die vorsorgliche Abstraktion aus.

Vokabular-Belege (python-roborock v7.42.4, `.references/`):
- Zustände: `RoborockStateCode` (`data/v1/v1_code_mappings.py:449–465`) —
  idle, cleaning, returning_home, charging. Der Zyklus nutzt vier davon;
  starting/docking/paused und der Rest folgen mit der Gerätearbeit.
- Batterie: `StatusV2.battery` ist `int | None` (`data/v1/v1_containers.py:118`).
  Der Vertrag mappt auf `battery_percent: int` (0–100); das None-Mapping des
  echten Geräts ist eine C02-Entscheidung (offen: „–" anzeigen oder letzten
  Wert halten). `SimulatedRobot` liefert nie None.
Die Bibliothek selbst ist erst ab C02 Laufzeit-Dependency; der Abgleich-Test
gegen ihre Enums folgt dann.
"""

from enum import StrEnum
from typing import Literal, Protocol

from pydantic import BaseModel, Field

#: Modus-Marker im Vertrag — heute gültig nur "simulator" ("device" ab C02).
RobotMode = Literal["simulator", "device"]


class RobotState(StrEnum):
    """Gerätezustand — Teilmenge von `RoborockStateCode`, keine erfundenen Namen."""

    IDLE = "idle"
    CLEANING = "cleaning"
    RETURNING_HOME = "returning_home"
    CHARGING = "charging"


#: Zyklus-Reihenfolge; nach charging ist idle (Gerät wieder bereit an der Basis).
_NEXT_STATE = {
    RobotState.IDLE: RobotState.CLEANING,
    RobotState.CLEANING: RobotState.RETURNING_HOME,
    RobotState.RETURNING_HOME: RobotState.CHARGING,
    RobotState.CHARGING: RobotState.IDLE,
}

#: Batteriedelta je Zyklusschritt (Prozent pro Abruf): verbrauchen, laden.
_BATTERY_DELTA = {
    RobotState.IDLE: 0,
    RobotState.CLEANING: -1,
    RobotState.RETURNING_HOME: -1,
    RobotState.CHARGING: +2,
}


class RobotStatus(BaseModel):
    """Status-Schnappschuss. `battery_percent`: 0–100 — Bereich steht im
    Vertrag (Abschlussreview C01 R2-F4), nicht nur im Simulator-Clamp: ein
    reales Gerät könnte sonst still aus dem Raster fallen. Simulator nie
    None; echtes Gerät kann `None` liefern (C02 mappt dann; siehe Modul-Doku)."""

    state: RobotState
    battery_percent: int = Field(ge=0, le=100)


class RobotUnreachableError(RuntimeError):
    """Verbindungsabbruch — reproduzierbarer Stellvertreter für ein stummes Gerät."""


class RobotProvider(Protocol):
    """Der kleine Vertrag: Modus-Marker + `status()`. Befehle ab D01, Karte ab C03."""

    mode: RobotMode

    def status(self) -> RobotStatus:
        """Aktueller Stand; wirft `RobotUnreachableError` bei Verbindungsverlust."""


def _clamp(value: int) -> int:
    return max(0, min(100, value))


class SimulatedRobot:
    """Deterministischer Simulator: schreitet pro Abruf fort, keine Wanduhr,
    kein Thread.

    Initialzustand, Batterie und Abbruchintervall sind Konstruktionsparameter
    (Planreview C01 R1-F2): Tests pinnen Grenzen direkt, Env-Var nur für den
    Betrieb. `interrupt_every < 1` heißt nie unterbrechen (Clamp-Lauf im Test).
    Der Zähler schreitet bei jedem Abruf fort — auch bei fehlschlagenden
    (strikt periodisch). Der fehlschlagende Abruf lässt den Zyklus stehen:
    beim stummen Gerät ist der Innenzustand unbekannt.
    """

    def __init__(
        self,
        initial_state: RobotState = RobotState.IDLE,
        initial_battery: int = 100,
        interrupt_every: int = 5,
    ) -> None:
        self.mode: RobotMode = "simulator"
        self.interrupt_every = interrupt_every
        self._state = initial_state
        self._battery = _clamp(initial_battery)
        self._calls = 0

    def status(self) -> RobotStatus:
        self._calls += 1
        if self.interrupt_every > 0 and self._calls % self.interrupt_every == 0:
            raise RobotUnreachableError(
                f"Simulierter Verbindungsabbruch (Abruf {self._calls}, "
                f"alle {self.interrupt_every})."
            )
        self._state = _NEXT_STATE[self._state]
        self._battery = _clamp(self._battery + _BATTERY_DELTA[self._state])
        return RobotStatus(state=self._state, battery_percent=self._battery)
