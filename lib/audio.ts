"use client";

import { useSyncExternalStore } from "react";

/** The soundtrack: one audio element, created only when someone wants sound. */
const SRC = "/music/A%20GTA%206.mp3";
let audio: HTMLAudioElement | null = null;
let volume = 0.55;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function element() {
  if (!audio) {
    audio = new Audio(SRC);
    audio.loop = true;
    audio.volume = volume;
    audio.addEventListener("play", notify);
    audio.addEventListener("pause", notify);
  }
  return audio;
}

/** Must be called from a click or key press, per browser autoplay rules. */
export function playMusic() {
  element().play().catch(() => notify());
}

export function pauseMusic() {
  audio?.pause();
}

export function toggleMusic() {
  if (audio && !audio.paused) pauseMusic();
  else playMusic();
}

export function setVolume(next: number) {
  volume = next;
  if (audio) audio.volume = next;
  notify();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export const usePlaying = () => useSyncExternalStore(subscribe, () => Boolean(audio && !audio.paused), () => false);
export const useVolume = () => useSyncExternalStore(subscribe, () => volume, () => 0.55);
