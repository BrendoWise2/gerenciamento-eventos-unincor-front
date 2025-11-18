/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co", // ✅ permite imagens do placeholder
        pathname: "/**", // 👈 importante para permitir qualquer caminho
      },
      {
        protocol: "http",
        hostname: "localhost", // ✅ backend local
        port: "3000",           // 👈 porta do seu servidor Node
        pathname: "/**",        // 👈 necessário para aceitar /uploads/**
      },
    ],
  },
};

module.exports = nextConfig;
