import type { ExternalLink, Region } from "./types";

export const regions: readonly Region[] = [
  {
    id: "vice-city",
    name: "Vice City",
    tagline: "Neon, money, noise",
    description:
      "Pastel hotels, glass towers and a waterfront that glows long after the sun gives up. Everyone here is selling something.",
    pin: { x: 66.8, y: 52 },
  },
  {
    id: "keys",
    name: "Leonida Keys",
    tagline: "Salt, rum, bad ideas",
    description:
      "A string of islands tied together by one long bridge. The water is clear. The business done on it rarely is.",
    pin: { x: 56.7, y: 83.3 },
  },
  {
    id: "grassrivers",
    name: "Grassrivers",
    tagline: "Older than the law",
    description:
      "Sawgrass, airboats and eyes just above the waterline. The swamp keeps what you drop in it.",
    pin: { x: 45, y: 66.3 },
  },
  {
    id: "port-gellhorn",
    name: "Port Gellhorn",
    tagline: "The forgotten coast",
    description:
      "Faded motels and shuttered attractions where a holiday town used to be. Cheap rooms, expensive habits.",
    pin: { x: 30.5, y: 35.8 },
  },
  {
    id: "ambrosia",
    name: "Ambrosia",
    tagline: "Smoke and chrome",
    description:
      "Heavy industry, sugar fields and a motorcycle club that behaves like the local government.",
    pin: { x: 55.5, y: 35.6 },
  },
  {
    id: "mount-kalaga",
    name: "Mount Kalaga",
    tagline: "Where the road runs out",
    description:
      "Red cliffs, deep pine and cold water. Hunters, hikers and people who would rather not be found.",
    pin: { x: 49.7, y: 22.5 },
  },
];

export const officialLinks: readonly ExternalLink[] = [
  { label: "Official site — Rockstar Games", href: "https://www.rockstargames.com/VI" },
];

/** Add personal profiles here; they appear in the closing credits. */
export const socialLinks: readonly ExternalLink[] = [];

export const modelCredit = {
  label: "“Car Concept” 3D model by Eric Chadwick / Khronos Group, CC BY 4.0 (textures compressed)",
  href: "https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept",
};
