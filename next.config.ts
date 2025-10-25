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
  // Optimasi untuk SSG dan static generation
  trailingSlash: false,
  // Disable server-side features untuk static export
  eslint: {
    ignoreDuringBuilds: true,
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
    unoptimized: false,
  },
  // Output configuration untuk static generation
  // output: 'export', // Commented out for now to test SSG
  // Static generation optimization
  generateBuildId: async () => {
    return 'build-' + Date.now();
  },
};

export default nextConfig;
