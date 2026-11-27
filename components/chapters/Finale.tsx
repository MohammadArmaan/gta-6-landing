import { ReplayButton } from "@/components/experience/ReplayButton";
import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";
import { modelCredit, officialLinks, socialLinks } from "@/content/story";
import { site } from "@/lib/site";
import { ChapterMark } from "./ChapterMark";

export async function Finale() {
  const backdrop = (await getChapterAssets("finale")).one("backdrop");

  return (
    <section id="finale" tabIndex={-1} aria-labelledby="finale-title">
      <div data-scene="finale" className="relative flex min-h-svh flex-col items-center justify-between overflow-hidden px-5 pt-28 pb-16 text-center">
        {backdrop && (
          <div data-finale-media className="absolute inset-0">
            <CinematicImage asset={backdrop} sizes="(orientation: portrait) 200vh, 100vw" quality={80} />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background" />

        <div className="relative">
          <ChapterMark id="finale" className="justify-center" />
          <h2 id="finale-title" data-split className="display mt-5 text-[15vw] lg:text-[10vw]">
            See you in <span className="neon-text">Leonida</span>
          </h2>
        </div>

        <div data-reveal className="relative flex max-w-xl flex-col items-center gap-7">
          <p className="font-serif text-2xl leading-snug text-balance italic sm:text-3xl">
            For everyone who has been waiting since the last sunset. Park the car, kill the engine, watch the city a while.
          </p>
          <ReplayButton />
        </div>
      </div>

      <footer className="border-t border-border px-5 py-14 sm:px-12">
        <p className="display text-center text-4xl">Credits</p>
        <div className="mt-8 flex flex-col items-center gap-2 text-center">
          <p className="text-xs tracking-[0.3em] text-muted-foreground uppercase">Designed &amp; developed by</p>
          <p className="display neon-text text-5xl sm:text-7xl">{site.author.name}</p>
          <a className="font-serif text-xl italic underline underline-offset-4" href={site.author.url} target="_blank" rel="author noopener">
            {site.author.url.replace(/^https:\/\/|\/$/g, "")}
          </a>
        </div>

        <dl className="mx-auto mt-10 grid max-w-3xl gap-x-8 gap-y-4 text-sm sm:grid-cols-[12rem_1fr]">
          <dt className="text-xs tracking-[0.25em] text-primary-ink uppercase sm:text-right">World &amp; imagery</dt>
          <dd>Grand Theft Auto VI promotional material © Rockstar Games / Take-Two Interactive.</dd>
          <dt className="text-xs tracking-[0.25em] text-primary-ink uppercase sm:text-right">3D model</dt>
          <dd>
            <a className="underline underline-offset-4" href={modelCredit.href} target="_blank" rel="noreferrer">
              {modelCredit.label}
            </a>
          </dd>
          <dt className="text-xs tracking-[0.25em] text-primary-ink uppercase sm:text-right">Elsewhere</dt>
          <dd>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[...officialLinks, ...socialLinks].map((link) => (
                <li key={link.href}>
                  <a className="underline underline-offset-4" href={link.href} target="_blank" rel="noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </dd>
        </dl>
        <p className="mx-auto mt-10 max-w-2xl border-t border-border pt-6 text-center text-xs leading-relaxed text-muted-foreground">
          This is an unofficial, non-commercial fan project. It is not affiliated with, endorsed by or sponsored by Rockstar
          Games or Take-Two Interactive. Grand Theft Auto, GTA and all related names, characters and artwork are the property
          of their respective owners.
        </p>
      </footer>
    </section>
  );
}
