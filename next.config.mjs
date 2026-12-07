/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/Courses/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
