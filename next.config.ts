import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.awsli.com.br",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.souli.com.br",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
