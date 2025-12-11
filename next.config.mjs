/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s3-belajar.s3.ap-southeast-2.amazonaws.com",
      },
    ],
    dangerouslyAllowLocalIP: true,
    unoptimized: true,
  },
  reactCompiler: true,
};

export default nextConfig;
