/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "3333",             // 🔥 porta correta do backend
        pathname: "/files/images/**", // 🔥 path correto onde estão os banners
      },
    ],
  },
};

module.exports = nextConfig;
