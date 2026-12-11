import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ['pg', 'pg-mem', 'bcryptjs', 'jsonwebtoken'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
