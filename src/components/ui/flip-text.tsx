"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { onUnlock } from "@/lib/unlock";

const DURATION = 600; // ms, par lettre
const STAGGER = 25; // ms entre deux lettres : effet de vague

/**
 * Titre « volet » : chaque lettre existe en deux copies empilées dans un masque. Au
 * déclenchement, la copie visible monte et sort par le haut pendant que sa jumelle
 * arrive par le bas, lettre après lettre. Puis les rôles s'échangent pour que le
 * prochain passage monte encore. Joué une fois à l'apparition, puis à chaque survol
 * du titre qui le contient. Sans JS ou en reduced-motion : texte statique.
 */
export function FlipText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const count = el.querySelectorAll(".flip-char").length;
    let busy = false;
    let timer = 0;

    const play = () => {
      if (busy) return;
      busy = true;
      el.classList.add("is-turning");
      timer = window.setTimeout(() => {
        // échange des rôles sans transition : la copie sortie repasse sous le masque
        el.classList.add("is-settling");
        el.classList.remove("is-turning");
        el.classList.toggle("is-swapped");
        void el.offsetWidth;
        el.classList.remove("is-settling");
        busy = false;
      }, DURATION + count * STAGGER);
    };

    const host = el.closest<HTMLElement>("h1, h2, h3, [data-flip-host]") ?? el;
    host.addEventListener("pointerenter", play);

    let stopUnlock = () => {};
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        stopUnlock = onUnlock(play);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      window.clearTimeout(timer);
      host.removeEventListener("pointerenter", play);
      io.disconnect();
      stopUnlock();
    };
  }, [text]);

  let i = 0;
  return (
    <span ref={ref} className="flip-text">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="flip-word">
              {[...word].map((char) => {
                const index = i++;
                return (
                  <span key={index} className="flip-char" style={{ "--i": index } as CSSProperties}>
                    <span className="flip-a">{char}</span>
                    <span className="flip-b">{char}</span>
                  </span>
                );
              })}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
