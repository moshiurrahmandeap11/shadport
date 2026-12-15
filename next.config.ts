import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  devIndicators: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "cms.moshiur.pro",
      },
      {
        protocol: "https",
        hostname: "moshiur.pro",
      },
      {
        protocol: "https",
        hostname: "api.moshiur.pro",
      },
      {
        protocol: "https",
        hostname: "*.gravatar.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.moshiur.pro",
          },
        ],
        destination: "https://moshiur.pro/:path*",
        permanent: true,
      },
      {
        source: "/blogs",
        destination: "https://blogs.moshiur.pro",
        permanent: true,
      },
      {
        source: "/blogs/:path*",
        destination: "https://blogs.moshiur.pro/:path*",
        permanent: true,
      },
      {
        source: "/feed.xml",
        destination: "https://blogs.moshiur.pro/feed/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
