/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {},
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "backend.escalesolutions.com",
      },
    ],
  },
};

module.exports = nextConfig;
