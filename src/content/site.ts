// src/content/site.ts
// ─────────────────────────────────────────────────────────────────────────────
//  TOUT LE TEXTE ET TOUS LES LIENS DU SITE SONT ICI.
//  Pour modifier la page, il suffit d'éditer ce fichier : aucun autre fichier
//  ne contient de texte visible. Les commentaires expliquent chaque champ.
//
//  VOIX : première personne, tout en minuscules, anglais.
//  Persona : nerd timide (femboy), taquin quand il est gêné, rougit dès qu'on
//  le complimente. Sous-entendus assumés, jamais un mot cru.
//  Interdits absolus : toute mention d'argent ou de tarif, tout champ lexical
//  enfantin, tout contenu explicite (le site est hébergé sur Vercel).
// ─────────────────────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import heroAvatar from '../assets/hero/profile-photo.jpg';
import fanslyImg from '../assets/socials/fansly.jpg';
import instaImg from '../assets/socials/insta.jpg';
import tiktokImg from '../assets/socials/tiktok.jpg';
import throneImg from '../assets/socials/throne.jpg';
import discordImg from '../assets/socials/discord.jpg';
import abilityGaming from '../assets/abilities/gaming.jpg';
import abilityCooking from '../assets/abilities/cooking.jpg';
import abilityFlirting from '../assets/abilities/flirting.jpg';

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

export interface MailFolder {
  id: string;
  label: string;
  preview: string;
}

export type ProfileFieldIcon = 'user' | 'id' | 'birthday' | 'globe';

export interface ProfileField {
  icon: ProfileFieldIcon;
  value: string;
}

export interface Ability {
  label: string;
  icon: ImageMetadata;
}

export interface GalleryItem {
  image: ImageMetadata;
  wide?: boolean;
}

// ─── Liens sociaux ───────────────────────────────────────────────────────────
// ⚠️ PLACEHOLDERS : ces quatre URLs ne sont pas les bonnes. Remplace-les par
// tes vraies adresses ici et tout le site (boutons, icônes, contact, données
// structurées pour Google) se met à jour automatiquement.
export const links = {
  fansly: 'https://fansly.com/suki',
  instagram: 'https://www.instagram.com/sukiglitch/',
  tiktok: 'https://www.tiktok.com/@sukiglitch',
  throne: 'https://throne.com/suki',
  discord: '', // vide tant que le serveur n'existe pas → affiché en « soon »
} as const;

export const site = {
  meta: {
    // ≤ 60 caractères : c'est ce qu'on voit dans l'onglet et dans Google.
    title: 'suki ♡ — cosplay, selfies & a very full inbox',
    // ≤ 155 caractères : la phrase qui apparaît sous le lien quand on le partage.
    description:
      "shy on camera, somehow worse in dms. cosplay, selfies and late-night rambling live here — everything less careful lives on fansly. 18+ ♡",
    // URL canonique — doit correspondre à `site` dans astro.config.mjs
    url: 'https://suki-glitch-suki.vercel.app',
    locale: 'en',
    noindex: false,
  },

  profile: {
    name: 'suki ♡',
    kana: 'スキ',
    traits: ['shy', 'sleepy', 'otaku'],
  },

  hero: {
    logo: 'suki ♡',
    // Deux lignes : le saut de ligne est volontaire et respecté à l'affichage.
    bio: "cosplay, selfies, and way too much talking.\nshy for about four seconds — then i'm a problem ♡",
    avatar: heroAvatar,
  },

  window: {
    title: 'suki mail ✉',
    // Les trois dossiers de la colonne de gauche, dans l'ordre d'affichage.
    folders: [
      { id: 'inbox', label: 'inbox ♡', preview: '1 unread, from me' },
      { id: 'about', label: 'about me', preview: "who you're talking to" },
      { id: 'contact', label: 'write to me', preview: 'i answer everything' },
    ] as MailFolder[],
    inbox: {
      from: 'suki ♡',
      subject: "you're actually here",
      date: 'just now',
      // Les paragraphes sont séparés par une ligne vide.
      body: `hi ♡ you actually opened it.\n\nthis is the softer version of me: cosplay, selfies, games until 3am, and far more talking than anyone asked for. the version that behaves a lot less lives on fansly.\n\nthe folders on the left are the whole tour — take your time, i'm not going anywhere. fair warning though: tell me i'm cute and i lose the ability to finish a sentence.\n\n— suki ♡`,
    },
    // Micro-textes de l'interface du client mail.
    ui: {
      sidebarLabel: 'folders',
      backLabel: '← folders',
      backAria: 'Back to folders',
      foldersAria: 'Mail folders',
      fromKey: 'from:',
      subjectKey: 'subject:',
    },
  },

  socials: [
    {
      id: 'fansly',
      label: 'FANSLY',
      tagline: "everything i can't post here",
      href: links.fansly,
      icon: 'fansly',
      image: fanslyImg,
      featured: true,
      adult: true,
    },
    {
      id: 'instagram',
      label: 'INSTAGRAM',
      tagline: 'selfies, fits & cosplay',
      href: links.instagram,
      icon: 'instagram',
      image: instaImg,
    },
    {
      id: 'tiktok',
      label: 'TIKTOK',
      tagline: 'cosplay clips, mild chaos',
      href: links.tiktok,
      icon: 'tiktok',
      image: tiktokImg,
    },
    {
      id: 'throne',
      label: 'THRONE',
      tagline: "spoil me, i'll behave",
      href: links.throne,
      icon: 'throne',
      image: throneImg,
    },
    {
      id: 'discord',
      label: 'DISCORD',
      tagline: 'soon — be patient with me',
      href: '',
      icon: 'discord',
      image: discordImg,
      comingSoon: true,
    },
  ] as SocialLink[],

  about: {
    // ── Page de profil Y2K (dossier « about me ») ──────────────────────────
    profilePage: {
      username: 'suki ♡',
      lastOnline: 'last online · 3am, obviously',
      messageLabel: '♡ message me',
      messageHref: links.fansly,
      accountTitle: '♡ ACCOUNT INFO ♡',
      aboutTitle: 'about me',
      fields: [
        { icon: 'user', value: 'suki ♡' },
        { icon: 'id', value: 'he/him · 18+ · shy femboy' },
        { icon: 'birthday', value: 'jan 21 · certified night owl' },
        { icon: 'globe', value: 'somewhere cozy, online far too much' },
      ] as ProfileField[],
      bioTitle: 'bio',
      bio: 'i cosplay, i game, and i cook better than i flirt — which is a very low bar. call me pretty and watch me malfunction ♡',
      abilitiesTitle: 'abilities',
      abilities: [
        { label: 'gaming', icon: abilityGaming },
        { label: 'cooking', icon: abilityCooking },
        { label: 'flirting', icon: abilityFlirting },
      ] as Ability[],
      galleryTitle: 'ʚ user gallery ɞ',
      // ⚠️ PLACEHOLDERS : ce sont les bannières des boutons, en attendant
      // tes vraies images. Remplace-les ici, aucun autre fichier à toucher.
      gallery: [
        { image: instaImg },
        { image: tiktokImg },
        { image: fanslyImg },
        { image: throneImg },
        { image: discordImg, wide: true },
      ] as GalleryItem[],
    },

    // ── En sommeil ─────────────────────────────────────────────────────────
    // Rien de ce qui suit n'est affiché aujourd'hui (l'ancienne section
    // « fiche de personnage » a été remplacée par la page de profil Y2K).
    // C'est conservé pour un usage futur, et mis à jour avec de vraies infos
    // pour qu'aucune donnée inventée ne traîne dans le projet.
    pixelLabel: 'about-me.exe',
    title: 'THINGS TO KNOW ABOUT ME',
    intro:
      'the save-file version of me: what i play, what i live on, and what i am probably doing at 3 in the morning.',
    portrait: undefined as ImageMetadata | undefined,
    portraitLabel: 'portrait.png',
    sheetLabel: 'character sheet',
    sheet: [
      { label: 'NAME', value: 'suki ♡' },
      { label: 'CLASS', value: 'cosplayer / night owl' },
      { label: 'CURRENT OBSESSION', value: 'whatever i reinstalled last' },
      { label: 'FUEL', value: 'iced coffee, always' },
      { label: 'SLEEP SCHEDULE', value: '2am — 10am, roughly' },
      { label: 'WEAKNESS', value: 'headpats and attention' },
    ] as SheetRow[],
    statsLabel: 'stats',
    stats: [
      { label: 'gaming', value: 8 },
      { label: 'yapping', value: 9 },
      { label: 'cooking', value: 5 },
      { label: 'flirting', value: 2 },
      { label: 'gacha', value: 7 },
      { label: 'sleep', value: 10 },
    ] as Stat[],
    likesLabel: '♡ LIKES',
    likes: [
      'cats',
      'co-op lobbies',
      'game osts',
      'iced coffee',
      'sushi',
      'oversized hoodies',
      'headpats',
    ],
    dislikesLabel: '✖ DISLIKES',
    dislikes: ['loud people', 'hot weather', 'rude dms', 'being rushed', 'early mornings'],
    facts: [
      {
        icon: 'gamepad',
        title: 'what i play',
        body: 'genshin, valorant, minecraft, stardew — i rotate depending on the mood. i am decent at exactly one of them and i will not say which.',
      },
      {
        icon: 'cup',
        title: 'comfort zone',
        body: 'sushi, iced coffee at an unreasonable hour, and made in abyss or frieren on a second screen. bocchi when i need to feel seen.',
      },
      {
        icon: 'sparkle',
        title: 'what i make',
        body: 'cosplay, selfies, and very long conversations. the softer half stays here, the rest of it stays on fansly ♡',
      },
    ] as Fact[],
  },

  contact: {
    pixelLabel: 'new message ✉',
    panelTitle: '♡ LET\'S TALK ♡',
    title: 'write to me ♡',
    intro:
      'i read everything and i answer everything. i just take a little longer when you say something nice — i have to recover first.',
    channelsLabel: 'reach me',
    bestForPrefix: 'best for:',
    channels: [
      {
        icon: 'fansly',
        label: 'dm me on fansly',
        bestFor: 'talking, cosplay, asking nicely',
        href: links.fansly,
      },
      {
        icon: 'discord',
        label: 'join my discord',
        bestFor: 'hanging out, eventually',
        href: links.discord,
        comingSoon: true,
      },
    ] as Channel[],
    signoff: "you read all of it. that's kind of cute of you ♡",
  },

  // En sommeil : le footer n'est pas rendu (le badge 18+ vit sur le bouton fansly).
  footer: {
    note: '♡ suki',
    adultNotice: '18+ · everything on my fansly is for adults only',
    pixelLabel: 'end of file ✧',
  },

  notFound: {
    pixelLabel: 'returned-mail.txt',
    title: 'address not found',
    message: 'whatever you were looking for got lost in the mail. it happens to the best of us ♡',
    cta: 'back to my inbox',
  },

  // Micro-textes d'interface et d'accessibilité (lus par les lecteurs d'écran).
  ui: {
    badgeAdult: '18+',
    badgeSoon: 'soon',
    newTab: '(opens in a new tab)',
    comingSoonSuffix: '— coming soon',
    socialNavAria: 'Social profiles',
    moreInfo: 'more info',
  },
} as const;
