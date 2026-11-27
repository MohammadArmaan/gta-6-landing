/** One source of truth for metadata, robots, sitemap and structured data. */

function siteUrl() {
  // Set NEXT_PUBLIC_SITE_URL for a custom domain; Vercel supplies the rest.
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

export const site = {
  url: siteUrl(),
  name: "Leonida",
  title: "Leonida — GTA VI Fan Experience You Scroll Through",
  description:
    "An unofficial, interactive GTA VI fan experience: ten cinematic chapters with Jason, Lucia and the cast of Leonida, a 3D vault and garage, and a screenshot archive.",
  keywords: [
    "GTA VI",
    "GTA 6",
    "Grand Theft Auto VI",
    "Leonida",
    "Vice City",
    "Jason Duval",
    "Lucia Caminos",
    "GTA 6 fan site",
    "GTA 6 screenshots",
    "interactive storytelling",
    "Next.js",
    "Three.js",
  ],
  author: { name: "Mohammad Armaan", url: "https://mohammadarmaan.co.in/" },
} as const;
