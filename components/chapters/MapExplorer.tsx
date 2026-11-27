"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CinematicImage } from "@/components/media/CinematicImage";
import type { CinematicAsset, Region } from "@/content/types";
import { REPLAY_EVENT } from "@/lib/motion/scroll";
import { cn } from "@/lib/utils";

type Place = Region & { photos: CinematicAsset[] };

export function MapExplorer({ map, places }: { map: CinematicAsset; places: Place[] }) {
  const [selected, setSelected] = useState({ place: 0, photo: 0 });

  useEffect(() => {
    const reset = () => setSelected({ place: 0, photo: 0 });
    window.addEventListener(REPLAY_EVENT, reset);
    return () => window.removeEventListener(REPLAY_EVENT, reset);
  }, []);

  const place = places[selected.place];
  if (!place) return null;
  const photo = place.photos[selected.photo] ?? place.photos[0];
  const choose = (index: number) => setSelected({ place: index, photo: 0 });

  return (
    <div className="mt-12 grid gap-8 px-5 py-8 sm:px-12 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-12">
      <div>
        <div className="relative mx-auto aspect-[2805/3840] w-full max-w-sm overflow-hidden border border-border lg:max-w-none">
          <Image src={map.src} alt={map.alt} fill sizes="(max-width: 1024px) 90vw, 26rem" quality={80} className="object-cover saturate-[0.85] dark:brightness-75" />
          {/* Pins repeat the list below, which is the keyboard path. */}
          {places.map((p, i) => (
            <button
              key={p.id}
              type="button"
              tabIndex={-1}
              aria-label={`Show ${p.name}`}
              onClick={() => choose(i)}
              className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center"
              style={{ left: `${p.pin.x}%`, top: `${p.pin.y}%` }}
            >
              {i === selected.place && <span className="absolute size-8 animate-ping rounded-full bg-primary/70" />}
              <span
                className={cn(
                  "relative rounded-full border-2 border-white shadow-lg transition-all",
                  i === selected.place ? "size-5 bg-primary" : "size-3 bg-[#2b1236]",
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <ul aria-label="Regions of Leonida" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-border">
          {places.map((p, i) => (
            <li key={p.id}>
              <button
                type="button"
                aria-pressed={i === selected.place}
                onClick={() => choose(i)}
                className={cn(
                  "min-h-11 cursor-pointer border-b-2 border-transparent text-xs tracking-[0.2em] text-muted-foreground uppercase hover:text-foreground",
                  i === selected.place && "border-primary text-foreground",
                )}
              >
                {p.name}
              </button>
            </li>
          ))}
        </ul>

        <div className="relative aspect-[4/3] overflow-hidden sm:aspect-video">
          <div key={photo.id} className="absolute inset-0 animate-in duration-700 fade-in zoom-in-110">
            <CinematicImage asset={photo} sizes="(max-width: 1024px) 100vw, 65vw" />
          </div>
          <div className="media-shade absolute inset-0" />
          <p className="display on-media absolute bottom-3 left-4 text-4xl sm:text-7xl">{place.name}</p>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div aria-live="polite">
            <p className="kicker">{place.tagline}</p>
            <p className="mt-2 max-w-md font-serif text-xl leading-snug">{place.description}</p>
          </div>
          <ul className="flex gap-2">
            {place.photos.map((p, i) => (
              <li key={p.id}>
                <button
                  type="button"
                  aria-label={`View: ${p.alt}`}
                  aria-pressed={p.id === photo.id}
                  onClick={() => setSelected({ place: selected.place, photo: i })}
                  className={cn("relative block h-12 w-20 cursor-pointer sm:h-14 sm:w-24 overflow-hidden border-2 border-transparent opacity-60 transition-opacity hover:opacity-100", p.id === photo.id && "border-primary opacity-100")}
                >
                  <Image src={p.src} alt="" fill sizes="96px" quality={70} className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
