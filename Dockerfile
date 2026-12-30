# Mehrstufig: Stage 1 baut die Angular-App, Stage 2 liefert nur Python + statische Dateien.
# Zielarchitektur: linux/arm64 (Pi 4/5, Raspberry Pi OS 64-bit).

FROM node:22-slim AS webbuild
WORKDIR /web
# Nur Manifeste kopieren, damit npm ci gecacht wird, solange sich der Quellcode ändert.
COPY web/package.json web/package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY web/ ./
RUN npm run build

FROM python:3.11-slim
WORKDIR /app
# Image-Tag (compose.yaml): roborock-local:latest — fest, unabhängig vom
# Clone-Verzeichnis (Existenz-Check in task run + README save/load pinnen darauf).
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
# uv in fester Version für reproduzierbares `uv sync --frozen`.
RUN pip install --no-cache-dir uv==0.13.4
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev --no-install-project
COPY server ./server
COPY --from=webbuild /web/dist/browser ./web/dist/browser
EXPOSE 8000
# Kein Node-Entwicklungsserver im Laufzeitimage; Auslieferung über denselben Dienst.
# Direkt .venv/bin/uvicorn statt `uv run`: `uv run` würde zur Laufzeit erneut
# synct (inkl. Dev-Gruppe) und damit Internet brauchen — Pi-Start ohne Netz
# (E02) bricht sonst. --no-dev-Venv kommt fertig aus Stage 2. Bonus: uvicorn ist
# PID 1 und empfängt SIGTERM direkt (sauberes `down`).
CMD ["/app/.venv/bin/uvicorn", "server.app:app", "--host", "0.0.0.0", "--port", "8000"]