# Android-Strategie

## Entscheidung

Primär wird der Next.js-/React-/Phaser-Client gebaut. Android wird später als zusätzlicher Auslieferungskanal über Capacitor ergänzt.

## Warum nicht sofort eine separate Android-App?

- Dieselbe Spielwelt- und Renderlogik müsste sonst doppelt gepflegt oder früh in eine native Engine portiert werden.
- Der aktuelle Client ist ohnehin WebGL-/Canvas-basiert.
- Ein gemeinsamer Web-Client erlaubt frühe Desktop-Tests mit dem Rust-Server und reduziert Plattformdrift.
- Touchsteuerung und mobile Performance sind eigene Arbeitspakete und müssen auf realen Geräten geprüft werden.

## Späterer Weg

1. Next.js-Client mobilfähig machen und Touchsteuerung ergänzen.
2. Eine statisch exportierbare App-Shell für die Capacitor-Auslieferung definieren oder einen separaten statischen Game-Client-Build verwenden. Next.js-Serverfunktionen können nicht einfach in eine rein statische WebView kopiert werden.
3. Capacitor Android hinzufügen.
4. Android Studio/SDK konfigurieren.
5. WSS-Verbindung, Hintergrundverhalten, Audio, Safe Areas und Reconnect auf Geräten testen.
6. APK/AAB bauen und signieren.

## Technische Einschränkung

Die Next.js-App kann serverseitige Features enthalten, die in einem nativen WebView-Paket nicht lokal verfügbar sind. Der Spielclient sollte deshalb eine klare Trennung zwischen statischer Client-Shell und serverseitigen Account-/Backend-Routen behalten.

## Mobile Gameplay-Anforderungen

- Virtueller Joystick oder frei konfigurierbare Touchzonen.
- Kontextaktion und Angriff separat, ausreichend große Touchziele.
- HUD darf den sichtbaren Spielbereich nicht überladen.
- Reconnect bei Netzwerkwechsel und App-Resume.
- FPS-, Speicher- und Akkubudget messen.
- Kein pauschales Versprechen, dass jeder Desktop-Effekt auf jedem Android-Gerät läuft.
