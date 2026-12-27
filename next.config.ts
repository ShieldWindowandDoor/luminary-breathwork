import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.1.143"],
  async redirects() {
    return [
      { source: "/app", destination: "/breathwork", permanent: true },
      { source: "/app/:path*", destination: "/breathwork", permanent: true },
    ];
  },
};

export default nextConfig;
