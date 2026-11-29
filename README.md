# PigPunk MMO – Konzept- und Client-Starterkit

**Entscheidung:** Next.js 16 + React 19 + TypeScript + Phaser 4.2.1.

Dieses Paket bündelt das PigPunk-Spielkonzept und ein kleines, bewusst begrenztes Frontend-Grundgerüst. Es ist **kein fertiges MMO** und enthält keine Änderung an der vorhandenen Rust-Serverimplementierung. Das Client-Grundgerüst startet eine lokale Hub-Vorschau. Die echte Verbindung wird erst aktiviert, wenn das vorhandene Rust-Paketformat und die Server-Endpunkte geprüft und verbindlich zugeordnet wurden.

## Was enthalten ist

- Produktkonzept für den isometrischen Hub und die verschiedenen 2D-Planeten.
- Architekturentscheidung und Modulaufteilung.
- Micro-Voxel-Art-Direction und Rendering-Regeln.
- Planetensystem, Biome und WorldDefinition-Vertrag.
- Netzwerk- und Persistenzkonzept für die bestehende Rust-Engine.
- Phasenplan, Abnahmekriterien, Risiken und offene Integrationspunkte.
- Next.js-/React-/Phaser-Grundgerüst mit einer lokalen isometrischen Hub-Vorschau.

## Gewählte Plattform

**Next.js mit React** ist der Haupt-Client. Phaser rendert ausschließlich die Spielwelt. React rendert Menüs, HUD, Inventar, Quests, Chat und andere Interface-Elemente. Die Engine wird nur im Browser geladen.

Angular wird nicht zusätzlich eingebaut. Ein eigenständiges Android-Projekt wird ebenfalls nicht parallel gepflegt. Ein Android-Paket kann später mit Capacitor aus dem Web-Client abgeleitet werden, sobald Touch-Steuerung, mobile Performance und die Netzwerkverbindung getestet sind.

## Voraussetzungen

- Node.js 20.9 oder neuer für Next.js 16.
- npm 10 oder neuer empfohlen.
- Ein moderner Browser mit WebGL-Unterstützung.

## Lokal starten

1. ZIP entpacken.
2. In das Verzeichnis `client` wechseln.
3. `npm install` ausführen.
4. `npm run dev` ausführen.
5. `http://localhost:3000` im Browser öffnen.

Produktionsbuild: `npm run build`, danach `npm run start`.

## Aktueller Funktionsumfang des Starters

- Startseite mit PigPunk-Spielrahmen und HUD-Platzhaltern.
- Phaser wird clientseitig und ohne SSR geladen.
- Die Hub-Szene zeichnet eine prozedurale isometrische Testfläche sowie eine einfache Platzhalterfigur.
- Tastatursteuerung mit WASD oder Pfeiltasten in der lokalen Vorschau.
- Responsive UI-Grundstruktur.
- Schnittstellen-Skelett für einen späteren WebSocket-Transport.

Nicht implementiert sind Multiplayer, echte Rust-Paketcodierung, Inventar-Backend, Kampf, Weltpersistenz, Serverautorisierung, Asset-Pipeline, Planetengenerierung und produktionsfertige Mobile-Steuerung.

## Dokumentation

- `docs/00-PRODUKTKONZEPT.md`
- `docs/01-ARCHITEKTUR.md`
- `docs/02-VISUAL-DESIGN.md`
- `docs/03-WELTEN-UND-PLANETEN.md`
- `docs/04-NETZWERKVERTRAG.md`
- `docs/05-DATEN-UND-PERSISTENZ.md`
- `docs/06-ROADMAP.md`
- `docs/07-ABNAHME-UND-OFFENE-PUNKTE.md`
- `docs/08-ANDROID-OPTION.md`
- `docs/QUELLEN.md`

## Wichtiger Integrationshinweis

Vor dem Anschluss an den echten Server müssen dessen tatsächliche Packet-Typen, Serialisierung, Authentifizierung, Session-Lifecycle, Chunk-IDs und Tick-/Snapshot-Semantik aus dem Rust-Quellcode ermittelt werden. Dieses Paket erfindet bewusst kein vermeintlich passendes Wire-Format.
