# Refonte design inspirée de MISC Studio — spec

Date : 2026-12-10 · Approche retenue : **A (système + effets signature)**

## Objectif

Rapprocher le portfolio du style MISC Studio (cohérence systémique, un seul « matériau » de points, courbes d'easing nommées) **sans changer les couleurs, la police, les textes FR/EN, les données projets, le formulaire ni les routes**.

## 1. Tokens (`src/app/globals.css`)

Couleurs (existantes, renommées en tokens) :

| Token | Clair | Sombre |
|---|---|---|
| `--brand-ink` | `#24232a` | `#f0edf5` |
| `--brand-ink-soft` | `#696773` | `#b8b1c3` |
| `--brand-paper` | `#faf9f6` | `#17141c` |
| `--brand-line` | `#e6e3e9` | `#39323f` |
| `--brand-accent` | `#7046d5` | `#bd9af3` |
| `--brand-accent-deep` | `#5933b5` | `#a98be8` |
| `--brand-live` | `#4ade80` | `#4ade80` |

- Les anciens `--portfolio-*` deviennent des alias des `--brand-*` (aucun composant ne casse).
- Dégradés jaune/orange (`gradient-text`, `gradient-bg`, `text-gradient`, `accent-bg`, `--accent-yellow`) supprimés : un seul accent violet.
- Police : Poppins conservée.
- Easing : `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-swift: cubic-bezier(.32,.72,0,1)`, `--ease-button: cubic-bezier(.2,1,.25,1)`.
- Durées : `--dur-fast: .14s`, `--dur-base: .24s`, `--dur-reveal: .9s`.
- Espacement : `--gutter: clamp(1.5rem, 1.0628rem + 1.7937vw, 3rem)` ; `--space-*` dérivés par `calc()`. Le conteneur `.shell` devient `min(1200px, 100% - 2 × gutter)` et remplace les largeurs codées en dur (`w-[min(1200px,calc(100%-96px))]` + variantes) dans toutes les pages.
- Les classes Tailwind `transition` utilisent `--dur-base` / `--ease-out` par défaut (`--default-transition-*` dans `@theme`).

## 2. Champ de points — `src/components/ui/dot-field.tsx`

Un seul composant canvas 2D, sans dépendance.

- Props : `src` (image) **ou** `text`, `mode: "threshold" | "halftone"`, `gap` (4), `dot` (2), `interactive` (repoussement souris), `state: "form" | "burst" | "idle"`, `className`.
- Source rendue dans un canvas hors-écran, échantillonnée sur la grille ; chaque cellule au-dessus du seuil devient un point (taille fixe en threshold, proportionnelle à l'obscurité en halftone).
- Chaque point : position de repos, offset souris `px/py` + vitesse `vx/vy` avec ressort vers 0. Force de repoussement décroissante sous un rayon `REACH`.
- `form` : les points partent d'une position aléatoire et rejoignent le repos (`--ease-out`). `burst` : ils partent le long de leur direction propre en s'estompant.
- Couleur lue depuis `--dot-color` (repli `--brand-accent`) → suit le mode sombre.
- DPR pris en compte ; boucle RAF stoppée hors viewport (IntersectionObserver) ; `prefers-reduced-motion` → rendu statique immédiat, sans repoussement.

Utilisations :
1. **Hero** : `profil.png` en halftone, interactif, état `form` à l'arrivée. L'`<Image>` existante reste dans le DOM en `sr-only`/repli sans JS.
2. **Loader** : « landry. » en threshold, `form` puis `burst`, ~1,2 s ; remplace Lottie et le délai fixe de 2 s. Masqué immédiatement en reduced-motion.
3. **Cartes projets** : au survol, la vignette se recompose en points (overlay `form`), l'image reprend au départ du survol.
4. **Footer** : grand mot de fermeture « landry. » en points, interactif.

## 3. Mouvement

- **Lenis** (`npm install lenis`) dans `src/components/layout/smooth-scroll.tsx` ; non initialisé en reduced-motion ; `html { scroll-behavior: smooth }` reste le repli.
- **Reveal** : `src/components/ui/reveal.tsx` (IntersectionObserver, classe `is-in` ajoutée une fois, fade + translateY, `--dur-reveal`/`--ease-out`). Sans IO → visible directement.
- **Bandeau outils** de l'accueil → `marquee` continu (pause au survol, statique en reduced-motion).
- **Keyframes nommées** (le « rise » est porté par le reveal) : `marquee`, `sheen` (boutons CTA), `breathe` (pastille « disponible »), `ping`, `arrow-swap` (flèches des liens), `page-arrive`.
- **Rail de progression** : greffé sur la section existante « Avancer, étape par étape » (Comprendre / Concevoir / Développer / Livrer) de `src/app/services/page.tsx`, textes inchangés ; ligne remplie par ratio de scroll (0 à 85 % de l'écran, 1 à 45 %), points `is-lit`. Sans JS : liste simple.
- **Transition de page** : `page-arrive` sur `<main>` à chaque changement de route.

## 4. Nouveaux projets / compétences

Structure prête : nouveaux projets = entrées dans `src/data/projects.ts` ; compétences = tableau groupé alimentant le bandeau marquee. Contenu à fournir par Landry, ajouté dans un second temps.

## 5. Ménage

Suppression du code mort non importé : `background-canvas.tsx`, `hero-section.tsx`, `about-section.tsx`, `animated-text.tsx`. Suppression de `lottie-react` et des fichiers lottie si plus utilisés.

## Hors périmètre

Cadran épinglé (process dial), anneau 3D three.js, glass reveal WebGL, changement de police ou de couleurs.

## Vérification

`npm run typecheck`, `npm run lint`, `npm run build` passent ; parcours manuel accueil / projets / détail / expertises / contact en clair, sombre, FR, EN, mobile et reduced-motion.

## 6. Fonds (ajout du 2026-12-10)

Repris de miscstudio.nl, couleurs du portfolio conservées :
- **Grille de points** globale sur `body` (24 px, `--grid-dot`, variante sombre).
- **Section nuit** (`.night`, `--brand-void` / `--brand-panel`) : « 02 / Ce que je peux apporter » sur l'accueil, cartes sombres arrondies.
- **Bords en pixels dissous** (`PixelEdge`, canvas déterministe) en haut/bas de la section nuit et en haut du pied de page (grille de points ajoutée au pied de page, couleurs inchangées).
- **Halo** violet derrière le portrait et **projecteur** (`.spotlight`) derrière « 03 / Derrière le code ».
- Le vrai fond sombre du site (`#131418`) devient la valeur sombre de `--brand-paper`.
