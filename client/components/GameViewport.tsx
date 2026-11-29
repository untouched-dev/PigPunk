"use client";

import { useEffect, useRef, useState } from "react";
import type Phaser from "phaser";

export function GameViewport() {
  const hostRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const [status, setStatus] = useState("Lade lokale Spielszene …");

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      if (!hostRef.current || gameRef.current) return;
      try {
        const [{ default: Phaser }, { HubIsoScene }] = await Promise.all([
          import("phaser"),
          import("@/game/scenes/HubIsoScene")
        ]);
        if (cancelled || !hostRef.current) return;

        const game = new Phaser.Game({
          type: Phaser.WEBGL,
          parent: hostRef.current,
          backgroundColor: "#090f13",
          width: 960,
          height: 600,
          transparent: false,
          render: { antialias: false, pixelArt: true, roundPixels: true },
          scale: {
            mode: Phaser.Scale.RESIZE,
            autoCenter: Phaser.Scale.CENTER_BOTH,
            width: 960,
            height: 600
          },
          scene: [HubIsoScene]
        });
        gameRef.current = game;
        setStatus("Lokale Szene geladen");
      } catch (error) {
        console.error("PigPunk Phaser bootstrap failed", error);
        setStatus("Spielszene konnte nicht geladen werden");
      }
    }

    void boot();
    return () => {
      cancelled = true;
      gameRef.current?.destroy(true);
      gameRef.current = null;
    };
  }, []);

  return (
    <div className="game-viewport-wrap">
      <div ref={hostRef} className="game-viewport" role="img" aria-label="Lokale isometrische Hub-Vorschau. Mit WASD oder Pfeiltasten die Platzhalterfigur bewegen." />
      <span className="sr-only" aria-live="polite">{status}</span>
    </div>
  );
}
