"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { PortfolioCard } from "@/components/ui/portfolio-card";
import { useLanguage } from "@/components/layout/language-provider";
import { easeOutQuart, pinProgress, stepStyle } from "@/lib/motion";

const SNAP_DELAY = 380;
const SNAP_RANGE = 0.3;
const SNAP_DURATION = 1100;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Projets « un à la fois » : la section reste épinglée pendant le défilement, qui fait
 * avancer f de 0 à n-1. Chaque carte se place selon d = i - f (décalage, flou, fondu),
 * un cadran tourne avec f, et la page se cale sur le projet le plus proche à l'arrêt.
 * Sans JS : simple pile de cartes.
 */
export function ProjectSteps({ projects }: { projects: Project[] }) {
  const { language } = useLanguage();
  const en = language === "en";
  const root = useRef<HTMLElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const dial = useRef<HTMLDivElement>(null);
  const goTo = useRef<(i: number, instant?: boolean) => void>(() => {});
  const [active, setActive] = useState(0);
  const n = projects.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let snapTimer = 0;
    let snapRaf = 0;
    let current = -1;

    const range = () => el.offsetHeight - window.innerHeight;
    const stepTop = (i: number) => el.getBoundingClientRect().top + window.scrollY + (i / (n - 1)) * range();

    const render = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const f = pinProgress(rect.top, rect.height, window.innerHeight) * (n - 1);
      const idx = Math.round(f);
      items.current.forEach((item, i) => {
        if (!item) return;
        const d = i - f;
        const s = stepStyle(d);
        // reduced-motion : simple fondu sur place, sans flou ni déplacement
        item.style.transform = reduced ? "translateY(-50%)" : `translateY(calc(-50% + ${s.y.toFixed(2)}svh))`;
        item.style.filter = reduced || s.blur < 0.05 ? "none" : `blur(${s.blur.toFixed(2)}px)`;
        item.style.opacity = reduced ? (i === idx ? "1" : "0") : s.opacity.toFixed(3);
        // valeurs explicites : le CSS masque les cartes 2+ avant le premier rendu
        item.style.visibility = (reduced ? i !== idx : s.hidden) ? "hidden" : "visible";
        item.style.pointerEvents = i === idx ? "auto" : "none";
      });
      dial.current?.style.setProperty("--f", f.toFixed(3));
      if (idx !== current) {
        current = idx;
        setActive(idx);
      }
    };

    const cancelSnap = () => {
      cancelAnimationFrame(snapRaf);
      snapRaf = 0;
    };

    const scrollToY = (target: number) => {
      cancelSnap();
      const from = window.scrollY;
      const t0 = performance.now();
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / SNAP_DURATION);
        window.scrollTo({ top: from + (target - from) * easeOutQuart(k), behavior: "instant" });
        snapRaf = k < 1 ? requestAnimationFrame(tick) : 0;
      };
      snapRaf = requestAnimationFrame(tick);
    };

    // Calage : à l'arrêt du défilement, si on est à moins de 0,3 étape d'un projet, on glisse dessus.
    const snap = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top > 0 || rect.bottom < window.innerHeight) return;
      const f = pinProgress(rect.top, rect.height, window.innerHeight) * (n - 1);
      const nearest = Math.round(f);
      const gap = Math.abs(f - nearest);
      if (gap > 0.002 && gap < SNAP_RANGE) scrollToY(stepTop(nearest));
    };

    goTo.current = (i, instant = false) => {
      if (instant || reduced) {
        cancelSnap();
        window.scrollTo({ top: stepTop(i), behavior: "instant" });
      } else scrollToY(stepTop(i));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(render);
      window.clearTimeout(snapTimer);
      if (!snapRaf) snapTimer = window.setTimeout(snap, SNAP_DELAY);
    };
    const onUserInput = () => cancelSnap();

    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onUserInput, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    window.addEventListener("keydown", onUserInput);
    return () => {
      cancelAnimationFrame(raf);
      cancelSnap();
      window.clearTimeout(snapTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", onUserInput);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("keydown", onUserInput);
      goTo.current = () => {};
    };
  }, [n]);

  return (
    <section ref={root} id="projects" className="proj-steps" style={{ "--n": n } as CSSProperties}>
      <div className="proj-sticky">
        <div className="mx-auto grid h-full shell grid-cols-[0.85fr_1.15fr] gap-14 max-[799px]:grid-cols-1 max-[799px]:grid-rows-[auto_1fr] max-[799px]:gap-4">
          <div className="proj-aside flex flex-col justify-center">
            <p className="mb-5 text-[10px] font-semibold tracking-[1.9px] text-[var(--brand-ink-soft)] max-[799px]:mb-3">
              01 / {en ? "SELECTED PROJECTS" : "PROJETS SÉLECTIONNÉS"}
            </p>
            <h2 className="text-[clamp(28px,3.2vw,43px)] font-medium leading-tight tracking-[-1.8px] max-[799px]:text-[26px]">
              {en ? <>Code comes <em className="animate-heartbeat">to life.</em></> : <>Le code prend <em className="animate-heartbeat">la vie.</em></>}
            </h2>

            <div className="mt-10 flex items-center gap-6 max-[799px]:mt-4">
              <div ref={dial} className="proj-dial" aria-hidden="true">
                <div className="proj-dial-wheel">
                  {Array.from({ length: 24 }, (_, i) => (
                    <span key={i} style={{ "--t": i } as CSSProperties} />
                  ))}
                </div>
              </div>
              <p className="proj-count">
                <span className="text-[var(--brand-accent)]">{pad(active + 1)}</span>
                <span className="text-[var(--brand-ink-soft)]"> / {pad(n)}</span>
              </p>
            </div>

            <ol className="proj-index mt-8 max-[799px]:hidden">
              {projects.map((project, i) => (
                <li key={project.slug}>
                  <button
                    type="button"
                    className={i === active ? "is-active" : ""}
                    aria-current={i === active ? "step" : undefined}
                    onClick={() => goTo.current(i)}
                  >
                    <span>{pad(i + 1)}</span> {project.title}
                  </button>
                </li>
              ))}
            </ol>

            <Link href="/work" className="arrow-link mt-8 inline-flex w-fit items-center gap-2 text-xs font-medium text-[var(--brand-ink-soft)] transition hover:text-[var(--brand-accent)] max-[799px]:hidden">
              {en ? "All projects" : "Tous les projets"} <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="proj-stage">
            {projects.map((project, i) => (
              <div
                key={project.slug}
                ref={(node) => {
                  items.current[i] = node;
                }}
                className="proj-item"
                onFocus={(event) => {
                  // clavier uniquement : centre le projet qui reçoit le focus
                  if (event.target.matches(":focus-visible")) goTo.current(i, true);
                }}
              >
                <PortfolioCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
