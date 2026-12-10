/** Approximation de --ease-out (cubic-bezier(.22,1,.36,1)) pour les animations canvas. */
export function easeOut(t: number): number {
  const k = Math.min(Math.max(t, 0), 1);
  return 1 - Math.pow(1 - k, 4);
}

/** Progression d'un rail : 0 quand le haut du bloc atteint 85 % de l'écran, 1 quand son bas atteint 45 %. */
export function railProgress(top: number, height: number, viewport: number): number {
  const p = (0.85 * viewport - top) / (0.4 * viewport + height);
  return Math.min(1, Math.max(0, p));
}
