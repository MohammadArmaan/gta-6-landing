"use client";

import { Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pauseMusic, playMusic, usePlaying } from "@/lib/audio";

/**
 * An interlude: the logo reveal plays when it takes over the screen. If the
 * soundtrack is on, it steps aside for the film's own audio and returns after.
 */
export function LogoReveal() {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const musicOn = usePlaying();
  const musicRef = useRef(musicOn);
  const resume = useRef(false);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    musicRef.current = musicOn;
  }, [musicOn]);

  useEffect(() => {
    const el = video.current;
    const box = stage.current;
    if (!el || !box) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const restore = () => {
      if (resume.current) playMusic();
      resume.current = false;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6 && !still) {
          if (musicRef.current) {
            resume.current = true;
            pauseMusic();
          }
          el.muted = !resume.current;
          setMuted(el.muted);
          if (!el.ended) {
            el.play().catch(() => {
              el.muted = true;
              setMuted(true);
              void el.play().catch(() => {});
            });
          }
        } else if (entry.intersectionRatio < 0.2) {
          el.pause();
          el.currentTime = 0;
          restore();
        }
      },
      { threshold: [0, 0.2, 0.6] },
    );
    observer.observe(box);
    el.addEventListener("ended", restore);
    return () => {
      observer.disconnect();
      el.removeEventListener("ended", restore);
    };
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    el.muted = !el.muted;
    setMuted(el.muted);
    if (!el.muted) pauseMusic();
  };

  return (
    <div ref={stage} className="relative grid h-svh place-items-center overflow-hidden bg-black text-white">
      <video
        ref={video}
        src="/video/GTA-6-logo-reveal.mp4"
        muted
        playsInline
        preload="none"
        aria-label="GTA VI logo reveal"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        // Capped size keeps the source sharp; the mask melts it into the black.
        className="w-full max-w-5xl [mask-image:radial-gradient(ellipse_at_center,#000_62%,transparent_92%)]"
      />
      <div className="absolute right-4 bottom-24 flex gap-2 sm:right-8">
        {paused && (
          <button type="button" className="boot-button" onClick={() => void video.current?.play()}>
            <Play className="size-4" aria-hidden /> Play
          </button>
        )}
        <button type="button" className="boot-button" aria-pressed={!muted} onClick={toggle}>
          {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </div>
  );
}
