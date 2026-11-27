import { CharacterStage } from "@/components/media/CharacterStage";
import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";
import { cn } from "@/lib/utils";
import { ChapterMark } from "./ChapterMark";

/** Three deliberately unequal layouts, repeated if more assets arrive. */
const layouts = [
  { figure: "lg:col-span-7", text: "lg:col-span-4 lg:col-start-9 lg:self-end", frame: "aspect-[4/5] sm:aspect-[4/3]" },
  { figure: "lg:col-span-5 lg:col-start-7 lg:row-start-1", text: "lg:col-span-4 lg:col-start-2 lg:row-start-1 lg:self-center", frame: "aspect-[3/4]" },
  { figure: "lg:col-span-9 lg:col-start-2", text: "lg:col-span-6 lg:col-start-5", frame: "aspect-[4/5] sm:aspect-video" },
];

export async function Lucia() {
  const assets = await getChapterAssets("lucia");
  const cover = assets.one("cover");
  const story = assets.slot("story");
  const closing = assets.one("closing");

  return (
    <section id="lucia" tabIndex={-1} aria-labelledby="lucia-title">
      {cover && (
        <div className="relative h-svh min-h-[34rem] overflow-hidden">
          <CharacterStage asset={cover} name="Lucia" nameAlign="start" compactClassName="max-lg:bottom-[27%]" nameClassName="neon-text [text-shadow:none] lg:text-[min(28vw,48vh)]" nameAttr={{ "data-parallax": "22" }} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-12 sm:px-12">
            <ChapterMark id="lucia" />
            <h2 id="lucia-title" data-split className="mt-4 max-w-xl font-serif text-4xl leading-tight italic sm:text-6xl">
              Lucia Caminos does not wait to be rescued.
            </h2>
          </div>
        </div>
      )}

      <div className="relative space-y-24 px-5 py-24 sm:px-12 lg:space-y-40 lg:py-40">
        <span aria-hidden className="display pointer-events-none absolute top-40 left-1 hidden text-[9vw] text-primary/15 [writing-mode:vertical-rl] lg:block">
          Caminos
        </span>
        {story.map((item, i) => {
          const layout = layouts[i % layouts.length];
          return (
            <article key={item.id} className="grid gap-6 lg:grid-cols-12 lg:gap-8">
              <figure data-reveal="clip" className={cn("relative overflow-hidden", layout.figure, layout.frame)}>
                <div data-parallax="6" className="absolute inset-x-0 -inset-y-[8%]">
                  <CinematicImage asset={item} sizes="(max-width: 1024px) 130vw, 75vw" />
                </div>
              </figure>
              <div data-reveal className={layout.text}>
                <p className="kicker">{item.label}</p>
                <h3 className="display mt-3 text-5xl sm:text-7xl">{item.title}</h3>
                <p className="mt-4 max-w-md font-serif text-2xl leading-snug text-muted-foreground">{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>

      {closing && (
        <div className="relative h-svh min-h-[34rem] overflow-hidden">
          <CharacterStage asset={closing} name="Caminos" compactClassName="max-lg:top-[12%]" nameClassName="text-[27vw] lg:text-[min(25vw,44vh)]" nameAttr={{ "data-drift": "-12" }} />
          <div className="media-shade absolute inset-0" />
          <blockquote className="on-media absolute right-0 bottom-0 max-w-xl px-5 pb-14 sm:px-12 lg:text-right">
            <p data-split className="font-serif text-4xl leading-tight italic sm:text-6xl">“{closing.title}”</p>
            <p className="mt-4 text-sm leading-relaxed tracking-wide">{closing.description}</p>
          </blockquote>
        </div>
      )}
    </section>
  );
}
