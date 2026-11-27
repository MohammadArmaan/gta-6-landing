import type Lenis from "lenis";

/** The active smooth-scroll instance, if this device uses one. */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}

export function scrollToChapter(id: string, { immediate = false } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const instant = immediate || reduce;
  // Absolute position: chapters can be several viewports tall.
  const top = target.getBoundingClientRect().top + window.scrollY;

  if (lenis) lenis.scrollTo(top, { immediate: instant, duration: 1.6, force: true });
  else window.scrollTo({ top, behavior: instant ? "instant" : "smooth" });
}

export const REPLAY_EVENT = "experience:replay";
