/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Avatars are small local JPEGs — skip the optimizer (avoids the dev
    // image-optimization endpoint failing and showing broken images).
    unoptimized: true,
  },
};

export default nextConfig;
