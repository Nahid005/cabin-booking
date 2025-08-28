/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        qualities: [75, 80, 90, 100], // Add 80 to the allowed qualities
        remotePatterns: [new URL('https://kxibvwbknkyzbqjeukux.supabase.co/storage/v1/object/public/cabin-images/**')]
    },
};

export default nextConfig;
