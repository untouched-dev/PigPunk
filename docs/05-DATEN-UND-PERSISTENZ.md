# Datenmodell und Persistenz

## Grundsatz

SQLite-WAL und die bestehenden Rust-Datenstrukturen bleiben maßgeblich. Dieses Dokument fordert keine neue Datenbank und keine zweite Persistenzschicht.

## Persistenzbereiche

- Welt-/Chunk-Metadaten und persistente Terrainänderungen.
- Spieleridentität, Spawnpunkt und Fortschritt.
- Entities, die dauerhaft oder über Sessions hinweg bestehen müssen.
- Inventar, Ausrüstung, Stapel und Itemzustände.
- Questfortschritt und abgeschlossene Belohnungen.
- Strukturen, Container, Werkbänke und Spielerbauwerke.
- Versionen von Generator und Weltdefinition.

## Seed + Delta

Für prozedurale Welten sollte der Generator unveränderte Grunddaten reproduzieren. Persistiert werden Änderungen, die Spieler oder Simulation dauerhaft erzeugt haben. Beispiele:

- abgebaute Zelle,
- platzierter Block oder Struktur,
- geöffneter Container,
- zerstörtes Objekt,
- dauerhaft geänderte NPC-/Questzustände.

Damit bleiben Weltgröße und Datenbankwachstum kontrollierbar. Welche Zustände tatsächlich in bestehende Tabellen passen, muss gegen das Rust-Schema geprüft werden.

## Projektionsneutrale Identität

- Entity-ID bleibt beim Szenen- oder Planetenwechsel stabil, soweit Gameplay-Regeln dies erlauben.
- Item-IDs und Itemstapel hängen nicht vom Renderer ab.
- Quest-IDs und Fortschritt sind global oder klar nach Weltinstanz gescoped.
- Weltpositionen nutzen ein dokumentiertes logisches Koordinatensystem.
- Renderer leiten nur Bildschirmpositionen ab.

## Konsistenz

- Schreibzugriffe laufen über Rust.
- Client sendet Aktionen, keine fertigen Datenbankzustände.
- Server validiert Inventartransfers, Crafting, Loot und Questabschluss.
- Wiederholte Requests erhalten eine Idempotenz-/Sequenzstrategie, sofern das aktuelle Protokoll sie unterstützt.
- Schemaänderungen benötigen Migrationen und Rückwärtskompatibilität.
