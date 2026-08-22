# SUKI — Plan d'implémentation détaillé

> **Pour l'IA d'implémentation.** Ce document est prescriptif : il dit quoi créer, avec quelles valeurs, dans quel ordre, et comment vérifier.
> Lire d'abord `00-BRIEF.md` (décisions et contenu) et `01-DIRECTION-ARTISTIQUE.md` (design system) **en entier**.
> Traiter **une phase à la fois**. Ne pas commencer une phase avant que la précédente ait validé toute sa checklist « Definition of Done ».

---

## Règles d'or (valables sur toutes les phases)

1. **Zéro texte en dur.** Toute chaîne visible par un visiteur vit dans `src/content/site.ts`. Si un composant contient un mot d'anglais entre balises, c'est un bug.
2. **Zéro couleur, zéro rayon, zéro ombre en dur.** Tout passe par les tokens de `src/styles/global.css`. Pas de `#fff`, pas de `rgba(...)`, pas de `blur(16px)` dans un composant.
3. **Zéro dépendance non prévue.** Le plafond est de 6 dépendances de production. Toute installation supplémentaire doit être signalée et justifiée avant d'être faite, pas après.
4. **Mobile-first.** Écrire le style mobile par défaut, puis ajouter les variantes `md:` et `lg:`. Jamais l'inverse.
5. **Fallback-first.** Aucun asset n'existe aujourd'hui (`00-BRIEF.md` §6.2). Chaque emplacement d'image doit avoir un rendu de remplacement qui a l'air **intentionnel**, jamais cassé. Une phase n'est pas terminée si elle suppose la présence d'une illustration.
6. **Accessibilité en continu, pas à la fin.** `aria-hidden` sur tout le décor, focus visible, contrastes respectés, `prefers-reduced-motion` géré au moment où l'animation est écrite.
7. **Pas de fausse affordance.** Un élément qui ressemble à un bouton doit être cliquable. Le chrome de fenêtre (`● ● ●`, `─ □`) est décoratif : ni `cursor: pointer`, ni hover, ni `role`.
8. **Un commit par phase minimum**, message en anglais, format `feat(phase-N): …` / `chore(phase-N): …`.
9. **Ne pas inventer de contenu.** Si une valeur manque, laisser `{{ TODO: description }}` visible et le signaler en fin de phase. Ne jamais combler avec du texte inventé, ni du lorem ipsum en production.
10. **Vérifier, ne pas supposer.** Chaque phase se termine par `npm run build` + `npx astro check` sans erreur, et un contrôle visuel réel aux largeurs indiquées.

### Conventions

| Sujet | Convention |
| --- | --- |
| Fichiers de composants | `PascalCase.astro` |
| Dossiers | `kebab-case` |
| Assets | `kebab-case.webp` / `.png` |
| Classes utilitaires | Tailwind uniquement ; une classe custom seulement si elle est réutilisée ≥ 3 fois |
| Ordre des props Astro | données d'abord, style/variantes ensuite, `class` en dernier |
| Commentaires de code | En anglais dans les composants, **en français dans `site.ts`** (c'est le fichier que le client éditera) |

---

## Phase 0 — Bootstrap & déploiement à blanc

**Objectif** : avoir une URL Vercel en ligne avant d'avoir écrit une ligne de design. On élimine le risque de déploiement dès le premier jour, plutôt que de le découvrir à la fin.

**Prérequis** : Node ≥ 20 (la machine a 22.20), comptes GitHub et Vercel liés.

### Étapes

1. Créer le projet à la racine du dépôt existant (`c:\Dev\Suki`) — le dossier `docs/` doit être conservé :

```bash
npm create astro@latest . -- --template minimal --install --git --typescript strict
```

Si l'assistant refuse un dossier non vide, créer dans un sous-dossier temporaire puis déplacer les fichiers à la racine en gardant `docs/`.

2. Ajouter Tailwind CSS 4 :

```bash
npx astro add tailwind --yes
```

Vérifier que `astro.config.mjs` contient bien le plugin Vite (c'est la manière v4, il n'y a **pas** de `tailwind.config.js`) :

```js
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://TODO-domaine.tld', // remplacé en phase 9
  output: 'static',
  vite: { plugins: [tailwindcss()] },
});
```

3. **Ne pas installer d'adaptateur Vercel.** La sortie est statique : Vercel détecte Astro automatiquement (build `npm run build`, dossier `dist`). Un adaptateur ajouterait une dépendance et des fonctions serverless inutiles.

4. Installer les polices :

```bash
npm i @fontsource-variable/quicksand @fontsource/zen-maru-gothic @fontsource/dotgothic16
```

5. Créer `src/layouts/BaseLayout.astro` minimal : `<!doctype html>`, `<html lang="en">`, `<meta charset>`, viewport, import de `../styles/global.css`, `<slot />`.

6. `src/pages/index.astro` : un `<h1>hello</h1>` temporaire dans `BaseLayout`.

7. `.gitignore` : vérifier `node_modules`, `dist`, `.astro`, `.vercel`, `.DS_Store`.

8. Pousser sur GitHub (dépôt **privé**), importer sur Vercel, lancer le premier déploiement.

9. `README.md` : 4 sections — installer (`npm i`), développer (`npm run dev`), construire (`npm run build`), **modifier le contenu** (« tout est dans `src/content/site.ts` »).

### Pièges

- Astro 5 refuse d'initialiser dans un dossier non vide sans confirmation : traiter le cas plutôt que de supprimer `docs/`.
- Ne pas créer de `tailwind.config.js` : en v4, la config vit dans le CSS. Si l'assistant en génère un, le supprimer.
- Sur Vercel, vérifier que le preset détecté est bien « Astro » et le dossier de sortie `dist`.

### Definition of Done

- [ ] `npm run dev` sert la page en local
- [ ] `npm run build` réussit
- [ ] `npx astro check` : 0 erreur
- [ ] L'URL Vercel de production affiche « hello »
- [ ] `docs/` est intact et versionné
- [ ] Aucune dépendance en plus de celles listées ci-dessus

**Commit** : `chore(phase-0): bootstrap astro 5 + tailwind 4 + vercel deployment`

### Prompt à donner à l'IA

```text
Lis docs/00-BRIEF.md et docs/01-DIRECTION-ARTISTIQUE.md, puis exécute la Phase 0 de
docs/02-PHASES.md à la lettre. Ne fais rien de plus que la phase 0 : pas de design,
pas de composant, pas de contenu. Termine en me montrant la sortie de `npm run build`
et `npx astro check`, et la liste exacte des dépendances installées.
```

---

## Phase 1 — Fondations CSS & typographie

**Objectif** : mettre en place tout le système de design en CSS (tokens, polices, fond, grain, curseur, reset) pour qu'aucune phase suivante n'ait besoin d'inventer une valeur.

**Prérequis** : phase 0 validée.

**Fichiers** : `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `public/cursor/`, `public/fonts/`.

### Étapes

1. **Sous-ensembles de polices.** Inspecter `node_modules/@fontsource/zen-maru-gothic/` et `node_modules/@fontsource/dotgothic16/` pour relever les noms exacts des fichiers CSS de sous-ensembles, puis n'importer **que le latin** dans `BaseLayout.astro` :

```ts
import '@fontsource/zen-maru-gothic/latin-500.css';
import '@fontsource/zen-maru-gothic/latin-700.css';
import '@fontsource-variable/quicksand/latin.css';   // vérifier le nom réel du fichier
import '@fontsource/dotgothic16/latin-400.css';
```

> ⚠️ **Ne jamais importer `index.css`** de ces paquets : cela embarquerait les sous-ensembles japonais (plusieurs Mo).

2. **Glyphes katakana `スキ`.** Générer un woff2 minuscule contenant ces deux caractères uniquement :

```bash
pip install fonttools brotli
pyftsubset node_modules/@fontsource/zen-maru-gothic/files/zen-maru-gothic-japanese-500-normal.woff2 \
  --text="スキ" --flavor=woff2 --output-file=public/fonts/suki-kana.woff2
```

Si `pyftsubset` n'est pas disponible sur la machine : convertir les deux glyphes en tracé SVG inline (composant `KanaLogo.astro`) et documenter ce choix. **Il est interdit de charger une famille japonaise complète.**

Déclarer le sous-ensemble comme extension de la famille display, restreint aux katakana :

```css
@font-face {
  font-family: 'Zen Maru Gothic';
  src: url('/fonts/suki-kana.woff2') format('woff2');
  font-weight: 500;
  font-display: swap;
  unicode-range: U+30A0-30FF;
}
```

3. **`src/styles/global.css`** — écrire intégralement :

```css
@import 'tailwindcss';

@theme {
  /* — couleurs — */
  --color-mist: #eef1fa;
  --color-lilac-haze: #f4effa;
  --color-sky-milk: #e4edf9;
  --color-petal: #fbeaf0;
  --color-surface: #ffffff;
  --color-surface-solid: #fdfcff;
  --color-sakura: #f49ab0;
  --color-sakura-ink: #c2607c;
  --color-periwinkle: #a9b6ea;
  --color-mint: #a8dcd1;
  --color-butter: #fbe3b8;
  --color-ink: #3e3a52;
  --color-ink-soft: #5a5570;
  --color-ink-mute: #8e89a3;

  /* — typographie — */
  --font-display: 'Zen Maru Gothic', ui-rounded, system-ui, sans-serif;
  --font-body: 'Quicksand Variable', 'Quicksand', ui-rounded, system-ui, sans-serif;
  --font-pixel: 'DotGothic16', ui-monospace, monospace;

  /* — rayons — */
  --radius-card: 24px;
  --radius-row: 20px;
  --radius-chip: 12px;
  --radius-thumb: 16px;

  /* — ombres — */
  --shadow-soft: 0 10px 30px -12px rgb(122 112 168 / 0.22), 0 2px 6px -2px rgb(122 112 168 / 0.1);
  --shadow-lift: 0 18px 40px -14px rgb(122 112 168 / 0.26), 0 4px 10px -3px rgb(122 112 168 / 0.12);
  --shadow-glow: 0 0 0 1px rgb(244 154 176 / 0.4), 0 12px 32px -10px rgb(244 154 176 / 0.38);

  /* — mouvement — */
  --ease-soft: cubic-bezier(0.22, 1, 0.36, 1);
  --animate-blink: blink 1.2s steps(2, jump-none) infinite;

  @keyframes blink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
}

@layer base {
  html {
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
  }

  body {
    min-height: 100svh;
    overflow-x: clip;
    color: var(--color-ink-soft);
    font-family: var(--font-body);
    font-weight: 400;
    line-height: 1.75;
    background-color: var(--color-mist);
    background-image:
      radial-gradient(60rem 40rem at 12% 8%, color-mix(in oklab, var(--color-sakura) 18%, transparent), transparent 70%),
      radial-gradient(50rem 36rem at 88% 30%, color-mix(in oklab, var(--color-periwinkle) 20%, transparent), transparent 70%),
      linear-gradient(170deg, var(--color-lilac-haze) 0%, var(--color-sky-milk) 45%, var(--color-petal) 100%);
    background-attachment: fixed;
  }

  /* grain : supprime le banding des dégradés pastel */
  body::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 60;
    pointer-events: none;
    opacity: 0.03;
    mix-blend-mode: overlay;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  h1, h2, h3 {
    color: var(--color-ink);
    font-family: var(--font-display);
    font-weight: 700;
    line-height: 1.1;
    text-wrap: balance;
  }

  p { text-wrap: pretty; }

  :focus-visible {
    outline: 2px solid var(--color-periwinkle);
    outline-offset: 3px;
    border-radius: 4px;
  }

  ::selection {
    background: color-mix(in oklab, var(--color-sakura) 35%, transparent);
    color: var(--color-ink);
  }
}

/* curseur étoile — desktop uniquement */
@media (pointer: fine) {
  body { cursor: url('/cursor/star.png') 6 6, auto; }
  a, button, [role='button'], label { cursor: url('/cursor/star-active.png') 6 6, pointer; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

4. **Curseurs** : produire `public/cursor/star.png` et `star-active.png`, 32 × 32, fond transparent, une petite étoile à 4 branches (`--color-sakura` pour l'état actif, `--color-periwinkle` pour l'état normal), bord blanc de 1 px pour rester visible sur fond clair. Hotspot `6 6`.

5. **Utilitaires réutilisés** (à ajouter en `@layer components` seulement s'ils servent ≥ 3 fois) : `.glass`, `.glass-solid`, `.pixel-label`.

6. Vérifier visuellement le fond : dégradé fluide, aucun banding, halos visibles mais discrets, grain perceptible seulement en zoomant.

### Pièges

- `backdrop-filter` sur Safari iOS nécessite `-webkit-backdrop-filter`. À prévoir dans l'utilitaire `.glass`.
- `100svh` n'est pas supporté sur des navigateurs très anciens : garder `min-height: 100vh` en déclaration précédente comme repli.
- Le grain en `position: fixed` avec `mix-blend-mode` peut créer un contexte d'empilement : le mettre à un `z-index` élevé mais **sous** le `SoundToggle` (qui sera à 70).
- Ne pas activer `background-attachment: fixed` sur mobile si un jank apparaît au scroll : le remplacer par un fond fixe sur un pseudo-élément.

### Definition of Done

- [ ] Les 3 polices s'affichent (vérifier dans l'onglet Réseau que **aucun** fichier de police ne dépasse 60 Ko)
- [ ] `スキ` s'affiche correctement, et le fichier de sous-ensemble pèse < 10 Ko
- [ ] Le dégradé de fond est fluide, sans banding visible
- [ ] Le curseur étoile apparaît sur desktop et pas sur tactile
- [ ] `prefers-reduced-motion` coupe bien les animations (tester via les DevTools)
- [ ] Aucune couleur en dur hors de `global.css`
- [ ] `npm run build` + `npx astro check` sans erreur

**Commit** : `feat(phase-1): design tokens, self-hosted fonts, background, custom cursor`

### Prompt à donner à l'IA

```text
Exécute la Phase 1 de docs/02-PHASES.md. Le CSS de global.css est fourni intégralement :
reprends-le tel quel, sans renommer les tokens. Attention particulière au point 1 et 2
(sous-ensembles de polices) : il est interdit d'importer un sous-ensemble japonais complet.
Montre-moi le poids de chaque fichier de police chargé, et une capture du fond de page.
```

---

## Phase 2 — Primitives « Nerd UI » & kitchen sink

**Objectif** : construire le vocabulaire visuel avant les pages. C'est la phase qui détermine la qualité finale du site : ne pas la brader, ne pas la fusionner avec la phase 4.

**Prérequis** : phase 1 validée.

**Fichiers** : `src/components/deco/*`, `src/components/ui/*`, `src/components/icons/*`, `src/pages/kitchen-sink.astro`.

### Composants à créer, avec leur API

**`deco/Blobs.astro`** — aucun prop. Deux halos radiaux `position: fixed`, `aria-hidden`, `z-index: -1`.

**`deco/DottedGrid.astro`** — `{ opacity?: number }`. Grille de points 4 px via `radial-gradient` + `background-size: 12px 12px`, opacité 8 % par défaut.

**`deco/WashiTape.astro`** — `{ position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; tone?: 'sakura' | 'mint' | 'butter' }`. Rectangle 76 × 22 px, roté -6°, opacité 55 %, bords légèrement irréguliers (`clip-path`), `aria-hidden`.

**`deco/Star.astro`** — `{ size?: number; tone?: string }`. Glyphe `✧` **statique**, jamais animé.

**`ui/GlassCard.astro`** — `{ solid?: boolean; padding?: 'sm' | 'md' | 'lg'; class?: string }` + slot.
Verre par défaut ; `solid` force `--color-surface-solid` (à utiliser sur mobile et dès 3 cartes empilées).

**`ui/PixelLabel.astro`** — `{ text: string; align?: 'left' | 'center' }`.
`font-pixel`, 10–11 px, `uppercase`, `tracking-[0.2em]`, couleur `--color-ink-mute`, opacité 70 %.

**`ui/WindowFrame.astro`** — `{ label: string; showControls?: boolean; class?: string }` + slot.
Barre de titre 34 px : 3 points 8 px (`sakura`, `butter`, `mint`), `PixelLabel` centré, `─ □` à droite si `showControls` (masqués sous 768 px). **Tout le chrome en `aria-hidden="true"`.**

**`ui/DialogueBox.astro`** — `{ speaker: string }` + slots `default` et `actions`.
Onglet « name plate » en haut à gauche (fond `sakura` @ 18 %, radius haut 12 px), double bordure, fond verre, curseur `▾` en bas à droite animé par `--animate-blink`.

**`ui/Pill.astro`** — `{ href?: string; variant: 'primary' | 'ghost'; size?: 'md' | 'lg'; external?: boolean }` + slot.
`primary` : fond `sakura`, texte `#fff`… **à vérifier au contraste** — si le blanc sur `sakura` ne passe pas 4.5:1, utiliser `--color-ink` comme couleur de texte (c'est le cas le plus probable, et c'est plus doux visuellement).
Rend un `<a>` si `href`, sinon un `<button>`. Si `external` : `target="_blank" rel="noopener noreferrer"`.

**`ui/Chip.astro`** — `{ tone: 'mint' | 'sakura' | 'periwinkle'; icon?: string }` + slot. Radius `--radius-chip`, fond de la teinte @ 16 %, texte `--color-ink-soft`, 13 px.

**`ui/StatBar.astro`** — `{ label: string; value: number /* 0–10 */; showValue?: boolean }`.
10 segments 8 × 14 px, gap 3 px, remplis en `sakura`, vides en `periwinkle` @ 20 %. Balisage accessible :
`<div role="img" aria-label="gaming: 7 out of 10">`. Prévoir un attribut `data-stat` pour l'animation de la phase 8.

**`icons/`** — `IconFansly`, `IconInstagram`, `IconTiktok`, `IconDiscord`, `IconThrone`, plus `IconMail`, `IconSpeaker`, `IconSpeakerOff`, `IconArrow`. Tracés copiés de simple-icons (CC0), 24 × 24, `fill="currentColor"`, `aria-hidden="true"`, `focusable="false"`.

### Kitchen sink

Créer `src/pages/kitchen-sink.astro` affichant **toutes** les primitives, dans **toutes** leurs variantes et **tous** leurs états (normal / hover / focus / `reduced-motion`), avec un titre par groupe. Cette page est un outil de travail : elle sera supprimée en phase 10.

### Pièges

- Ne pas rendre le chrome de fenêtre focusable : pas de `<button>`, pas de `tabindex`.
- `Pill` : ne pas utiliser un `<div onclick>`. Un lien est un `<a>`, un bouton est un `<button>`.
- `StatBar` : ne jamais transmettre l'information uniquement par la couleur → l'`aria-label` porte la valeur.
- Vérifier le contraste de **chaque** couleur de texte au moment de créer le composant, pas en phase 11.

### Definition of Done

- [ ] `/kitchen-sink` montre chaque primitive dans chaque variante et chaque état
- [ ] La page « ressemble déjà à quelque chose » sans aucun contenu réel — c'est le signal que la DA fonctionne
- [ ] Aucune valeur de couleur / rayon / ombre en dur dans les composants
- [ ] Navigation clavier : seuls les éléments réellement interactifs reçoivent le focus
- [ ] Contrastes vérifiés sur toutes les combinaisons texte/fond utilisées
- [ ] `npx astro check` : 0 erreur, toutes les props typées

**Commit** : `feat(phase-2): nerd-ui primitives + kitchen sink`

### Prompt à donner à l'IA

```text
Exécute la Phase 2 de docs/02-PHASES.md. Crée tous les composants listés avec exactement
les API de props indiquées, puis la page /kitchen-sink. Respecte §3.4 de
docs/01-DIRECTION-ARTISTIQUE.md pour l'apparence de DialogueBox, WindowFrame, SocialLink
et StatBar. Ne crée PAS encore les sections de la page d'accueil. Termine en me montrant
une capture de /kitchen-sink en 1280px et en 390px de large.
```

---

## Phase 3 — Modèle de contenu & copywriting

**Objectif** : figer tout le texte anglais **avant** de construire les sections. Un design dimensionné sur du lorem ipsum casse toujours au moment où le vrai texte arrive.

**Prérequis** : phase 2 validée **et** contenus C1 à C15 de `00-BRIEF.md` §6.1 fournis. Si le contenu manque, cette phase attend — les phases 4 à 8 peuvent être construites avec les `{{ TODO }}` visibles.

**Fichiers** : `src/content/site.ts`.

### Structure imposée

```ts
// src/content/site.ts
// ─────────────────────────────────────────────────────────────────────────────
//  TOUT LE TEXTE ET TOUS LES LIENS DU SITE SONT ICI.
//  Pour modifier la page, il suffit d'éditer ce fichier : aucun autre fichier
//  ne contient de texte visible. Les commentaires expliquent chaque champ.
// ─────────────────────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';

export type Tone = 'sakura' | 'mint' | 'periwinkle' | 'butter';

export interface SocialLink {
  id: string;                 // identifiant technique : 'fansly', 'instagram', ...
  label: string;              // nom affiché en gros, ex. 'FANSLY'
  tagline: string;            // sous-titre d'une ligne, 3 à 5 mots
  href: string;               // URL complète (vide si comingSoon)
  icon: 'fansly' | 'instagram' | 'tiktok' | 'discord' | 'throne';
  image?: ImageMetadata;      // vignette de droite — undefined = rendu fallback
  featured?: boolean;         // true uniquement pour Fansly
  adult?: boolean;            // affiche le badge 18+
  comingSoon?: boolean;       // rendu non cliquable + badge 'soon'
}

export interface SheetRow { label: string; value: string }        // ligne de fiche perso
export interface Stat { label: string; value: number }            // value : 0 à 10
export interface Fact { icon: string; title: string; body: string; image?: ImageMetadata }
export interface Channel { icon: string; label: string; bestFor: string; href: string; comingSoon?: boolean }

export const site = {
  meta: {
    title: '',          // ≤ 60 caractères, apparaît dans l'onglet et Google
    description: '',    // ≤ 155 caractères
    url: '',            // https://… (rempli en phase 9)
    locale: 'en',
    noindex: false,     // le brief demande une page indexable
  },

  profile: {
    name: 'suki ♡',     // nom affiché en h1
    kana: 'スキ',        // seconde ligne (katakana)
    traits: ['playful', 'sleepy', 'otaku'],  // 3 chips affichées dans le hero
  },

  hero: {
    pixelLabel: '♡ system.boot',
    headline: '',       // 5 à 9 mots, 2 lignes max
    subline: '',        // 12 à 20 mots
    cta: { label: '', href: '' },       // intention : s'abonner au Fansly
    linksLabel: 'select a world →',
    illustration: undefined as ImageMetadata | undefined,  // absent = cadre fallback
  },

  socials: [] as SocialLink[],   // ordre d'affichage : Fansly, Instagram, TikTok, Throne, Discord

  about: {
    pixelLabel: 'about-me.exe',
    title: 'THINGS TO KNOW ABOUT ME',
    intro: '',                   // 15 à 30 mots
    portrait: undefined as ImageMetadata | undefined,
    sheetLabel: 'character sheet',
    sheet: [] as SheetRow[],     // 5 à 7 lignes
    statsLabel: 'stats',
    stats: [] as Stat[],         // gaming, yapping, cooking, flirting, gacha (+1)
    likesLabel: '♡ LIKES',
    likes: [] as string[],       // 5 à 8 entrées
    dislikesLabel: '✖ DISLIKES',
    dislikes: [] as string[],    // 5 à 8 entrées — c'est ici que passent les limites
    facts: [] as Fact[],         // 3 cartes
  },

  contact: {
    pixelLabel: 'new message ✉',
    title: "LET'S DISCUSS !",
    intro: '',                   // 15 à 25 mots, aucune promesse de délai
    channels: [] as Channel[],   // DM Fansly + serveur Discord
    signoff: '',                 // 8 à 14 mots, le dernier mot lu sur la page
  },

  footer: {
    note: '♡ suki',
    adultNotice: '18+ · everything on my fansly is for adults only',
    pixelLabel: 'end of file ✧',
  },
} as const;
```

### Étapes

1. Créer le fichier avec les interfaces ci-dessus.
2. Remplir chaque champ depuis les réponses C1–C15, en appliquant la voix éditoriale de `01-DIRECTION-ARTISTIQUE.md` §5 (he/him, mignon et taquin, zéro emoji en rafale, zéro `uwu`, zéro promesse chiffrée).
3. Commenter chaque champ **en français** pour l'édition autonome future.
4. Contrôler les longueurs par rapport au tableau des gabarits (§5) : un texte 30 % plus long que prévu casse la mise en page.
5. **Tester chaque URL une par une**, à la main, dans un navigateur.
6. Relire le tout à voix haute — c'est le test qui détecte le ton faux.

### Definition of Done

- [ ] Zéro `{{ TODO }}` restant
- [ ] Zéro texte visible ailleurs que dans ce fichier (vérifier avec une recherche de chaînes anglaises dans `src/components`)
- [ ] Toutes les URL testées et fonctionnelles
- [ ] Longueurs conformes aux gabarits
- [ ] `npx astro check` : 0 erreur de typage
- [ ] Aucun contenu inventé : chaque fait vient du brief

**Commit** : `feat(phase-3): single-source content model + english copy`

---

## Phase 4 — Hero, version desktop

**Objectif** : la section qui décide de tout. Deux colonnes, 54 % / 46 %, contenu max 1200 px.

**Prérequis** : phases 2 et 3 (ou phase 3 avec `{{ TODO }}` assumés).

**Fichiers** : `src/components/hero/Hero.astro`, `NameBlock.astro`, `PortraitFrame.astro`, `SocialList.astro`, `SocialLink.astro`, `ScrollHint.astro`, `src/pages/index.astro`.

### Étapes

1. **`Hero.astro`** : `<section>` en `min-h-[100svh]`, grille `lg:grid-cols-[54fr_46fr]` avec `gap-12`, `PixelLabel` en haut à gauche, contenu centré verticalement.

2. **`NameBlock.astro`** : `h1` avec `site.profile.name` en `clamp(2.5rem, 6vw, 4.25rem)`, la ligne kana en dessous (`tracking-[0.35em]`, `--color-ink-mute`), puis les 3 chips de traits.

3. **`DialogueBox`** en place, alimentée par `site.hero.headline` / `subline`, avec le CTA `Pill variant="primary" size="lg" external` dans le slot `actions`.

4. **`PortraitFrame.astro`** — le composant le plus important de la phase, car **aucune illustration n'existe** :
   - Prop : `{ image?: ImageMetadata; ratio: '4/5' | '1/1' | '16/10'; label: string }`.
   - Si `image` : `<Picture>` d'`astro:assets`, `formats={['avif','webp']}`, `loading="eager"`, `fetchpriority="high"`, `widths` adaptés, dimensions explicites.
   - Si `image` est absent : rendu **fallback assumé** = `WindowFrame` avec le label `portrait.png`, à l'intérieur un dégradé `sakura → periwinkle` à 20 %, un `DottedGrid`, un grand `♡` centré en `--color-sakura` @ 22 % (taille ~40 % de la largeur), et un `WashiTape` sur un coin. **Ça doit ressembler à un choix graphique, pas à une image cassée.**

5. **`SocialLink.astro`** — implémenter les 4 variantes décrites en `01-DIRECTION-ARTISTIQUE.md` §3.4c : normale, `featured`, `comingSoon`, et sans image. Points de vigilance :
   - `comingSoon` rend un `<div>`, **jamais** un `<a href="">`.
   - Le badge `18+` et le badge `soon` sont des `Pill` miniatures en `font-pixel`.
   - `aria-label` complet, ex. `Suki on Fansly (18+, opens in a new tab)`.
   - Zone image à 42 % avec masque `linear-gradient(to left, black 55%, transparent)`.
   - Hauteur : 68 px (56 px pour les non-featured en dessous de `lg`), 80 px pour la featured.

6. **`SocialList.astro`** : boucle sur `site.socials`, `gap-3.5`, bloc centré verticalement pour compenser la colonne de gauche plus haute (5 liens seulement).

7. **`ScrollHint.astro`** : petit chevron `⌄` centré en bas, `animate-bounce` très amorti, masqué en `prefers-reduced-motion`, `aria-hidden`.

8. Assembler dans `index.astro`.

### Pièges

- Avec 5 liens seulement, la colonne de droite est courte : centrer verticalement le bloc et augmenter les hauteurs de ligne, sinon la composition paraît vide en 1440 px.
- Ne pas mettre `overflow: hidden` sur la colonne : le `WashiTape` et les halos doivent pouvoir déborder.
- Le CTA doit être le seul élément rose plein de la page. S'il y a deux boutons roses, il n'y a plus de CTA.
- Ne pas oublier `min-h-[100svh]` (pas `100vh`).

### Definition of Done

- [ ] Conforme au wireframe `01-DIRECTION-ARTISTIQUE.md` §4.1 en 1280 px et 1440 px
- [ ] **La section est belle sans aucune illustration** — c'est le critère bloquant de cette phase
- [ ] Le lien Discord n'est pas cliquable et se voit comme tel
- [ ] Le CTA est visuellement dominant
- [ ] Aucun scroll horizontal
- [ ] Navigation clavier : ordre de tabulation = ordre visuel

**Commit** : `feat(phase-4): hero section (desktop)`

---

## Phase 5 — Hero, version mobile

**Objectif** : le hero mobile n'est pas une réduction du desktop, c'est une autre composition (l'ordre change : portrait, puis nom, puis dialogue, puis liens).

**Prérequis** : phase 4 validée.

### Étapes

1. Ordre mobile : `PortraitFrame` (ratio 4/5) → `NameBlock` centré → `DialogueBox` pleine largeur → `SocialList` → `ScrollHint`.
   Utiliser l'ordre du DOM le plus proche de l'ordre mobile et réorganiser en desktop avec la grille (pas l'inverse) : l'ordre du DOM doit rester logique pour le clavier et les lecteurs d'écran.
2. CTA en pleine largeur, 52 px de haut minimum.
3. Cartes en **opaque** (`GlassCard solid`) : pas de `backdrop-filter` empilé sur mobile.
4. `PortraitFrame` en 16/10 entre 768 et 1023 px.
5. Padding latéral 20 px (< 480 px) puis 24 px.
6. Vérifier aux largeurs 320 / 360 / 390 / 414 / 768.

### Pièges

- iOS Safari : `100svh` fonctionne, `100vh` provoque un saut à l'apparition de la barre d'URL.
- Un `h1` en `clamp()` mal borné descend sous 32 px en 320 px : vérifier la borne basse.
- Les chips de traits doivent tenir sur 2 lignes maximum en 320 px.

### Definition of Done

- [ ] Aucun débordement horizontal de 320 px à 2560 px
- [ ] CTA atteignable au pouce sans scroll sur un écran de 667 px de haut
- [ ] Toutes les cibles tactiles ≥ 44 px
- [ ] Aucun `backdrop-filter` actif sous 768 px
- [ ] L'ordre du DOM reste cohérent pour le clavier

**Commit** : `feat(phase-5): hero section (mobile composition)`

---

## Phase 6 — Section « Things to know about me »

**Objectif** : la section de contenu, en fiche de personnage. C'est elle qui donne la personnalité — elle doit rester lisible même avec des textes plus longs que prévu.

**Fichiers** : `src/components/about/About.astro`, `CharacterSheet.astro`, `StatsPanel.astro`, `ChipGroup.astro`, `FactCard.astro`.

### Étapes

1. **`About.astro`** : `WindowFrame label={site.about.pixelLabel}` contenant `h2`, l'intro (`max-w-[62ch]`), puis les blocs.
2. **`CharacterSheet.astro`** : `PortraitFrame ratio="1/1"` à gauche (fallback identique à la phase 4, avec `WashiTape`), grille de lignes `label / value` à droite.
   - Desktop : `grid-cols-[auto_1fr]`, label en `font-pixel`, filet pointillé 1 px entre les lignes.
   - Mobile : label au-dessus de la valeur dès que la valeur dépasse une ligne.
   - Balisage sémantique : `<dl>` / `<dt>` / `<dd>` (c'est littéralement une liste de définitions).
3. **`StatsPanel.astro`** : `PixelLabel` + `StatBar` pour chaque `site.about.stats`. Attribut `data-stat-value` pour l'animation de la phase 8.
4. **`ChipGroup.astro`** : `{ label: string; items: string[]; tone: Tone }`, `flex-wrap`, gap 8 px. Likes en `mint`, dislikes en `sakura`.
5. **`FactCard.astro`** : `{ fact: Fact }` — icône dans une pastille, titre en minuscules, corps 15 px. Grille 1 / 2 / 3 colonnes selon le breakpoint. Hover : `translateY(-2px)` + ombre `lift`.
6. Fallback des vignettes de fun facts : si `fact.image` est absent, afficher l'icône en grand sur un fond dégradé — même principe que `PortraitFrame`.

### Pièges

- **Tester avec le double du texte prévu.** Si une ligne de fiche fait 3 lignes, la grille doit tenir.
- Ne pas mettre les stats dans un tableau HTML : ce ne sont pas des données tabulaires, et `role="img"` + `aria-label` porte déjà l'information.
- Éviter le carrousel pour les fun facts : cela ajouterait du JS et cacherait du contenu.
- Ne pas transformer les dislikes en liste de règles : le brief demande des limites « en douceur ».

### Definition of Done

- [ ] Lisible et aéré en 320, 768 et 1280 px
- [ ] Résiste au doublement de la longueur des textes
- [ ] Les barres de stats sont compréhensibles sans légende, et annoncées correctement par un lecteur d'écran
- [ ] Aucun contenu masqué derrière une interaction
- [ ] `<dl>` correctement structuré

**Commit** : `feat(phase-6): about section with rpg character sheet`

---

## Phase 7 — Section « Let's discuss ! », footer, page 404

**Objectif** : clôturer la page. Deux canaux seulement, donc chaque carte doit être soignée.

**Fichiers** : `src/components/contact/Contact.astro`, `ContactCard.astro`, `src/components/layout/Footer.astro`, `src/pages/404.astro`.

### Étapes

1. **`Contact.astro`** : `WindowFrame label="new message ✉"`, `h2` centré, intro centrée (`max-w-[54ch]`), grille de `ContactCard` (1 colonne mobile / 2 colonnes ≥ 768 px, largeur max 720 px, centrée).
2. **`ContactCard.astro`** : `{ channel: Channel }` — icône en pastille 40 px, libellé en 18 px, `best for: …` en `--color-ink-mute` 13 px, chevron `→` qui glisse de 3 px au survol.
   - Si `channel.comingSoon` : même traitement que `SocialLink` en `comingSoon` (non cliquable, badge `soon`). **À utiliser si le serveur Discord n'existe pas encore** (point C2 du brief).
3. **Signature** : `site.contact.signoff` en `font-display` 20–24 px, centré, entre deux `Star` statiques. C'est le dernier mot lu : lui donner de l'espace (marge verticale 48 px minimum).
4. **`Footer.astro`** : `note` + année générée dynamiquement (`new Date().getFullYear()`), `adultNotice` en 12 px `--color-ink-mute`, `PixelLabel` `end of file ✧`, `padding-bottom: env(safe-area-inset-bottom)`. Filet supérieur en dégradé qui s'estompe sur les bords.
5. **`404.astro`** : même DA, `WindowFrame label="error.txt"`, un message court et mignon (à ajouter dans `site.ts`, pas en dur), un `Pill` de retour à l'accueil.

### Definition of Done

- [ ] Les deux canaux ouvrent la bonne destination, dans un nouvel onglet, avec `rel="noopener noreferrer"`
- [ ] La mention 18+ est présente et lisible (contraste vérifié)
- [ ] Le footer ne ressemble pas à un footer de template
- [ ] La 404 est dans la même DA et ramène à l'accueil
- [ ] Aucun email en clair dans le HTML (décision du brief)

**Commit** : `feat(phase-7): contact section, footer, 404 page`

---

## Phase 8 — Mouvement, curseur, son

**Objectif** : ajouter la vie. Budget total : **≤ 3 Ko de JS**. Aucune librairie.

**Fichiers** : `src/components/layout/Reveal.astro`, `src/components/ui/SoundToggle.astro`, `src/scripts/` (ou scripts inline).

### Étapes

1. **Révélation au scroll** — `IntersectionObserver`, ~25 lignes :

```js
const items = document.querySelectorAll('[data-reveal]');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  items.forEach((el) => el.classList.add('is-revealed'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.revealDelay ?? 0);
        setTimeout(() => el.classList.add('is-revealed'), delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );
  items.forEach((el) => io.observe(el));
}
```

CSS associé : `[data-reveal]{opacity:0;transform:translateY(12px);transition:opacity .45s var(--ease-soft),transform .45s var(--ease-soft)}` et `.is-revealed{opacity:1;transform:none}`.
Stagger : `data-reveal-delay="60"`, `"120"`, etc. — **jamais plus de 240 ms** au total, sinon la page paraît lente.

2. **Animation des `StatBar`** : au moment où la barre est révélée, allumer les segments en cascade (40 ms d'écart) via une classe. Court-circuité par `prefers-reduced-motion`.

3. **Son de survol** — WebAudio, aucun fichier :

```js
let ctx = null;
let last = 0;
let muted = localStorage.getItem('suki:muted') === '1';

const blip = () => {
  if (muted || Date.now() - last < 60) return;
  last = Date.now();
  ctx ??= new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.05, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.09);
};
```

Contraintes :
- L'`AudioContext` ne peut être créé/reprendre qu'après un geste utilisateur → l'initialiser au premier `pointerdown` / `keydown` du document.
- Brancher `blip` sur `pointerenter` des `SocialLink`, `ContactCard` et du CTA, uniquement en `(pointer: fine)`.
- Ne **jamais** jouer de son au chargement.

4. **`SoundToggle.astro`** : bouton 36 px en haut à droite (`position: fixed`, `z-index: 70`), icône haut-parleur / haut-parleur barré, `aria-label` explicite (`Mute hover sounds` / `Unmute hover sounds`), `aria-pressed`, état mémorisé dans `localStorage`. Rendu uniquement en `(pointer: fine)` — inutile sur tactile où il n'y a pas de survol.

5. **Micro-interactions** (CSS uniquement) : hover des `SocialLink` (lift + zoom image 1.05 + rotation d'icône -6° + `✧` qui apparaît), hover des `ContactCard` (chevron qui glisse), `active:scale-[0.99]` sur le CTA. Transitions 200–240 ms `--ease-soft`.

6. **Ancres et scroll** : `scroll-margin-top: 96px` sur les sections ciblables.

### Pièges

- N'animer que `transform` et `opacity`. Animer `height`, `top` ou `box-shadow` provoque des reflows et fait chuter le score de performance.
- `animate-bounce` de Tailwind est trop marqué : le remplacer par une animation maison de 4 px d'amplitude.
- Un son par défaut activé peut surprendre : le gain doit rester à 0,05 et le toggle doit être visible immédiatement. Si le test utilisateur le juge intrusif, basculer le défaut à muet en changeant une seule ligne.
- Vérifier qu'aucune animation ne tourne en boucle infinie dans le champ de vision pendant la lecture (seule exception admise : le `▾` de la boîte de dialogue).

### Definition of Done

- [ ] JS total ≤ 3 Ko (hors script Vercel Analytics)
- [ ] Avec `prefers-reduced-motion`, la page est parfaitement utilisable et jolie, sans aucune animation
- [ ] Aucun son avant un geste utilisateur ; le toggle coupe réellement et l'état survit au rechargement
- [ ] Aucune animation de propriété autre que `transform` / `opacity`
- [ ] Le curseur personnalisé n'apparaît pas sur tactile

**Commit** : `feat(phase-8): scroll reveal, hover sfx, sound toggle, micro-interactions`

---

## Phase 9 — SEO, partage, analytics

**Objectif** : que le lien collé sur Discord, X, iMessage ou WhatsApp donne envie de cliquer, et que Google comprenne la page.

**Fichiers** : `src/components/layout/Meta.astro`, `public/og.png`, `public/robots.txt`, `public/favicon.svg`, `astro.config.mjs`.

### Étapes

1. **`Meta.astro`** avec, dans l'ordre : `title`, `description`, `canonical`, `og:type=website`, `og:title`, `og:description`, `og:image` (absolue), `og:image:width/height` (1200 / 630), `og:locale=en`, `twitter:card=summary_large_image`, `twitter:title/description/image`, `theme-color=#EEF1FA`.
2. **Image OG** — le brief demande « avatar + pseudo sur le fond pastel ». Aucun avatar n'existe encore : produire une version typographique (nom + kana + tagline sur le dégradé, avec le grain) et la remplacer en phase 12.
   Méthode sans dépendance : créer une route temporaire `/og-preview` qui reproduit la composition en HTML, faire une capture 1200 × 630, l'enregistrer en `public/og.png`, supprimer la route. **Ne pas installer satori / resvg pour une image unique.**
3. **Favicon** : `favicon.svg` (un `♡` dans un carré arrondi `--color-sakura` sur fond `--color-mist`), `favicon.ico` 32 px, `apple-touch-icon.png` 180 px, `site.webmanifest` minimal (`name`, `short_name`, `theme_color`, `background_color`, `icons`).
4. **JSON-LD** `Person` avec `name`, `url`, `image`, et `sameAs` listant **toutes** les URL de `site.socials` (aide les moteurs à relier les comptes entre eux) :

```html
<script type="application/ld+json" set:html={JSON.stringify(personSchema)} />
```

5. **`robots.txt`** : `User-agent: *` / `Allow: /` (le brief demande une page indexable) + `Sitemap:`.
6. **Sitemap** : facultatif pour une page unique. Si ajouté, `npx astro add sitemap` — sinon un `sitemap.xml` statique de 8 lignes, ce qui évite une dépendance.
7. **Vercel Web Analytics** — activer dans le tableau de bord Vercel, puis ajouter dans `BaseLayout.astro` :

```html
<script defer is:inline src="/_vercel/insights/script.js"></script>
```

**Aucun paquet npm à installer** : le script est servi par Vercel. Il ne dépose pas de cookie → pas de bandeau de consentement nécessaire.

8. Renseigner `site:` dans `astro.config.mjs` avec l'URL de production définitive.

### Definition of Done

- [ ] L'aperçu est correct sur Discord, X, iMessage et WhatsApp (tester les 4 pour de vrai)
- [ ] `og:image` est une URL **absolue** et l'image pèse < 300 Ko
- [ ] Favicon net en 16, 32 et 180 px
- [ ] JSON-LD valide (validateur de résultats enrichis de Google)
- [ ] Le script Analytics remonte des visites dans le tableau de bord Vercel
- [ ] Aucune dépendance npm ajoutée pour l'OG ou l'analytics

**Commit** : `feat(phase-9): meta tags, open graph, favicons, json-ld, vercel analytics`

---

## Phase 10 — Nettoyage, durcissement, domaine

**Objectif** : passer d'un projet de développement à un site de production.

### Étapes

1. Supprimer `src/pages/kitchen-sink.astro` (ou la protéger par `noindex` si elle sert encore).
2. Supprimer tout composant, style, asset ou script mort. Vérifier qu'aucun `console.log` ne subsiste.
3. **`vercel.json`** — en-têtes de sécurité :

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "X-Frame-Options", "value": "SAMEORIGIN" }
      ]
    }
  ]
}
```

4. **Domaine** : acheter le nom retenu (`01-DIRECTION-ARTISTIQUE.md` §6), l'ajouter dans Vercel, configurer les DNS, vérifier le certificat HTTPS et la redirection `www` → apex (ou l'inverse, mais **une seule** version canonique).
5. Mettre à jour `site:` dans `astro.config.mjs` et `site.meta.url` si le domaine a changé.
6. **`README.md`** définitif : prérequis, installation, développement, build, **« comment modifier les textes et les liens »** (procédure pas à pas dans `site.ts`), **« comment ajouter une illustration »** (procédure de la phase 12), déploiement, budget de qualité à respecter.
7. Vérifier que le dépôt ne contient aucun secret, aucun `.env`.

### Definition of Done

- [ ] Aucun fichier ni composant mort dans `src/`
- [ ] En-têtes de sécurité vérifiés (onglet Réseau, réponse de production)
- [ ] Domaine actif en HTTPS, une seule URL canonique
- [ ] README suffisant pour qu'un inconnu reprenne le projet
- [ ] `npm run build` propre, aucun avertissement

**Commit** : `chore(phase-10): production hardening, security headers, custom domain, docs`

---

## Phase 11 — QA finale : responsive, accessibilité, performance

**Objectif** : la phase de vérification. Rien n'est « fini » avant elle.

### 11.1 Responsive

Tester à ces largeurs exactes, en portrait et en paysage sur les 4 premières : **320 · 360 · 390 · 414 · 768 · 834 · 1024 · 1280 · 1440 · 1920 · 2560**.

Pour chacune : aucun débordement horizontal, aucun texte tronqué, aucun chevauchement, cibles tactiles ≥ 44 px, hiérarchie typographique cohérente.

Navigateurs : Chrome, **Safari iOS** (le plus à risque : `backdrop-filter`, `svh`, `mix-blend-mode`), Firefox, Samsung Internet.

### 11.2 Accessibilité

- [ ] Un seul `<h1>`, aucun saut de niveau de titre
- [ ] Navigation clavier complète, ordre de tabulation = ordre visuel, focus **toujours** visible
- [ ] Test au lecteur d'écran (VoiceOver ou NVDA) sur la page entière : les liens sont compréhensibles hors contexte, les stats sont annoncées avec leur valeur, le décor est silencieux
- [ ] Contraste de **chaque** paire texte/fond ≥ 4.5:1 (≥ 3:1 pour les titres ≥ 32 px et les bordures actives)
- [ ] Zoom navigateur 200 % : aucun contenu perdu, aucun scroll horizontal
- [ ] `prefers-reduced-motion` : page entièrement statique et toujours belle
- [ ] Tous les `<img>` ont un `alt` pertinent, ou `alt=""` s'ils sont décoratifs
- [ ] `<html lang="en">`
- [ ] Le bouton de son est atteignable et annoncé correctement

### 11.3 Performance

- [ ] Lighthouse mobile **et** desktop : 100 / 100 / 100 / 100
- [ ] JS ≤ 5 Ko au total (révélation + son + analytics)
- [ ] Poids de la première visite ≤ 250 Ko sans illustrations
- [ ] LCP ≤ 1,5 s en 4G simulée, CLS = 0
- [ ] Test avec les images bloquées : la page reste complète et présentable
- [ ] Test en 3G lente : aucun saut de mise en page à l'arrivée des polices

### 11.4 Contenu

- [ ] Relecture orthographique et grammaticale de l'anglais, **à voix haute**
- [ ] Aucun terme de la liste noire (`01-DIRECTION-ARTISTIQUE.md` §5) : pas de `uwu`, pas de *welcome to my world*, pas d'emoji en rafale
- [ ] Aucune promesse non validée (chiffres, délais, fréquence)
- [ ] La page reste SFW (§7 du doc DA) : c'est une contrainte contractuelle d'hébergement
- [ ] Tous les liens externes retestés en production

**Commit** : `fix(phase-11): responsive, a11y and performance fixes from qa`

---

## Phase 12 — Dépôt des illustrations (post-livraison)

**Objectif** : ajouter les visuels quand ils arrivent, **sans toucher au code**. C'est la contrepartie du choix « fallback-first ».

### Procédure

1. Déposer les fichiers dans `src/assets/` selon la nomenclature :

| Fichier | Dimensions | Où il apparaît |
| --- | --- | --- |
| `hero/portrait.png` | 1600 × 2000 | Cadre du hero |
| `about/portrait.png` | 1000 × 1000 | Fiche de personnage |
| `socials/fansly.png` | 800 × 480 | Vignette du bouton Fansly |
| `socials/instagram.png` | 800 × 480 | idem |
| `socials/tiktok.png` | 800 × 480 | idem |
| `socials/throne.png` | 800 × 480 | idem |
| `socials/discord.png` | 800 × 480 | idem |
| `about/fact-1..3.png` | 600 × 400 | Cartes de fun facts |
| `avatar.png` | 512 × 512 | OG, favicon |

2. Dans `site.ts`, importer et affecter :

```ts
import heroPortrait from '../assets/hero/portrait.png';
// …
hero: { illustration: heroPortrait, /* … */ }
```

3. Les composants basculent automatiquement du fallback à l'image. **Aucune autre modification n'est nécessaire.**
4. Refaire l'image OG avec l'avatar réel (phase 9, étape 2).
5. Contrôles à refaire : LCP (l'image du hero devient l'élément LCP), poids total ≤ 900 Ko, `alt` renseignés, cadrage correct sur les vignettes (zone d'intérêt à droite), et **validation explicite** du point 3 de `01-DIRECTION-ARTISTIQUE.md` §7 (le personnage doit lire sans ambiguïté comme un adulte).

**Commit** : `feat(phase-12): drop in illustrations`

---

## Récapitulatif et dépendances

| Phase | Contenu | Durée estimée | Bloquée par |
| --- | --- | --- | --- |
| 0 | Bootstrap & déploiement à blanc | 45 min | — |
| 1 | Fondations CSS & typographie | 2 h | 0 |
| 2 | Primitives Nerd UI & kitchen sink | 3 h | 1 |
| 3 | Modèle de contenu & copy | 1 h 30 | **contenu C1–C15** |
| 4 | Hero desktop | 3 h | 2 (3 recommandée) |
| 5 | Hero mobile | 1 h 30 | 4 |
| 6 | Section About | 2 h 30 | 2, 3 |
| 7 | Contact, footer, 404 | 1 h 30 | 2, 3 |
| 8 | Mouvement, curseur, son | 2 h | 4–7 |
| 9 | SEO, partage, analytics | 1 h 30 | 8 |
| 10 | Nettoyage, durcissement, domaine | 1 h | 9, **domaine acheté** |
| 11 | QA finale | 2 h 30 | 10 |
| 12 | Dépôt des illustrations | 1 h | **assets livrés** |
| | **Total** | **≈ 24 h** | |

**Chemin critique** : les contenus C1–C15 (phase 3) et le choix du domaine (phase 10). Les phases 0, 1 et 2 sont lançables immédiatement, sans rien attendre. Les illustrations (phase 12) ne bloquent **rien** — c'est tout l'intérêt de l'approche fallback-first.

---

## Annexe A — Erreurs à ne pas commettre

| Erreur | Pourquoi c'est grave |
| --- | --- |
| Écrire du texte anglais dans un composant | Casse la promesse d'édition autonome du client |
| Mettre une couleur en dur « juste pour ce cas » | Le design system se délite en 3 commits |
| Installer une librairie d'animation ou d'icônes | Fait exploser le budget JS et la dette |
| Utiliser `100vh` sur mobile | Saut de mise en page à l'apparition de la barre d'URL |
| Rendre le lien Discord cliquable alors qu'il est « coming soon » | Un lien mort détruit la confiance |
| Empiler des `backdrop-filter` sur mobile | Scroll saccadé sur téléphone d'entrée de gamme |
| Utiliser `--color-sakura` pour du texte de corps | Contraste ~2:1, texte illisible |
| Supposer qu'une illustration existe | Aucun asset n'est disponible ; le fallback est le cas **normal** |
| Ajouter un formulaire ou un email en clair | Contraire au brief (aucune donnée collectée, pas de spam) |
| Inventer un chiffre, un délai ou un fait | Le brief interdit toute promesse non validée |
| Héberger un média explicite | Violation des CGU Vercel, suspension possible sans préavis |
| Animer autre chose que `transform` / `opacity` | Reflows, chute du score de performance |

## Annexe B — Definition of Done globale

Le projet est livrable quand **toutes** ces conditions sont vraies :

- [ ] Les 3 sections sont conformes aux wireframes en mobile et en desktop
- [ ] Zéro texte visible hors de `src/content/site.ts`
- [ ] Zéro couleur/rayon/ombre en dur hors de `src/styles/global.css`
- [ ] ≤ 6 dépendances de production
- [ ] Lighthouse 100 × 4, en mobile et en desktop, en production
- [ ] JS ≤ 5 Ko
- [ ] Accessible au clavier et au lecteur d'écran, contrastes conformes
- [ ] Belle avec **et** sans illustrations
- [ ] Aucune promesse inventée, aucun contenu explicite
- [ ] Domaine en HTTPS, aperçu de partage correct sur 4 plateformes
- [ ] README permettant à un tiers de reprendre et d'éditer le projet
