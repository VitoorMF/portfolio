import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` emits plain HTML/CSS/JS into `out/`
  // (S3 + CloudFront or Vercel).
  output: "export",
  // `/pt-br` -> `/pt-br/index.html`, which S3 can serve without rewrites.
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // Two root layouts (EN at `/`, PT-BR at `/pt-br`) need a global 404.
    globalNotFound: true,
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
