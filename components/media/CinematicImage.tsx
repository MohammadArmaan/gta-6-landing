import Image from "next/image";
import type { CinematicAsset } from "@/content/types";
import { cn } from "@/lib/utils";

interface Props {
  asset: CinematicAsset;
  sizes?: string;
  className?: string;
  /** Render the transparent subject layer instead of the full frame. */
  cutout?: boolean;
  /** Above-the-fold images load eagerly. */
  priority?: boolean;
  quality?: 70 | 80;
}

export function focalPosition(asset: CinematicAsset) {
  const { x, y } = asset.focalPoint ?? { x: 50, y: 50 };
  return `${x}% ${y}%`;
}

/** Fills its positioned parent, cropped around the asset's focal point. */
export function CinematicImage({ asset, sizes = "100vw", className, cutout, priority, quality = 70 }: Props) {
  const src = cutout ? asset.cutout : asset.src;
  if (!src) return null;

  const shared = {
    fill: true,
    sizes,
    quality,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
    style: { objectPosition: focalPosition(asset) },
  };
  const light = !cutout ? asset.variants?.light : undefined;

  return (
    <>
      <Image
        {...shared}
        // A cutout repeats its backdrop, so it is hidden from assistive tech.
        alt={cutout ? "" : asset.alt}
        src={src}
        // Hidden lazy images are not downloaded, so only the active theme loads.
        {...(light ? { loading: "lazy" as const } : {})}
        className={cn("object-cover", light && "hidden dark:block", className)}
      />
      {light && (
        <Image
          {...shared}
          loading="lazy"
          src={light.src}
          alt={light.alt}
          className={cn("object-cover dark:hidden", className)}
        />
      )}
    </>
  );
}
