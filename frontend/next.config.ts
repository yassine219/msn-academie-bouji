import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
if (isProd && !process.env.NEXT_PUBLIC_API_URL) {
  throw new Error("CRITICAL: NEXT_PUBLIC_API_URL environment variable is missing. It must be set for production builds (e.g. on the OVH VPS).");
}

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  async rewrites() {
    const backendOrigin =
      (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api').replace(/\/api\/?$/, '');
    return [
      {
        source: '/uploads/:path*',
        destination: `${backendOrigin}/uploads/:path*`,
      },
    ];
  },
};

export default nextConfig;
