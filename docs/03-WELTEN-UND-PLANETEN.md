# Welten und Planeten

## Weltmodell

Jede Weltinstanz besitzt eine stabile Welt-ID und einen Generator-Seed. Die Basiskarte wird deterministisch aus Seed, Generatorversion und Planetdefinition erzeugt. Persistiert werden vor allem Spieleränderungen, platzierte Strukturen, abgebautes Terrain, Containerzustände, NPC-Fortschritt und andere Zustände, die nicht wieder aus dem Seed rekonstruiert werden können.

## Erste Planetenkandidaten

### Hub – zentrale Station

- Perspektive: isometrisch 2.5D.
- Rolle: sozialer Treffpunkt, Reisezentrum und Wirtschaft.
- Bereiche: Marktplatz, Werkstätten, Raumhafen, Gildenhäuser, öffentliche Plätze, Wohnquartiere und versteckte Bereiche.
- Systeme: Spielerhandel, Gruppenbildung, NPC-Tagesroutinen, Events.

### Verdantia – Waldplanet

- Perspektive: Side-Scrolling für Wildnis; Top-down für Siedlungsflächen.
- Biome: Mischwald, Wiesen, Pilzlichtungen, Flussufer und alte Ruinen.
- Ressourcen: Holz, Pflanzenfasern, Harze, Kräuter und frühe Erze.
- Spielaktivität: Farming, Sammeln, erste Außenposten und Tierbegegnungen.

### Ferrum – Bergbauplanet

- Perspektive: Side-Scrolling.
- Biome: Felsplateaus, tiefe Minen, Kristalladern, Lavafelder und Maschinenruinen.
- Ressourcen: Erze, Kristalle, Metalle und seltene Legierungen.
- Spielaktivität: Bergbau, Höhlenerkundung, Ausrüstung und gefährliche Gegner.

### Mycoria – Pilzplanet

- Perspektive: Side-Scrolling und Top-down-Unterbereiche.
- Biome: Pilzwälder, Sporenmoore, biolumineszente Höhlen und organische Ruinen.
- Ressourcen: Sporen, seltene Fasern, Leuchtstoffe und alchemistische Zutaten.
- Spielaktivität: Erkundung, besondere Kreaturen, seltene Craftingketten.

### Glacius – Eisplanet

- Perspektive: Side-Scrolling.
- Biome: Gletscher, Schneefelder, Eisgrotten, gefrorene Seen und Sturmregionen.
- Ressourcen: Eismineralien, Frostkristalle und seltene Metalle.
- Spielaktivität: Wetterüberleben, Höhlen, gefrorene Gegner und Spezialausrüstung.

Die Namen sind Arbeitstitel. Inhalte und Biome sind Konzeptvorschläge, keine bereits implementierten Serverdaten.

## WorldDefinition-Vertrag

Eine Weltdefinition soll mindestens enthalten:

- `id`, `displayName`, `generatorVersion`, `seedPolicy`.
- `projection`: `isometric`, `side-scroller` oder `top-down`.
- `movementProfile` und `physicsProfile`.
- `chunkSize`, `tileMetrics` und `worldBounds`.
- `biomes`, `materials`, `oreTables` und `structureTables`.
- `npcSpawnTables`, `enemySpawnTables` und `ambientTables`.
- `weatherProfile`, `dayNightProfile` und `lightingProfile`.
- `assetManifestVersion`.

## Trennung von Logik und Projektion

Die Weltkoordinaten, Entity-IDs, Inventare und Spielregeln bleiben projektionsneutral. Ein ProjectionAdapter übersetzt logische Positionen in Renderkoordinaten. Ein InputAdapter übersetzt Spielerinput in die für den Weltmodus gültigen Aktionen.

Dadurch muss eine Figur nicht als anderer Charakter neu angelegt werden, nur weil sie von einer isometrischen Station auf einen Side-Scrolling-Planeten reist.

## Generierung und Persistenz

- Terrain und natürliche Grundstruktur aus Seed + Generatorversion.
- Weltänderungen als persistente Deltas.
- Chunk-IDs stabil und unabhängig vom aktuellen Kamerafenster.
- Strukturplatzierung deterministisch und reproduzierbar.
- Generatorversion speichern, damit Updates alte Welten nicht unkontrolliert verändern.
- Große Weltänderungen versionieren und migrationsfähig planen.
