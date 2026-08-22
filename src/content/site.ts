// src/content/site.ts
// ─────────────────────────────────────────────────────────────────────────────
//  TOUT LE TEXTE ET TOUS LES LIENS DU SITE SONT ICI.
//  Pour modifier la page, il suffit d'éditer ce fichier : aucun autre fichier
//  ne contient de texte visible. Les commentaires expliquent chaque champ.
// ─────────────────────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';

export type Tone = 'sakura' | 'mint' | 'periwinkle' | 'butter';

export interface SocialLink {
  id: string;
  label: string;
  tagline: string;
  href: string;
  icon: 'fansly' | 'instagram' | 'tiktok' | 'discord' | 'throne';
  image?: ImageMetadata;
  featured?: boolean;
  adult?: boolean;
  comingSoon?: boolean;
}

export interface SheetRow {
  label: string;
  value: string;
}

export interface Stat {
  label: string;
  value: number;
}

export interface Fact {
  icon: string;
  title: string;
  body: string;
  image?: ImageMetadata;
}

export interface Channel {
  icon: string;
  label: string;
  bestFor: string;
  href: string;
  comingSoon?: boolean;
}

export const site = {
  meta: {
    // Titre de l'onglet et balise <title> — max 60 caractères
    title: '{{ TODO: meta title }}',
    // Description pour Google et les réseaux — max 155 caractères
    description: '{{ TODO: meta description }}',
    // URL canonique de production — rempli en phase 9
    url: '',
    locale: 'en',
    noindex: false,
  },

  profile: {
    // Nom affiché dans le h1 du hero
    name: 'suki ♡',
    // Ligne katakana sous le nom — à confirmer (C14)
    kana: 'スキ',
    // 3 chips de personnalité visibles dans le hero (parmi : playful, sleepy, otaku, gamer, sweet, nerd)
    traits: ['playful', 'sleepy', 'otaku'],
  },

  hero: {
    pixelLabel: '♡ system.boot',
    // 5–9 mots, 2 lignes max — qui il est, pas ce qu'il vend
    headline: '{{ TODO: hero headline }}',
    // 12–20 mots — ce qu'on trouve derrière le bouton Fansly
    subline: '{{ TODO: hero subline }}',
    cta: {
      // 2–4 mots — verbe doux, intention : s'abonner
      label: '{{ TODO: cta label }}',
      href: '{{ TODO: fansly url }}',
    },
    linksLabel: 'select a world →',
    // Libellé du cadre portrait (micro-label nerd UI)
    portraitLabel: 'portrait.png',
    // Illustration portrait du hero — undefined = fallback graphique
    illustration: undefined as ImageMetadata | undefined,
  },

  socials: [
    {
      id: 'fansly',
      label: 'FANSLY',
      tagline: '{{ TODO: fansly tagline }}',
      href: '{{ TODO: fansly url }}',
      icon: 'fansly',
      featured: true,
      adult: true,
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      tagline: '{{ TODO: instagram tagline }}',
      href: '{{ TODO: instagram url }}',
      icon: 'instagram',
    },
    {
      id: 'tiktok',
      label: 'TIKTOK',
      tagline: '{{ TODO: tiktok tagline }}',
      href: '{{ TODO: tiktok url }}',
      icon: 'tiktok',
    },
    {
      id: 'throne',
      label: 'THRONE',
      tagline: '{{ TODO: throne tagline }}',
      href: '{{ TODO: throne url }}',
      icon: 'throne',
    },
    {
      id: 'discord',
      label: 'DISCORD',
      tagline: '{{ TODO: discord tagline }}',
      href: '',
      icon: 'discord',
      comingSoon: true,
    },
  ] as SocialLink[],

  about: {
    pixelLabel: 'about-me.exe',
    title: 'THINGS TO KNOW ABOUT ME',
    // 15–30 mots — invitation à lire la fiche
    intro: '{{ TODO: about intro }}',
    portrait: undefined as ImageMetadata | undefined,
    sheetLabel: 'character sheet',
    sheet: [
      { label: 'NAME', value: 'suki ♡' },
      { label: 'CLASS', value: '{{ TODO: class }}' },
      { label: 'CURRENT OBSESSION', value: '{{ TODO: obsession }}' },
      { label: 'FUEL', value: '{{ TODO: fuel }}' },
      { label: 'SLEEP SCHEDULE', value: '{{ TODO: sleep schedule }}' },
      { label: 'WEAKNESS', value: '{{ TODO: weakness }}' },
    ] as SheetRow[],
    statsLabel: 'stats',
    // Valeurs 0–10 — C5 du brief (6ᵉ stat à préciser)
    stats: [
      { label: 'gaming', value: 0 },
      { label: 'yapping', value: 0 },
      { label: 'cooking', value: 0 },
      { label: 'flirting', value: 0 },
      { label: 'gacha', value: 0 },
      { label: '{{ TODO: 6th stat }}', value: 0 },
    ] as Stat[],
    likesLabel: '♡ LIKES',
    likes: ['{{ TODO: like 1 }}', '{{ TODO: like 2 }}', '{{ TODO: like 3 }}'],
    dislikesLabel: '✖ DISLIKES',
    // Les limites passent ici, en douceur — C10
    dislikes: ['{{ TODO: dislike 1 }}', '{{ TODO: dislike 2 }}', '{{ TODO: dislike 3 }}'],
    facts: [
      {
        icon: 'gamepad',
        title: '{{ TODO: fact 1 title }}',
        body: '{{ TODO: fact 1 body — games }}',
      },
      {
        icon: 'cup',
        title: '{{ TODO: fact 2 title }}',
        body: '{{ TODO: fact 2 body — comfort }}',
      },
      {
        icon: 'sparkle',
        title: '{{ TODO: fact 3 title }}',
        body: '{{ TODO: fact 3 body — content }}',
      },
    ] as Fact[],
  },

  contact: {
    pixelLabel: 'new message ✉',
    title: "LET'S DISCUSS !",
    // 15–25 mots — rassurant, sans promesse de délai
    intro: '{{ TODO: contact intro }}',
    channels: [
      {
        icon: 'fansly',
        label: '{{ TODO: fansly dm label }}',
        bestFor: '{{ TODO: fansly best for }}',
        href: '{{ TODO: fansly url }}',
      },
      {
        icon: 'discord',
        label: '{{ TODO: discord label }}',
        bestFor: '{{ TODO: discord best for }}',
        href: '{{ TODO: discord url }}',
        comingSoon: true,
      },
    ] as Channel[],
    // 8–14 mots — le dernier mot lu sur la page (C13)
    signoff: '{{ TODO: signoff }}',
  },

  footer: {
    note: '♡ suki',
    adultNotice: '18+ · everything on my fansly is for adults only',
    pixelLabel: 'end of file ✧',
  },

  // Textes de la page outil /kitchen-sink (supprimée en phase 10)
  kitchenSink: {
    title: 'Kitchen Sink',
    subtitle: 'Nerd UI primitives — dev only',
    dialogueHeadline: 'soft boy, loud notifications.',
    dialogueSubline: 'the kind of page that feels like a Sunday morning save file.',
    dialogueCta: '♡ subscribe on fansly',
    windowBody: 'Window frame content area.',
    statLabels: ['gaming', 'yapping', 'cooking', 'flirting', 'gacha'],
    statValues: [7, 9, 2, 6, 8],
    chipsLikes: ['anime', 'cozy games', 'late nights'],
    chipsDislikes: ['spoilers', 'rudeness', 'mornings'],
  },
} as const;
