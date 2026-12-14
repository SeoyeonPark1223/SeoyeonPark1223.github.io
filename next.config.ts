import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build to static HTML in `out/` for GitHub Pages.
  output: "export",
  // Emit `/work/boeing/index.html` so GitHub Pages serves clean URLs.
  trailingSlash: true,
  // GitHub Pages has no image optimizer at request time.
  images: { unoptimized: true },
};

export default nextConfig;
