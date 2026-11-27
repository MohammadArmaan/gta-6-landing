import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";
import { ChapterMark } from "./ChapterMark";

const STATEMENT = "The sun clocks out. Nobody else does. Vice City runs on borrowed light, loud money and people who swear tonight will be different.";

export async function City() {
  const assets = await getChapterAssets("city");
  const gateway = assets.one("gateway");
  const frames = assets.slot("filmstrip");

  return (
    <section id="city" tabIndex={-1} aria-labelledby="city-title">
      <div data-scene="statement" className="relative flex min-h-[80svh] flex-col justify-center px-5 py-28 sm:px-12 lg:px-[10vw]">
        <ChapterMark id="city" />
        <h2 id="city-title" className="sr-only">The City Never Sleeps</h2>
        <p className="mt-10 max-w-5xl font-serif text-[clamp(2.2rem,5.6vw,5.5rem)] leading-[1.06]">
          <span className="sr-only">{STATEMENT}</span>
          <span aria-hidden>
            {STATEMENT.split(" ").map((word, i) => (
              <span key={i}>
                <span data-word className={i < 7 ? "italic text-primary-ink" : undefined}>{word}</span>{" "}
              </span>
            ))}
          </span>
        </p>
      </div>

      {gateway && (
        <div data-scene="gateway" data-pinned className="relative cine:h-[260vh]">
          <div className="relative h-[75svh] overflow-hidden cine:sticky cine:top-0 cine:h-screen">
            <div data-window className="absolute inset-0 overflow-hidden">
              <div data-window-media className="absolute inset-0">
                <CinematicImage asset={gateway} quality={80} />
              </div>
              <div className="media-shade absolute inset-0" />
            </div>
            {/* Words that part as the window opens. */}
            <span data-window-left aria-hidden className="display neon-text pointer-events-none absolute top-1/2 left-[3vw] hidden -translate-y-1/2 text-[11vw] cine:block">
              Now
            </span>
            <span data-window-right aria-hidden className="display neon-text pointer-events-none absolute top-1/2 right-[5vw] hidden -translate-y-1/2 text-[11vw] cine:block">
              Here
            </span>
            <div data-window-title className="on-media absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-12">
              <p className="font-serif text-2xl italic">{gateway.label}</p>
              <p className="display text-[17vw] lg:text-[11vw]">{gateway.title}</p>
            </div>
          </div>
        </div>
      )}

      <div data-scene="filmstrip" data-pinned className="relative py-20 cine:py-0">
        <div className="flex flex-col justify-center gap-6 cine:sticky cine:top-0 cine:h-screen cine:overflow-hidden cine:pt-16">
          <div className="flex items-end justify-between gap-6 px-5 sm:px-12">
            <h3 className="display text-4xl sm:text-6xl">
              One day, <span className="neon-text">no sleep</span>
            </h3>
            <p className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
              <span className="cine:hidden">Swipe</span>
              <span className="hidden cine:inline">Keep scrolling</span> →
            </p>
          </div>

          <div
            role="region"
            aria-label="Twenty-four hours in Vice City"
            tabIndex={0}
            className="no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 cine:snap-none cine:overflow-visible"
          >
            <ol data-track className="flex w-max gap-4 px-5 sm:gap-8 sm:px-12">
              {frames.map((frame, i) => (
                <li key={frame.id} className="w-[82vw] shrink-0 snap-start sm:w-[64vw] lg:w-[58vw]">
                  <figure className={i % 2 ? "cine:pt-[6vh]" : undefined}>
                    <div className="relative aspect-[4/5] overflow-hidden sm:aspect-video cine:aspect-auto cine:h-[54vh]">
                      <div data-frame-media className="absolute inset-y-0 -inset-x-[7%]">
                        <CinematicImage asset={frame} sizes="(max-width: 640px) 180vw, 70vw" />
                      </div>
                      <div className="media-shade absolute inset-0" />
                      <p className="display on-media absolute bottom-3 left-4 text-5xl sm:text-7xl">{frame.label}</p>
                    </div>
                    <figcaption className="mt-3 grid gap-1 sm:grid-cols-[14rem_1fr] sm:items-baseline sm:gap-6">
                      <span className="display text-2xl text-primary-ink">{frame.title}</span>
                      <span className="max-w-md font-serif text-lg leading-snug text-muted-foreground">{frame.description}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ol>
          </div>

          <div className="mx-5 hidden h-px bg-border sm:mx-12 cine:block" aria-hidden>
            <div data-progress className="neon-rule h-0.5 origin-left" />
          </div>
        </div>
      </div>
    </section>
  );
}
