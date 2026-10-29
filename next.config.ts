import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    // Avoid build breakages from Next.js 15 / ESLint 9 CLI integration warnings on Vercel
    ignoreDuringBuilds: true,
  },

  images: {
    // Square Catalog images are served from items.squarecdn.com.
    // Additional subdomains are included as a precaution for sandbox and legacy URLs.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "items.squarecdn.com",
      },
      {
        protocol: "https",
        hostname: "**.squarecdn.com",
      },
      {
        protocol: "https",
        hostname: "**.square.com",
      },
    ],
  },
};

export default nextConfig;
