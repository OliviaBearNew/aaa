import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    turbo: {
      rules: {},
    },
  },
  devIndicators: {},
  // Next 15 用 PORT 环境变量控制端口，补充注释：请用 `PORT=3002 npm run dev`
};

export default nextConfig;


