import { CastSelect } from "@/components/cast/CastSelect";
import { ChapterMark } from "./ChapterMark";

export function Cast() {
  return (
    <section id="cast" tabIndex={-1} aria-labelledby="cast-title" className="py-24">
      <div className="px-5 pb-10 sm:px-12">
        <ChapterMark id="cast" />
        <h2 id="cast-title" className="display mt-4 text-[15vw] lg:text-[9vw]">
          Who&apos;s <span className="neon-text">who</span>
        </h2>
        <p className="mt-3 max-w-xl font-serif text-2xl leading-snug text-muted-foreground italic">
          Pick a face. Read the file. Decide who you would get in a car with.
        </p>
      </div>
      <CastSelect />
    </section>
  );
}
