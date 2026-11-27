import { ArchiveWall } from "./ArchiveWall";
import { ChapterMark } from "./ChapterMark";

export function Archive() {
  return (
    <section id="archive" tabIndex={-1} aria-labelledby="archive-title" className="py-24">
      <div className="px-5 pb-8 sm:px-12">
        <ChapterMark id="archive" />
        <h2 id="archive-title" className="display mt-4 text-[15vw] lg:text-[9vw]">
          Take it <span className="neon-text">with you</span>
        </h2>
        <p className="mt-3 max-w-xl font-serif text-2xl leading-snug text-muted-foreground italic">
          The whole camera roll. Open any frame full screen, or download the original.
        </p>
      </div>
      <ArchiveWall />
    </section>
  );
}
