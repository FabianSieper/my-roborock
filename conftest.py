"""Macht die Repo-Wurzel importierbar (`server`), damit pytest sie findet.

Explizit statt implizit: Pytest prependet das Verzeichnis des Root-Conftests
zwar automatisch, aber nur implizit — dieser Insert macht den Mechanismus
sichtbar und übersteht Umzüge der Tests. (`tests/` ist kein Paket.)

Zusätzlich: das Socket-Block-Fixture lebt hier, damit Health- (B01) und
Geräte-Test (C01) dieselbe Leitplanke-Prüfung („kein Cloud-Connect zur
Laufzeit") teilen — eine Definition statt zwei Kopien.
"""

import socket
import sys
from pathlib import Path
from typing import Any, NoReturn

import pytest

_ROOT = str(Path(__file__).resolve().parent)
if _ROOT not in sys.path:
    sys.path.insert(0, _ROOT)


@pytest.fixture
def outgoing_sockets_blocked(monkeypatch: pytest.MonkeyPatch) -> None:
    """Blockt ausgehende TCP-Connect-Pfade (`socket.connect`/`create_connection`).

    Damit ist die Leitplanke „keine Cloud zur Laufzeit" im Test prüfbar statt
    angenommen: ein Endpunkt, der nach außen connectet, fällt hier auf.
    Grenze: TestClient öffnet ohnehin keine Sockets (in-process), und DNS
    (`getaddrinfo`) bleibt offen — bei C01 mit einem echten outbound-Client
    nachschärfen. Der stärkere Beleg ist der Uvicorn-Smoke (echter Server).
    """

    def blocked(*args: Any, **kwargs: Any) -> NoReturn:
        raise AssertionError("Ausgehende Netzwerkverbindung im Test")

    monkeypatch.setattr(socket.socket, "connect", blocked)
    monkeypatch.setattr(socket, "create_connection", blocked)
