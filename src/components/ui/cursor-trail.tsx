"use client";

import { useEffect, useRef } from "react";

const GAP = 8; // sous-grille de la trame de fond (24 px)
const RADIUS = 40;
const LIFE = 750; // ms
const STEP = 6; // un tampon tous les 6 px parcourus

type Stamp = { x: number; y: number; t: number };

/**
 * Traînée de points derrière le curseur, en mix-blend-mode difference.
 * Souris uniquement (pas d'écran tactile), coupée en reduced-motion.
 */
export function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    let stamps: Stamp[] = [];
    let last: { x: number; y: number } | null = null;
    let raf = 0;
    const heat = new Map<number, number>();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      raf = 0;
      stamps = stamps.filter((s) => now - s.t < LIFE);
      heat.clear();
      const cols = Math.ceil(innerWidth / GAP) + 1;
      for (const s of stamps) {
        const life = 1 - (now - s.t) / LIFE;
        const c0 = Math.max(0, Math.floor((s.x - RADIUS) / GAP));
        const r0 = Math.max(0, Math.floor((s.y - RADIUS) / GAP));
        const c1 = Math.ceil((s.x + RADIUS) / GAP);
        const r1 = Math.ceil((s.y + RADIUS) / GAP);
        for (let r = r0; r <= r1; r++) {
          for (let c = c0; c <= c1; c++) {
            const d = Math.hypot(c * GAP - s.x, r * GAP - s.y);
            if (d >= RADIUS) continue;
            const v = life * (1 - d / RADIUS);
            const key = r * cols + c;
            if (v > (heat.get(key) ?? 0)) heat.set(key, v);
          }
        }
      }
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      for (const [key, v] of heat) {
        const x = (key % cols) * GAP;
        const y = Math.floor(key / cols) * GAP;
        const size = 1 + v * 2.2;
        ctx.moveTo(x + size, y);
        ctx.arc(x, y, size, 0, Math.PI * 2);
      }
      ctx.fill();
      if (stamps.length) raf = requestAnimationFrame(frame);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;
      if (last) {
        // interpolation : pas de trou quand la souris va vite
        const dist = Math.hypot(x - last.x, y - last.y);
        for (let d = STEP; d < dist; d += STEP) {
          const k = d / dist;
          stamps.push({ x: last.x + (x - last.x) * k, y: last.y + (y - last.y) * k, t: now });
        }
      }
      stamps.push({ x, y, t: now });
      last = { x, y };
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      last = null;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] h-full w-full mix-blend-difference max-[799px]:hidden"
    />
  );
}
