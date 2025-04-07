/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Ensure CSS is properly processed
  webpack: (config) => {
    return config;
  },
  // Disable trailing slashes in URLs
  trailingSlash: false,
};

module.exports = nextConfig;
