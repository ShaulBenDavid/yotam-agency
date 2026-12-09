import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The hotels section was removed (Dec 2026). Old hotel pages point to the
  // closest page that still exists, so links and search results keep working.
  async redirects() {
    return [
      {
        source: '/country/:country/hotels',
        destination: '/country/:country',
        statusCode: 301,
      },
      {
        source: '/country/:country/:city/hotels',
        destination: '/country/:country/:city',
        statusCode: 301,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
        pathname: '**',
      },
    ],
  },
};

export default nextConfig;
