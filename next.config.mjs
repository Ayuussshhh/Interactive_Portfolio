/** @type {import('next').NextConfig} */
const nextConfig = {
  // vercel.json routes every request to the app service, so /_next/image returns 404 in production.
  // Serve images directly, and resize them before adding them to public/.
  images: { unoptimized: true },
};

export default nextConfig;
