"use client";

import { Lock } from "lucide-react";
import Image from "next/image";
import { cast, type CastMember } from "@/content/cast";
import { update, useExperience } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Menace } from "./DevilFace";

/**
 * One full screen per person. Each starts as a silhouette and is "identified"
 * as you scroll: the figure lights up, then the file opens.
 */
function Suspect({ person, index, locked }: { person: CastMember; index: number; locked: boolean }) {
  const { src, cutout, focus, side, fit } = person.reveal;
  // The subject sits on `side`, so the file goes opposite.
  const textRight = side === "left";
  const position = { objectPosition: fit ? "50% 100%" : `${focus}% 30%` };
  const sizing = fit ? "object-contain" : "object-cover";
  const sizes = "(max-width: 1023px) 180vw, 75vw";
  const shortName = person.lettering ?? person.name.split(" ")[0];

  return (
    <article data-suspect className="relative hold:h-[200svh]" aria-label={locked ? "Locked file: story spoiler" : person.name}>
      <div className="relative flex min-h-svh flex-col overflow-hidden bg-background hold:sticky hold:top-0 hold:h-svh hold:min-h-0 lg:block lg:h-svh">
        <div className={cn("relative h-[52svh] shrink-0 overflow-hidden lg:absolute lg:inset-y-0 lg:h-auto lg:w-[72%]", textRight ? "lg:left-0" : "lg:right-0")}>
          <div data-suspect-backdrop className="absolute inset-0 brightness-[0.55] saturate-75">
            <Image src={src} alt="" fill sizes={sizes} quality={70} className={cn("object-cover", (locked || fit) && "scale-110 blur-2xl")} style={position} />
          </div>
          <div data-suspect-figure className="absolute inset-0">
            <div className={cn("absolute inset-0", locked && "brightness-0")}>
              <Image src={cutout} alt={locked ? "" : person.name} fill sizes={sizes} quality={80} className={cn(sizing, "[filter:drop-shadow(0_0_28px_rgb(255_61_154/0.35))]")} style={position} />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background to-transparent" />
          {/* Outline lettering sits in front so every name stays whole. */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[14%] flex justify-center lg:bottom-[3%]" aria-hidden>
            <span data-suspect-name className="display block text-[24vw] whitespace-nowrap text-transparent [-webkit-text-stroke:1.5px_var(--foreground)] lg:text-[min(13vw,24vh)]">
              {locked ? "???" : shortName}
            </span>
          </div>
          <div className={cn("absolute inset-y-0 hidden w-2/5 from-background to-transparent lg:block", textRight ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r")} />
        </div>

        <div
          data-suspect-file
          className={cn(
            "relative z-10 -mt-10 px-5 pb-20 sm:px-12 lg:absolute lg:inset-y-0 lg:mt-0 lg:flex lg:w-[30rem] lg:flex-col lg:justify-center lg:px-0 lg:pb-0",
            textRight ? "lg:right-[5vw]" : "lg:left-[5vw]",
          )}
        >
          <p className="kicker">
            File {String(index + 1).padStart(2, "0")} / {cast.length}
          </p>
          {locked ? (
            <div className="mt-4 flex max-w-sm flex-col items-start gap-4">
              <p className="display flex items-center gap-3 text-4xl sm:text-6xl">
                <Lock className="size-8" aria-hidden /> Classified
              </p>
              <p className="font-serif text-xl text-muted-foreground">Naming this one gives away a twist from GTA VI.</p>
              <button type="button" className="neon-button" onClick={() => update(() => ({ spoilers: true }))}>
                Reveal spoilers
              </button>
            </div>
          ) : (
            <>
              <h3 className="display mt-3 text-4xl sm:text-6xl lg:text-[min(4.5rem,9vh)]">{person.name}</h3>
              <p className="mt-1 font-serif text-xl text-primary-ink italic">{person.alias}</p>
              <p className="mt-3 font-serif text-lg leading-snug sm:text-2xl">{person.bio}</p>
              <p className="mt-5 text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase">Criminal profile · fan rating</p>
              <Menace level={person.menace} className="mt-2 flex-wrap" />
              <ul className="mt-5 flex flex-col [@media(max-height:760px)]:hidden">
                {person.ties.map((tie) => (
                  <li key={tie.label} className="flex items-center gap-3 border-t border-border py-2 text-sm">
                    <span className="text-xl" aria-hidden>{tie.emoji}</span>
                    {tie.label}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function CastReveal() {
  const { spoilers } = useExperience();
  return (
    <div data-scene="suspects" data-pinned>
      {cast.map((person, i) => (
        <Suspect key={person.id} person={person} index={i} locked={Boolean(person.spoiler) && !spoilers} />
      ))}
    </div>
  );
}
