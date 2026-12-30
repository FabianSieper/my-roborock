"""Macht die Repo-Wurzel importierbar (`server`), damit pytest sie findet.

Explizit statt implizit: Pytest prependet das Verzeichnis des Root-Conftests
zwar automatisch, aber nur implizit — dieser Insert macht den Mechanismus
sichtbar und übersteht Umzüge der Tests. (`tests/` ist kein Paket.)
"""

import sys
from pathlib import Path

_ROOT = str(Path(__file__).resolve().parent)
if _ROOT not in sys.path:
    sys.path.insert(0, _ROOT)