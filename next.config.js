/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',  // Changed from 'standalone' to 'export' for static site generation
  poweredByHeader: false,
  reactStrictMode: true,
  swcMinify: true,
  images: { unoptimized: true },  // Required for static export
  // Ensure CSS is properly processed
  webpack: (config) => {
    return config;
  },
  // Disable trailing slashes in URLs
  trailingSlash: false,
};

module.exports = nextConfig;
