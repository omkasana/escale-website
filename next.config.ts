/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {},
  images: {
    remotePatterns: [
       {
        protocol: "http",
        hostname: "localhost",
        port: "5010",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "backend.escalesolutions.com",
      },
    ],
  },
};

module.exports = nextConfig;
