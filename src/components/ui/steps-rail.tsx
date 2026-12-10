"use client";

import { useEffect, useRef } from "react";
import { railProgress } from "@/lib/motion";

export type Step = { title: string; text: string };

export function StepsRail({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const p = railProgress(rect.top, rect.height, window.innerHeight);
      el.style.setProperty("--rail", String(p));
      const items = el.querySelectorAll<HTMLElement>("[data-step]");
      items.forEach((item, i) => item.toggleAttribute("data-lit", p > i / items.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="steps-rail my-10">
      <div className="steps-rail-track" aria-hidden="true">
        <span />
      </div>
      <ol className="grid grid-cols-4 gap-[25px] max-[799px]:grid-cols-2">
        {steps.map((step, i) => (
          <li key={step.title} data-step="">
            <span className="steps-rail-dot" aria-hidden="true" />
            <span className="text-[12px] text-[var(--portfolio-purple)]">0{i + 1}</span>
            <h3 className="mt-[18px] font-medium">{step.title}</h3>
            <p className="text-[12px] leading-[1.9] text-[var(--portfolio-muted)]">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
