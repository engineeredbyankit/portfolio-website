import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  // Writes app/flacdeck/index.html. Without it there's a flacdeck.html next to a folder of the same name.
  trailingSlash: true,
  // The deploy workflow passes the base path from the GitHub Pages settings:
  // "/portfolio-website" on github.io, empty once a custom domain is set.
  basePath: process.env.PAGES_BASE_PATH || undefined,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
