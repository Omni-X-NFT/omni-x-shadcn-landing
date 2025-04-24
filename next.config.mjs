/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/brandkit',
        destination: '/',
      },
    ]
  },
};

export default nextConfig;
