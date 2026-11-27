/**
 * Content contracts for the experience.
 *
 * A future upload pipeline only has to produce these shapes: components ask
 * for assets by `chapter` + `slot` and never reference file paths.
 */

export type ChapterId =
  | "leonida"
  | "city"
  | "jason"
  | "lucia"
  | "duo"
  | "cast"
  | "underworld"
  | "world"
  | "archive"
  | "finale";

export type AssetCategory = "character" | "environment" | "vehicle" | "action" | "map";

export interface FocalPoint {
  /** Percentage from the left edge (0-100). */
  x: number;
  /** Percentage from the top edge (0-100). */
  y: number;
}

export interface CinematicAsset {
  id: string;
  src: string;
  chapter: ChapterId;
  /** Placement inside the chapter, e.g. "backdrop" or "filmstrip". */
  slot: string;
  /** Display order within a slot. */
  order: number;
  category: AssetCategory;
  character?: "jason" | "lucia" | "both";
  /** Secondary grouping inside a slot (region id, associate id). */
  group?: string;
  alt: string;
  title?: string;
  description?: string;
  /** Short overline such as a time of day or place. */
  label?: string;
  focalPoint?: FocalPoint;
  /** Transparent subject layer, pixel-aligned with `src`. */
  cutout?: string;
  /** Optional alternates, selected by theme. */
  variants?: { light?: { src: string; alt: string } };
}

export interface Chapter {
  id: ChapterId;
  number: string;
  title: string;
  /** Compact label for navigation. */
  short: string;
}

export interface Region {
  id: string;
  name: string;
  tagline: string;
  description: string;
  /** Pin position on the map asset, in percent. */
  pin: FocalPoint;
}

export interface ExternalLink {
  label: string;
  href: string;
}
