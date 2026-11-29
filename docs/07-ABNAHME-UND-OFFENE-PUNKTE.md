# Abnahme, Nicht-Ziele und offene Punkte

## Phase-1-Abnahmekriterien

- Next.js-App startet lokal.
- Phaser wird nur clientseitig geladen und sauber beendet.
- Hub-Szene zeichnet eine reproduzierbare Testfläche.
- WASD und Pfeiltasten bewegen die lokale Platzhalterfigur.
- React-HUD bleibt unabhängig von Phaser.
- Kein Game-Tick löst React-Renders für Weltobjekte aus.
- Offline-/Fehlerstatus wird ehrlich dargestellt.
- Build-/Lint-/Typecheck-Befehle laufen nach Dependency-Installation.

## Erste echte MMO-Abnahme

- Login und Session sind serverseitig bestätigt.
- Ein Client kann den Hub betreten.
- Zwei Browser sehen denselben Spielerstatus.
- Movement wird serverseitig validiert.
- Disconnect und Reconnect verlieren keinen unzulässigen Fortschritt.
- Welt-/Chunkupdates sind nach Neustart konsistent.
- Keine kritische Aktion wird nur clientseitig entschieden.

## Nicht-Ziele dieses Pakets

- Kein vollständiger MMO-Server.
- Keine Änderung am bestehenden Rust-Repository.
- Kein produktiver PacketCodec ohne Sicht auf Rust-Serializer.
- Keine finalen Art-Assets oder fertige Animationen.
- Kein echtes Login, Accountsystem oder Inventar-Backend.
- Keine reale Planetengenerierung im Browser.
- Kein fertiges Android-APK.
- Keine Behauptung, dass Multiplayer oder Persistenz bereits getestet wurden.

## Offene Integrationspunkte

1. Welches Rust-Repository und welcher Commit sind der aktuelle Serverstand?
2. Welcher Serializer/Packet-Header wird tatsächlich verwendet?
3. Wie funktioniert Authentifizierung und Session-Reconnect?
4. Welche Chunkkoordinaten, Maße und Tickraten existieren bereits?
5. Welche Datenbanktabellen sind vorhanden und wie werden Weltänderungen persistiert?
6. Soll der bestehende TCP-Server um WSS erweitert werden oder wird ein separater Gateway-Prozess davor gesetzt?
7. Welche Zielauflösung und Mindestgeräteklasse sind für Desktop und später Android verbindlich?

Diese Punkte sind keine Blockade für das Konzept oder den lokalen Frontend-Starter. Sie blockieren nur die Behauptung einer fertigen Integration.
