import { gsap, SplitText } from "./gsap";

/** Declarative effects any server-rendered markup can opt into. */
export function applyEffects(root: HTMLElement, cine: boolean) {
  const q = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  // Pinned scenes own their children in cinematic mode.
  const owned = (el: Element) => cine && el.closest("[data-pinned]") !== null;

  q("[data-parallax]").forEach((el) => {
    if (owned(el)) return;
    const amount = Number(el.dataset.parallax) || 8;
    gsap.fromTo(
      el,
      { yPercent: -amount },
      {
        yPercent: amount,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  q("[data-drift]").forEach((el) => {
    gsap.fromTo(
      el,
      { xPercent: Number(el.dataset.drift) < 0 ? 0 : -Number(el.dataset.drift) },
      {
        xPercent: Number(el.dataset.drift) < 0 ? Number(el.dataset.drift) : 0,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
      },
    );
  });

  q("[data-reveal]").forEach((el) => {
    if (owned(el)) return;
    const clip = el.dataset.reveal === "clip";
    gsap.from(el, {
      ...(clip ? { clipPath: "inset(100% 0% 0% 0%)" } : { y: 48, opacity: 0 }),
      duration: clip ? 1.3 : 1,
      ease: clip ? "power4.inOut" : "power3.out",
      clearProps: "clipPath,transform,opacity",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  q("[data-split]").forEach((el) => {
    if (owned(el)) return;
    SplitText.create(el, {
      type: "lines,words",
      mask: "lines",
      autoSplit: true,
      onSplit: (split) =>
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
    });
  });
}
