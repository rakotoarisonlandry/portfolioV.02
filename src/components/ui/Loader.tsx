"use client";

import { DotField, type DotState } from "./dot-field";

export default function Loader({
  phase,
  onFinish,
}: {
  phase: "form" | "burst";
  onFinish: () => void;
}) {
  return (
    <div
      className={`loader-screen fixed inset-0 z-[100] grid place-items-center bg-[var(--brand-paper)] transition-opacity duration-700 ${phase === "burst" ? "pointer-events-none opacity-0" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Chargement du portfolio"
    >
      <div className="h-[clamp(90px,16vw,180px)] w-[min(82vw,560px)]">
        <DotField
          text="landry."
          gap={4}
          dot={2.6}
          state={phase}
          onDone={(state: DotState) => {
            if (state === "burst") onFinish();
          }}
        />
      </div>
    </div>
  );
}
