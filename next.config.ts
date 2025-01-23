import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: ["0.0.0.0"],
    unoptimized: true,
  },

  reactStrictMode: true,
  swcMinify: true, // Optional, but recommended for performance
};

export default nextConfig;
