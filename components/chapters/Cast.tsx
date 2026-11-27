import { CastReveal } from "@/components/cast/CastReveal";
import { CastSelect } from "@/components/cast/CastSelect";
import { ChapterMark } from "./ChapterMark";
import { LogoReveal } from "./LogoReveal";

export function Cast() {
  return (
    <section id="cast" tabIndex={-1} aria-labelledby="cast-title">
      <LogoReveal />

      <div className="px-5 py-28 sm:px-12">
        <ChapterMark id="cast" />
        <h2 id="cast-title" className="display mt-4 text-[15vw] lg:text-[9vw]">
          Who&apos;s <span className="neon-text">who</span>
        </h2>
        <p data-reveal className="mt-3 max-w-xl font-serif text-2xl leading-snug text-muted-foreground italic">
          Ten files. Each one starts as a shadow. Keep scrolling until you can put a name to it.
        </p>
      </div>

      <CastReveal />

      <div className="py-24">
        <div className="px-5 pb-8 sm:px-12">
          <p className="kicker">The full roster</p>
          <h3 className="display mt-3 text-5xl sm:text-7xl">Go back through the files</h3>
        </div>
        <CastSelect />
      </div>
    </section>
  );
}
