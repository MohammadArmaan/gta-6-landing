import { CinematicImage } from "@/components/media/CinematicImage";
import { getChapterAssets } from "@/content/repository";

const TITLE = "Leonida";

export async function Hero() {
  const assets = await getChapterAssets("leonida");
  const skyline = assets.one("skyline");
  const subject = assets.one("subject");

  return (
    <section id="leonida" tabIndex={-1} data-scene="hero" className="relative isolate h-svh min-h-[34rem] overflow-hidden">
      <div data-hero-bg className="absolute inset-0 -z-30">
        <div data-depth="-18" className="absolute -inset-6">
          {skyline && <CinematicImage asset={skyline} priority />}
        </div>
      </div>
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div className="ambient" />
      </div>
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-background/70 via-background/10 to-background/40" />

      <div data-hero-title className="absolute inset-x-0 top-[13svh] -z-10 text-center sm:top-[11svh]">
        <h1 data-depth="14" aria-label="Welcome to Leonida">
          <span aria-hidden data-entrance className="hero-in block font-serif text-[clamp(1.4rem,3.4vw,3rem)] italic">
            Welcome to
          </span>
          <span aria-hidden className="display block text-[27vw] sm:text-[min(25vw,46svh)]">
            {TITLE.split("").map((letter, i) => (
              <span
                key={i}
                data-entrance
                className="hero-in neon-text inline-block"
                style={{ "--delay": `${0.15 + i * 0.06}s` } as React.CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
        </h1>
      </div>

      {/* The subject layer is sized by height; --fx is the point kept centred. */}
      {subject?.cutout && (
        <div className="pointer-events-none absolute bottom-0 left-1/2 aspect-video h-[58svh] -translate-x-[31%] sm:h-[68svh] sm:-translate-x-[44%] lg:h-[70svh]">
          <div data-hero-subject className="absolute inset-0 origin-bottom">
            <div data-depth="30" className="absolute inset-0">
              <div data-entrance className="hero-subject-in absolute inset-0">
                <CinematicImage asset={subject} cutout priority sizes="(max-width: 640px) 220vw, 130vw" quality={80} />
                <span className="sr-only">{subject.alt}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 h-[46svh] bg-gradient-to-t from-background via-background/70 to-transparent" />

      <div data-hero-foot className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 px-5 pb-6 text-center sm:pb-8">
        <p data-entrance className="hero-in max-w-md font-serif text-xl leading-snug text-balance sm:text-2xl" style={{ "--delay": "0.8s" } as React.CSSProperties}>
          Sunshine State, shadow business. A story in ten chapters — keep scrolling.
        </p>
        <a href="#city" data-entrance className="hero-in flex flex-col items-center gap-2 text-[0.65rem] tracking-[0.35em] uppercase" style={{ "--delay": "1.1s" } as React.CSSProperties}>
          Scroll
          <span className="scroll-cue neon-rule block h-10 w-px" aria-hidden />
        </a>
      </div>
    </section>
  );
}
