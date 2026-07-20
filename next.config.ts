import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90, 95],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      { source: "/intake", destination: "/register", permanent: false },
      { source: "/login", destination: "/dashboard", permanent: false },
      { source: "/book", destination: "/booking", permanent: false },
      { source: "/get-started", destination: "/booking", permanent: false },
      { source: "/get-started-free", destination: "/booking", permanent: false },
      { source: "/avyanna", destination: "/afyana", permanent: false },
    ];
  },
};

export default nextConfig;
