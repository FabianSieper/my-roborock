# Datenwege für Status und Karte (A01)

Stand: 2026-12-30. Aufgabe A01: je einen konkreten Datenweg für Status und Karte mit
Quelle und Revision belegen; direktes LAN / Broker / Cloud unterscheiden.

## Quellen und Revisionen

Forschungsklone in `.references/` (per .gitignore ausgeschlossen, nicht Teil des Builds):

| Projekt | Revision | Stand | Pfad |
|---|---|---|---|
| python-roborock (v7.42.4) | 83980b07acd0619f90933ab9a301c54c8b4503c4 | 2026-12-30 | `.references/python-roborock` |
| local_roborock_server | d8f2f3f5e1ec5317c68edd642da29968e5b378c2 | 2026-12-17 | `.references/local_roborock_server` |

Klassifikationen in diesem Dokument:
- **LAN** — direktes LAN zum Roboter, ohne Herstellerdienst.
- **Broker** — MQTT-Broker nötig; Cloud-Broker (rrIoT) oder lokaler Ersatz möglich.
- **Cloud** — Hersteller-Cloud nötig.

## Weg Status

Klassifikation pro Protokollfamilie. `device_manager.py:235-275` (`match device.pv`) entscheidet
den Kanal: nur V1 erhält `create_v1_channel` (lokal-preferiert); A01 und B01 erhalten nur MQTT-Kanäle.

| Weg | Familie | Befehl / Quelle | Klassifikation |
|---|---|---|---|
| S1 | V1 | `get_status` über `LocalChannel` (TCP 58867, AES mit local_key) — bevorzugter Weg | LAN |
| S2 | V1 | `get_status` über MQTT — Rückfall | Broker (Cloud-Broker aus rriot) |
| S3 | B01/A01 | Status/Werte nur über MQTT-Kanal (B01: Tuya-DPS, A01: `query_values()`/`set_value()`) | Cloud — kein LAN-Kanal in python-roborock |

Belege (python-roborock@83980b0):
- Kanalwahl pro Familie: `roborock/devices/device_manager.py:235-275` (V1 → `create_v1_channel`
  Zeile 241; A01 → `create_mqtt_channel` Zeile 257; B01 → MQTT-Kanal + Q10/Q7-Wrap Zeilen 260-275).
- `StatusTrait` nutzt `RoborockCommand.GET_STATUS`: `roborock/devices/traits/v1/status.py:97`;
  Befehlname `get_status`: `roborock/roborock_typing.py:137`.
- `V1Channel.rpc_channel` bevorzugt lokal mit MQTT-Rückfall:
  `roborock/devices/rpc/v1_channel.py:267-282` (`rpc_channel`), `_create_local_rpc_strategy`: 306-315.
- `is_connected = is_mqtt_connected or is_local_connected`: `v1_channel.py:246-254`.
- `LocalChannel`: TCP-Port 58867, AES-Encoder/Decoder mit `local_key` und Nonce-Verhandlung:
  `roborock/devices/transport/local_channel.py:18` (`_PORT = 58867`), 53-87.
- A01-Weg (`query_values`/`set_value` statt `get_status`): `README.md:79`.
- Anmeldung/`local_key` einmalig über Cloud (`RoborockApiClient`): `roborock/devices/README.md:11`.
  **Auswirkung:** Einrichtung braucht einmal Internet; ein LAN-Statusweg (S1) existiert nur für V1-Geräte.

## Weg Karte

Der Kartenweg in python-roborock ist MQTT-only und damit Cloud. Ein echter LAN-Kartenweg existiert
nur über local_roborock_server (lokaler Broker). Raum-IDs sind in beiden Quellen sichtbar.

| Weg | Quelle | Befehl / Beleg | Klassifikation |
|---|---|---|---|
| K1a | python-roborock (V1) | `get_map_v1` über `map_rpc_channel` — nur MQTT-Strategie | Cloud (rrIoT-Broker) |
| K1b | python-roborock (B01/Q10) | Karten-Push über MQTT-DPS (`REQUEST_DPS`) | Cloud (rrIoT-Broker) |
| K2 | python-roborock | `get_room_mapping` (Raum-IDs); Raumnamen über Cloud-Web-API | IDs: Kanal des Geräts; Namen: Cloud |
| K3 | local_roborock_server | Lokaler MQTT-Broker + Snapshot-Store (`get_map_v1`-Antwort, Protokoll 301) | LAN (mit DNS-Umleitung + Onboarding) |

Belege python-roborock@83980b0:
- **K1a**: `MapContentTrait` nutzt `RoborockCommand.GET_MAP_V1`:
  `roborock/devices/traits/v1/map_content.py:98-102`; Befehlname: `roborock_typing.py:112`.
  **Kartenweg ist MQTT-only**: `V1Channel.map_rpc_channel` baut nur
  `_create_mqtt_rpc_strategy(decoder)`: `roborock/devices/rpc/v1_channel.py:293-297`.
  Es gibt keinen lokalen Kartenstrategiezweig.
- **K1b**: Q10-Karte per `B01_Q10_DP.REQUEST_DPS` über den MQTT-Kanal:
  `roborock/devices/traits/b01/q10/map.py:113-120`; Kanal umwickelt MQTT: `device_manager.py:260-265`.
  Q7 nutzt `Q7MapRpcChannel` mit `subscribe_map_pushes`:
  `roborock/devices/rpc/b01_q7_channel.py:56`, Aufruf in `traits/b01/q7/__init__.py:88`.
- Parsing zu PNG + `MapData`: `roborock/map/map_parser.py` (`MapParser`), genutzt in
  `map_content.py:12,73-81` (`image_content`, `map_data`).
- Raum-IDs: `RoomsTrait` nutzt `GET_ROOM_MAPPING`: `roborock/devices/traits/v1/rooms.py:84`;
  `segment_id → iot_id`-Abbildung: `rooms.py:22-27,56-78`; Raum-IDs 1–31 im Parser:
  `roborock/map/map_parser.py:150` (`range(1, 32)`). Raumnamen kommen aus der Cloud-Web-API
  (`UserWebApiClient`-Import in `rooms.py:10`) — **Namen = Cloud**.
- Mehrere Karten: `MapsTrait` nutzt `GET_MULTI_MAPS_LIST` / `LOAD_MULTI_MAP`:
  `roborock/devices/traits/v1/maps.py:55,84`; aktive Karte aus `StatusTrait.current_map`: `maps.py:67-70`.
- Raum-/Zonen-Reinigungsbefehle existieren: `app_segment_clean`, `app_zoned_clean`
  (`roborock_typing.py:31,59`).

Belege local_roborock_server@d8f2f3f (K3):
- Zwei Cloud-Boundaries, die sein Server löst: „Cloud-locked maps" und „Cloud health checks"
  (Roboter startet bei unerreichbarer Cloud die Netzwerkschnittstelle neu): `README.md:31-32`.
- Server betreibt HTTPS + MQTT lokal; Roboter verbindet sich per DNS-Umleitung statt Cloud: `README.md:36`.
- „Local map streaming: Live maps and room cleanups work without cloud access": `README.md:42`.
- Kartenbeleg im Code: `device_snapshot_store.record_map` verarbeitet `get_map_v1`-Antwort
  (Protokoll 301), entschlüsselt zu Kartenbytes + Roboter-/Laderposition:
  `src/roborock_local_server/bundled_backend/shared/device_snapshot_store.py:369-395`;
  Kartenpersistenz `{duid}.map`: 223; `get_room_mapping`-Antwort: 333.
- `last_known`-Endpunkt liefert letzte Karte als Base64 (`?map=1`):
  `src/roborock_local_server/bundled_backend/https_server/routes/user/devices/last_known.py:25,33`.
- **Grenzen**: LAN-Betrieb hängt an lokaler DNS-Umschreibung, SSL-Zertifikat und Onboarding-Rechner
  (`README.md:60-63`); ohne als Cloud erreichbaren Endpunkt könnte der Roboter sein Netzwerk bei
  der Erreichbarkeitsprüfung neu starten (`README.md:31-32`). Kompatibilität: die meisten Roboter
  inkl. v2-Protokoll; die Entry-Level-Q-Serie (Q7) wird wegen Zertifikatprüfung **nicht** unterstützt:
  `README.md:52-54`. Lizenz: MIT (`README.md:127-129`).

## Klassifikation zusammengefasst

- **Status**: LAN-Statusweg nur für V1-Geräte belegt (S1). B01/A01: Cloud-MQTT (S3); dort ist LAN
  nur über einen lokalen Broker-Ersatz erreichbar. Einmalige Cloud-Anmeldung für `local_key`/Token
  gilt für alle Familien.
- **Karte**: python-roborock = Cloud/Broker (K1a/K1b, MQTT-only). LAN-Kartenweg nur via
  local_roborock_server (K3, mit DNS-Umleitung + Onboarding, Q7 nicht unterstützt; Qrevo Pro
  getestet mit ✅ und Firmware 02.15.26: `docs/tested_vacuums.md:158`).
- **Raumnamen**: Cloud-Web-API (K2) — im LAN-Betrieb ohne Ersatz offen zu kennzeichnen.
- **Zuordnung für Fabians Gerät (Qrevo Pro, App 4.78.02)**: Qrevo Pro ist direkt benannt:
  `ROBOROCK_QREVO_PRO = "roborock.vacuum.a101"` (`roborock/const.py:54`); `a101` gehört zu
  PEARLS (`roborock/data/code_mappings.py:216`); Qrevo-Modelle laufen in den V1-Trait-Tests
  (`tests/devices/traits/v1/test_status.py:127,136`) → Status/Steuerung über
  S1 (LAN, TCP 58867, local_key). Karte: K1a (Cloud/Broker) oder K3 (local_roborock_server,
  Qrevo Pro getestet: `docs/tested_vacuums.md:158` ✅). Ob die Firmware `get_map_v1` auf dem
  LocalChannel beantwortet, bleibt offene Gerätefrage (C03).

## Offene Punkte (unbelegt)

1. **Protokollfamilie bestätigt (Qrevo Pro = V1)**: LAN-Statusweg S1 gilt; welcher Kartenweg trägt
   (K1a vs. K3) ist A02-Entscheidung. Firmware-Version des Roboters noch unbestätigt (App 4.78.02
   genannt); Q7-Ausnahme von local_roborock_server entfällt für dieses Gerät.
2. Ob die Firmware `get_map_v1` doch auf dem LocalChannel beantwortet (ältere miio-Ära: ja),
   ist in v7.42.4 **nicht belegt** — der Kartencode-Weg ist dort MQTT-only. Gerätefrage in C03.
3. „Cloud health check" (Netzwerk-Neustarts ohne Cloud): modellabhängig, in beiden Quellen nur
   dokumentiert, nicht am eigenen Gerät geprüft.

## Reproduzierbare Quellenprüfung

```sh
git -C .references/python-roborock rev-parse HEAD        # 83980b07acd0...
git -C .references/local_roborock_server rev-parse HEAD  # d8f2f3f5e1ec...
grep -n "_PORT" .references/python-roborock/roborock/devices/transport/local_channel.py
grep -n "GET_STATUS\|GET_MAP_V1\|GET_ROOM_MAPPING" .references/python-roborock/roborock/roborock_typing.py
sed -n '267,297p' .references/python-roborock/roborock/devices/rpc/v1_channel.py
grep -n "get_map_v1\|get_room_mapping" .references/local_roborock_server/src/roborock_local_server/bundled_backend/shared/device_snapshot_store.py
grep -n "QREVO_PRO" .references/python-roborock/roborock/const.py
grep -n "QRevo Pro" .references/local_roborock_server/docs/tested_vacuums.md
```

## Auswirkung auf den Entwurf (Folgeschritte)

- **Status/Steuerung**: Fabians Gerät (Qrevo Pro) ist V1 → eigener LAN-Client (LocalChannel-Stil,
  TCP 58867, AES mit local_key) ist der erste Weg (S1). Einmalige Cloud-Anmeldung für local_key
  bleibt nötig (Einrichtung), laufender Betrieb kann LAN-only sein.
- **Karte**: Architekturentscheidung in A02 — Angleichung an local_roborock_server (MIT,
  Candidate für Codeübernahme, Qrevo Pro getestet: `docs/tested_vacuums.md:158`) vs. eigener
  MQTT-only-Weg vs. Karte erst nach Geräteprüfung (C03: beantwortet die Firmware `get_map_v1`
  doch lokal?).
- **Nutzerangaben received**: Qrevo Pro, App 4.78.02, Pi 4/5 mit Raspberry Pi OS 64-bit
  (bestätigt Annahme linux/arm64), Roboter im WLAN. Firmware des Roboters noch offen.