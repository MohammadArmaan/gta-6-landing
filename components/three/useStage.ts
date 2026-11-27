"use client";

import { useEffect, useRef, useState } from "react";

export type StageMode = "idle" | "ask" | "load" | "unsupported";

function hasWebGL() {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

/**
 * Shared lifecycle for a WebGL stage: load when nearby (on phones only after a
 * tap), render only while on screen, and unload nothing the visitor can see.
 */
export function useStage() {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<StageMode>("idle");
  const [visible, setVisible] = useState(false);
  const [compact, setCompact] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        const small = window.matchMedia("(max-width: 767px), (pointer: coarse)").matches;
        setCompact(small);
        setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        setMode(!hasWebGL() ? "unsupported" : small ? "ask" : "load");
      },
      { rootMargin: "500px 0px" },
    );
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    near.observe(el);
    onScreen.observe(el);
    return () => {
      near.disconnect();
      onScreen.disconnect();
    };
  }, []);

  return { ref, mode, load: () => setMode("load"), visible, compact, still };
}
