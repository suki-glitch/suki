# SUKI — Direction artistique & système de design

> Document de référence visuelle. L'IA d'implémentation doit le lire **en entier** avant d'écrire une ligne de CSS.
> Décisions de contenu et de périmètre : voir `00-BRIEF.md`. Étapes d'exécution : voir `02-PHASES.md`.

---

## 1. Analyse de la référence (lit.link TNDS)

### Ce qu'on garde

1. **Le fond pastel désaturé très pâle** (périwinkle brumeux) qui laisse toute la place aux illustrations.
2. **Les cartes blanches translucides** posées dessus → sensation d'air, de papier, de légèreté.
3. **Le détail signature** : chaque bouton de lien contient un **crop d'illustration sur sa moitié droite**, fondu vers le blanc de la carte. C'est ce qui donne la richesse visuelle sans surcharger la mise en page. **À reproduire absolument.**
4. **La typo fine, largement espacée** pour les noms de plateformes (`letter-spacing` généreux) → calme et élégance.
5. **Le sous-titre d'une ligne sous chaque lien.** « Throne » tout seul ne veut rien dire ; « Throne · things I'd like » oui.
6. **La hiérarchie minimale** : identité → message → liens. Zéro bruit, zéro menu, zéro bandeau.

### Ce qu'on corrige

1. **Contraste illisible** : le rose pâle sur fond bleu pâle tombe à ~2:1. On garde le rose comme couleur de **décor** et on introduit une encre plum-grey pour tout ce qui doit être lu (§3.1).
2. **Aucune personnalité structurelle** : c'est un template. Notre valeur ajoutée est la couche « Nerd UI » (§4).
3. **Pas de layout desktop** : la référence reste une colonne étroite sur grand écran. On fera un vrai deux-colonnes.
4. **Aucune hiérarchie d'action** : 8 boutons de poids égal. Chez nous, Fansly domine visuellement, les 4 autres sont des satellites.
5. **Aucun contenu sur la personne** : c'est justement l'objet de nos sections 2 et 3.

---

## 2. Concept — « DREAMWARE ✧ »

> **Le pitch** : la chambre d'un garçon doux et un peu otaku, un dimanche matin de printemps — un système d'exploitation imaginaire tout en pastel, où chaque bouton est une fenêtre et où le texte s'affiche comme dans un visual novel.

Trois piliers, dans cet ordre de priorité :

**1. Soft.** Pastels lavés, formes arrondies, verre dépoli, ombres larges et diffuses. Jamais de noir pur, jamais d'angle vif, jamais de bordure franche. Le premier ressenti doit être *calme et propre*.

**2. Nerd, mais chic.** La personnalité passe par l'**interface**, pas par des clichés : boîte de dialogue de visual novel, barres de titre de fenêtre, micro-libellés en police pixel, barres de stats, chips d'inventaire. Le nerd est dans la *structure*, ce qui le rend élégant au lieu de kitsch.

**3. Habité.** Grain de papier, halos flous, washi-tape légèrement roté, crops d'illustration, glyphes `✧` posés à la main. La page doit sembler *décorée*, pas générée.

### Les deux lignes rouges

- **Chaque élément nerd doit être monochrome et discret** : une seule teinte pastel, opacité 40–70 %, 10–12 px pour les libellés pixel. Du pixel-art coloré ou de gros stickers criards feraient basculer dans le « Tumblr 2014 ».
- **Le calme avant l'effet.** Les sparkles animés ont été écartés volontairement : rien ne doit bouger en permanence dans le champ de vision pendant la lecture. Le mouvement n'existe qu'en réaction à l'utilisateur (survol, scroll).

### Fil rouge de nommage

À utiliser dans les micro-libellés en police pixel, et nulle part ailleurs :

| Emplacement | Libellé |
| --- | --- |
| Haut du hero | `♡ system.boot` |
| Au-dessus des liens | `select a world →` |
| Barre de titre section 2 | `about-me.exe` |
| En-tête de la fiche | `character sheet` |
| Barre de titre section 3 | `new message ✉` |
| Footer | `end of file ✧` |
| Cadre d'illustration vide | `portrait.png` |

---

## 3. Système de design

### 3.1 Couleurs

Déclarées **une seule fois** dans `src/styles/global.css` via `@theme`. **Aucune couleur en dur dans un composant** — c'est une règle de revue.

| Token | Hex | Usage |
| --- | --- | --- |
| `--color-mist` | `#EEF1FA` | Fond de base (périwinkle brumeux) |
| `--color-lilac-haze` | `#F4EFFA` | Départ du dégradé de fond |
| `--color-sky-milk` | `#E4EDF9` | Milieu du dégradé |
| `--color-petal` | `#FBEAF0` | Fin du dégradé (bas de page, chaleur) |
| `--color-surface` | `#FFFFFF` | Cartes (utilisé avec opacité 62 % en verre) |
| `--color-surface-solid` | `#FDFCFF` | Cartes opaques (mobile, cartes nombreuses) |
| `--color-edge` | `#FFFFFF` @ 75 % | Bordure haute des cartes (effet de lumière) |
| `--color-sakura` | `#F49AB0` | **Accent principal** — décor, glow, icônes, gros titres |
| `--color-sakura-ink` | `#C2607C` | Seule version du rose autorisée pour du **texte** |
| `--color-periwinkle` | `#A9B6EA` | Accent secondaire — focus, barres de titre, liens |
| `--color-mint` | `#A8DCD1` | Accent tertiaire — chips « likes », états positifs |
| `--color-butter` | `#FBE3B8` | Touches chaudes, glyphes `✧`, accents ponctuels |
| `--color-ink` | `#3E3A52` | Titres (plum profond — **jamais de noir**) |
| `--color-ink-soft` | `#5A5570` | Texte courant |
| `--color-ink-mute` | `#8E89A3` | Sous-titres, libellés, métadonnées |

**Fond de page** — appliqué une seule fois sur `<body>`, jamais par section :

```css
background:
  radial-gradient(60rem 40rem at 12% 8%,  color-mix(in oklab, var(--color-sakura) 18%, transparent), transparent 70%),
  radial-gradient(50rem 36rem at 88% 30%, color-mix(in oklab, var(--color-periwinkle) 20%, transparent), transparent 70%),
  linear-gradient(170deg, var(--color-lilac-haze) 0%, var(--color-sky-milk) 45%, var(--color-petal) 100%);
background-attachment: fixed;
```

Plus une **texture de grain** en overlay plein écran (SVG `feTurbulence` inline, ~800 octets, 3 % d'opacité, `mix-blend-mode: overlay`, `pointer-events: none`). Le grain n'est pas décoratif : il supprime le banding des dégradés pastel, très visible sur les écrans 8 bits.

**Règle de contraste non négociable :**

| Taille de texte | Couleurs autorisées |
| --- | --- |
| < 18 px | `--color-ink-soft`, `--color-ink`, `--color-sakura-ink` |
| 18–30 px | idem + `--color-ink-mute` pour du secondaire |
| ≥ 32 px (display) | `--color-sakura` autorisé |
| Décor, icônes, bordures, glow | toutes |

`--color-sakura` n'est **jamais** utilisé pour du texte de lecture. Cible : 4.5:1 pour le corps, 3:1 pour les grands titres et les bordures actives.

### 3.2 Typographie

Trois polices, toutes auto-hébergées (aucune requête tierce, aucun CLS).

| Rôle | Police | Graisses | Contraintes |
| --- | --- | --- | --- |
| Display | **Zen Maru Gothic** | 500, 700 | Arrondie et douce. Sous-ensemble **latin uniquement** |
| UI / corps | **Quicksand** | 400, 500, 600 | Porte 90 % du texte. Variable de préférence |
| Micro-libellés | **DotGothic16** | 400 | Pixel. **Uniquement** 10–12 px, `uppercase`, `tracking-[0.2em]`, opacité ≤ 70 %, ≤ 4 mots |
| Katakana `スキ` | sous-ensemble dédié | — | Voir l'avertissement ci-dessous |

> ⚠️ **Piège des polices japonaises.** Une famille JP complète pèse 1 à 5 Mo. Il ne faut **jamais** importer le sous-ensemble japonais de Zen Maru Gothic pour deux caractères. Solution imposée : générer un woff2 ne contenant que `スキ` (≤ 5 Ko) avec `pyftsubset`, ou convertir les deux glyphes en tracé SVG inline. Détaillé en phase 1 de `02-PHASES.md`.

Échelle typographique :

| Élément | Mobile | Desktop | Style |
| --- | --- | --- | --- |
| Nom (`h1`) | 40 px | 68 px | Zen Maru 700, `tracking-[0.02em]`, `leading-[1.05]` |
| Katakana | 15 px | 18 px | `tracking-[0.35em]`, `--color-ink-mute` |
| Titre de section (`h2`) | 28 px | 40 px | Zen Maru 700 |
| Headline de la boîte de dialogue | 20 px | 26 px | Zen Maru 500, `leading-[1.4]` |
| Nom de plateforme | 19 px | 22 px | Quicksand 500, `tracking-[0.14em]` ← le look de la référence |
| Sous-titre de lien | 12 px | 13 px | Quicksand 400, `--color-ink-mute` |
| Corps de texte | 15 px | 16 px | Quicksand 400, `leading-[1.75]`, `max-w-[62ch]` |
| Micro-libellé pixel | 10 px | 11 px | DotGothic16, `tracking-[0.2em]` |

### 3.3 Formes, matières, élévation

**Rayons** : cartes `24px` · lignes de liens `20px` · boîte de dialogue `20px` · CTA et chips-pilules `999px` · chips `12px` · vignettes `16px` · barres de stats `3px`.

**Verre** :
```css
background: rgb(255 255 255 / .62);
backdrop-filter: blur(16px) saturate(1.08);
border-top: 1px solid var(--color-edge);
```
→ Sur mobile et dès qu'il y a plus de 3 cartes empilées, **remplacer par `--color-surface-solid` opaque**. Le `backdrop-filter` multiplié détruit les performances sur téléphone (et se comporte mal sur Safari iOS).

**Ombres** — deux couches, teintées violet, jamais de noir :
```css
--shadow-soft: 0 10px 30px -12px rgb(122 112 168 / .22), 0 2px 6px -2px rgb(122 112 168 / .10);
--shadow-lift: 0 18px 40px -14px rgb(122 112 168 / .26), 0 4px 10px -3px rgb(122 112 168 / .12);
--shadow-glow: 0 0 0 1px rgb(244 154 176 / .40), 0 12px 32px -10px rgb(244 154 176 / .38);
```

**Espacement** : rythme de 8 px. Padding vertical de section : 96 px desktop / 64 px mobile. Gap entre lignes de liens : 12 px. Padding latéral : 20 px mobile / 32 px tablette / auto (max 1200 px) desktop.

**Décor** (composants dédiés, purement CSS/SVG, tous en `aria-hidden`) :

| Composant | Rôle |
| --- | --- |
| `Grain` | Overlay de bruit 3 % plein écran, fixe |
| `Blobs` | 2 halos radiaux flous très larges, fixes, derrière tout |
| `WashiTape` | Petit rectangle roté (-6°), semi-transparent, posé sur le coin d'une carte |
| `DottedGrid` | Grille de points 4 px @ 8 % d'opacité, utilisée dans les zones vides et les cadres d'image en fallback |
| `Star` | Glyphe `✧` **statique** (jamais animé), ornement typographique |

**Pas de sparkles animés.** Décision assumée : le calme fait partie de l'identité.

### 3.4 Les 4 primitives « Nerd UI »

Ce sont elles qui portent l'identité. Elles doivent exister **avant** toute page (phase 2).

#### a) `DialogueBox` — boîte de dialogue de visual novel (cœur du hero)

```
   ┌─ ♡ suki ──────────────────────────────┐  ← onglet « name plate » en haut à gauche,
   │                                       │     fond sakura @ 18 %, texte ink, radius haut 12 px
   │   {{ headline, 2 lignes max }}         │
   │   {{ sous-texte, 1 à 2 lignes }}       │
   │                                       │
   │   ( ♡ subscribe on fansly )      ▾    │  ← pilule pleine + curseur clignotant
   └───────────────────────────────────────┘
```
- Double bordure : 1 px `--color-edge` à l'extérieur, 1 px `--color-periwinkle` @ 35 % en retrait de 4 px (`box-shadow: inset 0 0 0 4px transparent, inset 0 0 0 5px …`).
- Fond en verre, ombre `soft`.
- Le `▾` clignote toutes les 1,2 s en `steps(2)` — arrêté par `prefers-reduced-motion`.
- Pas d'effet machine à écrire (écarté).

#### b) `WindowFrame` — cadre de fenêtre rétro arrondi (sections 2 et 3)

```
   ┌───────────────────────────────────────┐
   │ ● ● ●        about-me.exe       ─ □   │  ← barre de titre 34 px, fond periwinkle @ 12 %,
   ├───────────────────────────────────────┤     3 points (sakura / butter / mint), libellé pixel centré
   │                                       │
   │   contenu                             │
   └───────────────────────────────────────┘
```
- Les points et les boutons `─ □` sont **strictement décoratifs** : `aria-hidden="true"`, aucun `cursor: pointer`, aucun état hover. On ne crée pas de fausse affordance.
- Sur mobile, on garde la barre de titre (c'est l'identité) mais on masque `─ □` pour gagner de la place.

#### c) `SocialLink` — la ligne de lien (détail signature)

```
   ┌───────────────────────────┬──────────────────┐
   │ [icon]  FANSLY      18+   │▒▒▒ illustration  │  ← image object-cover à droite,
   │         daily posts ✧     │▒▒▒ (fondu →)     │     masquée par un dégradé vers la gauche
   └───────────────────────────┴──────────────────┘
```
- Icône dans une pastille 36 px : fond de la teinte de la plateforme @ 14 %, SVG monochrome `--color-ink-soft`.
- Nom en Quicksand 500 très espacé ; sous-titre en `--color-ink-mute`.
- Zone image : 42 % de la largeur, masque `linear-gradient(to left, black 55%, transparent 100%)`.
- **Hover** : `translateY(-2px)`, ombre `lift`, image `scale(1.05)`, icône `rotate(-6deg)`, un `✧` qui apparaît à droite du nom. Transition 220 ms `--ease-soft`.
- **Variante `featured`** (Fansly) : bordure et glow `--shadow-glow`, badge `18+` en pilule DotGothic16, hauteur +12 px, fond légèrement rosé.
- **Variante `comingSoon`** (Discord) : rendu en `<div>` et non en `<a>`, opacité 55 %, saturation 60 %, badge pixel `soon`, `cursor: default`, aucun hover. **Ne jamais rendre un lien mort cliquable.**
- **Variante sans image** (état actuel, aucun asset) : la zone droite affiche `DottedGrid` + un grand glyphe de la teinte de la plateforme @ 12 %. Doit avoir l'air *intentionnel*.

#### d) `StatBar` — barre de stat segmentée (fiche de personnage)

```
   yapping    ▰▰▰▰▰▰▰▰▰▱   9/10
   cooking    ▰▰▱▱▱▱▱▱▱▱   2/10
```
- 10 segments de 8 × 14 px, radius 3 px, gap 3 px. Remplis en `--color-sakura`, vides en `--color-periwinkle` @ 20 %.
- Le chiffre `n/10` est optionnel, en DotGothic16 à droite.
- Remplissage animé à l'apparition (segments qui s'allument en cascade, 40 ms d'écart), désactivé par `prefers-reduced-motion`.
- **Ne pas** mélanger avec une variante « cœurs » : une seule métaphore sur la page.

### 3.5 Iconographie

- **Aucune librairie d'icônes installée.** On copie les tracés depuis [simple-icons](https://simpleicons.org) (licence CC0) dans `src/components/icons/`, un fichier `.astro` par icône, 24 × 24, `currentColor`, `aria-hidden="true"`.
- Icônes nécessaires : Fansly, Instagram, TikTok, Discord, Throne (si absente de simple-icons : une couronne SVG maison).
- Icônes décoratives (manette, tasse, lune, chat) : trait 1,5 px arrondi, **une seule famille**. Aucun mélange emoji / SVG dans un même bloc.
- Teintes de plateforme pour les pastilles (à 14 % d'opacité uniquement) : Fansly `#1E90FF` · Instagram `#E1306C` · TikTok `#25F4EE` · Discord `#5865F2` · Throne `#7C5CFF`.

### 3.6 Curseur personnalisé

```css
@media (pointer: fine) {
  body                          { cursor: url('/cursor/star.png') 6 6, auto; }
  a, button, [role='button']    { cursor: url('/cursor/star-active.png') 6 6, pointer; }
}
```
- PNG 32 × 32 max (les curseurs SVG sont mal supportés sur Safari), fourni en 1× et 2×.
- **Jamais** de curseur invisible ou géant : le curseur doit rester lisible et le hotspot correct, sinon c'est un bug d'accessibilité.
- Désactivé automatiquement sur tactile grâce à `pointer: fine`.

### 3.7 Son de survol

- **Généré en WebAudio**, aucun fichier audio : oscillateur sinus 880 Hz, gain 0,05, rampe exponentielle sur 80 ms. ~30 lignes, ~700 octets.
- `AudioContext` créé **au premier geste utilisateur** (les navigateurs bloquent l'audio avant interaction).
- Déclenché au `pointerenter` des `SocialLink` et du CTA, avec un throttle de 60 ms.
- **Bouton de coupure obligatoire** : petit `SoundToggle` en haut à droite (icône haut-parleur, 32 px), état mémorisé dans `localStorage`. C'est une exigence d'accessibilité, pas une option.
- État par défaut : **actif mais très bas** (0,05 de gain). Si le rendu est jugé intrusif au test, basculer le défaut à muet en une ligne.

---

## 4. Wireframes

### 4.1 Desktop (≥ 1024 px, contenu max 1200 px)

Note : avec seulement 5 liens, la colonne de droite serait trop courte face à la colonne de gauche. Compensation prévue : lignes de liens plus hautes (68 px au lieu de 56 px), gap de 14 px, et le bloc de liens est **centré verticalement** sur la hauteur de la colonne de gauche.

```
════════════════════════════════════════════════════════════════════════════════
                                                          [ 🔊 ]  ← SoundToggle
      ┌──────────────────────────────────────────────────────────────────┐
      │  ♡ system.boot                                                   │
      │                                                                  │
      │  ┌───────────────────────────┐   ┌────────────────────────────┐   │
      │  │        s u k i  ♡          │   │  select a world →          │   │
      │  │          スキ              │   │  ┌──────────────────────┐  │   │
      │  │  (playful)(sleepy)(otaku)  │   │  │♡ FANSLY     18+   ▓▓ │  │   │ featured
      │  │                           │   │  └──────────────────────┘  │   │
      │  │  ╔══ ♡ suki ════════════╗ │   │  ┌──────────────────────┐  │   │
      │  │  ║ {{ headline }}       ║ │   │  │ INSTAGRAM         ▓▓ │  │   │
      │  │  ║ {{ sous-texte }}     ║ │   │  └──────────────────────┘  │   │
      │  │  ║                      ║ │   │  ┌──────────────────────┐  │   │
      │  │  ║ ( ♡ CTA )         ▾  ║ │   │  │ TIKTOK            ▓▓ │  │   │
      │  │  ╚══════════════════════╝ │   │  └──────────────────────┘  │   │
      │  │                           │   │  ┌──────────────────────┐  │   │
      │  │  ┌─────────────────────┐  │   │  │ THRONE            ▓▓ │  │   │
      │  │  │ ● ● ● portrait.png  │  │   │  └──────────────────────┘  │   │
      │  │  ├─────────────────────┤  │   │  ┌──────────────────────┐  │   │
      │  │  │                     │  │   │  │ DISCORD      soon ▓▓ │  │   │ grisé
      │  │  │   illustration OU   │  │   │  └──────────────────────┘  │   │
      │  │  │   fallback (grille  │  │   └────────────────────────────┘   │
      │  │  │   de points + ♡)    │  │        colonne droite 46%          │
      │  │  └─────────────────────┘  │                                    │
      │  │     colonne gauche 54%    │                                    │
      │  └───────────────────────────┘                                    │
      └──────────────────────────────────────────────────────────────────┘
                                    ⌄
════════════════════════════════════════════════════════════════════════════════
      ┌──────────────────────────────────────────────────────────────────┐
      │ ● ● ●                   about-me.exe                     ─ □     │
      ├──────────────────────────────────────────────────────────────────┤
      │   THINGS TO KNOW ABOUT ME                                        │
      │   {{ intro, 1 à 2 phrases }}                                     │
      │                                                                  │
      │  ┌──────────────┐   ┌──────────────────────────────────────────┐  │
      │  │              │   │ character sheet                          │  │
      │  │  portrait    │   │ NAME              suki ♡                 │  │
      │  │  carré       │   │ CLASS             {{ ... }}              │  │
      │  │  (ou         │   │ CURRENT OBSESSION {{ ... }}              │  │
      │  │  fallback)   │   │ FUEL              {{ ... }}              │  │
      │  │              │   │ SLEEP SCHEDULE    {{ ... }}              │  │
      │  │  + washi     │   │ WEAKNESS          {{ ... }}              │  │
      │  └──────────────┘   └──────────────────────────────────────────┘  │
      │                                                                  │
      │  ┌────────────────────────────┐  ┌────────────────────────────┐   │
      │  │ stats                      │  │ ♡ LIKES                    │   │
      │  │ gaming   ▰▰▰▰▰▰▰▱▱▱  7/10  │  │ (chips mint, wrap)         │   │
      │  │ yapping  ▰▰▰▰▰▰▰▰▰▱  9/10  │  │                            │   │
      │  │ flirting ▰▰▰▰▰▰▱▱▱▱  6/10  │  │ ✖ DISLIKES                 │   │
      │  │ gacha    ▰▰▰▰▰▰▰▰▱▱  8/10  │  │ (chips sakura, wrap)       │   │
      │  │ cooking  ▰▰▱▱▱▱▱▱▱▱  2/10  │  │                            │   │
      │  └────────────────────────────┘  └────────────────────────────┘   │
      │                                                                  │
      │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐               │
      │  │ [icon]       │ │ [icon]       │ │ [icon]       │  3 fun facts  │
      │  │ what i play  │ │ comfort zone │ │ what i make  │               │
      │  │ 2–3 lignes   │ │ 2–3 lignes   │ │ 2–3 lignes   │               │
      │  └──────────────┘ └──────────────┘ └──────────────┘               │
      └──────────────────────────────────────────────────────────────────┘
════════════════════════════════════════════════════════════════════════════════
      ┌──────────────────────────────────────────────────────────────────┐
      │ ● ● ●                   new message ✉                     ─ □    │
      ├──────────────────────────────────────────────────────────────────┤
      │                     LET'S DISCUSS !                              │
      │              {{ intro, 15 à 25 mots }}                           │
      │                                                                  │
      │        ┌──────────────────────┐  ┌──────────────────────┐         │
      │        │ [icon]               │  │ [icon]               │         │
      │        │ dm me on fansly   →  │  │ join my discord   →  │         │
      │        │ best for: {{ ... }}  │  │ best for: {{ ... }}  │         │
      │        └──────────────────────┘  └──────────────────────┘         │
      │                                                                  │
      │              « {{ signature de fin }} »                          │
      └──────────────────────────────────────────────────────────────────┘
────────────────────────────────────────────────────────────────────────────────
   ♡ suki · 2026            18+ · everything on my fansly is for adults only
   end of file ✧
════════════════════════════════════════════════════════════════════════════════
```

### 4.2 Mobile (< 768 px, une colonne, padding latéral 20 px)

```
┌──────────────────────────┐
│  ♡ system.boot     [🔊]  │
│                          │
│  ┌────────────────────┐  │
│  │ ● ● ● portrait.png │  │  ratio 4:5, radius 24 px
│  ├────────────────────┤  │  illustration OU fallback
│  │                    │  │  (grille de points + ♡)
│  │                    │  │
│  └────────────────────┘  │
│                          │
│        s u k i ♡         │  h1 40 px, centré
│           スキ           │
│  (playful)(sleepy)(otaku)│  chips centrées, wrap
│                          │
│  ╔══ ♡ suki ══════════╗  │
│  ║ {{ headline }}     ║  │  pleine largeur
│  ║ {{ sous-texte }}   ║  │
│  ║ ┌────────────────┐ ║  │
│  ║ │  ♡ CTA (52px)  │ ║  │  CTA pleine largeur
│  ║ └────────────────┘ ║  │
│  ║                 ▾  ║  │
│  ╚════════════════════╝  │
│                          │
│    select a world →      │
│  ┌────────────────────┐  │
│  │♡ FANSLY  18+    ▓▓ │  │  72 px (featured)
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ INSTAGRAM       ▓▓ │  │  60 px
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ TIKTOK          ▓▓ │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ THRONE          ▓▓ │  │
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ DISCORD    soon ▓▓ │  │  grisé, non cliquable
│  └────────────────────┘  │
│           ⌄              │
├──────────────────────────┤
│ ● ● ●   about-me.exe     │
├──────────────────────────┤
│ THINGS TO KNOW ABOUT ME  │
│ {{ intro }}              │
│  ┌────────────────────┐  │
│  │  portrait carré    │  │
│  └────────────────────┘  │
│  character sheet         │
│  NAME       suki ♡       │  fiche en liste empilée
│  CLASS      {{ ... }}    │  (label au-dessus si le
│  OBSESSION  {{ ... }}    │   texte dépasse 1 ligne)
│  ──────────────────────  │
│  stats                   │
│  gaming  ▰▰▰▰▰▰▰▱▱▱      │
│  yapping ▰▰▰▰▰▰▰▰▰▱      │
│  ──────────────────────  │
│  ♡ LIKES    (chips wrap) │
│  ✖ DISLIKES (chips wrap) │
│  ┌────────────────────┐  │
│  │ what i play        │  │  cartes empilées
│  └────────────────────┘  │  (pas de carrousel :
│  ┌────────────────────┐  │   zéro JS, zéro contenu
│  │ comfort zone       │  │   caché)
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ what i make        │  │
│  └────────────────────┘  │
├──────────────────────────┤
│ ● ● ●   new message ✉    │
├──────────────────────────┤
│    LET'S DISCUSS !       │
│    {{ intro }}           │
│  ┌────────────────────┐  │
│  │ dm me on fansly  → │  │  64 px
│  └────────────────────┘  │
│  ┌────────────────────┐  │
│  │ join my discord  → │  │
│  └────────────────────┘  │
│   « {{ signature }} »    │
├──────────────────────────┤
│  ♡ suki · 2026           │
│  18+ · adults only       │
│  end of file ✧           │
└──────────────────────────┘
```

### 4.3 Points de rupture

| Largeur | Comportement |
| --- | --- |
| `< 480` | 1 colonne · portrait 4:5 · `h1` 36–40 px · surfaces **opaques** (pas de verre) · `─ □` masqués · chips sur 2 lignes max |
| `480–767` | Idem, `h1` 44 px, padding latéral 24 px |
| `768–1023` | Hero encore empilé mais portrait en 16:10 · fiche perso en 2 colonnes · stats et likes côte à côte · fun facts en 2 colonnes |
| `≥ 1024` | Hero 2 colonnes (54 / 46) · wireframe §4.1 · fun facts en 3 colonnes |
| `≥ 1440` | Contenu bloqué à 1200 px, seules les marges et la taille des halos augmentent |

**Règles responsive strictes :**
- `min-height: 100svh` sur le hero (jamais `vh` : la barre d'URL mobile casserait la mise en page).
- `padding-bottom: env(safe-area-inset-bottom)` sur le footer.
- Toute cible tactile ≥ 44 × 44 px.
- `text-wrap: balance` sur les titres, `text-wrap: pretty` sur les paragraphes.
- `overflow-x: clip` sur `body` (les halos et le washi-tape débordent volontairement).
- Aucune valeur de police en `px` fixe pour le corps : utiliser `clamp()` sur `h1` et `h2`.

---

## 5. Voix éditoriale (anglais)

**Persona d'écriture** : un garçon doux, chaleureux, légèrement autodérision, visiblement otaku et gamer, taquin sans jamais être lourd. **Pronoms he/him.** Le charme vient de la précision des détails, pas des sous-entendus.

### À faire

- Phrases courtes, voix active, première personne : `I play way too much of this.` plutôt que `This game is played a lot by me.`
- **Le spécifique est mignon, le générique est vide.** Un vrai titre de jeu, une vraie heure, une vraie boisson. C'est *la* règle qui décide de la qualité de la page.
- L'humour arrive en fin de phrase, jamais au début.
- Minuscules pour les micro-libellés et les libellés de boutons ; capitales pour les titres de sections.
- Ponctuation décorative avec parcimonie : `✧`, `♡`, `~` — **maximum une par bloc**.
- Autodérision douce plutôt que vantardise : `I'm not good at it, I just can't stop.`

### À ne pas faire

- Le vocabulaire générique de link-in-bio : *welcome to my world*, *click below*, *come see more 😈*, *your favorite boy*.
- Les emoji en rafale, `uwu`, `>w<`, `owo` : **zéro occurrence** (explicitement rejeté au brief).
- Tout ce qui est explicite, insistant ou tarifé : ça déclasse la page **et** viole les CGU de l'hébergeur (§7).
- Le champ lexical enfantin (école, « little boy », etc.) : à proscrire totalement sur une page qui mène vers du contenu adulte.
- Les promesses non validées : chiffres d'abonnés, délais de réponse, fréquence de publication précise. Le brief les a tous exclus.
- Le vocabulaire corporate : *services*, *offering*, *content creator solutions*.

### Gabarits (structure uniquement — le contenu viendra du brief §6)

| Emplacement | Longueur | Forme visée |
| --- | --- | --- |
| Headline hero | 5–9 mots, 2 lignes | Une phrase qui dit qui il est, pas ce qu'il vend |
| Sous-texte hero | 12–20 mots | Ce qu'on trouve derrière le bouton, ton doux |
| Libellé CTA | 2–4 mots | Verbe à la première personne ou impératif doux |
| Sous-titre de lien | 3–5 mots | Ce qu'on y trouve, concret |
| Intro « about » | 15–30 mots | Invitation à lire la fiche |
| Ligne de fiche | ≤ 6 mots | Réponse sèche et drôle, pas une phrase |
| Chip like/dislike | 1–3 mots | Nom commun ou groupe nominal |
| Titre de fun fact | 3–5 mots | En minuscules |
| Corps de fun fact | 15–30 mots | Un détail concret + une chute |
| Intro contact | 15–25 mots | Rassurant, sans promesse de délai |
| `best for:` | 4–6 mots | À qui s'adresse ce canal |
| Signature de fin | 8–14 mots | Le dernier mot lu. Doux, pas de CTA |

---

## 6. Nom de domaine

Le domaine est à acheter. Critères : court, prononçable, mémorisable à l'oral, cohérent avec la DA.

| Piste | Pourquoi | Attention |
| --- | --- | --- |
| `suki.moe` | `.moe` est **le** TLD de cette esthétique. Idéal si disponible | Probablement pris |
| `sukisuki.moe` · `suki.cafe` · `suki.gg` | Redoublement mignon / cosy / gaming | — |
| `suki.link` · `suki.bio` | Explicite pour un link-in-bio | Moins de caractère |
| `sukidreamware.com` | Reprend le concept de DA | Long |
| `.fans` | Explicite pour l'activité | Peut être bloqué par certains filtres pro |

Recommandations d'achat : passer par Cloudflare Registrar (prix au coût, pas de renouvellement gonflé) ou directement Vercel Domains (intégration en un clic, un peu plus cher). Éviter les registrars qui facturent le WHOIS privé — la confidentialité doit être **incluse**, c'est important sur ce type de projet.

---

## 7. Conformité, vie privée, sécurité

1. **Vercel interdit l'hébergement de contenu explicite.** Leur Acceptable Use Policy proscrit le contenu « offensive, obscene, graphic […] sexually exploitative ». La page reste donc **SFW** : illustrations habillées, vocabulaire non explicite, aucun média adulte hébergé. Le contenu adulte vit **uniquement** derrière le lien Fansly. C'est une contrainte d'hébergeur : la violer expose à une suspension sans préavis.
2. **Signalement 18+** : badge `18+` sur le bouton Fansly, mention en footer (`18+ · everything on my fansly is for adults only`). Pas de pop-up d'entrée (friction), mais l'ajouter plus tard ne demanderait aucune refonte.
3. **Ambiguïté d'âge** : style anime mignon + activité adulte = l'illustration doit lire **sans ambiguïté** comme une personne adulte (morphologie, tenue, contexte). Consigne à transmettre à l'artiste ou au générateur, et à valider explicitement à la livraison des assets.
4. **Vie privée** : aucun âge, aucune localisation, aucun nom réel, aucun email public. Aucun formulaire → aucune donnée collectée.
5. **Cookies** : Vercel Web Analytics ne dépose pas de cookie et n'identifie pas les visiteurs → **aucun bandeau nécessaire**. Si un autre outil de mesure est ajouté un jour, cette conclusion tombe.
6. **Droits sur les images** : conserver la preuve de commande / la licence de chaque illustration ; créditer l'artiste en footer si l'accord le prévoit.
7. **Logos de plateformes** : simple-icons est en CC0, l'usage est nominatif (lier vers un compte). Ne pas déformer les logos, ne pas suggérer un partenariat.
8. **Sécurité** : aucune clé d'API dans le repo (il n'en faut aucune) · `rel="noopener noreferrer"` sur tous les liens externes · en-têtes de sécurité via `vercel.json` (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` restrictif).

---

## 8. Budget de qualité (contractuel)

| Métrique | Cible | Vérifié en |
| --- | --- | --- |
| JS envoyé au navigateur | ≤ 5 Ko (révélation ~1 Ko + son ~0,7 Ko + analytics Vercel ~1 Ko) | Phase 11 |
| Poids total 1re visite (sans illustrations) | ≤ 250 Ko | Phase 11 |
| Poids total 1re visite (avec illustrations) | ≤ 900 Ko | Phase 12 |
| Dépendances de production | ≤ 6 | Chaque phase |
| LCP (mobile, 4G simulée) | ≤ 1,5 s | Phase 11 |
| CLS | 0 | Phase 11 |
| Lighthouse (mobile et desktop) | 100 / 100 / 100 / 100 | Phase 11 |
| Contraste | ≥ 4.5:1 corps, ≥ 3:1 grands titres | Phase 11 |
| Textes visibles hors de `site.ts` | 0 | Chaque phase |
| Couleurs en dur hors de `global.css` | 0 | Chaque phase |
