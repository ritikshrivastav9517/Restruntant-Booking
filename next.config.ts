import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // static export
  images: {
    unoptimized: true, // because optimized images need a server
  },
  typescript: {
    // ignoreBuildErrors: true, // enable if build fails due to TS error
  },
};

export default nextConfig;
