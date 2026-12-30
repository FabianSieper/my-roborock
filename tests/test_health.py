"""Vertrag von /api/health: antwortet ohne Gerät und ohne Netz.

Belege für die Akzeptanzfälle aus STATUS.md (B01):
- 200 + {"status": "ok"} ohne Roboter, ohne Geräteanmeldung, mit blockierten Sockets.
- Schlüsselmenge genau {"status"} — kein Gerätezustand im Health-Check.
"""

from fastapi.testclient import TestClient

from server.app import app


def test_health_returns_ok_without_robot_and_network(
    outgoing_sockets_blocked: None,
) -> None:
    with TestClient(app) as client:
        response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_health_contains_no_device_state() -> None:
    with TestClient(app) as client:
        response = client.get("/api/health")
    assert set(response.json()) == {"status"}
