import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";
import { cn } from "@/lib/utils";
import { ChapterMark } from "./ChapterMark";

export async function Duo() {
  const assets = await getChapterAssets("duo");
  const halves = [
    { side: "left", name: "Jason", asset: assets.one("half-jason") },
    { side: "right", name: "Lucia", asset: assets.one("half-lucia") },
  ] as const;
  const reveals = assets.slot("reveal");

  return (
    <section
      id="duo"
      tabIndex={-1}
      data-scene="duo"
      data-pinned
      aria-labelledby="duo-title"
      className="relative cine:h-[620vh]"
    >
      <div className="relative flex flex-col cine:sticky cine:top-0 cine:block cine:h-screen cine:overflow-hidden">
        <div className="grid h-[60svh] grid-cols-2 cine:contents">
          {halves.map(
            ({ side, name, asset }) =>
              asset && (
                <figure
                  key={side}
                  data-half={side}
                  className={cn(
                    "relative overflow-hidden cine:absolute cine:inset-y-0 cine:z-20 cine:w-1/2",
                    side === "left" ? "cine:left-0" : "cine:right-0",
                  )}
                >
                  <CinematicImage asset={asset} sizes="(max-width: 1024px) 130vw, 100vw" />
                  <div className="media-shade absolute inset-0" />
                  <figcaption className={cn("display on-media absolute bottom-6 text-4xl sm:text-7xl", side === "left" ? "left-4 sm:left-12" : "right-4 sm:right-12")}>
                    {name}
                  </figcaption>
                </figure>
              ),
          )}
        </div>

        <div data-duo-title className="relative z-30 px-5 py-14 text-center cine:pointer-events-none cine:absolute cine:inset-0 cine:flex cine:flex-col cine:items-center cine:justify-center cine:py-0">
          <ChapterMark id="duo" className="justify-center cine:on-media" />
          <h2 id="duo-title" className="display mt-4 text-[17vw] sm:text-[12vw] cine:on-media cine:text-[12vw]">
            Bonnie <span className="neon-text font-serif normal-case italic [text-shadow:none]">&amp;</span> Clyde
          </h2>
        </div>

        {reveals.map((frame, i) => (
          <figure key={frame.id} data-duo-frame className="relative cine:absolute cine:inset-0 cine:overflow-hidden" style={{ zIndex: i + 1 }}>
            <div className="relative h-[68svh] overflow-hidden cine:h-full">
              <div data-duo-media data-parallax="5" className="absolute inset-x-0 -inset-y-[6%] cine:inset-0">
                <CinematicImage asset={frame} sizes="(max-width: 1024px) 190vw, 100vw" quality={80} />
              </div>
              <div className="media-shade absolute inset-0" />
            </div>
            <figcaption data-duo-copy className="on-media absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-12 cine:pb-14">
              <p className="text-xs tracking-[0.3em] uppercase">{frame.label}</p>
              <p className="display mt-2 text-5xl sm:text-7xl lg:text-8xl">{frame.title}</p>
              <p className="mt-3 max-w-lg font-serif text-xl leading-snug italic sm:text-2xl">{frame.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
