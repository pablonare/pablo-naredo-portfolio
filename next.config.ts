import type { NextConfig } from "next";

/**
 * The site is fully static, so it is exported as plain HTML/CSS/JS (`out/`).
 * Deploy `out/` anywhere, or push the repo to Vercel as-is.
 */
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
