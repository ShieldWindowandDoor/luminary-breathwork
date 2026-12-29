import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1", "localhost", "192.168.1.143"],
  async redirects() {
    return [
      { source: "/app", destination: "/breathwork", permanent: true },
      { source: "/app/:path*", destination: "/breathwork", permanent: true },
      { source: "/tonight", destination: "/you", permanent: false },
      { source: "/library", destination: "https://luminaries.love/", permanent: false },
      { source: "/library/:shelf", destination: "https://luminaries.love/", permanent: false },
      { source: "/free-law", destination: "/law", permanent: true },
      { source: "/free-law/:path*", destination: "/law", permanent: true },
    ];
  },
};

export default nextConfig;
