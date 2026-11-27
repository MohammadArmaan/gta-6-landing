import { Archive } from "@/components/chapters/Archive";
import { Cast } from "@/components/chapters/Cast";
import { City } from "@/components/chapters/City";
import { Duo } from "@/components/chapters/Duo";
import { Finale } from "@/components/chapters/Finale";
import { Hero } from "@/components/chapters/Hero";
import { Jason } from "@/components/chapters/Jason";
import { Lucia } from "@/components/chapters/Lucia";
import { Underworld } from "@/components/chapters/Underworld";
import { World } from "@/components/chapters/World";
import { Boot } from "@/components/experience/Boot";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteNav } from "@/components/nav/SiteNav";
import { Phone } from "@/components/phone/Phone";
import { chapters } from "@/content/chapters";
import { getAssets } from "@/content/repository";
import { site } from "@/lib/site";
import type { ChapterId, CinematicAsset } from "@/content/types";

/** Structured data so search engines know what this is and who made it. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: site.title,
  url: `${site.url}/`,
  description: site.description,
  inLanguage: "en",
  image: `${site.url}/opengraph-image.jpg`,
  author: { "@type": "Person", name: site.author.name, url: site.author.url },
  creator: { "@type": "Person", name: site.author.name, url: site.author.url },
  about: { "@type": "VideoGame", name: "Grand Theft Auto VI" },
};

/** Which asset represents each chapter in the menu. */
const previewSlot: Record<ChapterId, string> = {
  leonida: "skyline",
  city: "filmstrip",
  jason: "beat",
  lucia: "cover",
  duo: "reveal",
  cast: "half-jason",
  underworld: "evidence",
  world: "region",
  archive: "wild",
  finale: "backdrop",
};

export default async function Home() {
  const assets = await getAssets();
  const previews: Partial<Record<ChapterId, CinematicAsset>> = {};
  for (const { id } of chapters) {
    // Chapters built from the archive borrow a still from elsewhere.
    previews[id] = assets.find((a) => a.slot === previewSlot[id] && (a.chapter === id || id === "cast" || id === "archive"));
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Boot />
      <SmoothScroll />
      <SiteNav chapters={chapters} previews={previews} />
      <main id="main">
        <MotionRoot>
          <Hero />
          <City />
          <Jason />
          <Lucia />
          <Duo />
          <Cast />
          <Underworld />
          <World />
          <Archive />
          <Finale />
        </MotionRoot>
      </main>
      <Phone />
      <div className="grain" aria-hidden />
    </>
  );
}
