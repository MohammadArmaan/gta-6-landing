import { cacheLife } from "next/cache";
import { assets } from "./assets";
import type { ChapterId, CinematicAsset } from "./types";

/**
 * The seam between content and UI. It is async and cached so a database or
 * API call can replace the static manifest without touching any component.
 */
export async function getAssets(): Promise<readonly CinematicAsset[]> {
  "use cache";
  cacheLife("max");
  return assets;
}

export async function getChapterAssets(chapter: ChapterId) {
  const all = await getAssets();
  const own = all.filter((a) => a.chapter === chapter).sort((a, b) => a.order - b.order);

  return {
    slot: (name: string) => own.filter((a) => a.slot === name),
    /** First asset of a slot, or undefined so sections can degrade quietly. */
    one: (name: string): CinematicAsset | undefined => own.find((a) => a.slot === name),
  };
}
