/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ["@react-three/fiber"],
  },
}

module.exports = nextConfig
