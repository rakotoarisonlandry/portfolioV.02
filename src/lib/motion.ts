const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/** Approximation de --ease-out (cubic-bezier(.22,1,.36,1)) pour les animations canvas. */
export function easeOut(t: number): number {
  return 1 - Math.pow(1 - clamp01(t), 4);
}

/** Cubique in-out : assemblage des points. */
export function easeInOutCubic(t: number): number {
  const k = clamp01(t);
  return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
}

/** Exponentielle out : easing du défilement fluide (Lenis). */
export function easeOutExpo(t: number): number {
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

/** Progression d'un rail : 0 quand le haut du bloc atteint 85 % de l'écran, 1 quand son bas atteint 45 %. */
export function railProgress(top: number, height: number, viewport: number): number {
  const p = (0.85 * viewport - top) / (0.4 * viewport + height);
  return clamp01(p);
}

/**
 * Progression du « sweep » de texte : 0 quand le haut du bloc est à 85 % de l'écran,
 * 1 quand son bas atteint 35 %.
 */
export function sweepProgress(top: number, height: number, viewport: number): number {
  const p = (0.85 * viewport - top) / (0.5 * viewport + height);
  return clamp01(p);
}
