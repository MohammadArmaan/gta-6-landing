"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { pauseMusic, playMusic } from "@/lib/audio";
import { lockScroll, REPLAY_EVENT } from "@/lib/motion/scroll";

const SRC = "/video/GTA-6-Intro.mp4";

/**
 * The loading-screen film, playing from the moment the page opens. It is server
 * rendered so it starts before hydration. Browsers only autoplay silently, so
 * sound is one tap away; asking for sound also starts the soundtrack after.
 */
export function Boot() {
  const [done, setDone] = useState(false);
  const [sound, setSound] = useState(false);
  const [progress, setProgress] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const wantsSound = useRef(false);

  const finish = useCallback(() => {
    video.current?.pause();
    setDone(true);
    delete document.documentElement.dataset.booting;
    document.documentElement.dataset.intro = "seen";
    if (wantsSound.current) playMusic();
    lockScroll(false);
  }, []);

  useEffect(() => {
    if (done) return;
    const el = video.current;
    if (!el || document.documentElement.dataset.booting === undefined) return;
    // The film may have finished before the page became interactive.
    if (el.ended) {
      const frame = requestAnimationFrame(finish);
      return () => cancelAnimationFrame(frame);
    }
    el.muted = !wantsSound.current;
    el.play().catch(() => {
      el.muted = true;
      el.play().catch(finish);
    });
    // Keep focus and screen readers on the film while it covers the page.
    const rest = Array.from(document.body.children).filter((n) => n !== root.current);
    rest.forEach((n) => n.setAttribute("inert", ""));
    return () => rest.forEach((n) => n.removeAttribute("inert"));
  }, [done, finish]);

  useEffect(() => {
    const replay = () => {
      document.documentElement.dataset.booting = "";
      delete document.documentElement.dataset.intro;
      wantsSound.current = true;
      setSound(true);
      setProgress(0);
      pauseMusic();
      lockScroll(true);
      setDone(false);
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  const toggleSound = () => {
    const next = !sound;
    wantsSound.current = next;
    setSound(next);
    const el = video.current;
    if (!el) return;
    el.muted = !next;
    void el.play();
  };

  if (done) return null;

  return (
    <div ref={root} className="boot" role="dialog" aria-modal="true" aria-label="Opening film">
      <video
        ref={video}
        src={SRC}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/video/intro-poster.jpg"
        aria-label="GTA VI loading screen animation"
        className="absolute inset-0 size-full object-contain landscape:object-cover"
        onEnded={finish}
        onError={finish}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 1))}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(7_3_13/0.75))]" />
      <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-black/80 to-transparent px-5 pt-20 pb-6 sm:px-10">
        <p className="text-[0.65rem] tracking-[0.35em] uppercase">Entering Leonida · unofficial fan experience</p>
        <div className="ml-auto flex gap-3">
          <button type="button" className="boot-button" aria-pressed={sound} onClick={toggleSound}>
            {sound ? <Volume2 className="size-4" aria-hidden /> : <VolumeX className="size-4" aria-hidden />}
            {sound ? "Sound is on" : "Turn sound on"}
          </button>
          <button type="button" className="boot-button" onClick={finish}>
            Skip
          </button>
        </div>
      </div>
      <div className="neon-rule absolute bottom-0 left-0 h-1 origin-left" style={{ width: "100%", transform: `scaleX(${progress})` }} aria-hidden />
    </div>
  );
}
