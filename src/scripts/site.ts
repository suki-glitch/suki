/** Scroll reveal, stat bar cascade, and hover sound — ≤ 3 Ko target. */

let audioCtx: AudioContext | null = null;
let lastBlip = 0;
let muted = false;

function readMuted(): boolean {
  try {
    return localStorage.getItem('suki:muted') === '1';
  } catch {
    return false;
  }
}

muted = readMuted();

function initAudio() {
  if (audioCtx) return;
  const Ctx = window.AudioContext || (window as typeof window & { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
}

export function setMuted(value: boolean) {
  muted = value;
  try {
    localStorage.setItem('suki:muted', value ? '1' : '0');
  } catch {
    /* private browsing */
  }
  document.dispatchEvent(new CustomEvent('suki:mute', { detail: value }));
}

export function isMuted(): boolean {
  return muted;
}

function blip() {
  if (muted || Date.now() - lastBlip < 60) return;
  if (!audioCtx) return;
  lastBlip = Date.now();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.08);
  osc.connect(gain).connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.09);
}

function revealOnScroll() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = (el: HTMLElement) => {
    el.classList.add('is-revealed');
    if (el.hasAttribute('data-stat-bar')) {
      el.classList.add('is-stat-lit');
    }
  };

  if (reduced) {
    items.forEach(reveal);
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const delay = Number(el.dataset.revealDelay ?? 0);
        window.setTimeout(() => reveal(el), delay);
        io.unobserve(el);
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );

  items.forEach((el) => io.observe(el));
}

function bindHoverSound() {
  if (!matchMedia('(pointer: fine)').matches) return;

  const targets = document.querySelectorAll<HTMLElement>('[data-hover-sound]');
  targets.forEach((el) => {
    el.addEventListener('pointerenter', () => blip());
  });

  const unlock = () => {
    initAudio();
    document.removeEventListener('pointerdown', unlock);
    document.removeEventListener('keydown', unlock);
  };

  document.addEventListener('pointerdown', unlock, { passive: true });
  document.addEventListener('keydown', unlock);
}

function init() {
  document.documentElement.classList.add('js-ready');
  revealOnScroll();
  bindHoverSound();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
