
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  output: "export",
  basePath: "/norythia",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
