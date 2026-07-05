import type { NextConfig } from "next";

// Static export for GitHub Pages (served at /test-premium/)
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/test-premium" : "",
  images: { unoptimized: true },
};

export default nextConfig;
