"""Mount-Logik der Angular-App (B02.2, Planreview-Befund F1).

Belege:
- Mount nur bei existierendem Dist — frischer Klon ohne `npm run build` bleibt
  importierbar (pytest grün ohne Artefakte; Starlette-`check_dir`-Falle).
- Registrierung NACH den /api-Routen — `/api/health` wird nicht verschluckt.
- SPA-Fallback: unbekannte GET-Pfade erhalten index.html (Deep Links).
- Assets werden ausgeliefert; Pfad-Traversal bleibt im Dist-Verzeichnis.
"""

from pathlib import Path

from fastapi import FastAPI
from fastapi.testclient import TestClient

from server.app import DIST_DIR, Health, app, mount_frontend


def _minimal_app_with_health() -> FastAPI:
    test_app = FastAPI()

    @test_app.get("/api/health", response_model=Health)
    def health() -> Health:
        return Health()

    return test_app


def test_mount_skips_missing_dist(tmp_path: Path) -> None:
    """Ohne Dist-Verzeichnis kein Mount, kein Crash — Frisch-Klon-Fall."""
    test_app = _minimal_app_with_health()
    mount_frontend(test_app, tmp_path / "nicht-vorhanden")
    with TestClient(test_app) as client:
        assert client.get("/").status_code == 404
        assert client.get("/api/health").json() == {"status": "ok"}


def test_serves_index_health_spa_fallback_and_assets(tmp_path: Path) -> None:
    dist = tmp_path / "browser"
    dist.mkdir()
    (dist / "index.html").write_text("<app-root></app-root>")
    (dist / "main.js").write_text("console.log(1)")

    test_app = _minimal_app_with_health()
    mount_frontend(test_app, dist)

    with TestClient(test_app) as client:
        root = client.get("/")
        assert root.status_code == 200
        assert "<app-root>" in root.text

        # /api/health bleibt erreichbar (Mount Order nach den API-Routen).
        assert client.get("/api/health").json() == {"status": "ok"}

        # SPA-Fallback: unbekannter Pfad -> index.html.
        deep_link = client.get("/karte")
        assert deep_link.status_code == 200
        assert "<app-root>" in deep_link.text

        # Assets direkt.
        asset = client.get("/main.js")
        assert asset.status_code == 200
        assert "console.log" in asset.text

        # Traversal bleibt im Dist (fällt auf den Fallback zurück).
        traversal = client.get("/../../etc/passwd")
        assert traversal.status_code == 200
        assert "<app-root>" in traversal.text

        # Unbekannte /api-Pfade bleiben API-Fehler (404), keine SPA-Antwort.
        api_unknown = client.get("/api/irgendwas")
        assert api_unknown.status_code == 404

        # Dist-Verzeichnis existiert, aber index.html fehlt (z. B. rm -rf im
        # laufenden Betrieb): ehrliches 404 statt Crash (uvicorn-Log-Beobachtung).
        (dist / "index.html").unlink()
        assert client.get("/").status_code == 404
        (dist / "index.html").write_text("<app-root></app-root>")
        assert client.get("/").status_code == 200


def test_real_app_serves_frontend_when_built() -> None:
    """Echte App: mit Build liefert / die App, ohne Build 404 (kein Crash)."""
    with TestClient(app) as client:
        if DIST_DIR.exists():
            assert client.get("/").status_code == 200
            assert "<app-root>" in client.get("/").text
        else:
            assert client.get("/").status_code == 404
        assert client.get("/api/health").json() == {"status": "ok"}
