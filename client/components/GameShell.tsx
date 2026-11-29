"use client";

import { useState } from "react";
import { GameViewport } from "@/components/GameViewport";

const panels = ["Inventar", "Quests", "Karte", "Chat"] as const;
type Panel = (typeof panels)[number];

export function GameShell() {
  const [activePanel, setActivePanel] = useState<Panel | null>(null);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand-block">
          <span className="brand-mark" aria-hidden="true">P</span>
          <div>
            <p className="eyebrow">PERSISTENT PLANETARY MMO</p>
            <h1>PIGPUNK</h1>
          </div>
        </div>
        <div className="world-status" aria-live="polite">
          <span className="status-dot" />
          <span>LOKALE VORSCHAU</span>
          <span className="status-divider">/</span>
          <span>HUB · ISO 2.5D</span>
        </div>
        <button className="avatar-button" type="button" aria-label="Profil, Vorschau">PP</button>
      </header>

      <section className="game-layout" aria-label="PigPunk-Spieloberfläche">
        <aside className="left-rail" aria-label="Charakterstatus">
          <section className="panel character-panel">
            <p className="panel-label">CHARAKTER</p>
            <div className="portrait-placeholder" aria-hidden="true">P</div>
            <h2>Space Pig</h2>
            <p className="muted">Stufe 01 · Wanderer</p>
            <div className="meter-group">
              <div className="meter-label"><span>Leben</span><strong>100 / 100</strong></div>
              <div className="meter"><span className="health-fill" /></div>
              <div className="meter-label"><span>Ausdauer</span><strong>80 / 80</strong></div>
              <div className="meter"><span className="energy-fill" /></div>
            </div>
          </section>
          <section className="panel objective-panel">
            <p className="panel-label">AKTUELLES ZIEL</p>
            <h2>Willkommen im Hub</h2>
            <p>Erkunde die Station. Die echte Quest-Synchronisierung folgt mit der Rust-Anbindung.</p>
          </section>
          <section className="panel controls-panel">
            <p className="panel-label">STEUERUNG</p>
            <p><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> bewegen</p>
            <p><kbd>↑</kbd> <kbd>←</kbd> <kbd>↓</kbd> <kbd>→</kbd> alternativ</p>
          </section>
        </aside>

        <section className="world-column" aria-label="Spielwelt">
          <div className="world-toolbar">
            <div>
              <p className="eyebrow">SEKTOR 00 / ZENTRALSTATION</p>
              <h2>Der Hub</h2>
            </div>
            <div className="coordinates"><span>PLANET</span><strong>HUB-01</strong><span>SEED</span><strong>LOCAL</strong></div>
          </div>
          <div className="game-frame">
            <GameViewport />
            <div className="frame-corner frame-corner-tl" aria-hidden="true" />
            <div className="frame-corner frame-corner-br" aria-hidden="true" />
            <div className="world-hint" aria-live="polite">VORSCHAU · KEINE SERVERVERBINDUNG</div>
          </div>
          <nav className="action-bar" aria-label="Spielmenü">
            {panels.map((panel, index) => (
              <button
                className={`action-slot ${activePanel === panel ? "selected" : ""}`}
                key={panel}
                type="button"
                aria-pressed={activePanel === panel}
                onClick={() => setActivePanel(activePanel === panel ? null : panel)}
              >
                <span className="slot-number">{index + 1}</span>
                <span>{panel}</span>
              </button>
            ))}
          </nav>
          {activePanel && (
            <section className="panel drawer" aria-live="polite">
              <div className="drawer-heading">
                <h3>{activePanel}</h3>
                <button type="button" className="text-button" onClick={() => setActivePanel(null)}>Schließen</button>
              </div>
              <p>{activePanel} ist im Konzept vorgesehen. Die Datenanbindung wird nach Prüfung des Rust-Protokolls ergänzt.</p>
            </section>
          )}
        </section>

        <aside className="right-rail" aria-label="Weltinformationen">
          <section className="panel region-panel">
            <p className="panel-label">REGION</p>
            <h2>Zentralstation</h2>
            <p className="muted">Sicherer Bereich</p>
            <div className="region-map" aria-label="Schematische Minimap: Hub-Mitte und vier angrenzende Bereiche">
              <span className="map-node node-center">HUB</span>
              <span className="map-node node-north">N</span>
              <span className="map-node node-east">E</span>
              <span className="map-node node-south">S</span>
              <span className="map-node node-west">W</span>
            </div>
          </section>
          <section className="panel travel-panel">
            <p className="panel-label">REISEZIELE</p>
            <ul className="planet-list">
              <li><span className="planet-dot verdantia" />Verdantia <small>Wald</small></li>
              <li><span className="planet-dot ferrum" />Ferrum <small>Bergbau</small></li>
              <li><span className="planet-dot mycoria" />Mycoria <small>Pilze</small></li>
              <li><span className="planet-dot glacius" />Glacius <small>Eis</small></li>
            </ul>
            <p className="muted small-note">Planetenauswahl derzeit nur Vorschau.</p>
          </section>
          <section className="panel connection-panel">
            <p className="panel-label">VERBINDUNG</p>
            <strong className="offline-label">Nicht verbunden</strong>
            <p className="muted">Der WebSocket-Transport ist noch nicht mit dem Rust-Protokoll verdrahtet.</p>
          </section>
        </aside>
      </section>
      <footer className="footer-line">
        <span>PIGPUNK CLIENT STARTER 0.1.0</span>
        <span>LOKALE SZENE · KEIN MMO-BACKEND</span>
      </footer>
    </main>
  );
}
