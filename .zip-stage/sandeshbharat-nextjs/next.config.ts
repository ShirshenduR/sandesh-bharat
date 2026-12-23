import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static HTML/CSS/JS export into ./out — deploy it as-is behind IIS/ASP.NET Core or any static host.
  output: "export",
  trailingSlash: true,
  // The built-in Image Optimization API needs a Node server; exported sites serve images directly.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
