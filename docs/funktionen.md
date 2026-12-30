# Roborock Local · Funktionsliste Qrevo Pro (A03)

Erfasst am 2026-12-30 gegen `python-roborock` v7.42.4 (`.references/python-roborock` @ 83980b0),
`local_roborock_server` (`.references/local_roborock_server` @ d8f2f3f) und die Roborock-App-Doku
(Qrevo Pro, App 4.78.02). Setzt F01–F13 aus STATUS.md fort.

## Methode

Jede Funktion nennt:

1. **Beleg** mit Code-Stelle **und Gate-Ebene**: existiert ein Trait nur statisch, ist es
   runtime-gegated (`requires_feature` = Feature-Bits aus `APP_GET_INIT_STATUS`, bzw.
   `requires_dock_features` = Dock-Typ aus dem **Geräte-Status**, runtime und per LAN discoverbar —
   `_dock_type()` liest `status.dock_type`, `traits/v1/__init__.py:379-405`), oder Modell-belegt über
   `PRODUCT_FEATURE_MAP`/`PEARL_FEATURES` (`device_features.py:191,233`; a101 → PEARLS,
   `code_mappings.py:216`)?
2. **Weg** nach A01-Klassifikation: **LAN** (S1, LocalChannel), **Broker** oder **Cloud**.
3. **Ehrliche Kennzeichnung**: „unklar" = runtime-Gating ohne Gerätetest; „Lücke" = ohne
   Cloud/LAN nicht erreichbar; „nicht unterstützt" nur mit Modellbeleg.

Grundregel: Ein Trait auf dem Gerät ≠ eine Geräteeigenschaft. `PropertiesApi` führt 13 Traits
immer (`traits/v1/__init__.py:175-188`), optionale Traits werden erst in `discover_features()`
angelegt (`traits/v1/__init__.py:296-327`).

## Neue Funktionen F14–F34

| ID | Funktion | Abnahmekriterium | Beleg (Stelle · Gate-Ebene) | Weg | Status |
|----|----------|------------------|------------------------------|-----|--------|
| F14 | Wischtrocknung (Mop-Trocknung) | Trocknung ein-/ausschalten, Start/Stop; Dock-Zustand sichtbar | `mop_dryer.py:11,26,33-49` · Dock-Gate (`_supports_mop_dryer`); App-Doku „Warm Air Drying" | LAN | unklar (Dock-Typ runtime) |
| F15 | Wischbezug-Wäsche (Wash-Towel-Modus) | Modus wählen, Wäsche starten/stoppen | `wash_towel_mode.py:13,22,43-53` · Dock-Gate; App-Doku „Hot Water Mop Washing" | LAN | unklar (Dock-Gate) |
| F16 | Smart-Wash-Parameter | Wischparameter des Dock-Waschzyklus einstellen | `smart_wash_params.py:9,18` · Dock-Gate | LAN | unklar (Dock-Gate) |
| F17 | Automatische Staubentleerung | Entleerung starten/stoppen, Frequenz und Modus wählen | `dust_collection.py:13,41,52-66`; `dust_collection_mode.py:17` (Gerät + Dock) · Dock-Gate; App-Doku „Auto Dust Emptying" | LAN | unklar (Dock-Gate) |
| F18 | Kindersicherung | Sperren/entsperren, Zustand anzeigen | `child_lock.py:13,20-26` · `requires_feature = is_set_child_supported` (runtime-Bit, `device_features.py:346`) | LAN | unklar (runtime-Bit) |
| F19 | Nicht-stören-Modus (DND) | DND ein-/ausschalten, Zeitfenster setzen/löschen | `do_not_disturb.py:8,19-38` · immer vorhanden (`traits/v1/__init__.py:178`) | LAN | belegt |
| F20 | Lautstärke | Lautstärke einstellen und am Gerät prüfen | `volume.py:16,22` · immer vorhanden (`__init__.py:180`) | LAN | belegt |
| F21 | Verbrauchsmaterialien | Restlebensdauer anzeigen, Verbrauchsmaterial zurücksetzen | `consumeable.py:116,131` · immer vorhanden (`__init__.py:184`) | LAN | belegt |
| F22 | Reinigungshistorie | Reinigungszusammenfassung und Einzelauftrag abrufen | `clean_summary.py:74,96` · immer vorhanden (`__init__.py:179`) | LAN | belegt |
| F23 | Kamera/Videoüberwachung | Video-Preview starten/stoppen | `camera.py:25,45-58` · `requires_feature = is_video_monitor_supported` (runtime-Bit 8, `device_features.py:341`) | LAN | unklar (runtime-Bit) |
| F24 | Kollisionsvermeidung | Ein-/ausschalten, Modus wählen | `collision_avoidance.py:21,28-34` + `:50,59` · runtime-Bits (`device_features.py:360,558`) | LAN | unklar (runtime-Bits) |
| F25 | Beleuchtung (LED-Status, Flow-LED) | LED-Schalter und Flow-LED ein-/ausschalten | `led_status.py:32` · `is_led_status_switch_supported` (`device_features.py:668`); `flow_led_status.py:13` · `is_flow_led_setting_supported` (`:357`) | LAN | unklar (runtime-Bits) |
| F26 | Talentschleusen-Timer (Valley Electricity) | Timer setzen/löschen, Ein-/Aus | `valley_electricity_timer.py:13,20-39` · `is_supported_valley_electricity` (`device_features.py:376`, upper_32_bits) | LAN | unklar (runtime-Bit) |
| F27 | Benutzerdefinierter Reinigungsmodus | Clean-then-Mop und Segment-Modus setzen, Wirkung prüfen | `customize_clean_mode.py:74,115,139` · **statisch** unterstützt: `is_customized_clean_supported` via `MOP_SPIN_MODULE` (`device_features.py:757-759`; PEARL_FEATURES enthält MOP_SPIN_MODULE, `:191`) | LAN | belegt (statisch) |
| F28 | Routinen | Routine aus Liste wählen und ausführen | `routines.py:4,9-10,15,19` · `UserWebApiClient` = Cloud | Cloud | Lücke (ohne Cloud) |
| F29 | Hindernisfotos | Fotos aufnehmen/abrufen | `obstacle_photos.py:77` · `is_obstacle_photo_supported` nur bei RGB/Dualline/DoublingRGB-Kameras (`device_features.py:738-745`); `SINGLE_LINE_CAMERA_FEATURES` der PEARL enthält nur `CAMERA_SINGLELINE` plus zwei AIRECOGNITION-Einträge (`:176-180`), keine RGB-Kamera | LAN | nicht unterstützt (Modellbeleg) |
| F30 | Zeitplan | Reinigung zu festgelegter Zeit starten | kein Timer-**Trait** in v7.42.4; Protokoll-Commands `SET_TIMER/GET_TIMER/DEL_TIMER` existieren (`roborock_typing.py:212,139,69`), aber nicht als Trait eingebettet; `local_roborock_server/docs/schedules.md:3-4` „Experimental … does not establish complete Roborock cloud compatibility" | Cloud (App) | Lücke/unklar |
| F31 | Mop-Lifting (Wischerhebung) | Erhebung sichtbar/schaltbar | kein Trait/Befehl in v7.42.4 (grep `mop_lift`: 0 Treffer); App-Doku „Auto Mop Lifting"/„10mm" (automatisch) | — | Lücke (automatisch, nicht lokal schaltbar belegt) |
| F32 | Automatische Wassernachfüllung | Nachfüllstatus sichtbar | kein Refill-/Solution-Trait in v7.42.4; angrenzendes Dock-Command `APP_EMPTY_RINSE_TANK_WATER` (`roborock_typing.py:254`); App-Doku „Auto Tank Refilling" (Dock-Verhalten) | unklar (Dock-Annahme) | unklar (kein lokaler Beleg) |
| F33 | FlexiArm (Schwenkarm/Wandkante) | FlexiArm-Verhalten bei Kantenreinigung sichtbar | `is_swing_arm_wheel_control_supported` · nur runtime-Flag (`device_features.py:658-660`, Bit `SWING_ARM_WHEEL_CONTROL=169`, `:131`); kein Trait/Befehl (grep swing_arm: 0 Treffer außerhalb); App-Doku „FlexiArm Design Edge Mopping" | — | unklar (Hardware-Verhalten, runtime-Flag ohne Befehl) |
| F34 | Schmutzerkennung (Intelligent Dirt Detection) | Erkennung ein-/ausschalten,Ignorieren erlaubter Objekte | Commands im V1-Enum (`roborock_typing.py:250-251,37,261`); runtime-Bits `is_dirty_replenish_clean_supported`/`is_dirty_object_detect_supported` (`device_features.py:422,462`, Bits 34/56); kein Trait-Wrapper; App-Doku „Intelligent Dirt Detection" | LAN | unklar (runtime-Bits, Commands im Enum, kein Trait) |

## Beleg-Ergänzungen zu bestehenden F-IDs

- **F06 (Räume)**: Raumnamen kommen aus der Cloud-Web-API (`rooms.py:10` Import, `:87` web_api-Param,
  wie in A01 korrigiert) → **Lücke ohne Cloud**; Raum-IDs/Befehle bleiben LAN.
- **F08/F12 (Saugstärke/Modi)**: `CLEANMODE_MAXPLUS` ist statisch in `PEARL_FEATURES`
  (`device_features.py:191`, Mapping `:233`) → Max+-Modus ist Gerät-belegt.
- **F11 (Routenart)**: `is_clean_route_setting_supported` via `MOP_SPIN_MODULE`
  (`device_features.py:753-755`); `get_clean_routes` liefert mindestens STANDARD + CUSTOMIZED
  (`v1_clean_modes.py:159-183`) → Routenart ist Gerät-belegt.
- **F04 (Rückkehr zur Basis)**: `REMOTE_BACK` fehlt in `PEARL_FEATURES` (`device_features.py:191`)
  → „Remote View/Remote Back" nicht belegt; Rückkehr über Dock/Basis bleibt F04-Weg.
- **Intelligent Dirt Detection**: jetzt F34 (Commands im V1-Enum + runtime-Bits, kein Trait-Wrapper).

## Quellenprüfung (reproduzierbar)

```sh
ls .references/python-roborock/roborock/devices/traits/v1/            # 28 Dateien = kanonische Kandidatenliste
grep -rln "requires_feature\|requires_dock_features" .references/python-roborock/roborock/devices/traits/v1/
# 12 optionale Traits + __init__.py; davon 10 runtime-gegat, customize_clean_mode/obstacle_photos statisch auflösbar
grep -n "PEARL_FEATURES\|requires_feature" .references/python-roborock/roborock/device_features.py \
  .references/python-roborock/roborock/devices/traits/v1/child_lock.py
grep -n "new_feature_str_bit\|SWING_ARM" .references/python-roborock/roborock/device_features.py
                                                                      # runtime-Flag-Inventar (z. B. FlexiArm, Bit 169)
ls .references/python-roborock/roborock/web_api/                      # jobs.py/scenes.py = Cloud-Webe
grep -rin "drying\|lift\|solution\|wash" .references/local_roborock_server/docs -l
sed -n '1,4p' .references/local_roborock_server/docs/schedules.md    # „Experimental" (Zeile 3-4)
sed -n '113,121p' .references/local_roborock_server/docs/compatibility_reports.md  # Firmware-Vorbehalt 02.29.56 (:120)
sed -n '185,190p' .references/local_roborock_server/docs/compatibility_reports.md  # QRevo Pro (a101), FW 02.15.26
```

Hinweis zu `local_roborock_server` als Quelle: Die Treffer sind **Firmware-Beobachtungen**, keine
allgemeinen Kommandorezepte (`compatibility_reports.md:120`: „not universal command recipes for
other firmware"). Die QRevo-Pro-Sektion (`:185`) belegt nur Konnektivität/Karten, nicht die
Funktions-parität. Deshalb stützen hier primär python-roborock-Traits + App-Doku.

**Vollständigkeits-Mapping**: Alle 28 Trait-Dateien sind zugeordnet — F14–F34 bedecken die 12
runtime-gegaten Traits plus die immer vorhandenen Funktions-Traits; die übrige Basis
(`command`, `status`, `maps`, `map_content`, `network_info`, `home`, `device_features`, `common`)
steht hinter F01–F13 bzw. der Infrastruktur.

## Offene Punkte

- Dock-getypte Funktionen (F14–F17, F32): erst per Gerätetest (Dock-Typ aus Home-Daten) belegbar —
  C02/E01-Bezug.
- Runtime-Feature-Bits (F18, F23–F26): erst per Gerätetest (`APP_GET_INIT_STATUS`) belegbar.
- Roboter-Firmware unbekannt → Versionsabhängigkeiten offen.
