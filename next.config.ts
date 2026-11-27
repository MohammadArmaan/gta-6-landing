import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    qualities: [70, 80],
    // Fewer widths and a long cache keep Vercel image transformations low.
    deviceSizes: [640, 828, 1200, 1920, 2560],
    imageSizes: [96, 256, 384],
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
  },
  async headers() {
    // Media filenames are not hashed, so cache for a month rather than forever.
    const media = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    return [
      ...["images", "video", "music", "models", "icons"].map((dir) => ({ source: `/${dir}/:path*`, headers: media })),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
