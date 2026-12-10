"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { easeOutExpo } from "@/lib/motion";

export function MotionEffects() {
  // Défilement fluide, désactivé si l'utilisateur réduit les animations (repli : scroll natif).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, duration: 1.15, easing: easeOutExpo });
    // Loader et menu mobile posent data-scroll-lock sur <html> : on fige le défilement.
    const html = document.documentElement;
    const sync = () => (html.hasAttribute("data-scroll-lock") ? lenis.stop() : lenis.start());
    const lock = new MutationObserver(sync);
    lock.observe(html, { attributes: true, attributeFilter: ["data-scroll-lock"] });
    sync();
    return () => {
      lock.disconnect();
      lenis.destroy();
    };
  }, []);

  // Reveal : chaque [data-reveal] reçoit .is-in une seule fois à son entrée dans l'écran.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("js");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    const scan = () =>
      document
        .querySelectorAll("[data-reveal]:not(.is-in)")
        .forEach((el) => io.observe(el));
    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (pending) return;
      pending = requestAnimationFrame(() => {
        pending = 0;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(pending);
    };
  }, []);

  return null;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-arrive">
      {children}
    </div>
  );
}
