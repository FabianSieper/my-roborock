"""Gerätevertrag (C01): /api/status + SimulatedRobot — Akzeptanzfälle 1 und 3.

Belege aus STATUS.md (C01 Rev 2):
- 200-Form `{mode, robot:{state, battery_percent}}`; Zyklus pro Abruf
  idle → cleaning → returning_home → charging mit Batterierichtung
  (−1/−1/+2/0, Clamp 0–100).
- Abbruch: jeder 5. Abruf → 503 `{mode, error}`; Zähler schreitet bei jedem
  Abruf fort (auch fehlschlagenden); der fehlschlagende Abruf lässt den Zyklus
  stehen; der 6. erholt sich.
- Zwei Instanzen haben unabhängige Zähler/Zustände.
- Modus: Default `simulator`; `device` → Startup-Fehler mit C02-Verweis;
  unbekannter Wert → Startup-Fehler (fail fast, kein stiller Fallback).
- Der Fail-fast greift beim tatsächlichen Modul-Start (Import von server.app),
  nicht nur bei resolve_mode() (Abschlussreview C01 R2-F3).
- Batteriebereich 0–100 steht im Vertrag selbst (Field-Beschränkung,
  Abschlussreview C01 R2-F4) — nicht nur im Simulator-Clamp.

Zustandsnamen und Batterie-Vokabular sind an python-roborock v7.42.4 gemappt
(`RoborockStateCode` idle/cleaning/returning_home/charging; `StatusV2.battery`
`int | None` — Belege und das None-Mapping stehen in `server/robot.py`). Die
Bibliothek selbst ist erst ab C02 Laufzeit-Dependency; der Abgleich-Test
gegen ihre Enums folgt dann.
"""

from collections.abc import Iterator

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError

from server.app import app, build_provider, get_provider, resolve_mode
from server.robot import RobotState, RobotStatus, RobotUnreachableError, SimulatedRobot


def _sequence(robot: SimulatedRobot, count: int) -> list[tuple[RobotState, int]]:
    """Liest `count` aufeinanderfolgende Statuspaare (Zustand, Batterie)."""
    observations: list[tuple[RobotState, int]] = []
    for _ in range(count):
        status = robot.status()
        observations.append((status.state, status.battery_percent))
    return observations


# --- Zyklus und Batterierichtung (Akzeptanzfall 1) ---------------------------


def test_cycle_advances_per_call_with_battery_direction() -> None:
    robot = SimulatedRobot()  # Initial idle/100
    assert _sequence(robot, 4) == [
        (RobotState.CLEANING, 99),
        (RobotState.RETURNING_HOME, 98),
        (RobotState.CHARGING, 100),
        (RobotState.IDLE, 100),
    ]


def test_initial_state_and_battery_are_constructor_parameters() -> None:
    robot = SimulatedRobot(initial_state=RobotState.CHARGING, initial_battery=42)
    # charging → idle: Batteriedelta 0, Zustand wechselt.
    assert _sequence(robot, 1) == [(RobotState.IDLE, 42)]


# --- Reproduzierbarer Abbruch (Akzeptanzfall 1) ------------------------------


def test_fifth_call_fails_and_sixth_recovers_without_cycle_advance() -> None:
    robot = SimulatedRobot()  # Default: Abbruch alle 5. Abrufe
    _sequence(robot, 4)  # Abrufe 1–4: cleaning bis idle
    with pytest.raises(RobotUnreachableError):
        robot.status()  # Abruf 5 → Abbruch, Zyklus steht
    # Abruf 6: erholt sich mit dem nächsten Zyklusschritt (idle → cleaning/99).
    assert _sequence(robot, 1) == [(RobotState.CLEANING, 99)]


def test_interrupt_counter_advances_on_failed_calls() -> None:
    robot = SimulatedRobot(interrupt_every=2)
    robot.status()  # Abruf 1 → ok
    with pytest.raises(RobotUnreachableError):
        robot.status()  # Abruf 2 → Abbruch
    robot.status()  # Abruf 3 → ok: Zähler ist über den Fehlschlag hinaus
    with pytest.raises(RobotUnreachableError):
        robot.status()  # Abruf 4 → erneut Abbruch (strikt periodisch)


def test_battery_clamps_at_zero_and_hundred() -> None:
    robot = SimulatedRobot(initial_battery=1)
    assert robot.status().battery_percent == 0  # cleaning: 1 − 1 → 0, nicht −1
    # 20 Abrufe ohne Abbruch (interrupt_every=0), damit der Clamp läuft.
    for _state, battery in _sequence(
        SimulatedRobot(initial_battery=100, interrupt_every=0), 20
    ):
        assert 0 <= battery <= 100


def test_two_instances_do_not_share_state() -> None:
    advanced = SimulatedRobot()
    _sequence(advanced, 2)  # advanced: cleaning → returning_home
    fresh = SimulatedRobot()
    assert _sequence(fresh, 1) == [(RobotState.CLEANING, 99)]  # unberührt


# --- Modus-Ehrlichkeit (Akzeptanzfall 3) -------------------------------------


def test_mode_defaults_to_simulator(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("ROBOROCK_MODE", raising=False)
    assert resolve_mode() == "simulator"


def test_device_mode_fails_fast_with_c02_reference(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("ROBOROCK_MODE", "device")
    with pytest.raises(RuntimeError, match="C02"):
        resolve_mode()


def test_device_mode_fails_fast_on_actual_start(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    """Abschlussreview C01 R2-F3: der Fail-fast kippt den echten Start.

    `server.app` baut den Provider beim Import (Modul-Ebene) — dieser Test
    weist nach, dass ROBOROCK_MODE=device dort kippt, nicht nur bei
    resolve_mode() direkt. Danach wird der Stand wiederhergestellt.
    """
    import importlib

    import server.app as app_module

    monkeypatch.setenv("ROBOROCK_MODE", "device")
    with pytest.raises(RuntimeError, match="C02"):
        importlib.reload(app_module)
    # Wiederherstellen: Env zurücksetzen, Modul frisch laden.
    monkeypatch.delenv("ROBOROCK_MODE", raising=False)
    importlib.reload(app_module)


def test_unknown_mode_fails_fast(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ROBOROCK_MODE", "wasserwerfer")
    with pytest.raises(RuntimeError, match="wasserwerfer"):
        resolve_mode()


def test_battery_range_is_enforced_in_the_contract() -> None:
    """Abschlussreview C01 R2-F4: 0–100 erzwingt der Vertrag selbst.

    Der Simulator clampet zwar, aber ein reales Gerät könnte still aus dem
    Raster fallen — pydantic-Validierung macht den Bruch laut (500 statt
    stiller Fehlwert).
    """
    assert RobotStatus(state=RobotState.IDLE, battery_percent=0).battery_percent == 0
    assert (
        RobotStatus(state=RobotState.IDLE, battery_percent=100).battery_percent == 100
    )
    with pytest.raises(ValidationError):
        RobotStatus(state=RobotState.IDLE, battery_percent=150)
    with pytest.raises(ValidationError):
        RobotStatus(state=RobotState.IDLE, battery_percent=-1)


def test_interrupt_interval_comes_from_env(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("ROBOROCK_SIMULATOR_INTERRUPT_EVERY", "2")
    provider = build_provider("simulator")
    assert isinstance(provider, SimulatedRobot)
    assert provider.interrupt_every == 2


# --- Endpunkt /api/status (Akzeptanzfälle 1 und 3) ---------------------------


@pytest.fixture
def client_with_fresh_robot() -> Iterator[TestClient]:
    """TestClient mit isoliertem Simulator pro Test (Dependency-Override)."""
    robot = SimulatedRobot()
    app.dependency_overrides[get_provider] = lambda: robot
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()


def test_endpoint_shape_and_mode_marker(client_with_fresh_robot: TestClient) -> None:
    response = client_with_fresh_robot.get("/api/status")
    assert response.status_code == 200
    assert response.json() == {
        "mode": "simulator",
        "robot": {"state": "cleaning", "battery_percent": 99},
    }


def test_endpoint_reports_unreachable_as_503_and_recovers(
    client_with_fresh_robot: TestClient,
) -> None:
    for _ in range(4):
        client_with_fresh_robot.get("/api/status")
    failed = client_with_fresh_robot.get("/api/status")
    assert failed.status_code == 503
    # Fehlerpfad behält den Modus — kein Fallback (Akzeptanzfall 3).
    assert failed.json() == {"mode": "simulator", "error": "robot_unreachable"}
    recovered = client_with_fresh_robot.get("/api/status")
    assert recovered.status_code == 200
    assert recovered.json()["robot"]["state"] == "cleaning"


def test_endpoint_needs_no_network(
    outgoing_sockets_blocked: None, client_with_fresh_robot: TestClient
) -> None:
    """Leitplanke: keine Cloud zur Laufzeit — auch der Geräteendpunkt
    arbeitet offline."""
    response = client_with_fresh_robot.get("/api/status")
    assert response.status_code == 200
