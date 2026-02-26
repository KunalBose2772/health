/** @type {import('next').NextConfig} */
const nextConfig = {
    serverExternalPackages: ['@prisma/client'],
    images: {
        remotePatterns: [
            { protocol: 'https', hostname: '**.globalwebify.com' },
            { protocol: 'https', hostname: '**.amazonaws.com' },
            { protocol: 'http', hostname: 'localhost' },
        ],
    },
    async rewrites() {
        return [
            {
                source: '/api/:path*',
                destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/:path*`,
            },
        ];
    },
};

module.exports = nextConfig;
