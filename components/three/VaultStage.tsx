"use client";

import { Lock, LockOpen } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { REPLAY_EVENT } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils";
import { useStage } from "./useStage";

const VaultScene = dynamic(() => import("./VaultScene"), { ssr: false });

export const loot = [
  { id: "all", name: "The take", note: "Everything on the table. Four things that turn a bad idea into a plan." },
  { id: "rifle", name: "Assault rifle", note: "An AR-style prop. Loud, heavy and the reason nobody argues." },
  { id: "duffel", name: "Duffel bag", note: "Stuffed with cash. Heavier than it looks, lighter than the sentence." },
  { id: "masks", name: "Masks", note: "A classic white shell and a neon special. Faces are evidence." },
  { id: "gold", name: "Gold", note: "The back wall. You will not carry it all. You will try." },
] as const;

export type LootId = (typeof loot)[number]["id"];

export function VaultStage() {
  const { ref, mode, load, visible, compact, still } = useStage();
  const [open, setOpen] = useState(false);
  const [focus, setFocus] = useState<LootId>("all");

  useEffect(() => {
    const reset = () => {
      setOpen(false);
      setFocus("all");
    };
    window.addEventListener(REPLAY_EVENT, reset);
    return () => window.removeEventListener(REPLAY_EVENT, reset);
  }, []);

  const item = loot.find((l) => l.id === focus)!;

  return (
    <div className="px-2 pb-20 sm:px-3">
      <div className="px-3 pb-6 sm:px-9">
        <p className="kicker">Interactive · real-time 3D</p>
        <h3 className="display mt-3 text-5xl sm:text-7xl">Crack the vault</h3>
        <p className="mt-2 max-w-lg font-serif text-xl text-muted-foreground italic">
          Spin the wheel, swing the door and inspect the score. The props are built for this site, not taken from the game.
        </p>
      </div>

      <div ref={ref} className="relative h-[70svh] min-h-96 touch-pan-y overflow-hidden bg-[#0b0714] lg:h-[84vh]">
        {mode === "load" ? (
          <div className="absolute inset-0" role="img" aria-label={open ? `Open bank vault, showing ${item.name}` : "Closed bank vault door"}>
            <VaultScene open={open} focus={focus} active={visible} compact={compact} still={still} />
          </div>
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            {mode === "ask" && (
              <button type="button" className="neon-button" onClick={load}>Load the 3D vault</button>
            )}
            {mode === "unsupported" && <p className="on-media px-6 text-center">3D is not available in this browser.</p>}
          </div>
        )}
        {mode === "load" && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/85 to-transparent px-3 pt-16 pb-5">
            {open ? (
              <>
                <p aria-live="polite" className="on-media max-w-lg text-center font-serif text-base italic sm:text-lg">{item.note}</p>
                <div className="no-scrollbar pointer-events-auto flex max-w-full gap-2 overflow-x-auto *:shrink-0">
                  {loot.map((l) => (
                    <button key={l.id} type="button" aria-pressed={focus === l.id} onClick={() => setFocus(l.id)} className={cn("boot-button", focus === l.id && "border-primary bg-primary text-primary-foreground")}>
                      {l.name}
                    </button>
                  ))}
                  <button type="button" className="boot-button" onClick={() => { setOpen(false); setFocus("all"); }}><Lock className="size-3.5" aria-hidden /> Seal</button>
                </div>
              </>
            ) : (
              <button type="button" className="neon-button pointer-events-auto" onClick={() => setOpen(true)}><LockOpen className="size-4" aria-hidden /> Crack the vault</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
