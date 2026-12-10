"use client";

import { useEffect, useRef } from "react";
import { sampleDots, stepSpring, type DotMode, type RestDot } from "@/lib/dots";
import { easeInOutCubic, easeOut } from "@/lib/motion";

export type DotState = "form" | "burst" | "idle";

type DotFieldProps = {
  src?: string;
  text?: string;
  mode?: DotMode;
  gap?: number;
  dot?: number;
  interactive?: boolean;
  state?: DotState;
  fit?: "contain" | "cover";
  duration?: number;
  className?: string;
  onDone?: (state: DotState) => void;
};

type LiveDot = RestDot & {
  px: number;
  py: number;
  vx: number;
  vy: number;
  sx: number;
  sy: number;
  bx: number;
  by: number;
};

const FAR = -1e6;
const POINTER_MARGIN = 80;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Champ de points : une image ou un texte rendu hors-écran, échantillonné sur une
 * grille, puis dessiné en points. Phases form (assemblage) / burst (explosion) / idle.
 */
export function DotField({
  src,
  text,
  mode = "threshold",
  gap = 4,
  dot = 2,
  interactive = false,
  state = "idle",
  fit = "contain",
  duration = 1500,
  className = "",
  onDone,
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<DotState>(state);
  const onDoneRef = useRef(onDone);
  const restartRef = useRef<() => void>(() => {});
  const durationRef = useRef(duration);

  useEffect(() => {
    onDoneRef.current = onDone;
    durationRef.current = duration;
  }, [onDone, duration]);

  useEffect(() => {
    stateRef.current = state;
    restartRef.current();
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: LiveDot[] = [];
    let color = "#7046d5";
    let width = 0;
    let height = 0;
    let t0 = -1; // début de la phase, posé à la première frame visible
    let doneFor: DotState | null = null;
    let visible = false;
    let raf = 0;
    let resizeRaf = 0;
    let mx = FAR;
    let my = FAR;
    let disposed = false;

    const readColor = () => {
      const style = getComputedStyle(canvas);
      color =
        style.getPropertyValue("--dot-color").trim() ||
        style.getPropertyValue("--brand-accent").trim() ||
        "#7046d5";
    };

    const frame = (now: number) => {
      raf = 0;
      if (t0 < 0) t0 = now;
      const phase = stateRef.current;
      const k = reduced || phase === "idle" ? 1 : Math.min(1, (now - t0) / durationRef.current);
      // assemblage en cubique in-out, explosion en sortie rapide
      const e = phase === "form" ? easeInOutCubic(k) : easeOut(k);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.globalAlpha = phase === "form" ? e : phase === "burst" ? 1 - e : 1;
      ctx.beginPath();
      let moving = false;
      for (const d of dots) {
        if (interactive && !reduced) {
          stepSpring(d, mx, my);
          if (Math.abs(d.px) + Math.abs(d.py) > 0.05) moving = true;
        }
        let x = d.x + d.px;
        let y = d.y + d.py;
        if (phase === "form") {
          x += d.sx * (1 - e);
          y += d.sy * (1 - e);
        } else if (phase === "burst") {
          x += d.bx * e;
          y += d.by * e;
        }
        ctx.moveTo(x + d.r, y);
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
      }
      ctx.fill();
      if (k >= 1 && doneFor !== phase) {
        doneFor = phase;
        onDoneRef.current?.(phase);
      }
      if (visible && (k < 1 || moving || mx !== FAR)) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible && dots.length) raf = requestAnimationFrame(frame);
    };

    restartRef.current = () => {
      t0 = -1;
      doneFor = null;
      start();
    };

    const build = async () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = Math.round(width);
      off.height = Math.round(height);
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      if (text) {
        await document.fonts.ready;
        const family = getComputedStyle(canvas).fontFamily;
        let size = off.height * 0.8;
        octx.font = `700 ${size}px ${family}`;
        size = Math.min(size, (size * off.width * 0.96) / octx.measureText(text).width);
        octx.font = `700 ${size}px ${family}`;
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillStyle = "#000";
        octx.fillText(text, off.width / 2, off.height / 2);
      } else if (src) {
        const img = await loadImage(src).catch(() => null);
        if (!img) return;
        const scale = (fit === "cover" ? Math.max : Math.min)(
          off.width / img.naturalWidth,
          off.height / img.naturalHeight,
        );
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        octx.drawImage(img, (off.width - w) / 2, (off.height - h) / 2, w, h);
      }
      if (disposed) return;

      const rest = sampleDots(
        octx.getImageData(0, 0, off.width, off.height).data,
        off.width,
        off.height,
        { gap, dot, mode },
      );
      const cx = width / 2;
      const cy = height / 2;
      dots = rest.map((d) => {
        const angle = Math.atan2(d.y - cy, d.x - cx) + (Math.random() - 0.5) * 0.6;
        const distance = 60 + Math.random() * 160;
        return {
          ...d,
          px: 0,
          py: 0,
          vx: 0,
          vy: 0,
          sx: (Math.random() - 0.5) * width * 0.8,
          sy: (Math.random() - 0.5) * height * 0.8,
          bx: Math.cos(angle) * distance,
          by: Math.sin(angle) * distance,
        };
      });
      readColor();
      canvas.parentElement?.classList.add("dots-ready");
      start();
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside =
        x > -POINTER_MARGIN &&
        y > -POINTER_MARGIN &&
        x < rect.width + POINTER_MARGIN &&
        y < rect.height + POINTER_MARGIN;
      mx = inside ? x : FAR;
      my = inside ? y : FAR;
      if (inside) start();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => void build());
    });
    ro.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColor();
      start();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    if (interactive && !reduced) {
      window.addEventListener("pointermove", onPointer, { passive: true });
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      restartRef.current = () => {};
    };
  }, [src, text, mode, gap, dot, interactive, fit]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  );
}
