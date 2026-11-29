# Visual Design – Micro-Voxel Pixel Art

## Kunstziel

Die Welt sieht aus, als wären sehr kleine Pixel-/Voxel-Bausteine zu organischen, fast runden Formen gruppiert worden. Keine groben Minecraft-Würfel und keine glatte 3D-Voxelwelt. Die Silhouette soll weich wirken, die Rasterlogik bleibt jedoch klar.

## Micro-Voxel-Regeln

- Kleine optische Module, typischerweise 2–4 Pixel im finalen Zielmaßstab.
- Größere Objekte aus Clustern mit abgestuften Konturen aufbauen.
- Runde Silhouetten durch kurze Stufen und unregelmäßige Cluster bilden.
- Materialflächen mit Oberlicht, Seitenwert und Kontaktschatten unterscheiden.
- Pro Material begrenzte Farbpalette statt beliebiger Farbverläufe.
- Pixelraster und Outline-Stärke projektweit konsistent halten.
- Keine zufällige Detailmenge: große Formen müssen auch aus der Zoom-out-Ansicht lesbar bleiben.

## Palette und Stimmung

- UI-Basis: sehr dunkles Anthrazit und tiefes Blau-Schwarz.
- UI-Akzent: Cyan, Violett und ein sparsam eingesetztes Grün.
- Spielwelt: je Planet eigene natürliche und fantastische Palette.
- Licht: warme Hub-Laternen, kalte Höhlen, biolumineszente Pilze, Wetterstimmungen.

Die UI-Akzentfarben sind nicht zwingend die Farben der Spielwelt. HUD und Spielwelt dürfen eigenständige visuelle Ebenen sein.

## Objektaufbau

Ein Baum besteht beispielsweise aus:

1. Stamm mit gestuften Kanten.
2. Mehreren überlappenden Kronenclustern.
3. Kleinen Farbgruppen für Licht und Schatten.
4. Wenigen animierten Blättern oder Partikeln.
5. Einer Boden-/Kontaktschattenform.

Steine, Büsche, Pilze, Gebäude und Kreaturen werden nach derselben Logik aufgebaut. Die Form bleibt über die Palette und Silhouette erkennbar.

## Perspektiven

### Isometrischer Hub

- Diamantförmige Bodenprojektion.
- Höhenebenen und sortierbare Objektanker.
- Vordergrundobjekte können Spielfiguren überdecken.
- Gebäude mit klarer Fassaden- und Dachtrennung.
- Charakterbewegung in vier oder acht Richtungen.

### Side-Scrolling-Planet

- Orthogonale Tile-/Chunk-Geometrie.
- Mehrere Parallax- und Hintergrundebenen.
- Zerstörbares Terrain wird in Zellen/Chunks verwaltet.
- Kollision folgt der Server-/Weltgeometrie, nicht dem optischen Micro-Voxel.

### Top-down-Bereich

- Orthogonale Bodenprojektion.
- Klare Vorder-/Hintergrundsortierung.
- Felder, Innenräume, Höfe und NPC-Routen.

## Lesbarkeit

- Spieler, Gegner, Loot und Interaktionsobjekte erhalten unterscheidbare Silhouetten.
- Gefahr, Treffer, Unverwundbarkeit und Status-Effekte dürfen nicht nur über Farbe kommuniziert werden.
- Animationen dürfen die Kollisionsform nicht irreführend verschieben.
- Kamera-Zoom muss UI- und Pixel-Lesbarkeit erhalten.

## Asset-Pipeline

Empfohlener Ablauf:

1. Asset als Raster-/Sprite-Cluster entwerfen.
2. Materialpalette und Outline prüfen.
3. Varianten (Rotation, Beschädigung, Reifezustand) definieren.
4. Atlas exportieren und Metadaten versionieren.
5. Renderer lädt Assets anhand stabiler IDs.
6. In Hub- und Planetenszenen gegen dieselben Maßstabsregeln testen.

Die Phaser-Vorschau im Starter verwendet bewusst gezeichnete Platzhalterformen und ist kein finaler Grafikstil.
