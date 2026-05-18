/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@pmo/common'],
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:3001/api/:path*',
      },
    ]
  },
}

export default nextConfig

