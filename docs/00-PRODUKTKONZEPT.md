# PigPunk MMO – Produktkonzept

## Vision

PigPunk ist ein persistentes Multiplayer-Spieluniversum aus einem zentralen, isometrischen 2.5D-Hub und mehreren eigenständigen 2D-Planetenwelten. Spieler behalten denselben Charakter, dieselben Fortschritte und dasselbe Inventar, während sie zwischen unterschiedlichen Weltprojektionen reisen.

Die visuelle Identität verbindet:

- die erkundbare, schichtweise aufgebaute Welt und den Abbau von Terraria,
- Siedlungen, Farming, Crafting und NPC-Alltag im Geist von Stardew Valley,
- den isometrischen Hub, Dungeons, Geheimnisse und Erkundung eines klassischen 2D-Zelda,
- eine eigenständige Micro-Voxel-Pixelkunst mit kleinen Bausteinen und organischen Silhouetten.

Die Referenzen beschreiben nur die gewünschte Wirkung. PigPunk erhält eigene Figuren, Assets, Karten, Animationen, Namen und Kompositionen.

## Kernfantasie

Der Spieler kommt in einem lebendigen zentralen Hub an, trifft andere Spieler, handelt, baut Beziehungen auf, nimmt Aufträge an und reist dann auf fremde Planeten. Dort erkundet er Biome, baut Ressourcen ab, kämpft, sammelt seltene Materialien, errichtet Außenposten und schaltet neue Reiseziele frei.

## Die zwei Weltfamilien

### Zentraler Hub: isometrischer 2.5D-Modus

- Gemeinsamer sozialer Treffpunkt.
- Marktplatz, Händler, Werkstätten, Gildenräume und öffentliche Gebäude.
- Raumhafen und Portale zu den Planeten.
- Spielerhäuser und gemeinschaftliche Bauflächen.
- NPCs mit Tagesabläufen, Rollen und lokalen Routinen.
- Versteckte Wege, kleine Höhlen, Schatzräume, Events und öffentliche Bossbegegnungen.

### Planeten: eigenständige 2D-Modi

- Side-Scrolling für große Landschaften, Bergbau, Höhlen, Plattformen und Kampf.
- Top-down für Siedlungen, Felder, Innenräume und bestimmte Planetenoberflächen.
- Dungeons können eigene Layouts und Regeln besitzen.
- Alle Modi verwenden denselben Charakter- und Gegenstandsvertrag.

Ein Szenenwechsel ändert Projektion und Steuerung, nicht Charakteridentität oder Fortschritt.

## Spielschleife

1. Im Hub Spieler treffen, handeln und Quests annehmen.
2. Planet, Region und Ausrüstung auswählen.
3. Welt erkunden, Ressourcen sammeln und Gegner bekämpfen.
4. Materialien verarbeiten, bauen, craften oder Quests abschließen.
5. Fortschritt und seltene Funde sichern.
6. Zum Hub zurückkehren, handeln und neue Reiseziele freischalten.

## Designprinzipien

- Eine autoritative Spielsimulation auf dem Rust-Server.
- Eine gemeinsame Datenbasis für Charaktere, Items, Quests und Entities.
- Mehrere Renderer/Projektionen statt mehrerer Spiele.
- Kleine, gut erkennbare Silhouetten und lesbare Kampfzustände.
- Weltgenerierung aus Seed plus persistente Speicherung von Änderungen.
- Bedienoberfläche und Spielsimulation bleiben voneinander getrennt.
- Keine Fake-Online- oder Verbindungszustände: UI zeigt nur bestätigte Serverzustände.

## Zielplattform

Primär: Desktop-Browser über Next.js.

Sekundär: Android als späterer nativer Container über Capacitor. Android wird nicht als parallele Primärimplementierung begonnen. Mobile benötigt gesonderte Touch-Steuerung, Layouts, Performance- und Verbindungstests.
