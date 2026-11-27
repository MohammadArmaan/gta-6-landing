import { CharacterStage } from "@/components/media/CharacterStage";
import { getChapterAssets } from "@/content/repository";
import { cn } from "@/lib/utils";
import { ChapterMark } from "./ChapterMark";

export async function Jason() {
  const beats = (await getChapterAssets("jason")).slot("beat");

  return (
    <section id="jason" tabIndex={-1} data-scene="jason" data-pinned aria-labelledby="jason-title" className="relative cine:h-[380vh]">
      <div className="relative cine:sticky cine:top-0 cine:h-screen cine:overflow-hidden">
        <header className="px-5 pt-24 pb-6 sm:px-12 cine:pointer-events-none cine:absolute cine:top-0 cine:right-0 cine:left-0 cine:z-10 cine:pt-20">
          <ChapterMark id="jason" className="w-fit cine:rounded-full cine:bg-background/85 cine:px-4 cine:py-2" />
          <h2 id="jason-title" className="sr-only">Jason Duval</h2>
        </header>

        {beats.map((beat) => {
          // Keep the text on the opposite side from the subject.
          const copyRight = (beat.focalPoint?.x ?? 50) < 50;
          return (
            <article key={beat.id} data-beat className="relative cine:absolute cine:inset-0">
              <div className="relative h-[72svh] cine:h-full">
                <CharacterStage
                  asset={beat}
                  name="Jason"
                  compactClassName="max-lg:bottom-[16%]"
                  layerAttr={{ "data-beat-media": "" }}
                  nameAttr={{ "data-beat-name": "" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent cine:via-background/10" />
                <div className={cn("absolute inset-0 hidden from-background/85 to-transparent to-50% cine:block", copyRight ? "bg-gradient-to-l" : "bg-gradient-to-r")} />
              </div>
              <div
                data-beat-copy
                className={cn(
                  "relative -mt-16 max-w-md px-5 pb-14 sm:px-12 cine:absolute cine:bottom-[9vh] cine:mt-0 cine:pb-0",
                  copyRight ? "cine:right-[4vw]" : "cine:left-0",
                )}
              >
                <p className="kicker text-sunset">{beat.label}</p>
                <h3 className="display mt-3 text-4xl sm:text-5xl">{beat.title}</h3>
                <p className="mt-4 font-serif text-xl leading-snug text-muted-foreground">{beat.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
