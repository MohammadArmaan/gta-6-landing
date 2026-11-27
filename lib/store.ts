"use client";

import { useSyncExternalStore } from "react";

/** Small persisted state shared by the phone, cast and archive. */
export interface ExperienceState {
  /** Jason and Lucia's bond, 0-100. */
  bond: number;
  /** The visitor's own criminal heat, 0-100. */
  heat: number;
  spoilers: boolean;
  /** Index of the next scripted message beat. */
  step: number;
  replies: string[];
}

const KEY = "experience";
const initial: ExperienceState = { bond: 55, heat: 10, spoilers: false, step: 0, replies: [] };
const listeners = new Set<() => void>();
let state: ExperienceState | null = null;

function read(): ExperienceState {
  if (state) return state;
  try {
    state = { ...initial, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    state = initial;
  }
  return state!;
}

export function update(change: (current: ExperienceState) => Partial<ExperienceState>) {
  state = { ...read(), ...change(read()) };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Progress then lasts for this visit only.
  }
  listeners.forEach((l) => l());
}

export function resetStory() {
  update(() => ({ ...initial, spoilers: read().spoilers }));
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useExperience() {
  return useSyncExternalStore(subscribe, read, () => initial);
}

export const clamp = (n: number) => Math.max(0, Math.min(100, n));
export const menaceFromHeat = (heat: number) => Math.min(5, 1 + Math.floor(heat / 22)) as 1 | 2 | 3 | 4 | 5;
export const bondMood = (bond: number) =>
  bond < 20 ? { emoji: "💔", label: "Falling apart" }
  : bond < 40 ? { emoji: "😒", label: "Tense" }
  : bond < 60 ? { emoji: "🙂", label: "Getting there" }
  : bond < 80 ? { emoji: "😍", label: "In deep" }
  : { emoji: "❤️‍🔥", label: "Ride or die" };
