"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { DotField, type DotState } from "@/components/ui/dot-field";
import { RobiaVisual } from "@/components/ui/robia-visual";
import { useLanguage } from "@/components/layout/language-provider";
import { easeOutQuart, pinProgress, stepStyle } from "@/lib/motion";

const SNAP_DELAY = 380;
const SNAP_RANGE = 0.3;
const SNAP_DURATION = 1100;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Projets « un à la fois » : la section reste épinglée pendant le défilement, qui fait
 * avancer f de 0 à n-1. À gauche, un arc numéroté tourne avec f ; au centre, le texte du
 * projet se place selon d = i - f (décalage, flou, fondu) ; à droite, l'image du projet
 * se recompose en points. La page se cale sur le projet le plus proche à l'arrêt.
 * Sans JS : simple pile de projets.
 */
export function ProjectSteps({ projects }: { projects: Project[] }) {
  const { language } = useLanguage();
  const en = language === "en";
  const root = useRef<HTMLElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const goTo = useRef<(i: number, instant?: boolean) => void>(() => {});
  const [active, setActive] = useState(0);
  const n = projects.length;
  const current = projects[active];

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let snapTimer = 0;
    let snapRaf = 0;
    let shown = -1;

    const range = () => el.offsetHeight - window.innerHeight;
    const stepTop = (i: number) => el.getBoundingClientRect().top + window.scrollY + (i / (n - 1)) * range();

    const render = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const f = pinProgress(rect.top, rect.height, window.innerHeight) * (n - 1);
      const idx = Math.round(f);
      items.current.forEach((item, i) => {
        if (!item) return;
        const s = stepStyle(i - f);
        // reduced-motion : simple fondu sur place, sans flou ni déplacement
        item.style.transform = reduced ? "translateY(-50%)" : `translateY(calc(-50% + ${s.y.toFixed(2)}svh))`;
        item.style.filter = reduced || s.blur < 0.05 ? "none" : `blur(${s.blur.toFixed(2)}px)`;
        item.style.opacity = reduced ? (i === idx ? "1" : "0") : s.opacity.toFixed(3);
        // valeurs explicites : le CSS masque les projets 2+ avant le premier rendu
        item.style.visibility = (reduced ? i !== idx : s.hidden) ? "hidden" : "visible";
        item.style.pointerEvents = i === idx ? "auto" : "none";
      });
      el.style.setProperty("--f", reduced ? String(idx) : f.toFixed(3));
      if (idx !== shown) {
        shown = idx;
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
        {/* Arc numéroté (décoratif) : tourne avec la progression, le projet actif passe au point le plus à droite */}
        <div className="proj-arc" aria-hidden="true">
          <div className="proj-arc-ring" />
          <div className="proj-arc-wheel">
            {projects.map((project, i) => (
              <button
                key={project.slug}
                type="button"
                tabIndex={-1}
                className={`proj-arc-mark ${i === active ? "is-active" : ""}`}
                style={{ "--i": i } as CSSProperties}
                onClick={() => goTo.current(i)}
              >
                <span>{pad(i + 1)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="proj-top mx-auto flex shell items-start justify-between gap-6">
          <p className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
            <span className="flex items-center gap-2 text-[10px] font-semibold tracking-[1.6px] text-[var(--brand-ink-soft)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)]" />
              01 / {en ? "SELECTED PROJECTS" : "PROJETS SÉLECTIONNÉS"}
            </span>
            <span className="text-[clamp(17px,1.6vw,22px)] font-medium tracking-[-0.6px] text-[var(--brand-ink-soft)]">
              {en ? "Code comes to life." : "Le code prend la vie."}
            </span>
          </p>
          <p className="proj-count shrink-0 text-xs font-semibold">
            <span>{pad(active + 1)}</span>
            <span className="text-[var(--brand-ink-soft)]"> / {pad(n)}</span>
          </p>
        </div>

        <div className="proj-body mx-auto grid shell">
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
                <p className="text-[11px] font-semibold tracking-[1.6px] text-[var(--brand-accent)]">
                  {en ? "PROJECT" : "PROJET"} {pad(i + 1)}
                </p>
                <h3 className="mt-4 text-[clamp(40px,5.2vw,76px)] font-medium leading-[1.02] tracking-[-0.04em] max-[799px]:text-[34px]">
                  {project.title}
                </h3>
                <p className="mt-6 max-w-[440px] text-[15px] leading-7 text-[var(--brand-ink-soft)] max-[799px]:mt-3 max-[799px]:text-sm max-[799px]:leading-6">
                  {project.summary}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2 max-[799px]:mt-4">
                  {project.stack.slice(0, 3).map((tag) => (
                    <li key={tag} className="rounded-full border border-[var(--brand-line)] px-3.5 py-1.5 text-[11px] font-medium">
                      {tag}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/work/${project.slug}`}
                  className="arrow-link mt-8 inline-flex items-center gap-2 text-xs font-medium text-[var(--brand-ink-soft)] transition hover:text-[var(--brand-accent)] max-[799px]:mt-5"
                >
                  {en ? "View the project" : "Voir le projet"} <ArrowUpRight size={16} />
                </Link>
              </div>
            ))}
          </div>

          {/* Visuel : le projet se dessine en points, puis la vraie image se révèle, nette */}
          <Link href={`/work/${current.slug}`} tabIndex={-1} aria-hidden="true" className="proj-visual" data-cursor="card">
            <ProjectVisual key={current.slug} project={current} />
          </Link>
        </div>
      </div>
    </section>
  );
}

type Phase = "form" | "burst" | "photo";

/** Même principe que le portrait du hero : points → envol des points → image nette qui se « développe ». */
function ProjectVisual({ project }: { project: Project }) {
  const [phase, setPhase] = useState<Phase>("form");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("photo");
  }, []);

  const onDone = (state: DotState) => {
    if (state === "form") setPhase("burst");
    if (state === "burst") setPhase("photo");
  };

  return (
    <div className="proj-develop" data-phase={phase}>
      <div className="hero-photo absolute inset-0">
        {project.image ? (
          <Image src={project.image} alt="" fill sizes="(max-width: 799px) 90vw, 40vw" className="object-cover" />
        ) : (
          <RobiaVisual />
        )}
      </div>
      {phase !== "photo" && (
        <DotField
          src={project.image}
          text={project.image ? undefined : project.title}
          mode={project.image ? "halftone" : "threshold"}
          fit="cover"
          gap={5}
          dot={4.4}
          state={phase}
          duration={phase === "burst" ? 900 : 1000}
          onDone={onDone}
          className="absolute inset-0"
        />
      )}
    </div>
  );
}
