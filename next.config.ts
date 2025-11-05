import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/",
        destination: "http://localhost:3333",
      },
    ];
  },
};

export default nextConfig;
