/** @type {import('next').NextConfig} */
const longCache = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];

const nextConfig = {
  // Images are pre-optimised to WebP at build time (scripts/build-images.mjs); no Vercel image optimisation.
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
  // Static assets keep their filenames, so browsers and the CDN can cache them for a year.
  async headers() {
    return [
      { source: '/images/:path*', headers: longCache },
      { source: '/videos/:path*', headers: longCache },
    ];
  },
};
export default nextConfig;
