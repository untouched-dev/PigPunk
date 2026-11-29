# Netzwerkvertrag und Rust-Integration

## Grundsatz

Ein Browser kann keine beliebigen rohen TCP-Sockets wie ein nativer Rust-Client öffnen. Für den Browser-Client ist deshalb ein WebSocket-Transport (in Produktion WSS) erforderlich. Der Transport kann intern auf die bestehende Rust-Session- und Spielnachrichtenlogik abbilden.

## Keine erfundene Paketkompatibilität

Das konkrete Rust-Paketformat ist in diesem Konzept nicht vorhanden. Deshalb werden hier **keine** Paket-IDs, Feldreihenfolgen, Endianness, Kompressionsformate, Auth-Claims oder Tick-Frequenzen behauptet.

Vor Implementierung aus dem tatsächlichen Rust-Quellcode erfassen:

- Paketheader, Versionierung und Message-IDs.
- Serializer/Deserializer und Endianness.
- Login-/Auth-Ablauf und Session-Wiederaufnahme.
- Player-Spawn, Despawn und Entity-IDs.
- Chunk-Anfrage, Chunk-Antwort und Welt-Deltas.
- Eingabe-/Movement-Nachrichten.
- Snapshots, Tick-/Sequenznummern und Zeitstempel.
- Inventar-, Kampf-, Quest- und Interaktionsnachrichten.
- Fehler, Timeouts, Ping/Pong und Disconnect-Verhalten.

## Zielarchitektur

Browser UI / Phaser
  -> GameTransport
  -> PacketCodec (erst nach Code-Inspektion implementieren)
  -> WSS
  -> Rust WebSocket Adapter
  -> vorhandene interne Spielnachrichten
  -> bestehende autoritative Simulation

Für native TCP-Clients kann der bisherige Transport bestehen bleiben. Beide Transportschichten sollten denselben internen Server-Command-/Event-Vertrag verwenden, statt Simulation doppelt zu implementieren.

## Transportanforderungen

- TLS: WSS in produktiven Umgebungen.
- Authentifizierung über einen expliziten, kurzlebigen Session-Mechanismus.
- Keine langlebigen geheimen API-Schlüssel im Browser.
- Größenlimits für Frames und serverseitige Rate-Limits.
- Eingabevalidierung und Berechtigungsprüfung auf dem Server.
- Verbindungs-Heartbeat und definierte Wiederverbindung.
- Backpressure-/Queue-Limits; Updates dürfen den Browser nicht unbegrenzt aufstauen.
- Sequenzierung und Snapshot-Recovery nach Lücken.
- Protokollversionierung und Kompatibilitätstests.

## Synchronisierung

- Server bleibt autoritativ.
- Lokale Prediction nur für explizit unterstützte Aktionen und mit Reconciliation.
- Entfernte Spieler werden über zeitlich geordnete Snapshots interpoliert.
- Chunk-/Entity-Deltas bündeln und nur Relevantes übertragen.
- UI zeigt `connecting`, `connected`, `reconnecting` und `disconnected` erst nach echten Transportereignissen.

## Integrationsschritte

1. Rust-Repos und aktuelle Packet-Definitionen lesen.
2. Serializer und Transportpfad vollständig nachverfolgen.
3. Protokollvertrag dokumentieren und mit golden fixtures absichern.
4. WSS-Adapter hinzufügen, ohne die Simulationslogik zu kopieren.
5. TypeScript-Codec gegen dieselben Fixtures testen.
6. Login und Session-Reconnect integrieren.
7. Chunk- und Entity-Snapshots integrieren.
8. Movement und Interpolation testen.
9. Erst danach Kampf, Inventar, Quests und Handel ankoppeln.
