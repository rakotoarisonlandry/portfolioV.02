"use client";

import { useEffect, useRef } from "react";

const CELL = 4;

/**
 * Bande de pixels qui « dissout » une section dans la suivante, façon MISC Studio.
 * Couleur = `color` CSS de l'élément (currentColor). Par défaut le haut est
 * transparent et le bas plein ; `flip` inverse. Décoratif : sans JS, rien ne s'affiche.
 */
export function PixelEdge({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = getComputedStyle(canvas).color;

      // Aléatoire déterministe : le même motif à chaque rendu.
      let seed = 7;
      const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

      for (let x = 0; x < w; x += CELL) {
        // Crête ondulée : la limite monte et descend le long de la largeur.
        const wave = 0.5 + 0.3 * Math.sin(x / 190) + 0.15 * Math.sin(x / 61 + 1.3);
        const edge = 0.15 + 0.6 * Math.min(1, Math.max(0, wave));
        for (let y = 0; y < h; y += CELL) {
          const t = flip ? 1 - y / h : y / h; // 0 = côté transparent, 1 = côté plein
          const p = (t - edge) / 0.3 + 0.5;
          if (rand() < p) ctx.fillRect(x, y, CELL, CELL);
        }
      }
    };

    draw();
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    const themeObserver = new MutationObserver(draw);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      ro.disconnect();
      themeObserver.disconnect();
    };
  }, [flip]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none block h-[clamp(48px,6vw,88px)] w-full ${className}`}
    />
  );
}
