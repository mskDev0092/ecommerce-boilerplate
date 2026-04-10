import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "images.unsplash.com" },
      { hostname: "0.0.0.0" },
    ],
    unoptimized: true,
  },
};

export default nextConfig;