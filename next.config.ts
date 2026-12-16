import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Spanish 404 for URLs that match no route (app/global-not-found.tsx); needed because there are two root layouts.
    globalNotFound: true,
  },
  images: {
    // Unit photos are served by the booking engine (Kunas / HotelSync).
    remotePatterns: [{ protocol: 'https', hostname: 'app.hotelsync.com', pathname: '/images/**' }],
  },
};

export default nextConfig;
