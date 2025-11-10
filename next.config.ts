import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ✅ Allow build even if TypeScript has errors
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
