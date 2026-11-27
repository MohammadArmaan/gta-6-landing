import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";
import { regions } from "@/content/story";
import { cn } from "@/lib/utils";
import { ChapterMark } from "./ChapterMark";
import { MapExplorer } from "./MapExplorer";

const mosaic = [
  "col-span-2 aspect-video lg:col-span-7 lg:row-span-2 lg:aspect-auto",
  "aspect-[3/4] lg:col-span-5 lg:aspect-video",
  "aspect-[3/4] lg:col-span-5 lg:aspect-video",
  "col-span-2 aspect-video lg:col-span-6",
  "col-span-2 aspect-video lg:col-span-6",
];

export async function World() {
  const assets = await getChapterAssets("world");
  const map = assets.one("map");
  const photos = assets.slot("region");
  const places = regions.map((region) => ({ ...region, photos: photos.filter((p) => p.group === region.id) }));
  const wild = assets.slot("wild");

  return (
    <section id="world" tabIndex={-1} aria-labelledby="world-title" className="relative py-24 lg:py-32">
      <div className="px-5 sm:px-12">
        <ChapterMark id="world" />
        <h2 id="world-title" className="display mt-4 text-[15vw] lg:text-[9vw]">
          One state, <span className="neon-text">six moods</span>
        </h2>
        <p data-reveal className="mt-4 max-w-xl font-serif text-2xl leading-snug text-muted-foreground italic">
          Leave the city limits. Pick a pin and see where the road goes.
        </p>
      </div>

      {map && <MapExplorer map={map} places={places.filter((p) => p.photos.length > 0)} />}

      <div className="px-5 pt-8 pb-6 sm:px-12">
        <h3 className="display text-4xl sm:text-6xl">Wild Leonida</h3>
      </div>
      <ul className="grid grid-cols-2 gap-2 px-2 sm:gap-3 sm:px-3 lg:grid-cols-12">
        {wild.map((item, i) => (
          <li key={item.id} data-reveal className={cn("group relative overflow-hidden", mosaic[i % mosaic.length])}>
            <figure className="absolute inset-0">
              <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out group-hover:scale-105">
                <CinematicImage asset={item} sizes="(max-width: 1024px) 100vw, 60vw" />
              </div>
              <div className="media-shade absolute inset-0" />
              <figcaption className="display on-media absolute bottom-3 left-4 text-2xl sm:text-4xl">{item.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
