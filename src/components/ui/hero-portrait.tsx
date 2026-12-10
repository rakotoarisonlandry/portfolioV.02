"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { DotField, type DotState } from "./dot-field";
import { onUnlock } from "@/lib/unlock";

type Phase = "wait" | "form" | "burst" | "photo";

/**
 * Portrait du hero : les points dessinent le visage, puis s'envolent pendant que la
 * vraie photo se révèle, nette. Ensuite, léger parallaxe à la souris.
 * Sans JS : la photo s'affiche directement.
 */
export function HeroPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("wait");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return onUnlock(() => setPhase(reduced ? "photo" : "form"));
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const move = (event: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, (event.clientX - r.left) / r.width - 0.5));
      const y = Math.max(-1, Math.min(1, (event.clientY - r.top) / r.height - 0.5));
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const onDone = (state: DotState) => {
    if (state === "form") window.setTimeout(() => setPhase("burst"), 250);
    if (state === "burst") setPhase("photo");
  };

  return (
    <div
      ref={ref}
      data-phase={phase}
      className="hero-portrait relative h-[clamp(440px,46vw,620px)] max-[1050px]:h-[clamp(400px,48vw,500px)] max-[799px]:h-[clamp(390px,82vw,540px)] max-[560px]:h-[min(125vw,470px)]"
    >
      <div className="hero-halo" aria-hidden="true" />
      <div className="hero-parallax absolute inset-0">
        <Image
          src="/assets/profil.png"
          alt="Portrait de Landry Rakotoarison"
          fill
          priority
          sizes="(max-width: 799px) 90vw, 42vw"
          className="hero-photo object-contain object-center"
        />
        {(phase === "form" || phase === "burst") && (
          <DotField
            src="/assets/profil.png"
            mode="halftone"
            gap={5}
            dot={5}
            interactive
            state={phase}
            duration={phase === "burst" ? 1100 : 1500}
            onDone={onDone}
            className="absolute inset-0"
          />
        )}
      </div>
    </div>
  );
}
