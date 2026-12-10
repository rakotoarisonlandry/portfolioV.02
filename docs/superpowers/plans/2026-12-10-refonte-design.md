# Refonte design (style MISC Studio) — plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Donner au portfolio la cohérence systémique de MISC Studio (tokens, champ de points, animations nommées) sans toucher aux couleurs, textes et données.

**Architecture:** Les tokens et toute la CSS de mouvement vivent dans `src/app/globals.css`. La logique pure (échantillonnage des points, ressort, easing, progression du rail) est dans `src/lib/dots.ts` et `src/lib/motion.ts`, testée avec le runner natif de Node. Un seul composant canvas `DotField` est réutilisé par le loader, le hero, les cartes et le footer ; un composant `MotionEffects` gère Lenis et le reveal au scroll.

**Tech Stack:** Next.js 16 (app router), React 19, Tailwind CSS 4, TypeScript, Lenis, `node --test` (Node 24).

**Spec :** `docs/superpowers/specs/2026-12-10-misc-design-system-design.md`

## Global Constraints

- Couleurs inchangées : accent `#7046d5` (sombre `#bd9af3`), hover `#5933b5`, encre `#24232a`/`#696773`, fond `#faf9f6` (sombre `#17141c`), traits `#e6e3e9` (sombre `#39323f`). Police Poppins.
- Aucun texte FR/EN, aucune donnée de `src/data/projects.ts`, aucune route ni le formulaire de contact ne changent.
- Une seule nouvelle dépendance : `lenis`. `lottie-react` est retirée.
- Tout fonctionne sans JS et avec `prefers-reduced-motion: reduce` (contenu visible, pas de mouvement).
- Commits : messages courts en français, préfixes `feat:`/`fix:`/`style:`/`refactor:`/`chore:`/`test:`, **aucune mention de Claude ni ligne `Co-Authored-By`**. Branche : `refonte-design`.
- Vérifications disponibles : `npm run typecheck`, `npm run lint`, `npm test` (ajouté en tâche 2), `npm run build`.

---

### Task 1: Tokens, conteneur fluide, CSS de mouvement et ménage

**Files:**
- Modify: `src/app/globals.css`
- Modify (sed) : `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/app/services/page.tsx`, `src/app/work/page.tsx`, `src/components/layout/footer.tsx`, `src/components/layout/navigation.tsx`, `src/components/sections/project-page-content.tsx`
- Modify: `src/lib/theme.ts`
- Delete: `src/components/layout/background-canvas.tsx`, `src/components/sections/hero-section.tsx`, `src/components/sections/about-section.tsx`, `src/components/ui/animated-text.tsx`

**Interfaces:**
- Produces (CSS) : variables `--brand-*`, `--ease-*`, `--dur-*`, `--gutter`, `--space-*`, `--container`, `--dot-color` ; classes `.shell`, `.btn-sheen`, `.live-dot`, `.arrow-link`, `.page-arrive`, `.marquee`, `.marquee-track`, `.dots-fallback` (+ `.dots-ready` posé par JS), `.steps-rail*`, attribut `[data-reveal]` (+ `.is-in`), classe `js` sur `<html>`.

- [ ] **Step 1: Supprimer le code mort**

Vérifier qu'aucun fichier ne les importe, puis supprimer :

```bash
grep -rnE "background-canvas|hero-section|about-section|animated-text" src --include=*.tsx --include=*.ts
# Attendu : aucune ligne (seules les définitions existent dans les fichiers supprimés)
git rm -q src/components/layout/background-canvas.tsx src/components/sections/hero-section.tsx src/components/sections/about-section.tsx src/components/ui/animated-text.tsx
```

- [ ] **Step 2: Retirer les dégradés et l'ancien `:root` de base dans `globals.css`**

Supprimer ce bloc (début du fichier, dans `@layer base`) :

```css
  :root {
    --primary: #9b46e4;
    --accent: #ff6b35;
    --accent-yellow: #fbbf24;
  }

```

Supprimer ce bloc (dans `@layer components`) :

```css
  .gradient-text {
    @apply bg-gradient-to-r from-yellow-400 to-purple-600 bg-clip-text text-transparent;
  }

  .gradient-bg {
    @apply bg-gradient-to-r from-yellow-400 to-purple-600;
  }

  .text-gradient {
    @apply bg-gradient-to-r from-yellow-400 to-yellow-500;
  }
  .accent-bg {
    @apply bg-gradient-to-r from-purple-700 to-purple-600;
  }

```

- [ ] **Step 3: Remplacer le bloc « Portfolio design system » par les tokens**

Remplacer :

```css
/* Portfolio design system */
:root {
  --portfolio-ink: #24232a;
  --portfolio-muted: #696773;
  --portfolio-purple: #7046d5;
  --portfolio-line: #e6e3e9;
}
body {
  margin: 0;
  background: #faf9f6;
```

par :

```css
/* Portfolio design system — tokens (inspiration MISC Studio, couleurs Landry) */
:root {
  --brand-ink: #24232a;
  --brand-ink-soft: #696773;
  --brand-paper: #faf9f6;
  --brand-line: #e6e3e9;
  --brand-accent: #7046d5;
  --brand-accent-deep: #5933b5;
  --brand-live: #4ade80;

  /* Alias historiques : les composants existants continuent de fonctionner. */
  --portfolio-ink: var(--brand-ink);
  --portfolio-muted: var(--brand-ink-soft);
  --portfolio-purple: var(--brand-accent);
  --portfolio-line: var(--brand-line);

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-swift: cubic-bezier(0.32, 0.72, 0, 1);
  --ease-button: cubic-bezier(0.2, 1, 0.25, 1);
  --dur-fast: 0.14s;
  --dur-base: 0.24s;
  --dur-reveal: 0.9s;

  /* Une seule unité fluide, toute l'échelle en dérive. */
  --gutter: clamp(1.5rem, 1.0628rem + 1.7937vw, 3rem);
  --space-3xs: calc(var(--gutter) / 8);
  --space-2xs: calc(var(--gutter) / 4);
  --space-xs: calc(var(--gutter) / 2);
  --space-s: calc(var(--gutter) * 0.75);
  --space-m: var(--gutter);
  --space-l: calc(var(--gutter) * 1.5);
  --space-xl: calc(var(--gutter) * 2);
  --space-2xl: calc(var(--gutter) * 3);
  --space-3xl: calc(var(--gutter) * 4);
  --container: 1200px;

  --dot-color: var(--brand-accent);
}
body {
  margin: 0;
  background: var(--brand-paper);
```

- [ ] **Step 4: Basculer les valeurs sombres sur les tokens**

Remplacer :

```css
html.dark {
  color-scheme: dark;
  --portfolio-ink: #f0edf5;
  --portfolio-muted: #b8b1c3;
  --portfolio-purple: #bd9af3;
  --portfolio-line: #39323f;
}
```

par :

```css
html.dark {
  color-scheme: dark;
  --brand-ink: #f0edf5;
  --brand-ink-soft: #b8b1c3;
  --brand-paper: #17141c;
  --brand-line: #39323f;
  --brand-accent: #bd9af3;
  --brand-accent-deep: #a98be8;
}
```

- [ ] **Step 5: Conteneur fluide `.shell`**

Remplacer :

```css
.shell {
  width: min(1200px, calc(100% - 96px));
  margin-inline: auto;
}
```

par :

```css
.shell {
  width: min(var(--container), calc(100% - 2 * var(--gutter)));
  margin-inline: auto;
}
```

Supprimer les deux surcharges en media query (dans `@media (max-width: 1050px)` puis `@media (max-width: 799px)`) :

```css
  .shell {
    width: calc(100% - 64px);
  }
```

```css
  .shell {
    width: calc(100% - 40px);
  }
```

Puis remplacer les largeurs codées en dur dans les pages :

```bash
FILES="src/app/about/page.tsx src/app/contact/page.tsx src/app/page.tsx src/app/services/page.tsx src/app/work/page.tsx src/components/layout/footer.tsx src/components/layout/navigation.tsx src/components/sections/project-page-content.tsx"
sed -i -E \
  -e 's/w-\[min\(1200px,calc\(100%-96px\)\)\]/shell/g' \
  -e 's/ max-\[1050px\]:w-\[calc\(100%-64px\)\]//g' \
  -e 's/ max-\[799px\]:w-\[calc\(100%-40px\)\]//g' $FILES
grep -rnE "1200px,calc|calc\(100%-(64|40)px\)" src
# Attendu : aucune ligne
```

- [ ] **Step 6: Durées et courbes nommées sur les transitions existantes**

Dans `globals.css`, remplacer :
- `    transition: transform 0.3s cubic-bezier(0.23, 1, 0.32, 1);` → `    transition: transform var(--dur-base) var(--ease-out);`
- `  transition: transform 0.4s;` → `  transition: transform var(--dur-reveal) var(--ease-out);`
- dans `.button` :
  ```css
  transition:
    background 0.2s,
    transform 0.2s;
  ```
  →
  ```css
  transition:
    background var(--dur-base) var(--ease-button),
    transform var(--dur-base) var(--ease-button);
  ```
- dans `.project-open` :
  ```css
  transition:
    background 0.2s,
    color 0.2s;
  ```
  →
  ```css
  transition:
    background var(--dur-fast) var(--ease-out),
    color var(--dur-fast) var(--ease-out);
  ```

Dans le bloc `@theme inline { … }`, ajouter avant l'accolade fermante :

```css
  --default-transition-duration: var(--dur-base);
  --default-transition-timing-function: var(--ease-out);
```

- [ ] **Step 7: Classe `js` sur `<html>` (pour masquer les reveals seulement si JS tourne)**

Dans `src/lib/theme.ts`, remplacer :

```ts
  document.documentElement.classList.toggle('dark', dark);
})();`;
```

par :

```ts
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.classList.add('js');
})();`;
```

- [ ] **Step 8: Ajouter la CSS de mouvement à la fin de `globals.css`**

```css
/* ── Mouvement : reveal, transitions de page, micro-interactions ── */
html.js [data-reveal]:not(.is-in) {
  opacity: 0;
  transform: translateY(24px);
}
[data-reveal] {
  transition:
    opacity var(--dur-reveal) var(--ease-out),
    transform var(--dur-reveal) var(--ease-out);
}
.page-arrive {
  animation: page-arrive var(--dur-reveal) var(--ease-out) backwards;
}
@keyframes page-arrive {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
}

.btn-sheen {
  position: relative;
  overflow: hidden;
  isolation: isolate;
}
.btn-sheen::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 35%, rgb(255 255 255 / 0.35) 50%, transparent 65%);
  transform: translateX(-120%);
  pointer-events: none;
}
.btn-sheen:hover::after {
  animation: sheen var(--dur-reveal) var(--ease-out);
}
@keyframes sheen {
  to {
    transform: translateX(120%);
  }
}

.live-dot {
  position: relative;
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--brand-live);
  animation: breathe 2.4s var(--ease-out) infinite;
}
.live-dot::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: inherit;
  animation: ping 2.4s var(--ease-out) infinite;
}
@keyframes breathe {
  50% {
    opacity: 0.6;
  }
}
@keyframes ping {
  from {
    transform: scale(1);
    opacity: 0.7;
  }
  to {
    transform: scale(2.6);
    opacity: 0;
  }
}

.arrow-link:hover svg {
  animation: arrow-swap 0.5s var(--ease-swift);
}
@keyframes arrow-swap {
  45% {
    transform: translate(110%, -110%);
    opacity: 0;
  }
  46% {
    transform: translate(-110%, 110%);
    opacity: 0;
  }
  100% {
    transform: translate(0, 0);
    opacity: 1;
  }
}

.marquee {
  position: relative;
  flex: 1;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee 38s linear infinite;
}
.marquee-track > * {
  padding-right: var(--space-l);
  font-weight: 600;
  white-space: nowrap;
}
.marquee:hover .marquee-track {
  animation-play-state: paused;
}
@keyframes marquee {
  to {
    transform: translateX(-50%);
  }
}

/* Image de repli masquée quand le champ de points est prêt. */
.dots-ready > .dots-fallback {
  opacity: 0;
}

.steps-rail-track {
  height: 2px;
  margin-bottom: var(--space-m);
  overflow: hidden;
  background: var(--brand-line);
}
.steps-rail-track > span {
  display: block;
  height: 100%;
  background: var(--brand-accent);
  transform: scaleX(var(--rail, 0));
  transform-origin: left;
}
.steps-rail li {
  position: relative;
}
.steps-rail-dot {
  position: absolute;
  top: calc(-1 * var(--space-m) - 6px);
  left: 0;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--brand-line);
  transition:
    background var(--dur-base) var(--ease-out),
    transform var(--dur-base) var(--ease-button);
}
.steps-rail li[data-lit] .steps-rail-dot {
  background: var(--brand-accent);
  transform: scale(1.3);
}
@media (max-width: 799px) {
  .steps-rail-dot {
    display: none;
  }
}
```

- [ ] **Step 9: Vérifier**

```bash
npm run typecheck && npm run lint
grep -rnE "gradient-text|gradient-bg|text-gradient|accent-bg|accent-yellow" src
# Attendu : typecheck et lint OK ; grep sans résultat
npm run dev
```

Ouvrir http://localhost:3000 : mêmes couleurs qu'avant (clair et sombre), marges latérales fluides, aucune page cassée (/, /work, /work/robia, /about, /services, /contact).

- [ ] **Step 10: Commit**

```bash
git add -A src/app/globals.css src/lib/theme.ts src/app src/components
git commit -m "refactor: tokens de design, conteneur fluide et nettoyage du code mort"
```

---

### Task 2: Logique pure des points et du mouvement (+ tests)

**Files:**
- Create: `src/lib/dots.ts`, `src/lib/motion.ts`, `src/lib/lib.test.mjs`
- Modify: `package.json` (script `test`)

**Interfaces:**
- Produces :
  - `type DotMode = "threshold" | "halftone"`
  - `type RestDot = { x: number; y: number; r: number }`
  - `sampleDots(data: Uint8ClampedArray, width: number, height: number, opts: { gap: number; dot: number; mode: DotMode; threshold?: number }): RestDot[]`
  - `type Offset = { px: number; py: number; vx: number; vy: number }`
  - `stepSpring(dot: RestDot & Offset, mx: number, my: number, o?: SpringOptions): void`
  - `easeOut(t: number): number` (dans `motion.ts`)
  - `railProgress(top: number, height: number, viewport: number): number` (dans `motion.ts`)

- [ ] **Step 1: Écrire les tests** — `src/lib/lib.test.mjs`

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import { sampleDots, stepSpring } from "./dots.ts";
import { easeOut, railProgress } from "./motion.ts";

function image(width, height, pixel) {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) data.set(pixel(x, y), (y * width + x) * 4);
  return data;
}

test("threshold : un point par cellule opaque", () => {
  const data = image(8, 8, (x) => (x < 4 ? [0, 0, 0, 255] : [0, 0, 0, 0]));
  const dots = sampleDots(data, 8, 8, { gap: 4, dot: 2, mode: "threshold" });
  assert.deepEqual(dots, [
    { x: 2, y: 2, r: 1 },
    { x: 2, y: 6, r: 1 },
  ]);
});

test("halftone : le rayon suit l'encre, le blanc ne donne rien", () => {
  const data = image(12, 4, (x) =>
    x < 4 ? [0, 0, 0, 255] : x < 8 ? [128, 128, 128, 255] : [255, 255, 255, 255],
  );
  const dots = sampleDots(data, 12, 4, { gap: 4, dot: 2, mode: "halftone" });
  assert.equal(dots.length, 2);
  assert.equal(dots[0].r, 1);
  assert.ok(dots[1].r > 0.5 && dots[1].r < 1);
});

test("stepSpring : repoussé par le curseur puis ramené au repos", () => {
  const dot = { x: 0, y: 0, r: 1, px: 0, py: 0, vx: 0, vy: 0 };
  stepSpring(dot, 10, 0);
  assert.ok(dot.px < 0, "le point fuit le curseur");
  for (let i = 0; i < 300; i++) stepSpring(dot, -1e6, -1e6);
  assert.ok(Math.abs(dot.px) < 0.01 && Math.abs(dot.py) < 0.01);
});

test("easeOut : borné entre 0 et 1, rapide au début", () => {
  assert.equal(easeOut(0), 0);
  assert.equal(easeOut(1), 1);
  assert.equal(easeOut(2), 1);
  assert.equal(easeOut(-1), 0);
  assert.ok(easeOut(0.5) > 0.5);
});

test("railProgress : 0 à 85 % de l'écran, 1 quand le bas passe 45 %", () => {
  assert.equal(railProgress(850, 200, 1000), 0);
  assert.equal(railProgress(250, 200, 1000), 1);
  assert.equal(railProgress(2000, 200, 1000), 0);
  assert.equal(railProgress(-500, 200, 1000), 1);
  assert.equal(railProgress(550, 200, 1000), 0.5);
});
```

- [ ] **Step 2: Ajouter le script et vérifier l'échec**

Dans `package.json`, section `scripts`, ajouter après `"typecheck"` :

```json
    "test": "node --test \"src/**/*.test.mjs\""
```

(penser à la virgule après la ligne `typecheck`).

Run: `npm test`
Expected: FAIL — `Cannot find module …/src/lib/dots.ts`.

- [ ] **Step 3: Implémenter** — `src/lib/dots.ts`

```ts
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
  reach: number;
  push: number;
  stiffness: number;
  damping: number;
};

export const SPRING: SpringOptions = { reach: 70, push: 1.6, stiffness: 0.08, damping: 0.82 };

/**
 * Avance d'une frame le décalage (px/py) d'un point : repoussé par le curseur
 * dans un rayon `reach` (force linéaire décroissante), rappelé vers 0 par un ressort.
 * La position de repos (x/y) ne bouge jamais.
 */
export function stepSpring(dot: RestDot & Offset, mx: number, my: number, o: SpringOptions = SPRING): void {
  const dx = dot.x + dot.px - mx;
  const dy = dot.y + dot.py - my;
  const d2 = dx * dx + dy * dy;
  if (d2 < o.reach * o.reach && d2 > 0.0001) {
    const d = Math.sqrt(d2);
    const f = o.push * (1 - d / o.reach);
    dot.vx += (dx / d) * f;
    dot.vy += (dy / d) * f;
  }
  dot.vx = (dot.vx - dot.px * o.stiffness) * o.damping;
  dot.vy = (dot.vy - dot.py * o.stiffness) * o.damping;
  dot.px += dot.vx;
  dot.py += dot.vy;
}
```

`src/lib/motion.ts`

```ts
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
```

- [ ] **Step 4: Vérifier**

Run: `npm test && npm run typecheck && npm run lint`
Expected: `ℹ pass 5`, `ℹ fail 0` ; typecheck et lint OK.

- [ ] **Step 5: Commit**

```bash
git add package.json src/lib/dots.ts src/lib/motion.ts src/lib/lib.test.mjs
git commit -m "feat: logique du champ de points et du rail de progression"
```

---

### Task 3: Composant `DotField`

**Files:**
- Create: `src/components/ui/dot-field.tsx`

**Interfaces:**
- Consumes : `sampleDots`, `stepSpring`, `DotMode`, `RestDot` (`@/lib/dots`), `easeOut` (`@/lib/motion`).
- Produces :
  ```ts
  export type DotState = "form" | "burst" | "idle";
  export function DotField(props: {
    src?: string; text?: string; mode?: DotMode; gap?: number; dot?: number;
    interactive?: boolean; state?: DotState; fit?: "contain" | "cover";
    duration?: number; className?: string; onDone?: (state: DotState) => void;
  }): JSX.Element
  ```
  Le canvas remplit son parent (`block h-full w-full`), le parent doit avoir une taille. Quand les points sont prêts, le parent reçoit la classe `dots-ready`. La phase `form`/`burst` démarre à la première frame visible ; changer `state` relance la phase. `onDone(state)` est appelé une fois à la fin de chaque phase.

- [ ] **Step 1: Écrire le composant**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { sampleDots, stepSpring, type DotMode, type RestDot } from "@/lib/dots";
import { easeOut } from "@/lib/motion";

export type DotState = "form" | "burst" | "idle";

type DotFieldProps = {
  src?: string;
  text?: string;
  mode?: DotMode;
  gap?: number;
  dot?: number;
  interactive?: boolean;
  state?: DotState;
  fit?: "contain" | "cover";
  duration?: number;
  className?: string;
  onDone?: (state: DotState) => void;
};

type LiveDot = RestDot & {
  px: number; py: number; vx: number; vy: number;
  sx: number; sy: number; bx: number; by: number;
};

const FAR = -1e6;
const POINTER_MARGIN = 80;

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function DotField({
  src,
  text,
  mode = "threshold",
  gap = 4,
  dot = 2,
  interactive = false,
  state = "idle",
  fit = "contain",
  duration = 900,
  className = "",
  onDone,
}: DotFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<DotState>(state);
  const onDoneRef = useRef(onDone);
  const restartRef = useRef<() => void>(() => {});

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    stateRef.current = state;
    restartRef.current();
  }, [state]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: LiveDot[] = [];
    let color = "#7046d5";
    let width = 0;
    let height = 0;
    let t0 = -1; // début de la phase, posé à la première frame visible
    let doneFor: DotState | null = null;
    let visible = false;
    let raf = 0;
    let resizeRaf = 0;
    let mx = FAR;
    let my = FAR;
    let disposed = false;

    const readColor = () => {
      const style = getComputedStyle(canvas);
      color =
        style.getPropertyValue("--dot-color").trim() ||
        style.getPropertyValue("--brand-accent").trim() ||
        "#7046d5";
    };

    const frame = (now: number) => {
      raf = 0;
      if (t0 < 0) t0 = now;
      const phase = stateRef.current;
      const k = reduced || phase === "idle" ? 1 : Math.min(1, (now - t0) / duration);
      const e = easeOut(k);
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = color;
      ctx.globalAlpha = phase === "form" ? e : phase === "burst" ? 1 - e : 1;
      ctx.beginPath();
      let moving = false;
      for (const d of dots) {
        if (interactive && !reduced) {
          stepSpring(d, mx, my);
          if (Math.abs(d.px) + Math.abs(d.py) > 0.05) moving = true;
        }
        let x = d.x + d.px;
        let y = d.y + d.py;
        if (phase === "form") {
          x += d.sx * (1 - e);
          y += d.sy * (1 - e);
        } else if (phase === "burst") {
          x += d.bx * e;
          y += d.by * e;
        }
        ctx.moveTo(x + d.r, y);
        ctx.arc(x, y, d.r, 0, Math.PI * 2);
      }
      ctx.fill();
      if (k >= 1 && doneFor !== phase) {
        doneFor = phase;
        onDoneRef.current?.(phase);
      }
      if (visible && (k < 1 || moving || mx !== FAR)) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && visible && dots.length) raf = requestAnimationFrame(frame);
    };

    restartRef.current = () => {
      t0 = -1;
      doneFor = null;
      start();
    };

    const build = async () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement("canvas");
      off.width = Math.round(width);
      off.height = Math.round(height);
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;

      if (text) {
        await document.fonts.ready;
        const family = getComputedStyle(canvas).fontFamily;
        let size = off.height * 0.8;
        octx.font = `700 ${size}px ${family}`;
        size = Math.min(size, (size * off.width * 0.96) / octx.measureText(text).width);
        octx.font = `700 ${size}px ${family}`;
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.fillStyle = "#000";
        octx.fillText(text, off.width / 2, off.height / 2);
      } else if (src) {
        const img = await loadImage(src).catch(() => null);
        if (!img) return;
        const scale = (fit === "cover" ? Math.max : Math.min)(
          off.width / img.naturalWidth,
          off.height / img.naturalHeight,
        );
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        octx.drawImage(img, (off.width - w) / 2, (off.height - h) / 2, w, h);
      }
      if (disposed) return;

      const rest = sampleDots(
        octx.getImageData(0, 0, off.width, off.height).data,
        off.width,
        off.height,
        { gap, dot, mode },
      );
      const cx = width / 2;
      const cy = height / 2;
      dots = rest.map((d) => {
        const angle = Math.atan2(d.y - cy, d.x - cx) + (Math.random() - 0.5) * 0.6;
        const distance = 60 + Math.random() * 160;
        return {
          ...d,
          px: 0, py: 0, vx: 0, vy: 0,
          sx: (Math.random() - 0.5) * width * 0.8,
          sy: (Math.random() - 0.5) * height * 0.8,
          bx: Math.cos(angle) * distance,
          by: Math.sin(angle) * distance,
        };
      });
      readColor();
      canvas.parentElement?.classList.add("dots-ready");
      start();
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside =
        x > -POINTER_MARGIN && y > -POINTER_MARGIN &&
        x < rect.width + POINTER_MARGIN && y < rect.height + POINTER_MARGIN;
      mx = inside ? x : FAR;
      my = inside ? y : FAR;
      if (inside) start();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => void build());
    });
    ro.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      readColor();
      start();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    if (interactive && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cancelAnimationFrame(resizeRaf);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
      restartRef.current = () => {};
    };
  }, [src, text, mode, gap, dot, interactive, fit, duration]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />;
}
```

- [ ] **Step 2: Vérifier**

Run: `npm run typecheck && npm run lint`
Expected: OK. (Le rendu est vérifié visuellement dans les tâches 4 et 5.)

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/dot-field.tsx
git commit -m "feat: composant DotField (canvas de points interactif)"
```

---

### Task 4: Loader en points (remplace Lottie)

**Files:**
- Modify: `src/components/ui/Loader.tsx`, `src/components/layout/AppWrapper.tsx`, `package.json`
- Delete: `public/assets/lottie/logo.json`, `public/assets/lottie/logo.lottie`, `types/lottie.d.ts`

**Interfaces:**
- Consumes : `DotField`, `DotState` (`@/components/ui/dot-field`).
- Produces : `Loader({ phase: "form" | "burst"; onFinish: () => void })`.

- [ ] **Step 1: Réécrire `src/components/ui/Loader.tsx`**

```tsx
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
      className={`fixed inset-0 z-[100] grid place-items-center bg-[var(--brand-paper)] transition-opacity duration-700 ${phase === "burst" ? "pointer-events-none opacity-0" : ""}`}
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
```

- [ ] **Step 2: Réécrire `src/components/layout/AppWrapper.tsx`**

```tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Loader from "@/components/ui/Loader";

const LOADER_MINIMUM_DURATION = 1000;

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

  return (
    <>
      {children}
      {phase !== "done" && <Loader phase={phase} onFinish={() => setPhase("done")} />}
    </>
  );
}
```

- [ ] **Step 3: Retirer Lottie**

```bash
npm uninstall lottie-react
git rm -q public/assets/lottie/logo.json public/assets/lottie/logo.lottie types/lottie.d.ts
grep -rn "lottie" src types package.json
# Attendu : aucune ligne
```

- [ ] **Step 4: Vérifier**

Run: `npm run typecheck && npm run lint`, puis `npm run dev`.
Expected : au chargement, « landry. » se forme en points violets (~1 s), éclate puis le fond s'efface ; la page est cliquable ensuite. En mode sombre, fond `#17141c` et points `#bd9af3`. Avec « réduire les animations » activé (DevTools › Rendering › Emulate prefers-reduced-motion), le loader disparaît dès le chargement.

- [ ] **Step 5: Commit**

```bash
git add -A src/components/ui/Loader.tsx src/components/layout/AppWrapper.tsx package.json package-lock.json public/assets/lottie types
git commit -m "feat: écran de chargement en points à la place de Lottie"
```

---

### Task 5: Hero en points, pastille « disponible » et micro-interactions de l'accueil

**Files:**
- Modify: `src/app/page.tsx`, `src/components/layout/navigation.tsx`

**Interfaces:**
- Consumes : `DotField` ; classes CSS `.dots-fallback`, `.live-dot`, `.btn-sheen`, `.arrow-link` (tâche 1).

- [ ] **Step 1: Portrait en halftone**

Dans `src/app/page.tsx`, ajouter l'import :

```tsx
import { DotField } from "@/components/ui/dot-field";
```

Remplacer le bloc portrait :

```tsx
            <Image
              src="/assets/profil.png"
              alt="Portrait de Landry Rakotoarison"
              fill
              priority
              sizes="(max-width: 799px) 90vw, 42vw"
              className="object-contain object-center p-0"
            />
```

par :

```tsx
            <Image
              src="/assets/profil.png"
              alt="Portrait de Landry Rakotoarison"
              fill
              priority
              sizes="(max-width: 799px) 90vw, 42vw"
              className="dots-fallback object-contain object-center p-0 transition-opacity"
            />
            <DotField
              src="/assets/profil.png"
              mode="halftone"
              gap={5}
              dot={5}
              interactive
              state="form"
              duration={1400}
              className="absolute inset-0"
            />
```

- [ ] **Step 2: Pastille « disponible »**

Remplacer :

```tsx
<MapPin size={14} /> {en ? "Based in Madagascar" : "Basé à Madagascar"} <span>·</span> {en ? "Open to remote collaborations" : "Ouvert aux collaborations à distance"}
```

par :

```tsx
<MapPin size={14} /> {en ? "Based in Madagascar" : "Basé à Madagascar"} <span>·</span> <span className="live-dot mx-1" aria-hidden="true" /> {en ? "Open to remote collaborations" : "Ouvert aux collaborations à distance"}
```

- [ ] **Step 3: Reflet et flèches**

Dans `src/app/page.tsx`, ces deux commandes ajoutent `btn-sheen arrow-link` au lien « Explorer mes projets » et `arrow-link` aux liens « Faire connaissance », « Tous les projets » et « Découvrir mon parcours » :

```bash
sed -i -E 's/className="(mt-5 )?inline-flex items-center gap-2 text-xs font-medium text-\[#696773\] transition hover:text-\[#7046d5\]"/className="arrow-link \1inline-flex items-center gap-2 text-xs font-medium text-[#696773] transition hover:text-[#7046d5]"/g' src/app/page.tsx
sed -i 's/className="inline-flex min-h-12 items-center justify-center gap-3.5 rounded-md bg-\[#7046d5\]/className="btn-sheen arrow-link inline-flex min-h-12 items-center justify-center gap-3.5 rounded-md bg-[#7046d5]/' src/app/page.tsx
grep -c "arrow-link" src/app/page.tsx
# Attendu : 4
```

Dans `src/components/layout/navigation.tsx`, ajouter `btn-sheen ` au début du `className` du lien `/contact` (celui qui commence par `inline-flex min-h-12 items-center gap-3 rounded-md bg-[#27252e]`).

- [ ] **Step 4: Vérifier**

Run: `npm run typecheck && npm run lint`, puis `npm run dev`.
Expected : le portrait se forme en points violets (taille variable selon les ombres), les points fuient la souris puis reviennent ; en sombre les points passent en `#bd9af3`. Sans JS (DevTools › Disable JavaScript), la photo d'origine s'affiche. Pastille verte qui pulse. Reflet au survol des boutons, flèche qui sort/rentre au survol des liens.

Réglage si le portrait est trop pâle ou trop chargé : ajuster `gap`/`dot` (ex. `gap={4} dot={4}`) — c'est le bouton de calibrage, pas un bug.

- [ ] **Step 5: Commit**

```bash
git add src/app/page.tsx src/components/layout/navigation.tsx
git commit -m "feat: portrait en points interactif et micro-interactions sur l'accueil"
```

---

### Task 6: Défilement fluide, reveal au scroll et transition de page

**Files:**
- Create: `src/components/layout/motion.tsx`
- Modify: `src/app/layout.tsx`, `src/app/page.tsx`, pages avec `<header className="mb-[55px] max-w-[850px]">`, `package.json`

**Interfaces:**
- Produces : `MotionEffects(): null` (Lenis + observateur `[data-reveal]`), `PageTransition({ children })`.
- Convention : tout élément avec l'attribut `data-reveal` apparaît en fondu-montée une seule fois. Ne pas le poser sur un élément qui a déjà des classes Tailwind `transition`/`hover:translate` (ex. les cartes) : le poser sur leur conteneur.

- [ ] **Step 1: Installer Lenis**

```bash
npm install lenis@^1.3.0
node -p "require('lenis/package.json').version"
# Attendu : 1.3.x
```

- [ ] **Step 2: Créer `src/components/layout/motion.tsx`**

```tsx
"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export function MotionEffects() {
  // Défilement fluide, désactivé si l'utilisateur réduit les animations (repli : scroll natif).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true });
    return () => lenis.destroy();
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
      { threshold: 0.1 },
    );
    const scan = () =>
      document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => io.observe(el));
    scan();
    let pending = 0;
    const mo = new MutationObserver(() => {
      if (!pending) pending = requestAnimationFrame(() => {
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
```

- [ ] **Step 3: Brancher dans `src/app/layout.tsx`**

Ajouter l'import :

```tsx
import { MotionEffects, PageTransition } from "@/components/layout/motion";
```

Remplacer :

```tsx
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
```

par :

```tsx
            <MotionEffects />
            <main id="main-content" tabIndex={-1}>
              <PageTransition>{children}</PageTransition>
            </main>
```

- [ ] **Step 4: Poser `data-reveal`**

```bash
# En-têtes des pages intérieures
grep -rl 'className="mb-\[55px\] max-w-\[850px\]"' src/app | xargs sed -i 's/<header className="mb-\[55px\] max-w-\[850px\]">/<header data-reveal className="mb-[55px] max-w-[850px]">/'
# Accueil : texte du hero, en-têtes de section, grilles
sed -i -E \
  -e 's/<div className="max-w-\[600px\]">/<div data-reveal className="max-w-[600px]">/' \
  -e 's/<div className="mb-10 flex items-end justify-between gap-8 max-\[799px\]:items-start max-\[799px\]:flex-col">/<div data-reveal className="mb-10 flex items-end justify-between gap-8 max-[799px]:items-start max-[799px]:flex-col">/g' \
  -e 's/<div className="grid grid-cols-2 gap-6 max-\[799px\]:grid-cols-1">/<div data-reveal className="grid grid-cols-2 gap-6 max-[799px]:grid-cols-1">/' \
  -e 's/<div className="grid grid-cols-3 gap-5 max-\[799px\]:grid-cols-1">/<div data-reveal className="grid grid-cols-3 gap-5 max-[799px]:grid-cols-1">/' \
  -e 's/<section className="mx-auto grid shell grid-cols-2 gap-16/<section data-reveal className="mx-auto grid shell grid-cols-2 gap-16/' \
  src/app/page.tsx
grep -rc "data-reveal" src/app | grep -v ":0"
# Attendu : page.tsx:6 et une ligne par page intérieure qui a l'en-tête
```

- [ ] **Step 5: Vérifier**

Run: `npm run typecheck && npm run lint && npm run build`
Expected : OK. Puis `npm run dev` : défilement à inertie à la molette ; sections qui montent en fondu une seule fois ; chaque changement de page fait un léger fondu-montée ; les filtres de /work affichent toujours les cartes. Avec reduced-motion : scroll natif, tout visible immédiatement. Sans JS : tout visible.

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json src/components/layout/motion.tsx src/app
git commit -m "feat: défilement fluide, apparition au scroll et transition entre pages"
```

---

### Task 7: Compétences + bandeau défilant

**Files:**
- Create: `src/data/skills.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces : `type SkillGroup = { group: { fr: string; en: string }; items: string[] }`, `skills: SkillGroup[]`. Les nouvelles compétences s'ajoutent ici.

- [ ] **Step 1: Créer `src/data/skills.ts`** (contenu tiré des stacks déjà présentes dans `projects.ts` et de la page Expertises)

```ts
export type SkillGroup = {
  group: { fr: string; en: string };
  items: string[];
};

// Ajouter ici les nouvelles compétences : elles apparaissent dans le bandeau de l'accueil.
export const skills: SkillGroup[] = [
  { group: { fr: "Front-end", en: "Front-end" }, items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"] },
  { group: { fr: "Mobile", en: "Mobile" }, items: ["React Native", "Expo"] },
  { group: { fr: "Back-end & données", en: "Back-end & data" }, items: ["Node.js", "API REST", "Supabase", "MySQL", "Stripe"] },
  { group: { fr: "Outils", en: "Tools" }, items: ["Turborepo", "pnpm", "Git"] },
];
```

- [ ] **Step 2: Remplacer le bandeau outils dans `src/app/page.tsx`**

Ajouter l'import :

```tsx
import { skills } from "@/data/skills";
```

Remplacer :

```tsx
      <div className="border-y border-[#e6e3e9] py-5">
        <div className="mx-auto flex shell flex-wrap items-center justify-between gap-5 max-[799px]:justify-center">
          <span>{en ? "TOOLS I USE DAILY" : "MES OUTILS AU QUOTIDIEN"}</span>
          {["React", "Next.js", "TypeScript", "React Native", "Node.js"].map(
            (item) => (
              <strong key={item}>{item}</strong>
            ),
          )}
        </div>
      </div>
```

par :

```tsx
      <div className="border-y border-[var(--brand-line)] py-5">
        <div className="mx-auto flex shell items-center gap-8 max-[799px]:flex-col max-[799px]:gap-3">
          <span className="shrink-0 text-[10px] font-semibold tracking-[1.9px] text-[var(--brand-ink-soft)]">
            {en ? "TOOLS I USE DAILY" : "MES OUTILS AU QUOTIDIEN"}
          </span>
          <div className="marquee">
            <ul className="sr-only">
              {skills.flatMap((group) => group.items).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="marquee-track" aria-hidden="true">
              {[0, 1].flatMap((copy) =>
                skills.flatMap((group) => group.items).map((item) => (
                  <strong key={`${copy}-${item}`}>{item}</strong>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
```

- [ ] **Step 3: Vérifier**

Run: `npm run typecheck && npm run lint`, puis `npm run dev`.
Expected : le bandeau défile en boucle sans saut, se fige au survol, bords fondus ; lecteur d'écran : une liste simple. Reduced-motion : bandeau statique.

- [ ] **Step 4: Commit**

```bash
git add src/data/skills.ts src/app/page.tsx
git commit -m "feat: bandeau de compétences défilant"
```

---

### Task 8: Cartes projets qui se recomposent en points au survol

**Files:**
- Modify: `src/components/ui/portfolio-card.tsx`

**Interfaces:**
- Consumes : `DotField`.

- [ ] **Step 1: Modifier `PortfolioCard`**

Remplacer les imports React/next en tête :

```tsx
import Image from "next/image";
import Link from "next/link";
```

par :

```tsx
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { DotField } from "./dot-field";
```

Dans le corps, après `const english = language === "en";`, ajouter :

```tsx
  const [hover, setHover] = useState(false);
  // Le canvas n'est créé qu'au premier survol : pas de coût au chargement de la grille.
  const [armed, setArmed] = useState(false);
```

Remplacer le lien visuel :

```tsx
      <Link
        href={`/work/${project.slug}`}
        className={`relative block h-[285px] overflow-hidden bg-gradient-to-br from-[#f0eafa] to-[#faf9f6] dark:from-[#2d2939] dark:to-[#24222c] max-[600px]:h-[240px]`}
        aria-label={`${t("discover")} ${project.title}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`Aperçu du projet ${project.title}`}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <RobiaVisual />
        )}
```

par :

```tsx
      <Link
        href={`/work/${project.slug}`}
        className={`group relative block h-[285px] overflow-hidden bg-gradient-to-br from-[#f0eafa] to-[#faf9f6] dark:from-[#2d2939] dark:to-[#24222c] max-[600px]:h-[240px]`}
        aria-label={`${t("discover")} ${project.title}`}
        onPointerEnter={() => {
          setArmed(true);
          setHover(true);
        }}
        onPointerLeave={() => setHover(false)}
      >
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={`Aperçu du projet ${project.title}`}
              fill
              sizes="(max-width: 700px) 100vw, 50vw"
              className="object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-15"
            />
            {armed && (
              <div
                className={`pointer-events-none absolute inset-0 transition-opacity ${hover ? "opacity-100" : "opacity-0"}`}
              >
                <DotField
                  src={project.image}
                  mode="halftone"
                  gap={4}
                  dot={3.2}
                  fit="cover"
                  interactive
                  state={hover ? "form" : "idle"}
                />
              </div>
            )}
          </>
        ) : (
          <RobiaVisual />
        )}
```

- [ ] **Step 2: Vérifier**

Run: `npm run typecheck && npm run lint`, puis `npm run dev` sur `/` et `/work`.
Expected : au survol, l'image s'estompe et se recompose en points violets qui fuient la souris ; en sortant, l'image revient. Re-survol = nouvelle formation. Changer de filtre sur /work ne casse rien. La carte RobIA (sans image) garde son visuel.

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/portfolio-card.tsx
git commit -m "feat: vignettes de projets recomposées en points au survol"
```

---

### Task 9: Mot de fermeture en points dans le footer

**Files:**
- Modify: `src/components/layout/footer.tsx`

**Interfaces:**
- Consumes : `DotField`.

- [ ] **Step 1: Modifier le footer**

Remplacer :

```tsx
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { useLanguage } from "./language-provider";
```

par :

```tsx
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { DotField } from "@/components/ui/dot-field";
import { useLanguage } from "./language-provider";
```

Juste avant la ligne `<div className="flex items-center justify-between gap-6 border-t border-white/20 py-6 text-xs max-[799px]:flex-wrap">`, insérer :

```tsx
        <div
          className="h-[clamp(110px,20vw,260px)]"
          style={{ "--dot-color": "#bd9af3" } as CSSProperties}
        >
          <DotField text="landry." gap={4} dot={2.6} interactive state="form" duration={1400} />
        </div>
```

- [ ] **Step 2: Vérifier**

Run: `npm run typecheck && npm run lint`, puis `npm run dev`.
Expected : en arrivant en bas de page, « landry. » se forme en grand en points lavande et réagit à la souris. La formation démarre quand le footer devient visible (pas au chargement).

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/footer.tsx
git commit -m "feat: mot de fermeture en points dans le pied de page"
```

---

### Task 10: Rail de progression sur « Avancer, étape par étape »

**Files:**
- Create: `src/components/ui/steps-rail.tsx`
- Modify: `src/app/services/page.tsx`

**Interfaces:**
- Consumes : `railProgress` (`@/lib/motion`) ; CSS `.steps-rail*` (tâche 1).
- Produces : `type Step = { title: string; text: string }`, `StepsRail({ steps }: { steps: Step[] })`.

- [ ] **Step 1: Créer `src/components/ui/steps-rail.tsx`**

```tsx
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
```

- [ ] **Step 2: Brancher dans `src/app/services/page.tsx`**

Ajouter l'import :

```tsx
import { StepsRail } from "@/components/ui/steps-rail";
```

Remplacer tout le bloc `<div className="my-10 grid grid-cols-4 gap-[25px] max-[799px]:grid-cols-2"> … </div>` (le tableau des 4 étapes et son `.map`) par :

```tsx
        <StepsRail
          steps={[
            {
              title: en ? "Understand" : "Comprendre",
              text: en
                ? "Clarify the need, audience and priorities."
                : "Clarifier le besoin, le public et les priorités.",
            },
            {
              title: en ? "Design" : "Concevoir",
              text: en
                ? "Define journeys and a visual direction."
                : "Définir les parcours et une direction visuelle.",
            },
            {
              title: en ? "Develop" : "Développer",
              text: en
                ? "Build, share progress and adjust."
                : "Construire, partager les avancées et ajuster.",
            },
            {
              title: en ? "Deliver" : "Livrer",
              text: en
                ? "Check, deploy and prepare what comes next."
                : "Vérifier, déployer et préparer la suite.",
            },
          ]}
        />
```

Sur le lien « Parlons de votre besoin » juste en dessous, ajouter `btn-sheen ` au début de son `className`.

- [ ] **Step 3: Vérifier**

Run: `npm test && npm run typecheck && npm run lint`, puis `npm run dev` sur `/services`.
Expected : en scrollant, la ligne violette se remplit de gauche à droite et chaque point s'allume quand la ligne le dépasse. Mobile : ligne seule, pas de points. Sans JS : liste des 4 étapes intacte.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/steps-rail.tsx src/app/services/page.tsx
git commit -m "feat: rail de progression sur les étapes de collaboration"
```

---

### Task 11: Vérification finale

- [ ] **Step 1: Contrôles automatiques**

```bash
npm test && npm run typecheck && npm run lint && npm run build
```

Expected : tout passe.

- [ ] **Step 2: Parcours manuel** (`npm run start` après le build)

Pour chaque page `/`, `/work`, `/work/robia`, `/work/plastikoo`, `/about`, `/services`, `/contact` vérifier, en clair **et** en sombre, en FR **et** en EN, sur 1440 px et 375 px :
- textes et couleurs identiques à avant ;
- aucun défilement horizontal ;
- reduced-motion : rien ne bouge, tout est visible ;
- JavaScript désactivé : tout le contenu est visible (portrait photo, étapes en liste).

- [ ] **Step 3: Commit des éventuels réglages**

```bash
git add -A src
git commit -m "fix: ajustements après relecture visuelle"
```

(Uniquement s'il y a eu des ajustements.)
