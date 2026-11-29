# Roadmap

## Phase 0 – Bestandsaufnahme und Vertrag

- Aktuellen Rust-Serverstand und Repository-Struktur prüfen.
- Packet-Serializer, Login, Session, Tick und Chunkpfad dokumentieren.
- Datenbanktabellen und bestehende Weltdaten erfassen.
- Entscheidung über WSS-Adapter und Protokollversion fixieren.
- Erste WorldDefinition für den Hub definieren.

**Abnahme:** Protokoll und Integrationsgrenzen sind aus echtem Code belegt, nicht geraten.

## Phase 1 – Client-Shell und Transport

- Next.js-App und Phaser-Lifecycle.
- Hub-Vorschau und UI-Rahmen.
- WSS-Verbindung und Auth.
- Codec und golden packet fixtures.
- Reconnect, Fehlerzustände und Session-Lifecycle.

**Abnahme:** Ein echter Client kann sich verbinden, authentifizieren und bestätigte Serverzustände darstellen.

## Phase 2 – Hub-Multiplayer

- Isometrisches Raster und ProjectionAdapter.
- Spieler-Spawn, Bewegung und Kollisionsdarstellung.
- Entity-Synchronisierung und Snapshot-Interpolation.
- Sichtbereich und Chunk-/Sektorupdates.

**Abnahme:** Zwei getrennte Browser sehen dieselben Spielerzustände im Hub, ohne doppelte Simulation.

## Phase 3 – Micro-Voxel-Asset-Pipeline

- Palette, Rastermaß, Atlasmanifest und Asset-ID-Konvention.
- Baum-, Stein-, Gebäude-, NPC- und Item-Prototypen.
- Animations- und Layerregeln.
- Rendering- und Profiling-Budgets.

**Abnahme:** Eine vollständige kleine Hub-Szene mit konsistentem Stil und stabiler Performance.

## Phase 4 – Erster Side-Scrolling-Planet

- Planetdefinition und Seed.
- Terrain-/Chunk-Rendering.
- Abbau-/Platzieraktionen mit Serverautorität.
- Gegner, Loot und Ressourcen.

**Abnahme:** Ein persistenter Planet kann gemeinsam betreten und verändert werden.

## Phase 5 – Gameplay-Systeme

- Inventar, Ausrüstung und Consumables.
- Crafting und Werkstätten.
- Quests und Belohnungen.
- Handel, Gruppen und Chat.

**Abnahme:** Kernschleife Hub -> Planet -> Beute/Crafting/Quest -> Hub funktioniert Ende-zu-Ende.

## Phase 6 – Top-down-Siedlungen und weitere Welten

- Top-down-ProjectionAdapter.
- Farming, NPC-Routinen und Gebäudeinteraktionen.
- Weitere Planeten, Biome und Dungeons.
- Events und öffentliche Bossbegegnungen.

## Phase 7 – Mobile/Android

- Touch- und Gamepad-Steuerung.
- Mobile HUD-Layouts und Safe Areas.
- Performance-/Speicherbudgets auf Zielgeräten.
- Capacitor Android Container.
- Android Build, Install, Reconnect und Hintergrundverhalten testen.

**Abnahme:** Android ist nicht nur ein WebView-Startbildschirm, sondern mit brauchbarer Steuerung und stabilen Sitzungen nutzbar.

## Reihenfolge ist absichtlich strikt

Nicht mehrere Planeten, Dungeons und Gameplay-Systeme gleichzeitig beginnen, bevor Transport, Projektion, Synchronisierung und Persistenz mit einem kleinen vertikalen Schnitt nachgewiesen sind.
