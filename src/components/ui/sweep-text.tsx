"use client";

import { useEffect, useRef } from "react";
import { sweepProgress } from "@/lib/motion";

/** Paragraphe dont les mots s'allument un à un pendant le défilement (85 % → 35 % de l'écran). */
export function SweepText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.children) as HTMLElement[];
    let lit = -1;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const n = Math.round(sweepProgress(r.top, r.height, window.innerHeight) * words.length);
      if (n === lit) return;
      lit = n;
      words.forEach((word, i) => word.classList.toggle("is-lit", i < n));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [text]);

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="sweep-word">
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
