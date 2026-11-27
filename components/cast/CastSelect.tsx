"use client";

import { Download, Expand, Lock } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Lightbox } from "@/components/archive/Lightbox";
import { archive } from "@/content/archive";
import { cast } from "@/content/cast";
import { update, useExperience } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Menace } from "./DevilFace";

const portraitOf = (c: (typeof cast)[number]) => archive.filter((i) => i.album === c.album)[c.portrait ?? 0];

/** A game-style character select with every still of each person. */
export function CastSelect() {
  const { spoilers } = useExperience();
  const [selected, setSelected] = useState({ id: cast[0].id, photo: cast[0].portrait ?? 0 });
  const [open, setOpen] = useState<number | null>(null);

  const person = cast.find((c) => c.id === selected.id) ?? cast[0];
  const locked = Boolean(person.spoiler) && !spoilers;
  const photos = archive.filter((i) => i.album === person.album);
  const photo = photos[selected.photo] ?? photos[0];

  return (
    <div className="px-2 sm:px-3">
      <ul aria-label="Choose a character" data-lenis-prevent-horizontal className="no-scrollbar flex snap-x gap-2 overflow-x-auto pb-3 lg:grid lg:grid-cols-10">
        {cast.map((c) => {
          const hidden = c.spoiler && !spoilers;
          const face = portraitOf(c);
          return (
            <li key={c.id} className="w-28 shrink-0 snap-start lg:w-auto">
              <button
                type="button"
                aria-pressed={c.id === person.id}
                onClick={() => setSelected({ id: c.id, photo: c.portrait ?? 0 })}
                className={cn(
                  "relative block aspect-[3/4] w-full cursor-pointer overflow-hidden border-2 border-transparent transition-all",
                  c.id === person.id ? "border-primary" : "opacity-65 hover:opacity-100",
                )}
              >
                {face && <Image src={face.src} alt="" fill sizes="240px" quality={70} className={cn("object-cover", hidden && "scale-125 blur-xl brightness-50")} />}
                {hidden && <Lock className="on-media absolute inset-0 m-auto size-6" aria-hidden />}
                <span className="on-media absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-1 pt-6 pb-1.5 text-[0.65rem] leading-tight tracking-wider uppercase">
                  {hidden ? "Spoiler" : c.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {locked ? (
        <div className="grid min-h-[50svh] place-items-center border border-dashed border-border px-6 py-16 text-center">
          <div className="flex max-w-md flex-col items-center gap-4">
            <Lock className="size-8 text-primary-ink" aria-hidden />
            <p className="display text-4xl">Story spoiler</p>
            <p className="font-serif text-xl text-muted-foreground">This profile gives away a twist from GTA VI. Open it only if you are ready.</p>
            <button type="button" className="neon-button" onClick={() => update(() => ({ spoilers: true }))}>
              Reveal spoilers
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-10">
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-card sm:aspect-video">
              {photo && (
                <div key={photo.id} className="absolute inset-0 animate-in duration-700 fade-in zoom-in-105">
                  {/* Small portrait sources are shown whole over a soft copy of themselves. */}
                  <Image src={photo.src} alt="" fill sizes="20vw" quality={70} className="scale-110 object-cover opacity-50 blur-xl" />
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1024px) 100vw, 65vw" quality={80} className={photo.width / photo.height > 1.6 ? "object-cover" : "object-contain"} />
                </div>
              )}
              <div className="absolute top-3 right-3 flex gap-2">
                <button type="button" className="boot-button" aria-label="View full screen" onClick={() => setOpen(selected.photo)}>
                  <Expand className="size-4" aria-hidden />
                </button>
                {photo && (
                  <a className="boot-button" href={encodeURI(photo.src)} download={photo.filename} aria-label={`Download ${photo.alt}`}>
                    <Download className="size-4" aria-hidden />
                  </a>
                )}
              </div>
            </div>
            <ul data-lenis-prevent-horizontal className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1">
              {photos.map((p, i) => (
                <li key={p.id} className="shrink-0">
                  <button
                    type="button"
                    aria-label={p.alt}
                    aria-pressed={p.id === photo?.id}
                    onClick={() => setSelected({ id: person.id, photo: i })}
                    className={cn("relative block h-14 w-24 cursor-pointer overflow-hidden border-2 border-transparent opacity-60 hover:opacity-100", p.id === photo?.id && "border-primary opacity-100")}
                  >
                    <Image src={p.src} alt="" fill sizes="96px" quality={70} className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div aria-live="polite" className="self-center px-3 lg:px-0 lg:pr-12">
            <p className="kicker">{person.alias}</p>
            <h3 className="display mt-3 text-5xl sm:text-7xl">{person.name}</h3>
            <p className="mt-4 font-serif text-2xl leading-snug">{person.bio}</p>
            <p className="mt-7 text-xs tracking-[0.25em] text-muted-foreground uppercase">Criminal profile · fan rating</p>
            <Menace level={person.menace} className="mt-2 flex-wrap" />
            <p className="mt-7 text-xs tracking-[0.25em] text-muted-foreground uppercase">Relationships</p>
            <ul className="mt-2 flex flex-col gap-2">
              {person.ties.map((tie) => (
                <li key={tie.label} className="flex items-center gap-3 border-b border-border pb-2">
                  <span className="text-2xl" aria-hidden>{tie.emoji}</span>
                  {tie.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
      <Lightbox items={photos} index={open} onChange={setOpen} />
    </div>
  );
}
