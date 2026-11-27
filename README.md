# Leonida — a GTA VI fan experience

An unofficial, non-commercial, scroll-driven story in eight chapters. Not affiliated
with Rockstar Games or Take-Two Interactive.

## Run it

```bash
npm install
npm run dev                      # http://localhost:3000
npm run build && npm run start   # production
npm run lint
```

## Deploying to Vercel

Import the repository; no settings are required. Canonical URLs, the sitemap and
share cards use Vercel's production domain automatically. For a custom domain,
set `NEXT_PUBLIC_SITE_URL=https://your-domain` and redeploy.

Built by [Mohammad Armaan](https://mohammadarmaan.co.in/).

## The experience

Loading film on page open (muted until tapped) → ten chapters, with the logo
reveal as an interlude before the scroll-driven cast reveal, plus an in-world phone
(messages, criminal profiles, bond meter, camera roll, radio, maps), a 3D vault
and garage, and a downloadable archive of every still. Story spoilers (Niko,
Tomás) stay locked until the visitor opts in.

## Structure

| Path | Responsibility |
| --- | --- |
| `content/assets.ts` | Asset manifest: the only place image paths live |
| `content/archive.ts`, `content/cast.ts`, `content/messages.ts` | Every still, the character files, the phone thread |
| `content/repository.ts` | Async, cached access to assets (swap for an API here) |
| `content/chapters.ts`, `content/story.ts` | Chapter list, regions, cast, links |
| `components/chapters/` | One component per chapter |
| `components/media/` | Image framing and the layered character stage |
| `components/three/` | Lazy-loaded WebGL vault and garage; props and painted textures in `props/` |
| `components/phone/`, `components/cast/`, `components/archive/` | Phone apps, character select, image viewer |
| `lib/store.ts`, `lib/audio.ts` | Bond/heat/spoiler state and the soundtrack |
| `lib/motion/` | GSAP effects, per-chapter scenes, smooth scroll |
| `lib/theme.ts` | Theme preference and the no-flash boot script |
| `app/globals.css` | Light and dark design tokens |

## Motion rules

- Markup opts into effects with `data-reveal`, `data-parallax`, `data-split`,
  `data-drift`, or a `data-scene` choreography.
- Sticky "cinematic" layouts apply only from 1024×600 with motion allowed. The
  `cine:` CSS variant and `CINE` in `lib/motion/media.ts` must stay identical.
- `prefers-reduced-motion` gets a static, fully readable page.

## Adding images

Add an entry to `content/assets.ts` with a `chapter`, `slot`, `order`, `alt` and
`focalPoint`. A character shot may add a `cutout`: a transparent layer with the
same dimensions as `src`, so the two align exactly.

## Credits

- Vault door, rifle, duffel bag, masks and gold are modelled in code in
  `components/three/props/`.
- Niko Bellic and Tomás Caminos stills: downloaded from the
  [GTA Wiki](https://gta.fandom.com/wiki/Niko_Bellic); © Rockstar Games.
- `public/video/` and `public/music/` were supplied by the project owner.
- Imagery: Grand Theft Auto VI promotional material © Rockstar Games / Take-Two.
- Cutouts in `public/images/cutouts/` were derived from those stills with
  Apple's Vision framework. Originals are unchanged.
- `public/models/car-concept.glb`: "Car Concept" by Eric Chadwick, from the
  [Khronos glTF Sample Assets](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Textures resized to
  512 px, converted to WebP and meshopt-compressed.
