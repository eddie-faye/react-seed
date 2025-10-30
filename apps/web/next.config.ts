import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  experimental: {
    turbo: {
      rules: {}
    }
  },
  transpilePackages: ['@acme/ui']
};

export default nextConfig;
