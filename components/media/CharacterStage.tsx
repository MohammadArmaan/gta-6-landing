import type { CinematicAsset } from "@/content/types";
import { cn } from "@/lib/utils";
import { CinematicImage } from "./CinematicImage";

interface Props {
  asset: CinematicAsset;
  /** Giant lettering placed between the backdrop and the subject. */
  name: string;
  nameClassName?: string;
  /** Which side the lettering leans to, away from the subject's face. */
  nameAlign?: "center" | "start";
  /** Data attribute applied to both image layers so they stay aligned. */
  /** Where the lettering sits on small screens, where it overlays the subject. */
  compactClassName?: string;
  layerAttr?: Record<`data-${string}`, string>;
  nameAttr?: Record<`data-${string}`, string>;
  priority?: boolean;
}

/**
 * A 2.5D character composition: backdrop, name, then a pixel-aligned cutout.
 * This is deliberately image-based. No rigged Jason or Lucia model is legally
 * available; if one appears, render it here in place of the cutout layer and
 * the chapters will not need to change.
 */
export function CharacterStage({ asset, name, nameClassName, nameAlign = "center", compactClassName = "max-lg:bottom-[14%]", layerAttr, nameAttr, priority }: Props) {
  const sizes = "(orientation: portrait) 190vh, 100vw";
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" {...layerAttr}>
        <CinematicImage asset={asset} sizes={sizes} priority={priority} quality={80} />
      </div>
      <div
        className={cn(
          // Wide screens tuck the name behind the cutout. Portrait crops would
          // hide it behind the face, so there it moves forward and down.
          "pointer-events-none absolute inset-x-0 flex justify-center max-lg:z-10 lg:top-[9%]",
          nameAlign === "start" && "lg:justify-start lg:pl-[3vw]",
          compactClassName,
        )}
        aria-hidden
      >
        <span
          {...nameAttr}
          className={cn("display on-media block text-[34vw] whitespace-nowrap opacity-90 lg:text-[min(30vw,52vh)]", nameClassName)}
        >
          {name}
        </span>
      </div>
      {asset.cutout && (
        <div className="absolute inset-0" {...layerAttr}>
          <CinematicImage asset={asset} sizes={sizes} cutout priority={priority} quality={80} />
        </div>
      )}
    </div>
  );
}
