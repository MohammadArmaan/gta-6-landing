"use client";

import { Music, VolumeX } from "lucide-react";
import { toggleMusic, usePlaying } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function MusicToggle() {
  const playing = usePlaying();
  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={playing}
      aria-label={playing ? "Turn music off" : "Turn music on"}
      className={cn("icon-button", playing && "border-primary text-primary-ink")}
    >
      {playing ? (
        <span className="equalizer" aria-hidden>
          <i /><i /><i /><i />
        </span>
      ) : (
        <span className="relative" aria-hidden>
          <Music className="size-4" />
          <VolumeX className="absolute -right-2 -bottom-1 size-2.5" />
        </span>
      )}
    </button>
  );
}
