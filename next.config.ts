import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 builds with Turbopack by default; Tailwind v4 is applied
  // through its dedicated Turbopack loader.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
