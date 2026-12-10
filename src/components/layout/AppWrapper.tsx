"use client";

import { useEffect, useState, type ReactNode } from "react";
import Loader from "@/components/ui/Loader";

const LOADER_MINIMUM_DURATION = 1500; // = durée d'assemblage des points

export default function AppWrapper({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<"form" | "burst" | "done">("form");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timeoutId: number | undefined;

    const finishLoading = () => {
      timeoutId = window.setTimeout(
        () => setPhase(reduced ? "done" : "burst"),
        reduced ? 0 : LOADER_MINIMUM_DURATION,
      );
    };

    if (document.readyState === "complete") {
      finishLoading();
    } else {
      window.addEventListener("load", finishLoading, { once: true });
    }

    return () => {
      window.removeEventListener("load", finishLoading);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-scroll-lock", phase === "form");
  }, [phase]);

  return (
    <>
      {children}
      {phase !== "done" && (
        <Loader phase={phase} onFinish={() => setPhase("done")} />
      )}
    </>
  );
}
