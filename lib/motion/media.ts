/**
 * Shared media queries. CINE must stay identical to the `cine` variant in
 * globals.css: CSS builds the sticky layout, GSAP choreographs it.
 */
export const CINE = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
