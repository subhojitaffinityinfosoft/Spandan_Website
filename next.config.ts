import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ['192.168.1.13','192.168.0.100','172.26.11.196'],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "spnwebsite.blob.core.windows.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "mid.spandanerp.com",
        pathname: "/**",
      },
       {
        protocol: "https",
        hostname: "randomuser.me",
        pathname: "/**",
      },
      {
         protocol: "https",
        hostname: "bhawanipur.spandanerp.com",
        pathname: "/**",
      }
    ],
  },
};

export default nextConfig;
