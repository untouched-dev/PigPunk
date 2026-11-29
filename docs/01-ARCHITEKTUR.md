# Architektur

## Technologieentscheidung

| Schicht | Entscheidung | Verantwortung |
|---|---|---|
| Web-App | Next.js 16 | Routing, Login, Accountseiten, App-Shell |
| UI | React 19 + TypeScript | HUD, Menüs, Inventar, Questbuch, Chat |
| Game Runtime | Phaser 4.2.1 | Canvas/WebGL-Spielwelt, Szenen, Kamera, Eingaben |
| Netzwerk | WebSocket Secure (WSS) | Browsertransport zum Rust-Server |
| Server | bestehende Rust-MMO-Engine | Autoritative Simulation und Spielregeln |
| Persistenz | vorhandenes SQLite-WAL | Charaktere, Chunks, Entities, Items und Quests |
| Kartenwerkzeuge | Tiled optional | Manuell entworfene Karten und strukturierte Exporte |

Die Versionsauswahl basiert auf den aktuell veröffentlichten stabilen Linien am 29.11.2026: Next.js 16.4.6 als stabile Release-Linie und Phaser 4.2.1. Kein Next.js-Canary oder Release Candidate als Produktionsbasis.

## Verantwortungsgrenzen

### Next.js / React

- Anmeldung, Charakterauswahl und Accountseiten.
- HUD und alle DOM-basierten Bedienelemente.
- Inventar-, Quest-, Crafting-, Gruppen-, Gilden- und Chatfenster.
- Menüzustand, Accessibility und UI-Einstellungen.

React rendert keine einzelnen Bäume, Steine, Partikel, NPCs oder Projektile.

### Phaser

- Spielwelt-Canvas.
- Szenen- und Kamera-Lifecycle.
- Sprite-/Atlas-Rendering, Tile-/Chunk-Darstellung und Effekte.
- Eingabeaufnahme und lokale Darstellung.
- Darstellung von serverseitig gelieferten Entity-Zuständen.

Phaser enthält keine zweite maßgebliche Kopie der Kampf-, Quest- oder Inventarlogik.

### Rust

- Maßgebliche Welt- und Entity-Simulation.
- Bewegung, Kollision, NPC-KI und Kampf.
- Inventar, Items, Crafting, Quests und Belohnungen.
- Weltgenerierung und Persistenz.
- Validierung und Autorisierung jeder spielrelevanten Aktion.

## Laufzeitstruktur

Browser:

1. Next.js liefert App-Shell und React-Oberfläche.
2. Der Game-Client lädt Phaser ausschließlich clientseitig.
3. Phaser erzeugt die aktive Szene und zeichnet die Welt.
4. React legt HUD und Bedienfenster als DOM-Layer über den Canvas.
5. Ein GameClient/Transport-Adapter verbindet sich per WSS.
6. Ein Codec übersetzt das tatsächlich vorhandene Rust-Protokoll in typisierte Client-Ereignisse.

Server:

1. WSS-Transport authentifiziert und verwaltet Sessions.
2. Transportadapter übersetzt WSS-Frames in vorhandene interne Spielnachrichten.
3. Die bestehende Rust-Spielsimulation verarbeitet die Aktionen.
4. Autoritative Zustandsänderungen werden als Updates/Snapshots zurückgesendet.
5. Persistenz bleibt in der vorhandenen SQLite-WAL-Schicht.

## Modulvorschlag im Client

- `GameBootstrap`: Start, Konfiguration und kontrollierter Shutdown.
- `SceneDirector`: Wechsel Hub / Planet / Dungeon.
- `HubIsoScene`: isometrischer zentraler Hub.
- `PlanetSideScene`: Side-Scrolling-Planet.
- `PlanetTopDownScene`: Top-down-Siedlung oder Oberfläche.
- `DungeonScene`: Dungeon-Instanz.
- `CameraController`: Follow, Zoom, Grenzen und Übergänge.
- `MicroVoxelRenderer`: Micro-Voxel-artige Sprite-/Cluster-Darstellung.
- `TerrainRenderer`: Terrain und Bodenlayer.
- `EntityRenderer`: Spieler, NPCs, Tiere und Gegner.
- `EffectRenderer`: Treffer, Partikel und Umweltanimation.
- `GameTransport`: Transportabstraktion.
- `PacketCodec`: exakte Rust-Protokollserialisierung/-deserialisierung.
- `WorldSynchronizer`: Chunk- und Weltzustände.
- `EntitySynchronizer`: Entity-Zustände und Lifecycle.
- `SnapshotInterpolator`: flüssige Darstellung entfernter Entities.
- `PredictionController`: begrenzte lokale Bewegungsvorhersage, sofern Serverprotokoll es unterstützt.

## Monorepo-Zielstruktur

```text
pigpunk/
  client/                  Next.js + React + Phaser
    app/
    components/
    game/
      scenes/
      renderers/
      input/
      network/
      world/
      assets/
    public/
  server/                  Verweis/Submodul auf bestehende Rust-Engine
  protocol/                versionierter Protokollvertrag und Fixtures
  docs/
```

Der Starter in diesem ZIP enthält nur `client/` und `docs/`. Er nimmt keinen Rust-Quellcode vorweg.

## Performance-Leitplanken

- Chunk-/Sektor-basiertes Zeichnen und Übertragen.
- Sichtbarkeitsprüfung vor Render-Aufrufen.
- Wiederverwendung von Texturen und Atlanten.
- Keine React-Re-Renders pro Game-Tick.
- Netzwerkupdates bündeln und begrenzen.
- Interpolation für entfernte Spieler statt harter Positionssprünge.
- Sichtbare Entities und Effekte budgetieren.
- Profiling nach Szene, Renderer, Netzwerk und UI getrennt messen.

## Sicherheitsgrenze

Der Client ist nicht vertrauenswürdig. Clientseitige Kollision, Anzeige oder Vorhersage sind Komfortfunktionen. Der Rust-Server entscheidet über Treffer, Bewegung, Itemtransfers, Questabschluss, Loot und persistente Änderungen.
