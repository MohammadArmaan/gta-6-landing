import { gsap, ScrollTrigger } from "./gsap";

/**
 * One choreography per `data-scene` section. Each receives its own element,
 * so selectors never leak across chapters.
 */
export interface SceneContext {
  el: HTMLElement;
  cine: boolean;
  finePointer: boolean;
}

type Scene = (ctx: SceneContext) => void | (() => void);

const all = (el: Element, s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
const through = (trigger: Element, scrub: number | boolean = true) => ({
  trigger,
  start: "top top",
  end: "bottom bottom",
  scrub,
});

const hero: Scene = ({ el, finePointer }) => {
  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
  });
  tl.to(all(el, "[data-hero-bg]"), { yPercent: 14, scale: 1.14 }, 0)
    .to(all(el, "[data-hero-title]"), { yPercent: 55, opacity: 0.15 }, 0)
    .to(all(el, "[data-hero-subject]"), { yPercent: 6, scale: 1.07 }, 0)
    .to(all(el, "[data-hero-foot]"), { opacity: 0, y: -40 }, 0);

  if (!finePointer) return;
  // Depth layers follow the pointer at different rates.
  const layers = all(el, "[data-depth]").map((layer) => ({
    depth: Number(layer.dataset.depth),
    x: gsap.quickTo(layer, "x", { duration: 1.2, ease: "power3" }),
    y: gsap.quickTo(layer, "y", { duration: 1.2, ease: "power3" }),
  }));
  const move = (e: PointerEvent) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    layers.forEach((l) => {
      l.x(nx * l.depth);
      l.y(ny * l.depth * 0.5);
    });
  };
  el.addEventListener("pointermove", move);
  return () => el.removeEventListener("pointermove", move);
};

const statement: Scene = ({ el }) => {
  gsap.fromTo(
    all(el, "[data-word]"),
    { opacity: 0.14 },
    {
      opacity: 1,
      stagger: 0.1,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 65%", scrub: true },
    },
  );
};

const gateway: Scene = ({ el, cine }) => {
  if (!cine) return;
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: through(el) });
  tl.fromTo(
    all(el, "[data-window]"),
    { clipPath: "inset(26% 31% 26% 31%)" },
    { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7 },
    0,
  )
    .fromTo(all(el, "[data-window-media]"), { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
    .fromTo(all(el, "[data-window-left]"), { xPercent: 0, opacity: 1 }, { xPercent: -120, opacity: 0, duration: 0.55 }, 0)
    .fromTo(all(el, "[data-window-right]"), { xPercent: 0, opacity: 1 }, { xPercent: 120, opacity: 0, duration: 0.55 }, 0)
    .fromTo(all(el, "[data-window-title]"), { opacity: 0, y: 80 }, { opacity: 1, y: 0, duration: 0.25 }, 0.65);
};

const filmstrip: Scene = ({ el, cine }) => {
  if (!cine) return;
  const track = el.querySelector<HTMLElement>("[data-track]");
  if (!track) return;
  const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
  const size = () => {
    el.style.height = `${distance() + window.innerHeight}px`;
  };
  size();
  ScrollTrigger.addEventListener("refreshInit", size);

  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: { ...through(el), invalidateOnRefresh: true },
  });
  gsap.fromTo(all(el, "[data-progress]"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: through(el) });
  all(el, "[data-frame-media]").forEach((media) => {
    gsap.fromTo(
      media,
      { xPercent: -6 },
      {
        xPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: media.parentElement, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
      },
    );
  });

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", size);
    el.style.height = "";
  };
};

const jason: Scene = ({ el, cine }) => {
  if (!cine) return;
  const beats = all(el, "[data-beat]");
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: through(el, 0.5) });

  beats.forEach((beat, i) => {
    const at = i;
    const media = all(beat, "[data-beat-media]");
    const copy = all(beat, "[data-beat-copy] > *");
    const name = all(beat, "[data-beat-name]");
    if (i > 0) {
      tl.fromTo(beat, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.inOut" }, at - 0.3);
      tl.fromTo(copy, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.05 }, at + 0.02);
    }
    tl.fromTo(media, { scale: 1.1 }, { scale: 1, duration: 1.2 }, Math.max(0, at - 0.3));
    tl.fromTo(name, { xPercent: 4 }, { xPercent: -4, duration: 1.2 }, Math.max(0, at - 0.3));
    if (i < beats.length - 1) tl.to(copy, { opacity: 0, y: -30, duration: 0.18 }, at + 0.58);
  });
  tl.to({}, { duration: 0.2 });
};

const duo: Scene = ({ el, cine }) => {
  if (!cine) return;
  const frames = all(el, "[data-duo-frame]");
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: through(el, 0.5) });

  // Act one: two separate lives. Act two: the split opens on both of them.
  tl.fromTo(all(el, "[data-half='left']"), { xPercent: 0 }, { xPercent: -101, duration: 1, ease: "power2.inOut" }, 0.45)
    .fromTo(all(el, "[data-half='right']"), { xPercent: 0 }, { xPercent: 101, duration: 1, ease: "power2.inOut" }, 0.45)
    .to(all(el, "[data-duo-title]"), { scale: 1.35, opacity: 0, duration: 0.5 }, 0.5);

  // Each still wipes in, holds long enough to read, then hands over.
  frames.forEach((frame, i) => {
    const at = 1 + i * 1.5;
    if (i > 0) {
      tl.fromTo(frame, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power2.inOut" }, at);
    }
    tl.fromTo(all(frame, "[data-duo-media]"), { scale: 1.18 }, { scale: 1, duration: 1.7 }, at);
    tl.fromTo(all(frame, "[data-duo-copy]"), { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.2);
    if (i < frames.length - 1) tl.to(all(frame, "[data-duo-copy]"), { opacity: 0, duration: 0.2 }, at + 1.35);
  });
  tl.to({}, { duration: 0.2 });
};

/** Silhouette first, identity second: one scrubbed reveal per cast member. */
const suspects: Scene = ({ el }) => {
  all(el, "[data-suspect]").forEach((card) => {
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: card, start: "top 70%", end: "bottom bottom", scrub: 0.4 },
    });
    tl.fromTo(all(card, "[data-suspect-figure]"), { filter: "brightness(0)", scale: 1.12 }, { filter: "brightness(1)", scale: 1, duration: 0.55 }, 0.2)
      .fromTo(all(card, "[data-suspect-backdrop]"), { opacity: 0.08 }, { opacity: 1, duration: 0.5 }, 0.3)
      .fromTo(all(card, "[data-suspect-name]"), { opacity: 0, yPercent: 40 }, { opacity: 0.9, yPercent: 0, duration: 0.25 }, 0.55)
      .fromTo(all(card, "[data-suspect-file]"), { opacity: 0, y: 70 }, { opacity: 1, y: 0, duration: 0.25 }, 0.55)
      .to({}, { duration: 0.35 });
  });
};

const finale: Scene = ({ el }) => {
  gsap.fromTo(
    all(el, "[data-finale-media]"),
    { scale: 1.28 },
    { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top -40%", scrub: true } },
  );
};

export const scenes: Record<string, Scene> = {
  hero,
  statement,
  gateway,
  filmstrip,
  jason,
  duo,
  suspects,
  finale,
};
