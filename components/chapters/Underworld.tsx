import { CinematicImage } from "@/components/media/CinematicImage";
import { GarageStage } from "@/components/three/GarageStage";
import { VaultStage } from "@/components/three/VaultStage";
import { getChapterAssets } from "@/content/repository";
import { cn } from "@/lib/utils";
import { ChapterMark } from "./ChapterMark";

const marquee = ["Heists · Getaways · Contraband ·", "Loyalty · Heat · Hush money ·"];

/** Editorial collage placements; they cycle if there are more stills. */
const collage = [
  "lg:col-span-12 aspect-[4/5] sm:aspect-[21/9]",
  "lg:col-span-7 aspect-[4/3] sm:aspect-video",
  "lg:col-span-5 aspect-[4/3] lg:aspect-auto",
  "lg:col-span-4 aspect-[4/3] lg:aspect-[3/4]",
  "lg:col-span-4 aspect-[4/3] lg:aspect-[3/4] lg:mt-16",
  "lg:col-span-4 aspect-[4/3] lg:aspect-[3/4] lg:mt-32",
  "lg:col-span-12 aspect-[4/3] sm:aspect-[21/9]",
];

export async function Underworld() {
  const assets = await getChapterAssets("underworld");
  const evidence = assets.slot("evidence");

  return (
    <section id="underworld" tabIndex={-1} aria-labelledby="underworld-title" className="relative">
      <div className="relative overflow-hidden pt-28 pb-16">
        <div className="siren" />
        <div className="siren" />
        <div className="relative px-5 sm:px-12">
          <ChapterMark id="underworld" />
          <h2 id="underworld-title" className="display mt-4 text-[15vw] lg:text-[10vw]">
            Everyone has <span className="neon-text">an angle</span>
          </h2>
          <p data-reveal className="mt-4 max-w-xl font-serif text-2xl leading-snug text-muted-foreground italic">
            Behind the postcards there is a second economy. It pays in cash, favours and occasionally in sirens.
          </p>
        </div>
        <div aria-hidden className="relative mt-14 select-none">
          {marquee.map((line, i) => (
            <p
              key={line}
              data-drift={i % 2 ? "22" : "-22"}
              className={cn("display w-max text-[12vw] whitespace-nowrap", i % 2 ? "text-transparent [-webkit-text-stroke:1px_var(--primary)]" : "text-foreground/90")}
            >
              {`${line} ${line}`}
            </p>
          ))}
        </div>
      </div>

      <ul className="grid gap-2 px-2 sm:gap-3 sm:px-3 lg:grid-cols-12 lg:pb-24">
        {evidence.map((item, i) => (
          <li key={item.id} className={cn("relative overflow-hidden", collage[i % collage.length])}>
            <figure data-reveal="clip" className="absolute inset-0 overflow-hidden">
              <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
                <CinematicImage asset={item} sizes="(max-width: 1024px) 130vw, 100vw" />
              </div>
              <div className="media-shade absolute inset-0" />
              <figcaption className="on-media absolute bottom-4 left-4 flex items-baseline gap-3">
                <span className="font-serif text-sm italic">Exhibit {i + 1}</span>
                <span className="display text-3xl sm:text-4xl">{item.title}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <div className="pt-24 lg:pt-0">
        <VaultStage />
      </div>
      <GarageStage fallback={assets.one("garage-fallback")} />
    </section>
  );
}
