"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { onUnlock } from "@/lib/unlock";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const format = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Indian/Antananarivo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

/** Heure locale de Madagascar : chaque chiffre est une molette qui roule jusqu'à sa valeur à l'apparition. */
export function LocalTime() {
  const ref = useRef<HTMLSpanElement>(null);
  const [time, setTime] = useState("00:00");
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 10_000);
    // Attend aussi que le loader soit levé, pour que la molette soit visible.
    let stop = () => {};
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        stop = onUnlock(() => setArmed(true));
      },
      { threshold: 0.6 },
    );
    if (ref.current) io.observe(ref.current);
    return () => {
      window.clearInterval(id);
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <span ref={ref} className="local-time">
      <span>·</span>
      <time className="inline-flex">
        <span className="sr-only">{time}</span>
        {[...time].map((char, i) =>
          /\d/.test(char) ? (
            <span
              key={i}
              className="reel"
              aria-hidden="true"
              style={{ "--d": armed ? Number(char) : 0, "--i": i } as CSSProperties}
            >
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          ) : (
            <span key={i} aria-hidden="true">
              {char}
            </span>
          ),
        )}
      </time>
      <span>GMT+3</span>
    </span>
  );
}
