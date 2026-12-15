/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // يمكنك إضافة أي نطاق آخر هنا مستقبلاً
    ],
  },
};

export default nextConfig;