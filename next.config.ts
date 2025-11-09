import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // ✅ important for static hosting (Netlify)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
