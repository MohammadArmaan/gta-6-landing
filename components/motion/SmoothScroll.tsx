"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion/gsap";
import { FINE_POINTER } from "@/lib/motion/media";
import { setLenis } from "@/lib/motion/scroll";

/** Inertial scrolling for mouse users only; touch keeps native physics. */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER);
    let stop: (() => void) | undefined;

    const sync = () => {
      stop?.();
      stop = undefined;
      if (!query.matches) return;

      const lenis = new Lenis({ lerp: 0.11 });
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      setLenis(lenis);
      if (document.documentElement.dataset.booting !== undefined) lenis.stop();

      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        setLenis(null);
      };
    };

    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      stop?.();
    };
  }, []);

  return null;
}
