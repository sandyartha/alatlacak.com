import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ['js', 'jsx', 'mdx', 'ts', 'tsx'],
  experimental: {
    mdxRs: true,
    typedRoutes: false,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // Optimasi untuk production build
  poweredByHeader: false,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // Image optimization
  images: {
    domains: ['alatlacak.com'],
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
