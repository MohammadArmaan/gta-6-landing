"use client";

import { RotateCcw, RotateCw } from "lucide-react";
import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { CinematicImage } from "@/components/media/CinematicImage";
import type { CinematicAsset } from "@/content/types";
import { REPLAY_EVENT } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils";
import { useStage } from "./useStage";

// three.js and the model are only fetched when the garage is about to be seen.
const CarScene = dynamic(() => import("./CarScene"), { ssr: false });

const paints = [
  { name: "Carmine Candy", color: "#c4001d" },
  { name: "Flamingo", color: "#ff3d9a" },
  { name: "Vice Violet", color: "#5b21b6" },
  { name: "Lagoon", color: "#0e9aa7" },
  { name: "Pearl", color: "#e9e4ee" },
  { name: "Graphite", color: "#1d1b24" },
];

const START_ANGLE = 0.65;

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function GarageStage({ fallback }: { fallback?: CinematicAsset }) {
  const { ref: stage, mode, load, visible, compact, still: reduced } = useStage();
  const angleRef = useRef(START_ANGLE);
  const drag = useRef<number | null>(null);
  const [ready, setReady] = useState(false);
  const [spinning, setSpin] = useState(true);
  const [paint, setPaint] = useState(paints[0]);
  const spin = spinning && !reduced;

  useEffect(() => {
    const reset = () => {
      angleRef.current = START_ANGLE;
      setPaint(paints[0]);
    };
    window.addEventListener(REPLAY_EVENT, reset);
    return () => window.removeEventListener(REPLAY_EVENT, reset);
  }, []);

  const turn = (delta: number) => {
    setSpin(false);
    angleRef.current += delta;
  };

  const poster = fallback && (
    <>
      <CinematicImage asset={fallback} sizes="100vw" />
      <div className="media-shade absolute inset-0" />
    </>
  );

  return (
    <div className="relative px-2 pb-20 sm:px-3">
      <div className="px-3 pb-6 sm:px-9">
        <p className="kicker">Interactive · real-time 3D</p>
        <h3 className="display mt-3 text-5xl sm:text-7xl">The getaway garage</h3>
        <p className="mt-2 max-w-lg font-serif text-xl text-muted-foreground italic">
          Drag to walk around it, pick a colour nobody will report. A concept car for the fantasy — not a vehicle from the game.
        </p>
      </div>

      <div
        ref={stage}
        className="relative h-[62svh] min-h-80 touch-pan-y overflow-hidden bg-[#0c0616] select-none lg:h-[78vh]"
        onPointerDown={(e) => {
          if (mode !== "load") return;
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
          setSpin(false);
        }}
        onPointerMove={(e) => {
          if (drag.current === null) return;
          angleRef.current -= (e.clientX - drag.current) * 0.008;
          drag.current = e.clientX;
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {mode === "load" ? (
          <SceneBoundary fallback={poster}>
            <div className="absolute inset-0 cursor-grab active:cursor-grabbing" role="img" aria-label={`Rotatable 3D concept sports car in ${paint.name}`}>
              <CarScene angleRef={angleRef} color={paint.color} spin={spin} active={visible} compact={compact} onReady={() => setReady(true)} />
            </div>
            {!ready && (
              <p role="status" className="on-media absolute inset-0 grid place-items-center text-xs tracking-[0.3em] uppercase">
                Opening the garage…
              </p>
            )}
          </SceneBoundary>
        ) : (
          <>
            {poster}
            <div className="absolute inset-0 grid place-items-center">
              {mode === "ask" && (
                <button type="button" className="neon-button" onClick={load}>
                  Load 3D garage · 2.4 MB
                </button>
              )}
              {mode === "unsupported" && <p className="on-media px-6 text-center">3D is not available in this browser.</p>}
            </div>
          </>
        )}
      </div>

      {mode === "load" && (
        <div className="flex flex-wrap items-center justify-between gap-4 px-3 pt-4 sm:px-9">
          <fieldset className="flex flex-wrap items-center gap-1">
            <legend className="sr-only">Paint colour</legend>
            {paints.map((option) => (
              <button
                key={option.name}
                type="button"
                aria-label={option.name}
                aria-pressed={paint.name === option.name}
                onClick={() => setPaint(option)}
                className={cn("grid size-11 cursor-pointer place-items-center rounded-full border-2 border-transparent", paint.name === option.name && "border-primary")}
              >
                <span className="size-7 rounded-full border border-foreground/25" style={{ background: option.color }} />
              </button>
            ))}
            <span aria-live="polite" className="ml-3 font-serif text-lg italic">{paint.name}</span>
          </fieldset>
          <div className="flex gap-2">
            <button type="button" className="icon-button" onClick={() => turn(-0.5)} aria-label="Rotate car left">
              <RotateCcw className="size-4" aria-hidden />
            </button>
            <button type="button" className="icon-button" onClick={() => turn(0.5)} aria-label="Rotate car right">
              <RotateCw className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
