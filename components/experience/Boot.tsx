"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { pauseMusic, playMusic } from "@/lib/audio";
import { lockScroll, REPLAY_EVENT } from "@/lib/motion/scroll";

type Stage = "gate" | "loading" | "logo" | "done";

const clips = {
  loading: { src: "/video/GTA-6-Intro.mp4", label: "Loading screen", cut: Infinity },
  // The reveal settles on a still frame, so it hands over a little early.
  logo: { src: "/video/GTA-6-logo-reveal.mp4", label: "Logo reveal", cut: 11 },
};

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * The way in: a start gate (browsers need a click before playing sound), the
 * loading-screen film, then the logo reveal. Every step can be skipped.
 */
export function Boot() {
  const [stage, setStage] = useState<Stage>("gate");
  const sound = useRef(true);
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const finish = useCallback(() => {
    setStage("done");
    delete document.documentElement.dataset.booting;
    document.documentElement.dataset.intro = "seen";
    try {
      sessionStorage.setItem("intro", "1");
    } catch {
      // The gate then shows again on the next visit.
    }
    if (sound.current) playMusic();
    lockScroll(false);
    document.getElementById("leonida")?.focus({ preventScroll: true });
  }, []);

  // Keep keyboard and screen readers inside the boot screen while it is up.
  useEffect(() => {
    const open = stage !== "done" && document.documentElement.dataset.booting !== undefined;
    const rest = Array.from(document.body.children).filter((el) => el !== root.current);
    rest.forEach((el) => el.toggleAttribute("inert", open));
    return () => rest.forEach((el) => el.removeAttribute("inert"));
  }, [stage]);

  useEffect(() => {
    const replay = () => {
      document.documentElement.dataset.booting = "";
      delete document.documentElement.dataset.intro;
      pauseMusic();
      lockScroll(true);
      setStage(reducedMotion() ? "gate" : "loading");
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    el.muted = !sound.current;
    // If the browser refuses audible playback, fall back to silent playback.
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(() => finish());
    });
    root.current?.querySelector<HTMLButtonElement>("[data-skip]")?.focus();
  }, [stage, finish]);

  const enter = (withSound: boolean) => {
    sound.current = withSound;
    if (reducedMotion()) finish();
    else setStage("loading");
  };

  const next = () => (stage === "loading" ? setStage("logo") : finish());

  if (stage === "done") return null;
  const clip = stage === "gate" ? null : clips[stage];

  return (
    <div ref={root} className="boot" role="dialog" aria-modal="true" aria-label="Welcome to Leonida">
      {clip ? (
        <>
          <video
            key={clip.src}
            ref={video}
            src={clip.src}
            playsInline
            preload="auto"
            aria-label={clip.label}
            className="absolute inset-0 size-full object-contain landscape:object-cover"
            onEnded={next}
            onError={next}
            onTimeUpdate={(e) => e.currentTarget.currentTime >= clip.cut && next()}
          />
          <div className="absolute right-5 bottom-5 flex gap-3">
            <button type="button" data-skip className="boot-button" onClick={next}>
              Skip
            </button>
            <button type="button" className="boot-button" onClick={finish}>
              Skip intro
            </button>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center gap-7 px-6 text-center">
          <p className="font-serif text-xl italic">An unofficial fan experience</p>
          <p className="neon-text font-display text-[20vw] leading-none uppercase sm:text-[14vw]">Leonida</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" className="neon-button" onClick={() => enter(true)}>
              ▶ Enter with sound
            </button>
            <button type="button" className="boot-button" onClick={() => enter(false)}>
              Enter muted
            </button>
          </div>
          <p className="max-w-sm text-xs opacity-70">Headphones recommended. Contains flashing imagery and loud audio.</p>
        </div>
      )}
    </div>
  );
}
