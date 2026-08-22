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
  icon: 'gamepad' | 'cup' | 'sparkle';
  title: string;
  body: string;
  image?: ImageMetadata;
}

export interface Channel {
  icon: 'fansly' | 'discord';
  label: string;
  bestFor: string;
  href: string;
  comingSoon?: boolean;
}

// ─── Liens sociaux ───────────────────────────────────────────────────────────
// Point unique : mets tes vraies URLs ici et tout le site se met à jour.
export const links = {
  fansly: 'https://fansly.com/suki',
  instagram: 'https://www.instagram.com/sukiglitch/',
  tiktok: 'https://www.tiktok.com/@sukiglitch',
  throne: 'https://throne.com/suki',
  discord: '',
} as const;

export const site = {
  meta: {
    title: 'suki ♡ · links & about',
    description:
      'Soft-spoken otaku boy — links, a little about me, and a cozy corner to say hi. Fansly for the rest.',
    // URL canonique — doit correspondre à `site` dans astro.config.mjs
    url: 'https://suki-glitch-suki.vercel.app',
    locale: 'en',
    noindex: false,
  },

  profile: {
    name: 'suki ♡',
    kana: 'スキ',
    traits: ['playful', 'sleepy', 'otaku'],
  },

  hero: {
    pixelLabel: '♡ system.boot',
    headline: 'sleepy otaku boy with too many tabs open',
    subline:
      'Cozy pics, game clips, and late-night chatter — soft energy only, nothing loud on the timeline.',
    cta: {
      label: '♡ subscribe on fansly',
      href: links.fansly,
    },
    linksLabel: 'select a world →',
    portraitLabel: 'portrait.png',
    illustration: undefined as ImageMetadata | undefined,
  },

  socials: [
    {
      id: 'fansly',
      label: 'FANSLY',
      tagline: 'daily posts & dms',
      href: links.fansly,
      icon: 'fansly',
      featured: true,
      adult: true,
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      tagline: 'soft life stills',
      href: links.instagram,
      icon: 'instagram',
    },
    {
      id: 'tiktok',
      label: 'TIKTOK',
      tagline: 'short chaotic clips',
      href: links.tiktok,
      icon: 'tiktok',
    },
    {
      id: 'throne',
      label: 'THRONE',
      tagline: "things i'd love",
      href: links.throne,
      icon: 'throne',
    },
    {
      id: 'discord',
      label: 'DISCORD',
      tagline: 'opening soon',
      href: '',
      icon: 'discord',
      comingSoon: true,
    },
  ] as SocialLink[],

  about: {
    pixelLabel: 'about-me.exe',
    title: 'THINGS TO KNOW ABOUT ME',
    intro:
      'Think of this as my save-file stats — the silly details, the comfort stuff, and what I am probably doing at 1 a.m.',
    portrait: undefined as ImageMetadata | undefined,
    portraitLabel: 'portrait.png',
    sheetLabel: 'character sheet',
    sheet: [
      { label: 'NAME', value: 'suki ♡' },
      { label: 'CLASS', value: 'support main (irl)' },
      { label: 'CURRENT OBSESSION', value: 'honkai: star rail' },
      { label: 'FUEL', value: 'iced matcha, always' },
      { label: 'SLEEP SCHEDULE', value: '2am — 10am, maybe' },
      { label: 'WEAKNESS', value: 'limited banners' },
    ] as SheetRow[],
    statsLabel: 'stats',
    stats: [
      { label: 'gaming', value: 8 },
      { label: 'yapping', value: 9 },
      { label: 'cooking', value: 2 },
      { label: 'flirting', value: 6 },
      { label: 'gacha', value: 8 },
      { label: 'sleep', value: 10 },
    ] as Stat[],
    likesLabel: '♡ LIKES',
    likes: [
      'matcha lattes',
      'co-op lobbies',
      'vn dialogue',
      'rainy windows',
      'gacha luck',
      'oversized hoodies',
      'late-night osts',
    ],
    dislikesLabel: '✖ DISLIKES',
    dislikes: [
      'spoilers',
      'rude vibes',
      'early mornings',
      'custom requests',
      'being rushed',
      'loud notifications',
      'meetup asks',
    ],
    facts: [
      {
        icon: 'gamepad',
        title: 'what i play',
        body: 'Honkai: Star Rail daily, Genshin when a banner bullies me, and League with friends — I am not good, I just cannot stop.',
      },
      {
        icon: 'cup',
        title: 'comfort zone',
        body: 'Instant ramen with a soft egg, a rewatch of K-On!, and a blanket burrito on the couch. Peak Sunday energy.',
      },
      {
        icon: 'sparkle',
        title: 'what i make',
        body: 'Cozy selfies, quiet game clips, and long DM chats — the soft stuff lives on Fansly, the rest is just me being me.',
      },
    ] as Fact[],
  },

  contact: {
    pixelLabel: 'new message ✉',
    title: "LET'S DISCUSS !",
    intro:
      'If you just want to talk — no collabs, no business pitches — pick a channel below. I read messages when I am online.',
    channels: [
      {
        icon: 'fansly',
        label: 'dm me on fansly',
        bestFor: 'quick hello & chat',
        href: links.fansly,
      },
      {
        icon: 'discord',
        label: 'join my discord',
        bestFor: 'community hangouts',
        href: links.discord,
        comingSoon: true,
      },
    ] as Channel[],
    signoff: 'thanks for reading this far — say hi sometime',
  },

  footer: {
    note: '♡ suki',
    adultNotice: '18+ · everything on my fansly is for adults only',
    pixelLabel: 'end of file ✧',
  },

  notFound: {
    pixelLabel: 'error.txt',
    title: 'page not found',
    message: 'this save file does not exist — maybe the route got corrupted.',
    cta: 'back home',
  },

  a11y: {
    soundToggle: {
      mute: 'Mute hover sounds',
      unmute: 'Unmute hover sounds',
    },
  },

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
