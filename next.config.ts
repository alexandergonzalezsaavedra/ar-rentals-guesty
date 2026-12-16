import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Unit photos are served by the booking engine (Kunas / HotelSync).
    remotePatterns: [{ protocol: 'https', hostname: 'app.hotelsync.com', pathname: '/images/**' }],
  },
};

export default nextConfig;
