"use client";

import { RotateCcw } from "lucide-react";
import { REPLAY_EVENT, scrollToChapter } from "@/lib/motion/scroll";
import { resetStory } from "@/lib/store";

/** Jumps home, replays the title card and resets interactive chapters. */
export function ReplayButton() {
  const replay = () => {
    history.replaceState(null, "", location.pathname);
    scrollToChapter("leonida", { immediate: true });
    resetStory();
    // The loading film covers the screen while everything resets beneath it.
    window.dispatchEvent(new Event(REPLAY_EVENT));
    requestAnimationFrame(() => {
      // Restart the hero's CSS entrance.
      document.querySelectorAll<HTMLElement>("[data-entrance]").forEach((el) => {
        el.style.animation = "none";
        void el.offsetWidth;
        el.style.animation = "";
      });
    });
  };

  return (
    <button type="button" onClick={replay} className="neon-button">
      <RotateCcw className="size-4" aria-hidden />
      Replay experience
    </button>
  );
}
