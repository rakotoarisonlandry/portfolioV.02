import type { CSSProperties } from "react";

/** Texte dont chaque lettre roule vers le haut au survol du lien parent (décalage par lettre). */
export function RollText({ text }: { text: string }) {
  return (
    <span className="roll">
      <span className="sr-only">{text}</span>
      {[...text].map((char, i) => (
        <span key={i} className="roll-char" aria-hidden="true" style={{ "--i": i } as CSSProperties}>
          <span>{char}</span>
          <span>{char}</span>
        </span>
      ))}
    </span>
  );
}
