"use client";

import { useRef } from "react";
import { applyEffects } from "@/lib/motion/effects";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";
import { CINE, FINE_POINTER, MOTION_OK } from "@/lib/motion/media";
import { scenes } from "@/lib/motion/scenes";

/**
 * Single owner of scroll animation. Chapters stay server components and only
 * annotate their markup. Reduced-motion visitors get no tweens at all.
 */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      mm.add({ motion: MOTION_OK, cine: CINE, fine: FINE_POINTER }, (context) => {
        const { motion, cine, fine } = context.conditions as Record<string, boolean>;
        if (!motion) return;

        const cleanups: Array<() => void> = [];
        // DOM order matters: scenes that change height must run first.
        root.querySelectorAll<HTMLElement>("[data-scene]").forEach((el) => {
          const cleanup = scenes[el.dataset.scene ?? ""]?.({ el, cine, finePointer: fine });
          if (cleanup) cleanups.push(cleanup);
        });
        applyEffects(root, cine);
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
