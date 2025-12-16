import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mdzpncwgxirwjwrldmyx.supabase.co",
      },
    ],
  },
};

export default nextConfig;