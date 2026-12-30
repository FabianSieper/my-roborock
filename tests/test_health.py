"""Vertrag von /api/health: antwortet ohne Gerät und ohne Netz.

Belege für die Akzeptanzfälle aus STATUS.md (B01):
- 200 + {"status": "ok"} ohne Roboter, ohne Geräteanmeldung, mit blockierten Sockets.
- Schlüsselmenge genau {"status"} — kein Gerätezustand im Health-Check.
"""

import socket

import pytest
from fastapi.testclient import TestClient

from server.app import app


@pytest.fixture
def outgoing_sockets_blocked(monkeypatch):
    """Blockt ausgehende TCP-Connect-Pfade (`socket.connect`/`create_connection`).

    Damit ist die Leitplanke „keine Cloud zur Laufzeit" im Test prüfbar statt
    angenommen: ein Health-Check, der nach außen connectet, fällt hier auf.
    Grenze: TestClient öffnet ohnehin keine Sockets (in-process), und DNS
    (`getaddrinfo`) bleibt offen — bei C01 mit einem echten outbound-Client
    nachschärfen. Der stärkere Beleg ist der Uvicorn-Smoke (echter Server).
    """

    def blocked(*args, **kwargs):
        raise AssertionError("Ausgehende Netzwerkverbindung im Health-Test")

    monkeypatch.setattr(socket.socket, "connect", blocked)
    monkeypatch.setattr(socket, "create_connection", blocked)


def test_health_returns_ok_without_robot_and_network(outgoing_sockets_blocked):
    with TestClient(app) as client:
        response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_health_contains_no_device_state():
    with TestClient(app) as client:
        response = client.get("/api/health")
    assert set(response.json()) == {"status"}