export type DotMode = "threshold" | "halftone";

export type RestDot = { x: number; y: number; r: number };

export type SampleOptions = {
  gap: number;
  dot: number;
  mode: DotMode;
  threshold?: number;
};

/**
 * Échantillonne une image RGBA sur une grille : chaque cellule assez « encrée »
 * devient un point. threshold = taille fixe (logo, texte) ; halftone = la surface
 * du point suit l'obscurité du pixel (photo).
 */
export function sampleDots(
  data: Uint8ClampedArray,
  width: number,
  height: number,
  { gap, dot, mode, threshold = mode === "threshold" ? 0.5 : 0.06 }: SampleOptions,
): RestDot[] {
  const dots: RestDot[] = [];
  const half = gap / 2;
  for (let y = half; y < height; y += gap) {
    for (let x = half; x < width; x += gap) {
      const i = (Math.floor(y) * width + Math.floor(x)) * 4;
      const alpha = data[i + 3] / 255;
      if (mode === "threshold") {
        if (alpha >= threshold) dots.push({ x, y, r: dot / 2 });
        continue;
      }
      const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
      const ink = alpha * (1 - lum);
      if (ink >= threshold) dots.push({ x, y, r: (dot / 2) * Math.sqrt(ink) });
    }
  }
  return dots;
}

export type Offset = { px: number; py: number; vx: number; vy: number };

export type SpringOptions = {
  reach: number; // rayon d'activation (px)
  force: number; // répulsion, divisée par le carré de la distance
  spring: number; // rappel vers la position de repos
  friction: number; // amortissement de la vitesse
};

export const SPRING: SpringOptions = { reach: 175, force: 6500, spring: 0.02, friction: 0.93 };

/** Distance² minimale : évite une force infinie quand le curseur est pile sur un point. */
const MIN_D2 = 64;

/**
 * Avance d'une frame le décalage (px/py) d'un point : repoussé par le curseur
 * dans un rayon `reach` (force en 1/d²), rappelé vers 0 par un ressort amorti.
 * La position de repos (x/y) ne bouge jamais.
 */
export function stepSpring(dot: RestDot & Offset, mx: number, my: number, o: SpringOptions = SPRING): void {
  const dx = dot.x + dot.px - mx;
  const dy = dot.y + dot.py - my;
  const d2 = dx * dx + dy * dy;
  if (d2 < o.reach * o.reach && d2 > 0.0001) {
    const d = Math.sqrt(d2);
    const f = o.force / Math.max(d2, MIN_D2);
    dot.vx += (dx / d) * f;
    dot.vy += (dy / d) * f;
  }
  dot.vx = (dot.vx - dot.px * o.spring) * o.friction;
  dot.vy = (dot.vy - dot.py * o.spring) * o.friction;
  dot.px += dot.vx;
  dot.py += dot.vy;
}
