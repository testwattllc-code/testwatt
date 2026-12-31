import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: { unoptimized: true, qualities: [75, 85] },
};

export default nextConfig;
